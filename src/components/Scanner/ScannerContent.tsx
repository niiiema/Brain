"use client";

import { useState } from "react";

import { equipment } from "@/data/equipment";

import EquipmentTabs from "./EquipmentDetails/EquipmentTabs";
import EquipmentOverview from "./EquipmentDetails/EquipmentOverview";
import EquipmentSpecs from "./EquipmentDetails/EquipmentSpecs";
import EquipmentPrinciple from "./EquipmentDetails/EquipmentPrinciple";
import EquipmentComponents from "./EquipmentDetails/EquipmentComponents";
import EquipmentDocs from "./EquipmentDetails/EquipmentDocs";
import EquipmentMaintenance from "./EquipmentDetails/EquipmentMaintenance";
import EquipmentHistory from "./EquipmentDetails/EquipmentHistory";
import EquipmentErrorCodes from "./EquipmentDetails/EquipmentErrorCodes";
import EquipmentAI from "./EquipmentDetails/EquipmentAI";

type Props = {
  selectedScanner: string;
};

export default function ScannerContent({
  selectedScanner,
}: Props) {
  const [selectedTab, setSelectedTab] = useState("Vue générale");

  const scanner =
    equipment[selectedScanner as keyof typeof equipment];

  return (
    <div className="flex-1 p-10 overflow-y-auto">
      {/* Header */}

      <div className="mb-8">
        <h1 className="text-5xl font-bold text-gray-900">
          {scanner.name}
        </h1>

        <p className="text-pink-600 text-xl font-semibold mt-2">
          {scanner.manufacturer}
        </p>

        <p className="text-gray-500 mt-2 text-lg">
          {scanner.type}
        </p>
      </div>

      {/* Onglets */}

      <EquipmentTabs
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />

      {/* Contenu */}

      <div className="mt-8">
        {selectedTab === "Vue générale" && (
          <EquipmentOverview scanner={scanner} />
        )}

        {selectedTab === "Caractéristiques" && (
          <EquipmentSpecs scanner={scanner} />
        )}

        {selectedTab === "Principe de fonctionnement" && (
          <EquipmentPrinciple />
        )}

        {selectedTab === "Composants" && (
          <EquipmentComponents />
        )}

        {selectedTab === "Documentation" && (
          <EquipmentDocs />
        )}

        {selectedTab === "Maintenance" && (
          <EquipmentMaintenance />
        )}

        {selectedTab === "Historique" && (
          <EquipmentHistory />
        )}

        {selectedTab === "Codes d'erreur" && (
          <EquipmentErrorCodes />
        )}

        {selectedTab === "Assistant IA" && (
          <EquipmentAI />
        )}
      </div>
    </div>
  );
}