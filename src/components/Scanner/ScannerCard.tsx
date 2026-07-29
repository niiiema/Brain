import Link from "next/link";
type ScannerCardProps = {
  name: string;
  location: string;
  slices: number;
  manufacturer: string;
  software: string;
  status: string;
};

export default function ScannerCard({
  name,
  location,
  slices,
  manufacturer,
  software,
  status,
}: ScannerCardProps) {
  const statusColor =
    status === "Operational"
      ? "bg-green-500"
      : status === "Maintenance"
      ? "bg-yellow-400"
      : "bg-red-500";

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-6 hover:shadow-xl transition">

      <div className="flex items-center gap-3 mb-4">
        <div className={`w-4 h-4 rounded-full ${statusColor}`}></div>

        <h2 className="text-2xl font-bold">
          {name}
        </h2>
      </div>

      <p className="text-gray-600 mb-2">
        📍 {location}
      </p>

      <p className="text-gray-600 mb-2">
        🖥 {slices} coupes
      </p>

      <p className="text-gray-600 mb-2">
        🏭 {manufacturer}
      </p>

      <p className="text-gray-600">
        💻 {software}
      </p>

      <Link
  href="/scanner/go-top"
  className="mt-6 inline-block text-pink-600 font-semibold hover:underline"
>
  Voir les détails →
</Link>

    </div>
  );
}