import React from "react";

// The zero-API creative engine is self-contained at public/brand-studio/index.html.
// Hosting it inside the React shell keeps the project extensible without adding API costs.
export default function BrandStudio() {
  return (
    <main aria-label="Nilrac Brand Studio">
      <iframe
        title="Nilrac Brand Studio — campaign builder"
        src={`${import.meta.env.BASE_URL}brand-studio/index.html`}
        allow="clipboard-write"
      />
    </main>
  );
}
