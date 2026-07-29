"use client";

import { useState } from "react";

import ScannerSidebar from "./ScannerSidebar";
import ScannerContent from "./ScannerContent";

export default function ScannerLayout() {

  const [selectedScanner, setSelectedScanner] = useState("go-top");

  return (

    <div className="flex h-full bg-gray-50 rounded-3xl overflow-hidden">

      <ScannerSidebar
        selectedScanner={selectedScanner}
        setSelectedScanner={setSelectedScanner}
      />

      <ScannerContent
        selectedScanner={selectedScanner}
      />

    </div>

  );

}