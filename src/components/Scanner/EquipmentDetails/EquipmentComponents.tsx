"use client";

import { useState } from "react";

import ComponentGrid from "./Components/ComponentGrid";
import ComponentDetails from "./Components/ComponentDetails";

export default function EquipmentComponents() {

  const [selectedComponent, setSelectedComponent] =
    useState("tube");

  return (

    <div className="grid grid-cols-2 gap-8">

      <div>

        <h2 className="text-3xl font-bold mb-6">
          Composants du GO.Top
        </h2>

        <ComponentGrid
          setSelectedComponent={setSelectedComponent}
        />

      </div>

      <div>

        <ComponentDetails
          selectedComponent={selectedComponent}
        />

      </div>

    </div>

  );

}