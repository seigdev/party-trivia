"use client";

import { useState, useEffect } from "react";
import QuestionsChat from "@/app/components/QuestionsChat";

interface File {
  id: string;
  name: string;
  url: string;
  active: boolean;
}

interface QA {
  id: string;
  content: string;
}

export default function UserInterface() {
  const [files, setFiles] = useState<File[]>([]);
  const [qaData, setQaData] = useState<QA[]>([]);
  const [loading, setLoading] = useState(true);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [filesResponse, qaResponse] = await Promise.all([
        fetch("/api/view-files"),
        fetch("/api/view-qa"),
      ]);

      if (filesResponse.ok) {
        const filesData = await filesResponse.json();
        setFiles(filesData.files || []);
      }

      if (qaResponse.ok) {
        const qaData = await qaResponse.json();
        setQaData(qaData.qa || []);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Filter active files only
  const activeFiles = files.filter((file) => file.active);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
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
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            OJ Annual Party
          </h1>
          <p className="text-gray-600">Test your knowledge and have fun!</p>
        </div>

        {/* Chat Toggle Button */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Active Learning Materials ({activeFiles.length})
          </h2>
          <button
            onClick={() => setShowChat(!showChat)}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              showChat
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            {showChat ? "Hide Chat" : "Open Chat"}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Files Section */}
          <div className="lg:col-span-2">
            {activeFiles.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                <svg
                  className="w-16 h-16 text-gray-400 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="text-lg font-medium text-gray-800 mb-2">
                  No Active Files
                </h3>
                <p className="text-gray-600">
                  There are no active learning materials at the moment. Check
                  back later!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeFiles.map((file) => (
                  <a
                    key={file.id}
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <svg
                          className="w-5 h-5 text-blue-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <h3
                        className="font-semibold text-gray-800 truncate"
                        title={file.name}
                      >
                        {file.name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Click to open this learning material in a new tab
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Chat Section */}
          <div className="lg:col-span-1">
            {showChat ? (
              <QuestionsChat qaData={qaData} onQuestionAdded={fetchData} />
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                <svg
                  className="w-12 h-12 text-gray-400 mx-auto mb-3"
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
                <h3 className="font-medium text-gray-800 mb-2">
                  Have Questions?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Click &quot;Open Chat&quot; to start asking questions about
                  the learning materials.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
