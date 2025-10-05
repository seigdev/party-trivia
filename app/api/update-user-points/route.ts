import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();

export async function PUT(request: Request) {
  try {
    const { name, points } = await request.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    if (points === undefined || points === null) {
      return NextResponse.json(
        { error: "Points is required" },
        { status: 400 }
      );
    }

    // Find or create user by name and update/assign points
    const [user, created] = await prisma.$transaction(async (tx) => {
      // First, try to find the user by name
      const existingUser = await tx.user.findFirst({
        where: {
          name: name,
        },
      });

      if (existingUser) {
        // Check if user has already completed the quiz
        if (existingUser.submissionTime) {
          throw new Error("User has already completed the quiz");
        }

        // Update existing user's points and submission time
        const updatedUser = await tx.user.update({
          where: {
            id: existingUser.id,
          },
          data: {
            points: points,
            submissionTime: new Date(),
          },
        });
        return [updatedUser, false];
      } else {
        // Create new user
        const newUser = await tx.user.create({
          data: {
            name: name,
            points: points,
            submissionTime: new Date(),
          },
        });
        return [newUser, true];
      }
    });

    return NextResponse.json({
      message: created
        ? "User created successfully"
        : "User points updated successfully",
      user: {
        id: user.id,
        name: user.name,
        points: user.points,
        submissionTime: user.submissionTime,
      },
      created: created,
    });
  } catch (error) {
    console.error("Error updating user points:", error);

    // Handle specific error cases
    if (error instanceof Error) {
      if (error.message === "User has already completed the quiz") {
        return NextResponse.json(
          {
            error:
              "You have already completed the quiz. Only one attempt is allowed.",
          },
          { status: 409 }
        );
      }
      if ("code" in error && error.code === "P2025") {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }
    }

    return NextResponse.json(
      { error: "Failed to update user points" },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
