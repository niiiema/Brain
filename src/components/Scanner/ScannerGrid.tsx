import ScannerCard from "./ScannerCard";

export default function ScannerGrid() {
  return (
    <div className="grid grid-cols-2 gap-8">

      <ScannerCard
        name="Siemens SOMATOM GO.Top"
        location="Radiologie"
        slices={128}
        manufacturer="Siemens Healthineers"
        software="VA50"
        status="Operational"
      />

    </div>
  );
}