import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const { questionsJsonUrl, startTime, submissionTime } =
      await request.json();

    // Validate required fields
    if (!questionsJsonUrl) {
      return NextResponse.json(
        { error: "questionsJsonUrl is required" },
        { status: 400 }
      );
    }

    // Parse and validate startTime if provided
    let parsedStartTime = new Date();
    if (startTime) {
      parsedStartTime = new Date(startTime);
      if (isNaN(parsedStartTime.getTime())) {
        return NextResponse.json(
          { error: "Invalid startTime format" },
          { status: 400 }
        );
      }
    }

    // Parse and validate submissionTime if provided
    let parsedSubmissionTime = null;
    if (submissionTime) {
      parsedSubmissionTime = new Date(submissionTime);
      if (isNaN(parsedSubmissionTime.getTime())) {
        return NextResponse.json(
          { error: "Invalid submissionTime format" },
          { status: 400 }
        );
      }
    }

    // Create new question session
    const newSession = await prisma.questionSession.create({
      data: {
        questionsJsonUrl: questionsJsonUrl,
        startTime: parsedStartTime,
        submissionTime: parsedSubmissionTime,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Question session created successfully",
      session: {
        id: newSession.id,
        questionsJsonUrl: newSession.questionsJsonUrl,
        startTime: newSession.startTime,
        submissionTime: newSession.submissionTime,
      },
    });
  } catch (error) {
    console.error("Error creating question session:", error);
    return NextResponse.json(
      { error: "Failed to create question session" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export async function GET() {
  try {
    // Get all question sessions
    const allSessions = await prisma.questionSession.findMany({
      select: {
        id: true,
        questionsJsonUrl: true,
        startTime: true,
        submissionTime: true,
      },
      orderBy: {
        startTime: "desc", // Most recent sessions first
      },
    });

    return NextResponse.json({
      success: true,
      sessions: allSessions,
      count: allSessions.length,
    });
  } catch (error) {
    console.error("Error fetching question sessions:", error);
    return NextResponse.json(
      { error: "Failed to fetch question sessions" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
