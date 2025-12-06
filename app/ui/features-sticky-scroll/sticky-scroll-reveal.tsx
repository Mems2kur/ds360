"use client";

import React from "react";
import { StickyScroll } from "./sticky-scroll";
import { content } from "../content";
import Link from "next/link";

export function StickyScrollRevealDemo() {
  return (
    <div id="founders" className="w-full py-4">
      {/* 🔹 StickyScroll Section */}
      <StickyScroll content={content} />
      {/* 🔹 Try Demo Section */}
      <div className="mt-5 mb-20 text-center px-6">
        <Link
          href="/ai-features"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg shadow-blue-600/20 transition-all duration-300 hover:scale-105"
        >
          Try Demo
        </Link>
      </div>
    </div>
  );
}
