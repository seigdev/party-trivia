import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function GET() {
  try {
    // Get all Q&A entries
    const allQa = await prisma.qa.findMany({
      select: {
        id: true,
        content: true,
      },
      orderBy: {
        id: "desc", // Most recent first
      },
    });

    return NextResponse.json({
      success: true,
      qa: allQa,
      count: allQa.length,
    });
  } catch (error) {
    console.error("Error fetching Q&A:", error);
    return NextResponse.json({ error: "Failed to fetch Q&A" }, { status: 500 });
  } finally {
    await prisma.$disconnect();
  }
}
