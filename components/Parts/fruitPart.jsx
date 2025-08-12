import TwoSides from "@/components/twosides";
import FruitCard from "@/components/friutCard";

export default function FruitPart() {
  return (
    <section className="w-screen ">
      <TwoSides imageLeft={false} />
      <TwoSides imageLeft={true} />
      <div className="flex">
        <FruitCard
          imageUrl={"image-graphic-design.jpg"}
          title={"Graphic Design"}
          description={
            "Great design makes you memorable. We deliver artwork that underscores your brand message and captures potential clients' attention"
          }
          color={"#22564a"}
        />
        <FruitCard
          imageUrl={"image-photography.jpg"}
          title={"Photography"}
          description={
            "Increase your credibility by getting the most stunning, high-quality photos that improve your business image."
          }
          color={"#225165"}
        />
      </div>
    </section>
  );
}
