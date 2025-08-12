import Image from "next/image";

export default function DecorationPart() {
  return (
    <div className="w-full  flex">
      <Image
        className="flex-1/4"
        src={"/desktop/image-gallery-milkbottles.jpg"}
        width={100}
        height={100}
      />
      <Image
        className="flex-1/4"
        src={"/desktop/image-gallery-orange.jpg"}
        width={100}
        height={100}
      />
      <Image
        className="flex-1/4"
        src={"/desktop/image-gallery-cone.jpg"}
        width={100}
        height={100}
      />
      <Image
        className="flex-1/4"
        src={"/desktop/image-gallery-sugarcubes.jpg"}
        width={100}
        height={100}
      />
    </div>
  );
}
