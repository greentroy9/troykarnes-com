import Image from "next/image";

// A full-bleed photo band that dissolves into the background at both edges.
export default function Strip({ src, alt, position = "center center", width, height }) {
  return (
    <div className="strip">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="100vw"
        style={{ objectPosition: position }}
      />
      <div className="sc"></div>
    </div>
  );
}
