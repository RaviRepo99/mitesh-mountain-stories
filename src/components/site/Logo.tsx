import logo from "@/assets/mitesh-logo.png";

export function Logo({
  className,
  src,
  alt = "MITESH",
}: {
  className?: string;
  src?: string;
  alt?: string;
}) {
  return <img src={src || logo} alt={alt} className={className ?? "h-auto w-44 sm:w-48"} />;
}
