"use client";

import React from "react";

interface LoadingOverlayProps {
  show?: boolean;
  text?: string;
}

export default function LoadingOverlay({
  show = true,
  text = "Loading...",
}: LoadingOverlayProps) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mx-auto mb-4"></div>
        <p className="text-white text-lg">{text}</p>
      </div>
    </div>
  );
}
