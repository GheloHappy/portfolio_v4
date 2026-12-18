import { useState } from "react";
import Image from "next/image";

export default function ProjectCover({ src, title, number }: {
  src: string | null;
  title: string;
  number: number;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative grid h-48 place-items-center bg-linear-to-br from-primary/15 to-background">
      {src && !failed ? (
        <Image src={src} alt={title} fill unoptimized className="object-cover" onError={() => setFailed(true)} />
      ) : (
        <span className="font-serif text-5xl italic text-primary">
          № {String(number).padStart(2, "0")}
        </span>
      )}
    </div>
  );
}
