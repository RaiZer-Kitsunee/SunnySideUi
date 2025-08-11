export default function NavBar() {
  return (
    <div className="fixed w-full flex justify-between items-center px-8 py-7 z-10">
      <h2 className="text-white text-2xl font-extrabold">sunnyside</h2>
      <ul className="flex items-center gap-9 font-bold text-white text-[0.9rem]">
        <li>About</li>
        <li>Services</li>
        <li>Projects</li>
        <li>
          <button className="py-3 px-4 text-[0.8rem] font-light tracking-wider bg-white text-black uppercase rounded-full">
            contract
          </button>
        </li>
      </ul>
    </div>
  );
}
