import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Get all files
    const allFiles = await prisma.file.findMany({
      select: {
        id: true,
        name: true,
        url: true,
        active: true,
      },
      orderBy: {
        id: "desc", // Most recent first
      },
    });

    // Find the currently active file
    const activeFile = allFiles.find((file) => file.active);

    return NextResponse.json({
      success: true,
      files: allFiles,
      count: allFiles.length,
      activeFile: activeFile || null,
    });
  } catch (error) {
    console.error("Error fetching files:", error);
    return NextResponse.json(
      { error: "Failed to fetch files" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
