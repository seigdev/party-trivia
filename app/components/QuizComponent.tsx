"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

interface SessionData {
  session: {
    id: string;
    questionsJsonUrl: string;
  };
}

interface UserSubmission {
  name: string;
  points: number;
}

export default function QuizComponent() {
  const [userName, setUserName] = useState("");
  const [showNamePrompt, setShowNamePrompt] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{
    [key: number]: string;
  }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userAlreadyCompleted, setUserAlreadyCompleted] = useState(false);
  const [deviceAlreadyPlayed, setDeviceAlreadyPlayed] = useState(false);

  const SESSION_ID = "b44dbfe2-b6d1-4c37-a9c6-0204cabd2407";
  const DEVICE_PLAYED_KEY = "party-trivia-device-played";

  // Check if device has already played on component mount
  useEffect(() => {
    const hasPlayed = localStorage.getItem(DEVICE_PLAYED_KEY);
    if (hasPlayed) {
      setDeviceAlreadyPlayed(true);
      setError(
        "This device has already been used to complete the quiz. Each device can only be used once."
      );
      // Try to get the stored score and name if available
      const storedScore = localStorage.getItem(`${DEVICE_PLAYED_KEY}-score`);
      const storedName = localStorage.getItem(`${DEVICE_PLAYED_KEY}-name`);
      if (storedScore) {
        setScore(parseInt(storedScore));
      }
      if (storedName) {
        setUserName(storedName);
      }
    }
  }, []);

  useEffect(() => {
    if (!showNamePrompt && userName) {
      fetchSessionAndQuestions();
    }
  }, [showNamePrompt, userName]);

  const fetchSessionAndQuestions = async () => {
    setIsLoading(true);
    setError("");

    try {
      // Fetch questions from our local API
      const questionsResponse = await fetch("/api/questions");
      if (!questionsResponse.ok) {
        throw new Error("Failed to fetch questions");
      }

      const questionsData: Question[] = await questionsResponse.json();
      setQuestions(questionsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setIsLoading(true);
      setError("");

      try {
        // Check if user has already completed the quiz
        const response = await fetch(
          `/api/check-user-status?name=${encodeURIComponent(userName.trim())}`
        );
        const data = await response.json();

        if (data.completed) {
          setUserAlreadyCompleted(true);
          setScore(data.user.points);
          setQuizCompleted(true);
        } else {
          setShowNamePrompt(false);
        }
      } catch (err) {
        setError("Failed to check user status. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: answer,
    }));
  };

  const handleNextQuestion = async () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      const calculatedScore = calculateScore();
      // Automatically submit scores before showing results
      await submitQuizScores(calculatedScore);
    }
  };

  const calculateScore = () => {
    let correctAnswers = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.answer) {
        correctAnswers++;
      }
    });
    setScore(correctAnswers);
    return correctAnswers; // Return the calculated score
  };

  const submitQuizScores = async (calculatedScore: number) => {
    setIsSubmitting(true);
    try {
      // Submit user with points
      const response = await fetch("/api/update-user-points", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: userName,
          points: calculatedScore,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        if (
          response.status === 409 &&
          errorData.error?.includes("already completed")
        ) {
          // User has already completed the quiz
          setUserAlreadyCompleted(true);
          setQuizCompleted(true);
          return;
        }
        throw new Error(errorData.error || "Failed to submit quiz");
      }

      const result = await response.json();
      console.log("Quiz submitted successfully:", result);

      // Mark device as having played and store score
      localStorage.setItem(DEVICE_PLAYED_KEY, "true");
      localStorage.setItem(
        `${DEVICE_PLAYED_KEY}-score`,
        calculatedScore.toString()
      );
      localStorage.setItem(`${DEVICE_PLAYED_KEY}-name`, userName);

      // Show quiz completed after successful submission
      setQuizCompleted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit quiz");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showNamePrompt && !deviceAlreadyPlayed) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Welcome to the Quiz!
            </h1>
            <p className="text-gray-600">
              Please enter your name to get started
            </p>
          </div>

          <form onSubmit={handleNameSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="userName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Your Name
              </label>
              <input
                type="text"
                id="userName"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Enter your name"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Start Quiz
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (isLoading && !deviceAlreadyPlayed) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        <p className="mt-4 text-gray-600">Loading questions...</p>
      </div>
    );
  }

  if (error && !deviceAlreadyPlayed) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <svg
              className="w-6 h-6 text-red-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-red-800">Error</h3>
          </div>
          <p className="text-red-700 mb-4">{error}</p>
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (error && deviceAlreadyPlayed) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <svg
              className="w-6 h-6 text-red-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-red-800">
              Device Already Used
            </h3>
          </div>
          <p className="text-red-700 mb-4">{error}</p>
          {userName && (
            <div className="bg-red-100 border border-red-300 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-red-800 mb-2">
                Previous Quiz Results:
              </h4>
              <p className="text-red-700">
                <strong>Name:</strong> {userName}
                <br />
                <strong>Score:</strong> {score}/10 (
                {Math.round((score / 10) * 100)}% correct)
              </p>
            </div>
          )}
          <Link
            href="/"
            className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (quizCompleted && !deviceAlreadyPlayed) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {userAlreadyCompleted
                ? "Quiz Already Completed"
                : "Quiz Completed!"}
            </h1>
            <p className="text-gray-600 mb-4">
              {userAlreadyCompleted
                ? `You have already completed this quiz, ${userName}. Here's your previous score:`
                : `Great job, ${userName}! Here's your score:`}
            </p>
            <div className="text-4xl font-bold text-green-600 mb-2">
              {score}/{questions.length}
            </div>
            <p className="text-gray-500">
              {Math.round((score / questions.length) * 100)}% correct
            </p>
          </div>

          {/* <div className="space-y-4 mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Your Answers:
            </h3>
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.answer;

              return (
                <div
                  key={question.id}
                  className={`p-4 rounded-lg border ${
                    isCorrect
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-medium text-gray-800">
                      Question {index + 1}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        isCorrect ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {isCorrect ? "Correct" : "Incorrect"}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-2">{question.question}</p>
                  <div className="space-y-1">
                    <p className="text-sm">
                      <span className="font-medium">Your answer:</span>
                      <span
                        className={`ml-1 ${
                          isCorrect ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        {userAnswer || "No answer"}
                      </span>
                    </p>
                    {!isCorrect && (
                      <p className="text-sm">
                        <span className="font-medium">Correct answer:</span>
                        <span className="ml-1 text-green-700">
                          {question.answer}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div> */}

          <div className="text-center">
            {!userAlreadyCompleted && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-center mb-2">
                  <svg
                    className="w-6 h-6 text-green-600 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <h3 className="text-lg font-medium text-green-800">
                    Quiz Submitted Successfully!
                  </h3>
                </div>
                <p className="text-green-700">
                  Your score has been recorded. Thank you for participating!
                </p>
              </div>
            )}

            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <svg
                  className="w-5 h-5 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0 && !deviceAlreadyPlayed) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No questions available</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = selectedAnswers[currentQuestionIndex];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {userName}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${
                  ((currentQuestionIndex + 1) / questions.length) * 100
                }%`,
              }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswer === option
                    ? "border-green-500 bg-green-50 text-black"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-black"
                }`}
              >
                <div className="flex items-center">
                  <div
                    className={`w-4 h-4 rounded-full border-2 mr-3 ${
                      selectedAnswer === option
                        ? "border-green-500 bg-green-500"
                        : "border-gray-300"
                    }`}
                  >
                    {selectedAnswer === option && (
                      <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                    )}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-end">
          <button
            onClick={handleNextQuestion}
            disabled={!selectedAnswer || isSubmitting}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Submitting...
              </div>
            ) : currentQuestionIndex === questions.length - 1 ? (
              "Finish Quiz"
            ) : (
              "Next"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
