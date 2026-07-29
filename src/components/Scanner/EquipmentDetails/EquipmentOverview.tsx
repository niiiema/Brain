type Props = {
  scanner: any;
};

export default function EquipmentOverview({
  scanner,
}: Props) {
  return (

    <div className="bg-white rounded-3xl shadow-lg border border-pink-100 p-8">

      <h2 className="text-3xl font-bold mb-6">
        Vue générale
      </h2>

      <div className="grid grid-cols-2 gap-6">

        <div>

          <p><strong>Fabricant :</strong> {scanner.manufacturer}</p>

          <p><strong>Type :</strong> {scanner.type}</p>

          <p><strong>Nombre de coupes :</strong> {scanner.slices}</p>

        </div>

        <div>

          <p><strong>Localisation :</strong> {scanner.location}</p>

          <p><strong>Version :</strong> {scanner.version}</p>

          <p><strong>Installation :</strong> {scanner.installation}</p>

        </div>

      </div>

    </div>

  );
}