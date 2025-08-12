import Footer from "@/components/footer";
import NavBar from "@/components/navbar";
import ClientPart from "@/components/Parts/clientPart";
import DecorationPart from "@/components/Parts/decorationPart";
import FruitPart from "@/components/Parts/fruitPart";
import LandingPage from "@/components/Parts/landingPage";

export default function Home() {
  return (
    // main thing
    <div className="w-screen h-screen bg-white overflow-x-hidden relative">
      {/* navbar */}
      <NavBar />
      <LandingPage />
      <FruitPart />
      <ClientPart />
      <DecorationPart />
      <Footer />
    </div>
  );
}
