import Link from "next/link";

import { heroConfig } from "@/config/home";

import Container from "../global/container";
import { CircleWithArrow, GartnerLogo, Star } from "../svgs";
import { Button } from "../ui/button";

export default function Hero() {
  return (
    <Container className="flex flex-col items-center gap-6 py-24">
      <p className="text-display text-xs">{heroConfig.topBadge}</p>
      <h1 className="max-w-2xl text-center text-6xl tracking-tighter">
        {heroConfig.hero.replace(/(\w+)$/, "")}
        <span className="text-display">
          {heroConfig.hero.match(/(\w+)$/)?.[0]}
        </span>
      </h1>
      <p className="text-sx text-foreground max-w-lg text-center">
        {heroConfig.para}
      </p>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-8">
          {heroConfig.buttons.map((item, index) => (
            <Button
              key={index}
              variant={
                item.type as
                  | "secondary"
                  | "default"
                  | "link"
                  | "destructive"
                  | "outline"
                  | "ghost"
                  | undefined
              }
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-8">
        <div className="border-foreground flex items-center gap-2 border-r py-1 pr-4">
          <CircleWithArrow />
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-muted-foreground text-sm">{heroConfig.gartner}</p>
          <GartnerLogo />
        </div>
      </div>
    </Container>
  );
}
