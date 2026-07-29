import AIMessage from "./AIMessage";

type Message={

  role:"user"|"assistant";

  content:string;

};

type Props={

  messages:Message[];

};

export default function AIChat({

  messages,

}:Props){

  return(

    <div className="space-y-5 h-[500px] overflow-y-auto mb-6">

      {messages.map((message,index)=>(

        <AIMessage

          key={index}

          role={message.role}

          content={message.content}

        />

      ))}

    </div>

  );

}