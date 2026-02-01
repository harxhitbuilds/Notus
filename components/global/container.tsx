import { cn } from "@/lib/utils";

export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-7xl border-x border-neutral-200 dark:border-neutral-800",
        className,
      )}
    >
      {children}
    </div>
  );
}
