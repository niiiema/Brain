type Props = {
  selectedScanner: string;
  setSelectedScanner: (scanner: string) => void;
};

export default function ScannerSidebar({
  selectedScanner,
  setSelectedScanner,
}: Props) {

  return (

    <div className="w-72 bg-white border-r border-pink-100 p-6">

      <h2 className="text-2xl font-bold mb-6">
        Scanners
      </h2>

      <div className="space-y-4">

        <button
          onClick={() => setSelectedScanner("go-top")}
          className={`w-full text-left p-4 rounded-2xl transition ${
            selectedScanner === "go-top"
              ? "bg-pink-100"
              : "hover:bg-pink-50"
          }`}
        >
          Siemens SOMATOM GO.Top
        </button>

        <button
          onClick={() => setSelectedScanner("go-up")}
          className={`w-full text-left p-4 rounded-2xl transition ${
            selectedScanner === "go-up"
              ? "bg-pink-100"
              : "hover:bg-pink-50"
          }`}
        >
          Siemens SOMATOM GO.Up
        </button>

        <button
          onClick={() => setSelectedScanner("loop-x")}
          className={`w-full text-left p-4 rounded-2xl transition ${
            selectedScanner === "loop-x"
              ? "bg-pink-100"
              : "hover:bg-pink-50"
          }`}
        >
          Brainlab Loop-X
        </button>

      </div>

    </div>

  );

}