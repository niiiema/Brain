type Props = {
  scanner: any;
};

export default function EquipmentSpecs({ scanner }: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

      <h2 className="text-3xl font-bold mb-8">
        Caractéristiques techniques
      </h2>

      <table className="w-full border-collapse">

        <tbody>

          <tr className="border-b">
            <td className="py-4 font-semibold">Fabricant</td>
            <td>{scanner.manufacturer}</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Modèle</td>
            <td>{scanner.name}</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Type</td>
            <td>{scanner.type}</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Nombre de coupes</td>
            <td>{scanner.slices}</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Technologie</td>
            <td>CT hélicoïdal (Spiral CT)</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Tube RX</td>
            <td>STRATON MX Sigma</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Détecteur</td>
            <td>Stellar Detector</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Générateur</td>
            <td>80 kW</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Temps de rotation</td>
            <td>0,33 s</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Tension tube</td>
            <td>70–140 kV</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Courant tube</td>
            <td>Jusqu'à 666 mA</td>
          </tr>

          <tr className="border-b">
            <td className="py-4 font-semibold">Ouverture du gantry</td>
            <td>78 cm</td>
          </tr>

          <tr>
            <td className="py-4 font-semibold">Export</td>
            <td>DICOM</td>
          </tr>

        </tbody>

      </table>

    </div>
  );
}