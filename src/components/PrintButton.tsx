"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button className="button button-primary print-button" onClick={() => window.print()} type="button">
      Print / Save as PDF <Printer size={16} aria-hidden="true" />
    </button>
  );
}
