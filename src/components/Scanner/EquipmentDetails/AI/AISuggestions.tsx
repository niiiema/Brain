import { suggestions } from "@/data/aiPrompts";

type Props = {

  onSelect:(text:string)=>void;

};

export default function AISuggestions({

  onSelect,

}:Props){

  return(

    <div className="flex flex-wrap gap-3 mb-6">

      {suggestions.map((item)=>(

        <button

          key={item}

          onClick={()=>onSelect(item)}

          className="px-4 py-2 rounded-xl bg-pink-100 hover:bg-pink-200"

        >

          {item}

        </button>

      ))}

    </div>

  );

}