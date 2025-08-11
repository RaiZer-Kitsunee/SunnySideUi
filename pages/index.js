import NavBar from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    // main thing
    <div className="w-screen h-screen bg-white">
      {/* navbar */}
      <NavBar />
      <section className="w-screen h-screen bg-[#3dbeff] relative">
        <Image src={"/desktop/image-header.jpg"} width={10000} height={100} />
        <div className="absolute w-full top-50 flex flex-col justify-center items-center gap-15">
          <h1 className="uppercase text-6xl text-white font-extrabold tracking-widest">
            We are creatives
          </h1>
          <Image src={"/icon-arrow-down.svg"} width={30} height={100} />
        </div>
      </section>
      <section className="w-screen">
        <div className="flex">
          {/* left part */}
          <div className="flex justify-center items-center bg-white flex-1/2">
            <div className="flex flex-col px-21 gap-5">
              <h3 className="text-3xl pr-40 text-[#29323f] font-extrabold">
                Transform your brand
              </h3>
              <p className="text-[#797785] font-semibold">
                We are a full-service creative agency specializing in helping
                brands grow fast. Engage your clients through compelling visuals
                that do most of the marketing for you.
              </p>
              <div className="relative flex flex-col justify-center items-center w-30">
                <h5 className="uppercase text-[0.9rem] font-extrabold text-[#29323f] z-10">
                  Learn More
                </h5>
                <div className="absolute bottom-0 bg-yellow-100 w-full h-2"></div>
              </div>
            </div>
          </div>
          {/* right side */}
          <div className="flex-1/2">
            <Image
              src={"/desktop/image-transform.jpg"}
              width={1000}
              height={100}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
