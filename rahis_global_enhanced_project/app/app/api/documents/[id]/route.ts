
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { PrismaClient } from "@prisma/client"
import { deleteFile } from "@/lib/s3"

const prisma = new PrismaClient()

export const dynamic = "force-dynamic"

// DELETE /api/documents/[id] - Delete a document
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const userId = (session.user as any).id
    const documentId = params.id

    // Find document and verify ownership
    const document = await prisma.uploadedDocument.findUnique({
      where: { id: documentId }
    })

    if (!document) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 }
      )
    }

    if (document.userId !== userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      )
    }

    // Delete from S3
    await deleteFile(document.cloudStoragePath)

    // Delete from database
    await prisma.uploadedDocument.delete({
      where: { id: documentId }
    })

    return NextResponse.json(
      { message: "Document deleted successfully" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Delete error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
