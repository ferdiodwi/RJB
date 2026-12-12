"use client";

import { useWorkshopLight } from "./workshop-light";

export function WorkshopLight({ lit }: { lit: boolean }) {
  const ref = useWorkshopLight(lit);
  return (
    <div className="forge-light" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
