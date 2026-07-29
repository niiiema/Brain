import { documents } from "@/data/documents";

export default function EquipmentDocs() {
  return (

    <div className="space-y-6">

      <h1 className="text-4xl font-bold mb-8">
        📚 Documentation
      </h1>

      {documents.map((doc) => (

        <div
          key={doc.id}
          className="bg-white rounded-3xl shadow-lg border border-pink-100 p-6"
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-2xl font-bold">
                {doc.title}
              </h2>

              <p className="text-gray-500 mt-2">
                {doc.description}
              </p>

            </div>

            <div className="flex gap-3">

              <button className="px-5 py-2 rounded-xl bg-pink-600 text-white">
                Ouvrir
              </button>

              <button className="px-5 py-2 rounded-xl border border-pink-200">
                Télécharger
              </button>

            </div>

          </div>

        </div>

      ))}

    </div>

  );
}