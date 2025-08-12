export default function NavBar() {
  return (
    <div className="absolute w-full flex justify-between items-center px-8 py-7 z-10">
      <h2 className="text-white text-2xl font-extrabold cursor-pointer hover:text-[#fdc400]">
        sunnyside
      </h2>
      <ul className="flex items-center gap-9 font-bold text-white text-[0.9rem]">
        <li className="cursor-pointer hover:text-[#fdc400]">About</li>
        <li className="cursor-pointer hover:text-[#fdc400]">Services</li>
        <li className="cursor-pointer hover:text-[#fdc400]">Projects</li>
        <li>
          <button className="py-3 px-5 text-[0.8rem] font-bold tracking-wider bg-white text-black uppercase rounded-full cursor-pointer hover:bg-[#6eceff] hover:text-white">
            contact
          </button>
        </li>
      </ul>
    </div>
  );
}
