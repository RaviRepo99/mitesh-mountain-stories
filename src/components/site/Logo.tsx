import logo from "@/assets/mitesh-logo.png";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logo}
      alt="MITESH"
      className={className ?? "h-auto w-44 sm:w-48"}
    />
  );
}
