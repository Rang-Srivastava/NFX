import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 214.25 213.68"
      className={cn("h-8 w-8 text-foreground", className)}
      fill="currentColor"
    >
      <path d="M45.07 0h-25L79.9 35.53 107.15 60.11l27.25-24.58L169.19 0h-41.92l-20.14 18.13L87 0H45.07zM0 110.15l20.04-49.9L79.9 35.53 107.15 60.11v70.02l-27.48-27.48-34.58 14.58L0 110.15zm214.25 0l-45.07-7.11-34.58-14.58-27.48 27.48V60.11l27.25-24.58 59.83 24.73L194.21 159.94l20.04-49.79zM107.15 130.13l-27.48 0-34.58 14.58L20.04 159.94l25.03 53.74h124.12l25.03-53.74-25.03-15.23-34.58-14.58-27.48 0z" />
    </svg>
  );
}
