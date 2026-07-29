export default function EquipmentPrinciple() {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

      <h2 className="text-3xl font-bold mb-8">
        Principe de fonctionnement
      </h2>

      <div className="space-y-6">

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">① Tube RX</h3>
          <p>Produit les rayons X.</p>
        </div>

        <div className="text-center text-3xl">↓</div>

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">② Patient</h3>
          <p>Les rayons X traversent le patient.</p>
        </div>

        <div className="text-center text-3xl">↓</div>

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">③ Détecteur</h3>
          <p>Convertit les rayons X en signaux numériques.</p>
        </div>

        <div className="text-center text-3xl">↓</div>

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">④ Acquisition</h3>
          <p>Les données sont collectées pendant la rotation.</p>
        </div>

        <div className="text-center text-3xl">↓</div>

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">⑤ Reconstruction</h3>
          <p>Le calculateur reconstruit les images.</p>
        </div>

        <div className="text-center text-3xl">↓</div>

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">⑥ Images DICOM</h3>
          <p>Les images sont générées au format DICOM.</p>
        </div>

        <div className="text-center text-3xl">↓</div>

        <div className="bg-pink-50 p-5 rounded-xl">
          <h3 className="font-bold text-pink-600">⑦ PACS</h3>
          <p>Les images sont envoyées au PACS.</p>
        </div>

      </div>

    </div>
  );
}