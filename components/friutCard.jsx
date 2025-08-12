import Image from "next/image";

export default function FruitCard({ imageUrl, title, description, color }) {
  return (
    <div className="w-screen flex-1/2 relative">
      <Image src={`/desktop/${imageUrl}`} width={1000} height={100} />
      <div className="absolute px-35 flex flex-col justify-end items-center bottom-15 z-10 gap-6">
        <h3
          style={{
            color: color,
          }}
          className={`text-2xl font-extrabold`}
        >
          {title}
        </h3>
        <p
          style={{
            color: color,
          }}
          className={`text-[0.9rem] opacity-80 font-bold text-center `}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
