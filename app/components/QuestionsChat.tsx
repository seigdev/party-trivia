"use client";

import { useState, useRef, useEffect } from "react";

interface QA {
  id: string;
  content: string;
}

interface QuestionsChatProps {
  qaData: QA[];
  onQuestionAdded: () => void;
}

export default function QuestionsChat({
  qaData,
  onQuestionAdded,
}: QuestionsChatProps) {
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [qaData]);

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion.trim() || loading) return;

    setLoading(true);
    try {
      const response = await fetch("/api/add-qa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: currentQuestion.trim(),
        }),
      });

      if (response.ok) {
        setCurrentQuestion("");
        onQuestionAdded();

        // Focus back to input after successful submission
        setTimeout(() => {
          inputRef.current?.focus();
        }, 100);
      } else {
        console.error("Failed to add question");
      }
    } catch (error) {
      console.error("Error adding question:", error);
    } finally {
      setLoading(false);
    }
  };

  const getInitials = (content: string) => {
    // Extract first two words or characters
    const words = content.trim().split(" ").slice(0, 2);
    return words.map((word) => word.charAt(0).toUpperCase()).join("");
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 h-[600px] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <svg
              className="w-5 h-5 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">
              Questions & Discussion
            </h3>
            <p className="text-sm text-gray-600">
              {qaData.length} questions asked
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {qaData.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-gray-600 mb-4">No questions yet!</p>
            <p className="text-sm text-gray-500">
              Be the first to ask a question about the learning materials.
            </p>
          </div>
        ) : (
          qaData.map((qa, index) => (
            <div
              key={qa.id}
              className={`flex gap-3 ${index === 0 ? "animate-fade-in" : ""}`}
              style={{
                animationDelay: index === 0 ? "200ms" : "0ms",
              }}
            >
              {/* Avatar */}
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-medium text-blue-700">
                  {getInitials(qa.content)}
                </span>
              </div>

              {/* Message */}
              <div className="flex-1 min-w-0">
                <div className="bg-gray-50 rounded-lg px-3 py-2">
                  <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
                    {qa.content}
                  </p>
                </div>
                <div className="mt-1 text-xs text-gray-500">
                  Question {qaData.length - index}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            ref={inputRef}
            type="text"
            value={currentQuestion}
            onChange={(e) => setCurrentQuestion(e.target.value)}
            placeholder="Ask a question about the learning materials..."
            className="flex-1 px-4 text-[black] py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-[16px]"
            disabled={loading}
            maxLength={500}
          />
          <button
            type="submit"
            disabled={loading || !currentQuestion.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Sending...</span>
              </div>
            ) : (
              "Ask"
            )}
          </button>
        </form>
        <div className="mt-2 text-xs text-gray-500 text-center">
          {currentQuestion.length}/500 characters
        </div>
      </div>
    </div>
  );
}
