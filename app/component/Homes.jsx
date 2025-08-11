"use client"
import { useEffect, useRef } from "react";

export default function Homes() {
  const audioRef = useRef(null);

  useEffect(() => {
    // Try to play audio when component mounts
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch((error) => {
          console.log("Autoplay failed:", error);
        });
      }
    };

    // Play after user interaction if autoplay is blocked
    window.addEventListener("click", playAudio);

    return () => {
      window.removeEventListener("click", playAudio);
    };
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center p-6"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1nfGVufDB8fDB8fHww')",
      }}
    >
      {/* Background Song (autoplay with user interaction fallback) */}
      <audio ref={audioRef} src="/audio/landing-song.mp3" loop />

      {/* Overlay (optional dark overlay for readability) */}
      <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>

      {/* Content */}
      <div className="z-10 text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to My Website
        </h1>

        <p className="text-lg text-gray-200 mb-6">
          A beautiful landing page with music and a stunning background ✨
        </p>

        <img
          src="https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1nfGVufDB8fDB8fHww"
          alt="Homepage"
          className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 mx-auto"
        />

        <button className="mt-6 px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>
    </div>
  );
}
