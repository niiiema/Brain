"use client";

import ComponentCard from "./ComponentCard";

type Props = {
  setSelectedComponent: (component: string) => void;
};

export default function ComponentGrid({
  setSelectedComponent,
}: Props) {

  const components = [

    {
      id: "tube",
      name: "Tube RX",
      icon: "☢️",
    },

    {
      id: "detector",
      name: "Détecteur",
      icon: "📡",
    },

    {
      id: "generator",
      name: "Générateur",
      icon: "⚡",
    },

    {
      id: "gantry",
      name: "Gantry",
      icon: "⭕",
    },

    {
      id: "table",
      name: "Table Patient",
      icon: "🛏️",
    },

    {
      id: "console",
      name: "Console",
      icon: "💻",
    },

  ];

  return (

    <div className="grid grid-cols-2 gap-5">

      {components.map((component) => (

        <ComponentCard
          key={component.id}
          title={component.name}
          icon={component.icon}
          onClick={() => setSelectedComponent(component.id)}
        />

      ))}

    </div>

  );

}