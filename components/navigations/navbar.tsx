import Link from "next/link";

import { Button } from "@/components/ui/button";
import { navbarConfig } from "@/config/navbar";

import Logo from "../svgs/logo";
import ModeToggle from "../theme/mode-toggle";

export default function Navbar() {
  return (
    <nav className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-6">
      <div className="flex items-center gap-2 text-2xl">
        <Logo />
        <h1>Notus</h1>
      </div>
      <div className="space-x-12">
        {navbarConfig.navItems.map((item, index) => (
          <Link key={index} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <ModeToggle />
        <Link href={navbarConfig.button.href}>
          <Button className="bg-foreground text-background rounded-lg px-4 py-4">
            {navbarConfig.button.label}
          </Button>
        </Link>
      </div>
    </nav>
  );
}
