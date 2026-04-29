
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { PrismaClient } from "@prisma/client"
import { uploadFile } from "@/lib/s3"

const prisma = new PrismaClient()

export const dynamic = "force-dynamic"

// POST /api/documents/upload - Upload a new document
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const userId = (session.user as any).id

    const formData = await request.formData()
    const file = formData.get("file") as File
    const description = formData.get("description") as string | null

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only PDF, DOC, DOCX, and TXT files are allowed." },
        { status: 400 }
      )
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size exceeds 10MB limit" },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer())

    // Generate unique filename
    const timestamp = Date.now()
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
    const s3Key = `uploads/${userId}/${timestamp}-${sanitizedName}`

    // Upload to S3
    const cloudStoragePath = await uploadFile(buffer, s3Key, file.type)

    // Save metadata to database
    const document = await prisma.uploadedDocument.create({
      data: {
        fileName: sanitizedName,
        originalName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        cloudStoragePath,
        userId,
        description: description || null
      }
    })

    return NextResponse.json(
      { 
        message: "Document uploaded successfully",
        document 
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
