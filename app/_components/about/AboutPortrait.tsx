import Image from "next/image";

export default function AboutPortrait() {
  return (
    <div className="sm:size-116 mask-[url('/images/about/picture-shape.svg')]">
      <Image
        src="/images/about/portrait.jpg"
        alt="Image of Helene Syre"
        className="w-full h-auto"
        loading="eager"
        width={452}
        height={452}
      />
    </div>
  );
}
