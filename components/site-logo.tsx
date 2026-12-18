import Image from "next/image";
import Link from "next/link";

export function SiteLogo() {
  return (
    <Link href="/" aria-label="Owbird home" className="inline-flex shrink-0 items-center">
      <Image
        src="/owbird-logo.webp"
        alt=""
        width={320}
        height={241}
        unoptimized
        loading="eager"
        className="h-11 w-auto mix-blend-screen invert sm:h-12"
      />
    </Link>
  );
}
