import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full flex justify-center  bg-[#90d4c5]">
      <div className="flex flex-col items-center p-10 gap-17">
        <div className="flex flex-col items-center gap-7">
          <h3 className="text-2xl text-[#2f7666] font-extrabold cursor-pointer hover:text-[#142e28]">
            sunnyside
          </h3>

          <ul className="flex text-[#4e9283] font-bold gap-15">
            <li className="cursor-pointer hover:text-[#142e28]">About</li>
            <li className="cursor-pointer hover:text-[#142e28]">Services</li>
            <li className="cursor-pointer hover:text-[#142e28]">Projects</li>
          </ul>
        </div>

        <ul className="flex gap-7 ">
          <li className="cursor-pointer">
            <Image src={"/icon-facebook.svg"} width={20} height={100} />
          </li>
          <li className="cursor-pointer">
            <Image src={"/icon-instagram.svg"} width={20} height={100} />
          </li>
          <li className="cursor-pointer">
            <Image src={"/icon-twitter.svg"} width={20} height={100} />
          </li>
          <li className="cursor-pointer">
            <Image src={"/icon-pinterest.svg"} width={20} height={100} />
          </li>
        </ul>
      </div>
    </footer>
  );
}
