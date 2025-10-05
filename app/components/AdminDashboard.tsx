"use client";

import { useState } from "react";
import FileUpload from "@/app/components/FileUpload";
import FileManager from "@/app/components/FileManager";
import QAViewer from "@/app/components/QAViewer";
import Leaderboard from "@/app/components/Leaderboard";

type Tab = "upload" | "files" | "qa" | "leaderboard";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("upload");
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    window.location.reload();
  };

  const handleUploadSuccess = (url: string, fileName: string) => {
    setUploadSuccess(`${fileName} uploaded successfully!`);
    setTimeout(() => setUploadSuccess(null), 3000);
    setActiveTab("files"); // Switch to files tab after upload
  };

  const tabs = [
    { id: "upload", label: "Upload", icon: "upload" },
    { id: "files", label: "Files", icon: "folder" },
    { id: "qa", label: "Q&A", icon: "question" },
    { id: "leaderboard", label: "Leaderboard", icon: "trophy" },
  ] as const;

  const renderIcon = (iconName: string) => {
    const iconProps = "w-5 h-5";

    switch (iconName) {
      case "upload":
        return (
          <svg
            className={iconProps}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        );
      case "folder":
        return (
          <svg
            className={iconProps}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
          </svg>
        );
      case "question":
        return (
          <svg
            className={iconProps}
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
        );
      case "trophy":
        return (
          <svg
            className={iconProps}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-gray-800">Admin Panel</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Logout
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-t border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50"
                  : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
              }`}
            >
              {renderIcon(tab.icon)}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Success Message */}
        {uploadSuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 text-sm">{uploadSuccess}</p>
          </div>
        )}

        {/* Tab Content */}
        {activeTab === "upload" && (
          <div className="max-w-md mx-auto">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <FileUpload onUploadSuccess={handleUploadSuccess} />
            </div>
          </div>
        )}

        {activeTab === "files" && (
          <div className="max-w-4xl mx-auto">
            <FileManager />
          </div>
        )}

        {activeTab === "qa" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <QAViewer />
            </div>
          </div>
        )}

        {activeTab === "leaderboard" && (
          <div className="max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <Leaderboard />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
