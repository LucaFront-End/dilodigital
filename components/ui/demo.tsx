"use client";

import { WorksWheel, type WorksWheelItem } from "./works-wheel";

import { FEATURED_PROJECTS } from "../../src/data/projects.js";

const WORKS: WorksWheelItem[] = FEATURED_PROJECTS.map(p => ({
  title: p.title,
  image: p.coverImage,
  href: `#/proyecto/${p.slug}`,
}));

export default function WorksWheelDemo() {
  return (
    <div className="bg-background text-foreground w-full h-screen">
      <WorksWheel items={WORKS} label="Casos '26" action="Ver Caso" />
    </div>
  );
}
