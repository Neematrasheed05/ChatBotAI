
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { PrismaClient } from "@prisma/client"
import { getSignedDownloadUrl } from "@/lib/s3"

const prisma = new PrismaClient()

export const dynamic = "force-dynamic"

// GET /api/documents/[id]/download - Get signed download URL
export async function GET(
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

    // Generate signed URL (expires in 1 hour)
    const url = await getSignedDownloadUrl(document.cloudStoragePath, 3600)

    return NextResponse.json({ url })
  } catch (error) {
    console.error("Download error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
