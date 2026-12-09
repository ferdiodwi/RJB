"use client";

import { bind } from "../lib/bind";
import {
  childBlocks,
  isMainBlock,
  readTestimonialCardMeta,
  readTestimonialsMeta,
  type SectionComponentProps,
} from "../lib/helpers";
import { StarIcon } from "../ui/WorkshopIcons";

export function Testimonials({ section, block }: SectionComponentProps) {
  if (!isMainBlock(block)) return null;

  const meta = readTestimonialsMeta(block);
  const reviews = childBlocks(section);

  return (
    <section id={meta.sectionId} className="border-t border-[#DED9D0] bg-[#F4F2EE] px-5 py-16 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-3 lg:col-span-3" data-reveal="left">
          <h2 className="font-display text-4xl font-extrabold italic leading-[0.98] tracking-tight uppercase text-[#181A1F]">
            {bind(block, "title")}
          </h2>
          <p className="text-sm leading-relaxed text-[#4B4E57]">
            {bind(block, "description")}
          </p>
          <p className="inline-block rounded-sm border border-[#DED9D0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4B4E57]">
            {bind(block, "extra.placeholder_label")}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 lg:col-span-9">
          {reviews.map((review, idx) => {
            const cardMeta = readTestimonialCardMeta(review);
            return (
              <article
                key={idx}
                data-reveal=""
                className="flex flex-col justify-between rounded-xl border border-[#DED9D0] bg-[#FFFFFF] p-5 shadow-xs"
              >
                <div className="flex items-start gap-2.5">
                  <svg
                    viewBox="0 0 24 20"
                    width={20}
                    height={17}
                    fill="currentColor"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#C23D0A]"
                  >
                    <path d="M9.6 2H4.2L1 10.6V18h7.8v-7.4H5.3L9.6 2Zm12.4 0h-5.4l-3.2 8.6V18h7.8v-7.4h-3.5L22 2Z" />
                  </svg>
                  <p className="text-[13.5px] italic leading-relaxed text-[#181A1F]">
                    {bind(review, "description")}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#DED9D0]/70 pt-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#181A1F] font-display text-sm font-bold text-[#F4F2EE]">
                      {cardMeta.initials}
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[#181A1F]">
                        {bind(review, "title")}
                      </p>
                      <p className="text-[11px] text-[#4B4E57]">
                        {bind(review, "subtitle")}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5 text-[#C23D0A]">
                    {cardMeta.stars.map((starIdx) => (
                      <StarIcon key={starIdx} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
