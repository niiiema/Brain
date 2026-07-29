type Props = {

  role: "user" | "assistant";

  content: string;

};

export default function AIMessage({

  role,

  content,

}: Props) {

  return (

    <div
      className={`flex ${
        role === "user"
          ? "justify-end"
          : "justify-start"
      }`}
    >

      <div
        className={`max-w-xl rounded-2xl p-4 ${
          role === "assistant"
            ? "bg-white border border-pink-100"
            : "bg-pink-600 text-white"
        }`}
      >

        {content}

      </div>

    </div>

  );

}