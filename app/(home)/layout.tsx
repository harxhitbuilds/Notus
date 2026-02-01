import { Separator } from "@/components/ui/separator";

import Navbar from "../../components/navigations/navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <Separator className="h-px bg-neutral-200 dark:bg-neutral-800" />
      {children}
    </div>
  );
}
