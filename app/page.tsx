"use client";

import Link from "next/link";

export default function Home() {
  const cards = [
    {
      title: "Presentation",
      description:
        "View and interact with active learning materials and documents",
      href: "/presentation",
      icon: (
        <svg
          className="w-12 h-12 text-blue-600"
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
      ),
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      hoverColor: "hover:from-blue-100 hover:to-blue-200",
    },
    {
      title: "Quiz",
      description:
        "Test your knowledge with interactive trivia questions and answers",
      href: "/quiz",
      icon: (
        <svg
          className="w-12 h-12 text-green-600"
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
      ),
      bgColor: "bg-gradient-to-br from-green-50 to-green-100",
      borderColor: "border-green-200",
      hoverColor: "hover:from-green-100 hover:to-green-200",
    },
    {
      title: "Raffle",
      description: "Enter to win prizes in our exciting raffle contest",
      href: "https://raffle-ai.vercel.app/",
      icon: (
        <svg
          className="w-12 h-12 text-purple-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
          />
        </svg>
      ),
      bgColor: "bg-gradient-to-br from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      hoverColor: "hover:from-purple-100 hover:to-purple-200",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <div className="w-50 h-50 rounded-full mx-auto mb-4 bg-blue-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
              <img
                src="/backdrop.jpg"
                alt="OJ Logo"
                width={50}
                height={50}
                className="object-cover w-full h-full"
                draggable={false}
              />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              OJ Annual Party
            </h1>
            <p className="text-gray-600 text-lg">Choose your adventure below</p>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Link
              key={index}
              href={card.href}
              className={`group block p-8 rounded-xl border-2 ${card.bgColor} ${card.borderColor} ${card.hoverColor} transition-all duration-300 hover:shadow-lg hover:scale-105`}
            >
              <div className="text-center">
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center bg-white shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                >
                  {card.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors">
                  {card.description}
                </p>
                <div className="mt-6">
                  <div className="inline-flex items-center px-4 py-2 bg-white rounded-lg text-gray-700 font-medium group-hover:bg-gray-50 transition-colors">
                    Get Started
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
