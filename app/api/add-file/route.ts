import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { name, url } = await request.json();

    // Validate required fields
    if (!name || !url) {
      return NextResponse.json(
        { error: "Both name and url are required" },
        { status: 400 }
      );
    }

    // Create new file entry
    const newFile = await prisma.file.create({
      data: {
        name: name,
        url: url,
        active: false, // New files start as inactive
      },
    });

    return NextResponse.json({
      success: true,
      message: "File added successfully",
      file: {
        id: newFile.id,
        name: newFile.name,
        url: newFile.url,
        active: newFile.active,
      },
    });
  } catch (error) {
    console.error("Error adding file:", error);
    return NextResponse.json({ error: "Failed to add file" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}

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

    return NextResponse.json({
      success: true,
      files: allFiles,
      count: allFiles.length,
      activeFile: allFiles.find((file) => file.active) || null,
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
