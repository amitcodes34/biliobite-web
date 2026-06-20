import { cn } from "@/lib/utils";

export default function Container({ children, className }) {
  return (
    <div className={cn("max-w-[1440px] w-full mx-auto px-6 md:px-16 lg:px-20", className)}>
      {children}
    </div>
  );
}
