"use client";

import { useState } from "react";
import Image from "next/image";

interface File {
  id: string;
  name: string;
  url: string;
  active: boolean;
}

interface FileViewerProps {
  file: File;
}

export default function FileViewer({ file }: FileViewerProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getFileType = (fileUrl: string, fileName: string) => {
    const url = fileUrl.toLowerCase();
    const name = fileName.toLowerCase();

    // Image files
    if (
      url.includes(".jpg") ||
      url.includes(".jpeg") ||
      name.includes(".jpg") ||
      name.includes(".jpeg")
    ) {
      return "image";
    }
    if (url.includes(".png") || name.includes(".png")) return "image";
    if (url.includes(".gif") || name.includes(".gif")) return "image";
    if (url.includes(".svg") || name.includes(".svg")) return "image";
    if (url.includes(".webp") || name.includes(".webp")) return "image";

    // Video files
    if (url.includes(".mp4") || name.includes(".mp4")) return "video";
    if (url.includes(".webm") || name.includes(".webm")) return "video";
    if (url.includes(".mov") || name.includes(".mov")) return "video";
    if (url.includes(".avi") || name.includes(".avi")) return "video";

    // Audio files
    if (url.includes(".mp3") || name.includes(".mp3")) return "audio";
    if (url.includes(".wav") || name.includes(".wav")) return "audio";
    if (url.includes(".ogg") || name.includes(".ogg")) return "audio";

    // PDF files
    if (url.includes(".pdf") || name.includes(".pdf")) return "pdf";

    // Text files
    if (url.includes(".txt") || name.includes(".txt")) return "text";
    if (url.includes(".md") || name.includes(".md")) return "text";
    if (url.includes(".json") || name.includes(".json")) return "text";

    // Office documents
    if (url.includes(".doc") || name.includes(".doc")) return "document";
    if (url.includes(".docx") || name.includes(".docx")) return "document";
    if (url.includes(".xls") || name.includes(".xls")) return "document";

    // Default to document for unknown types
    return "document";
  };

  const fileType = getFileType(file.url, file.name);

  const renderFileContent = () => {
    switch (fileType) {
      case "image":
        return (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <Image
              src={file.url}
              alt={file.name}
              width={800}
              height={600}
              className="max-w-full max-h-full object-contain"
              onLoad={() => setLoading(false)}
              onError={() => {
                setError("Failed to load image");
                setLoading(false);
              }}
            />
          </div>
        );

      case "video":
        return (
          <div className="w-full h-full flex items-center justify-center bg-gray-100">
            <video
              src={file.url}
              controls
              className="max-w-full max-h-full"
              onLoadedData={() => setLoading(false)}
              onError={() => {
                setError("Failed to load video");
                setLoading(false);
              }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );

      case "audio":
        return (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 p-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
              </div>
              <audio
                src={file.url}
                controls
                className="w-full max-w-md"
                onLoadedData={() => setLoading(false)}
                onError={() => {
                  setError("Failed to load audio");
                  setLoading(false);
                }}
              >
                Your browser does not support the audio tag.
              </audio>
              <p className="mt-2 text-sm text-gray-600">Audio: {file.name}</p>
            </div>
          </div>
        );

      case "pdf":
        return (
          <div className="w-full h-full">
            <iframe
              src={`${file.url}#toolbar=1&navpanes=1&scrollbar=1`}
              className="w-full h-full border-0"
              onLoad={() => setLoading(false)}
              onError={() => {
                setError("Failed to load PDF");
                setLoading(false);
              }}
            />
          </div>
        );

      case "text":
        return (
          <div className="w-full h-full bg-gray-100">
            <iframe
              src={file.url}
              className="w-full h-full border-0 bg-white"
              onLoad={() => setLoading(false)}
              onError={() => {
                setError("Failed to load text file");
                setLoading(false);
              }}
            />
          </div>
        );

      case "document":
      default:
        return (
          <div className="w-full h-full bg-gray-100 flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {file.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                This document cannot be previewed directly. Click the button
                below to download or open it.
              </p>
              <a
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                onClick={() => setLoading(false)}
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
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download Document
              </a>
            </div>
          </div>
        );
    }
  };

  if (error) {
    return (
      <div className="w-full h-96 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-red-600"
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
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Failed to Load
          </h3>
          <p className="text-red-600 mb-4">{error}</p>
          <a
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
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
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Open in New Tab
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {loading && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading {file.name}...</p>
          </div>
        </div>
      )}
      <div
        className="w-full h-full"
        style={{ display: loading ? "none" : "block" }}
      >
        {renderFileContent()}
      </div>
    </div>
  );
}
