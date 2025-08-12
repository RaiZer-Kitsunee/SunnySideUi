import Image from "next/image";

export default function TwoSides({ imageLeft }) {
  return (
    <>
      {imageLeft == false ? (
        <>
          <div className="flex">
            {/* left part */}
            <div className="flex justify-center items-center bg-white flex-1/2">
              <div className="flex flex-col pl-27 pr-28 gap-7">
                <h3 className="text-3xl pr-30 text-[#29323f] font-extrabold">
                  Transform your brand
                </h3>

                <p className="text-[#797785] text-[0.9rem] font-semibold">
                  We are a full-service creative agency specializing in helping
                  brands grow fast. Engage your clients through compelling
                  visuals that do most of the marketing for you.
                </p>

                <div className="group relative flex flex-col justify-center items-center w-30 cursor-pointer">
                  <h5 className="uppercase text-[0.9rem] font-extrabold text-[#29323f] z-10">
                    Learn More
                  </h5>

                  <div className="absolute bottom-0 bg-yellow-100 w-full h-2 rounded-full group-hover:bg-yellow-500"></div>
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
        </>
      ) : (
        <>
          <div className="flex">
            {/* left part */}
            <div className="flex-1/2">
              <Image
                src={"/desktop/image-stand-out.jpg"}
                width={1000}
                height={100}
              />
            </div>

            {/* right side */}
            <div className="flex justify-center items-center bg-white flex-1/2">
              <div className="flex flex-col pl-27 pr-28 gap-7">
                <h3 className="text-3xl pr-10 text-[#29323f] font-extrabold">
                  Stand out to the right audience
                </h3>

                <p className="text-[#797785] text-[0.9rem] font-semibold">
                  Using a collaborative formula of designers, researchers,
                  photographers, videographers, and copywriters, we'll build and
                  extend your brand in digital places.
                </p>

                <div className="group relative flex flex-col justify-center items-center w-30 cursor-pointer">
                  <h5 className="uppercase text-[0.9rem] font-extrabold text-[#29323f] z-10">
                    Learn More
                  </h5>

                  <div className="absolute bottom-0 bg-red-100 w-full h-2 rounded-full group-hover:bg-red-500"></div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
