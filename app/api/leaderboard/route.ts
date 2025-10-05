import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    // Get all users ordered by points (descending) and submission time (ascending - fastest first)
    const users = await prisma.user.findMany({
      orderBy: [
        // First sort by points (highest first)
        { points: "desc" },
        // Then sort by submission time (fastest first, null values last)
        { submissionTime: { sort: "asc", nulls: "last" } },
      ],
    });

    // Format the response with ranking
    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      id: user.id,
      name: user.name,
      points: user.points,
      submissionTime: user.submissionTime,
      // Calculate time difference from first submission for display
      timeDifference:
        users.length > 0 && user.submissionTime && users[0].submissionTime
          ? user.submissionTime.getTime() - users[0].submissionTime.getTime()
          : null,
    }));

    return NextResponse.json({
      success: true,
      leaderboard,
      totalPlayers: users.length,
    });
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch leaderboard",
      },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
