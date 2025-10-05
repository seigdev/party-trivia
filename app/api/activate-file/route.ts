import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "File ID is required" },
        { status: 400 }
      );
    }

    // Step 1: Set all files to inactive (active = false)
    await prisma.file.updateMany({
      data: {
        active: false,
      },
    });

    // Step 2: Set the specified file to active
    const updatedFile = await prisma.file.update({
      where: { id },
      data: {
        active: true,
      },
    });

    return NextResponse.json({
      message: "File activated successfully",
      file: {
        id: updatedFile.id,
        name: updatedFile.name,
        url: updatedFile.url,
        active: updatedFile.active,
      },
    });
  } catch (error) {
    console.error("Error activating file:", error);
    return NextResponse.json(
      { error: "Failed to activate file" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  try {
    // Optional: Get the currently active file
    const activeFile = await prisma.file.findFirst({
      where: { active: true },
      select: {
        id: true,
        name: true,
        url: true,
        active: true,
      },
    });

    return NextResponse.json({
      activeFile: activeFile || null,
    });
  } catch (error) {
    console.error("Error fetching active file:", error);
    return NextResponse.json(
      { error: "Failed to fetch active file" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
