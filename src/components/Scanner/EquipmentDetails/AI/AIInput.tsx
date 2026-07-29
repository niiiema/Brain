type Props = {

  value: string;

  setValue: (value: string) => void;

  onSend: () => void;

};

export default function AIInput({

  value,

  setValue,

  onSend,

}: Props) {

  return (

    <div className="flex gap-3">

      <input

        value={value}

        onChange={(e)=>setValue(e.target.value)}

        placeholder="Posez votre question..."

        className="flex-1 border rounded-xl p-4"

      />

      <button

        onClick={onSend}

        className="bg-pink-600 text-white px-8 rounded-xl"

      >

        Envoyer

      </button>

    </div>

  );

}