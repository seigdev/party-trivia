"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface File {
  id: string;
  name: string;
  url: string;
  active: boolean;
}

export default function FileManager() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [loadingContent, setLoadingContent] = useState(false);

  const fetchFiles = async () => {
    try {
      const response = await fetch("/api/view-files");
      const data = await response.json();

      if (data.success) {
        setFiles(data.files);
      } else {
        setError("Failed to fetch files");
      }
    } catch (error) {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const activateFile = async (fileId: string) => {
    try {
      const response = await fetch("/api/activate-file", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: fileId }),
      });

      if (response.ok) {
        fetchFiles(); // Refresh the file list
      } else {
        setError("Failed to activate file");
      }
    } catch (error) {
      setError("Network error");
    }
  };

  const viewFileContent = (file: File) => {
    setSelectedFile(file);
    setLoadingContent(true);
    setFileContent(null);

    fetch(file.url)
      .then((response) => response.text())
      .then((text) => {
        setFileContent(text);
        setLoadingContent(false);
      })
      .catch(() => {
        setError("Failed to load file content");
        setLoadingContent(false);
      });
  };

  useEffect(() => {
    fetchFiles();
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
          onClick={fetchFiles}
          className="mt-2 text-sm text-red-700 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">File Management</h2>
        <button
          onClick={fetchFiles}
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          Refresh
        </button>
      </div>

      {files.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No files uploaded yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {files.map((file) => (
            <div
              key={file.id}
              className={`p-4 border rounded-lg transition-colors ${
                file.active
                  ? "border-green-200 bg-green-50"
                  : "border-gray-200 bg-white hover:bg-gray-50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-800">{file.name}</h3>
                    {file.active && (
                      <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">ID: {file.id}</p>
                  <Link
                    href={file.url}
                    target="_blank"
                    className="text-sm text-blue-600 mt-1 truncate"
                  >
                    {file.name}
                  </Link>
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => viewFileContent(file)}
                    className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                  >
                    View
                  </button>
                  <button
                    onClick={() => activateFile(file.id)}
                    className={`px-3 py-1 text-sm rounded transition-colors ${
                      file.active
                        ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        : "bg-blue-100 text-blue-700 hover:bg-blue-200"
                    }`}
                  >
                    {file.active ? "Deactivate" : "Activate"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* File Content Modal */}
      {selectedFile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">
                {selectedFile.name}
              </h3>
              <button
                onClick={() => setSelectedFile(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-4 overflow-auto max-h-[70vh]">
              {loadingContent ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                  {fileContent || "No content to display"}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
