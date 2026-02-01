import Image from "next/image";

import { dashboardConfig } from "@/config/home";

import Container from "../global/container";

export default function Dashboard() {
  return (
    <Container className="flex items-center justify-center bg-neutral-200 py-6 dark:bg-neutral-800">
      <Image
        src={dashboardConfig.image.src}
        alt={dashboardConfig.image.alt}
        width={dashboardConfig.image.width}
        height={dashboardConfig.image.height}
      />
    </Container>
  );
}
