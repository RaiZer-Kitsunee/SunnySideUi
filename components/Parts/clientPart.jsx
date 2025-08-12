import ClientsCard from "../clientsCard";

export default function ClientPart() {
  return (
    <section className="h-screen w-screen bg-white flex flex-col justify-center items-center">
      <div className="flex flex-col p-10 gap-12">
        <h3 className="text-center font-extrabold uppercase tracking-[7px] text-xl text-[#a8a6a5]">
          Clients Testimonials
        </h3>

        <div className="flex">
          <ClientsCard
            ImageUrl={"image-emily.jpg"}
            description={
              "We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit."
            }
            name={"Emily R."}
            jop={"Marketing Director"}
          />
          <ClientsCard
            ImageUrl={"image-thomas.jpg"}
            description={
              "Sunnyside's enthusiasm coupled with their keen interest in our brand's success made it a satisfying and enjoyable experience."
            }
            name={"Thomas S."}
            jop={"Chief Operating Officer"}
          />
          <ClientsCard
            ImageUrl={"image-jennie.jpg"}
            description={
              "Incredible end result! Our sales increased over 400% when we worked with Sunnyside. Highly recommended!"
            }
            name={"Jennie F."}
            jop={"Business Owner"}
          />
        </div>
      </div>
    </section>
  );
}
