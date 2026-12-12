"use client";

import { bind, readPath } from "../../lib/bind";
import type { SectionComponentProps } from "../../lib/helpers";
import { splashBrandKey } from "./workbench";
import { showsSparks, sparkStyle, splashDone, strikeStyle, useForgeSplash } from "./splash-motion";

export function ForgeSplash({ block, onOpen }: SectionComponentProps & { onOpen: () => void }) {
  const { letters, overlayRef, skipRef, stage, wordRef } = useForgeSplash(readPath(block, splashBrandKey), onOpen);

  if (splashDone(stage)) return null;

  return (
    <div className="forge-splash" data-stage={stage} ref={overlayRef}>
      <div className="forge-splash-curtain" aria-hidden="true" />
      <div className="forge-splash-heat" aria-hidden="true" />
      <div className="forge-splash-word" ref={wordRef} aria-hidden="true">
        {letters.map((letter, index) => (
          <span className="forge-strike" key={index} style={strikeStyle(index)}>
            <span className="forge-metal">{letter === " " ? "\u00a0" : letter}</span>
            {showsSparks(stage) && letter !== " " && Array.from({ length: 7 }, (_, spark) => (
              <i key={spark} style={sparkStyle(index, spark)} />
            ))}
          </span>
        ))}
      </div>
      <button ref={skipRef} type="button" className="forge-skip">{bind(block, "extra.skip_intro")}</button>
    </div>
  );
}
