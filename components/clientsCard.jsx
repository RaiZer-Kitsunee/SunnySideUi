import Image from "next/image";

export default function ClientsCard({ ImageUrl, description, name, jop }) {
  return (
    <div className="flex flex-col flex-1/3 p-5 gap-12">
      <div className="flex justify-center items-center">
        <Image
          className="rounded-full"
          src={`/${ImageUrl}`}
          width={80}
          height={100}
        />
      </div>
      <p className="text-[#5a5c5f] text-[0.9rem] opacity-80 font-bold text-center leading-7 px-6">
        {description}
      </p>
      <div className="flex flex-col gap-3">
        <h5 className="text-center text-[1.1rem] font-bold text-black">
          {name}
        </h5>
        <h6 className="text-center text-[#acacab] font-bold text-[0.9rem]">{jop}</h6>
      </div>
    </div>
  );
}
