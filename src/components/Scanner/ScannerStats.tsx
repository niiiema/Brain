import { scanners } from "@/data/scanners";

export default function ScannerStats() {
  const total = scanners.length;

  const operational = scanners.filter(
    (scanner) => scanner.status === "Operational"
  ).length;

  const maintenance = scanners.filter(
    (scanner) => scanner.status === "Maintenance"
  ).length;

  const maxSlices = Math.max(
    ...scanners.map((scanner) => scanner.slices)
  );

  const stats = [
    {
      title: "Scanners",
      value: total,
    },
    {
      title: "Fonctionnels",
      value: operational,
    },
    {
      title: "Maintenance",
      value: maintenance,
    },
    {
      title: "Max coupes",
      value: maxSlices,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-6 mb-10">

      {stats.map((stat) => (

        <div
          key={stat.title}
          className="bg-white rounded-3xl shadow-lg p-6 border border-pink-100"
        >

          <h3 className="text-gray-500 text-sm">
            {stat.title}
          </h3>

          <p className="text-5xl font-bold text-pink-600 mt-4">
            {stat.value}
          </p>

        </div>

      ))}

    </div>
  );
}