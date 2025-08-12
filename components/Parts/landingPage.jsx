import Image from "next/image";

export default function LandingPage() {
  return (
    <section className="w-screen h-screen bg-[#3dbeff] relative">
      <Image
        className="absolute bottom-0"
        src={"/desktop/image-header.jpg"}
        width={10000}
        height={100}
      />
      <div className="absolute w-full top-60 flex flex-col justify-center items-center gap-15">
        <h1 className="uppercase text-6xl text-white font-extrabold tracking-widest">
          We are creatives
        </h1>
        <Image src={"/icon-arrow-down.svg"} width={30} height={100} />
      </div>
    </section>
  );
}
