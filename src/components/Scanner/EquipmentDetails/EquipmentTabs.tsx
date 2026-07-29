type Props = {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
};

export default function EquipmentTabs({
  selectedTab,
  setSelectedTab,
}: Props) {
  const tabs = [
    "Vue générale",
    "Caractéristiques",
    "Principe de fonctionnement",
    "Composants",
    "Documentation",
    "Maintenance",
    "Historique",
    "Codes d'erreur",
    "Assistant IA",
  ];

  return (
    <div className="flex flex-wrap gap-3 mt-8 mb-8">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setSelectedTab(tab)}
          className={`px-5 py-3 rounded-xl transition font-medium ${
            selectedTab === tab
              ? "bg-pink-600 text-white shadow-md"
              : "bg-white border border-pink-100 hover:bg-pink-50"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}