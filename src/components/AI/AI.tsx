type CardProps = {
  title: string;
  value: string;
};

export default function Card({ title, value }: CardProps) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "15px",
        padding: "20px",
        width: "230px",
        boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>

      <h1>{value}</h1>
    </div>
  );
}