"use client";

import { useState, useEffect } from "react";

interface QA {
  id: string;
  content: string;
}

export default function QAViewer() {
  const [qaList, setQaList] = useState<QA[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQA = async () => {
    try {
      const response = await fetch("/api/view-qa");
      const data = await response.json();

      if (data.success) {
        setQaList(data.qa);
      } else {
        setError("Failed to fetch Q&A");
      }
    } catch (error) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQA();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
        <p className="text-red-600">{error}</p>
        <button
          onClick={fetchQA}
          className="mt-2 text-sm text-red-700 underline"
        >
          RETRY
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">
          Questions & Answers
        </h2>
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 text-xs bg-blue-100 텍스트-blue-800 rounded-full">
            {qaList.length} Total
          </span>
          <button
            onClick={fetchQA}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            Refresh
          </button>
        </div>
      </div>

      {qaList.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-gray-100 rounded-full">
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
          <p>No questions and answers added yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {qaList.map((qa, index) => (
            <div
              key={qa.id}
              className="p-4 border border-gray-200 rounded-lg bg-white hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 font-mono">
                      ID: {qa.id.slice(0, 8)}...
                    </span>
                  </div>

                  <p className="text-gray-700 leading-relaxed break-words">
                    {qa.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
