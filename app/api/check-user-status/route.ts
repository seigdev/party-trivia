import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    // Check if user exists and has completed the quiz
    const user = await prisma.user.findFirst({
      where: {
        name: name,
      },
      select: {
        id: true,
        name: true,
        points: true,
        submissionTime: true,
      },
    });

    if (!user) {
      return NextResponse.json({
        exists: false,
        completed: false,
      });
    }

    return NextResponse.json({
      exists: true,
      completed: !!user.submissionTime,
      user: user,
    });
  } catch (error) {
    console.error("Error checking user status:", error);
    return NextResponse.json(
      { error: "Failed to check user status" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
