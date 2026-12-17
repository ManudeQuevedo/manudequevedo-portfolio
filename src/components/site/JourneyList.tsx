"use client";

import { useState } from "react";

interface Item {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  highlight?: string;
  details?: string[];
  tags?: string[];
}

// JourneyList is an accordion: one role open at a time, smooth height transition via grid-template-rows.
export function JourneyList({ items, founderLabel }: { items: Item[]; founderLabel: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-site-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `journey-panel-${i}`;
        return (
          <div key={item.company} className="border-b border-site-line">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group grid w-full cursor-pointer grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[170px_1fr_auto] md:items-baseline">
              <span className="order-2 font-data text-xs text-site-dim md:order-none md:col-start-1">
                {item.period}
              </span>
              <span className="order-1 col-span-1 md:order-none md:col-start-2">
                <span className="block text-lg font-medium tracking-tight">
                  {item.company}
                  {i === 0 ? (
                    <span className="ml-3 rounded-[4px] border border-site-accent/40 px-2 py-0.5 align-middle font-data text-[10px] uppercase tracking-wider text-site-accent">
                      {founderLabel}
                    </span>
                  ) : null}
                </span>
                <span className="mt-1 block text-[15px] text-site-muted">{item.role}</span>
              </span>
              <span
                aria-hidden
                className={`order-1 row-span-2 self-start font-data text-lg transition-[color,transform] duration-300 group-hover:text-site-text md:order-none md:col-start-3 md:row-span-1 ${
                  isOpen ? "rotate-45 text-site-text" : "text-site-dim"
                }`}>
                +
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}>
              <div className="overflow-hidden">
                <div className="grid gap-6 pb-8 md:grid-cols-[170px_1fr] md:gap-x-6">
                  <p className="hidden font-data text-xs text-site-dim md:block">{item.location}</p>
                  <div className="max-w-[68ch]">
                    <p className="text-[15px] leading-relaxed text-site-muted">{item.description}</p>
                    {item.highlight ? (
                      <p className="mt-4 border-l border-site-accent pl-4 text-[15px] leading-relaxed text-site-text">
                        {item.highlight}
                      </p>
                    ) : null}
                    {item.details?.length ? (
                      <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-site-muted">
                        {item.details.map((d) => (
                          <li key={d} className="flex gap-3">
                            <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-site-dim" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {item.tags?.length ? (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-[4px] border border-site-line px-2 py-1 font-data text-[11px] text-site-muted">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
