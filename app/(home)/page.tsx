import Dashboard from "@/components/home/dashboard";
import { Separator } from "@/components/ui/separator";

import Hero from "../../components/home/hero";

export default function Home() {
  return (
    <>
      <Hero />
      <Separator className="h-px bg-neutral-200 dark:bg-neutral-800" />
      <Dashboard />
    </>
  );
}
