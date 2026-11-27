import React from "react";

function Logo({ width = "100px" }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none" style={{ minWidth: width }}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="8" fill="#1e3a8a" /> {/* Dark Blue Workspace Block */}
        <path
          d="M9 25.5L12.5 24.5L26 11C26.55 10.45 26.55 9.55 26 9L25 8C24.45 7.45 23.55 7.45 23 8L9.5 21.5L8.5 25C8.4 25.35 8.65 25.6 9 25.5Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        /> {/* Quill Pen Stroke */}
        <path
          d="M21 8.5L24 11.5"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        /> {/* Quill Tip Detail */}
      </svg>
      <span className="text-xl font-bold tracking-tight text-slate-900">
        MyDraft<span className="text-blue-800 font-medium">Space</span>
      </span>
    </div>
  );
}

export default Logo;