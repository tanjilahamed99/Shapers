import Image from "next/image";

export function Logo({ className = "h-6 md:h-9 lg:h-11" }: { className?: string }) {
  return (
    <Image
      src="/logo2.png"
      alt="Shapers"
      width={435}
      height={109}
      priority
      className={`w-auto ${className}`}
    />
  );
}
