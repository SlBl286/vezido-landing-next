import React from "react";
import type { ScheduleColumn } from "../workshop-data";

interface DateTimeLocationStripProps {
  columns: ScheduleColumn[];
}

export function DateTimeLocationStrip({ columns }: DateTimeLocationStripProps) {
  return (
    <div className="bg-[#fef9e7] border-3 border-black rounded-2xl p-4 sm:p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-0">
        {columns.map((col, idx) => {
          const isLast = idx === columns.length - 1;
          return (
            <div
              key={col.label}
              className={[
                "flex flex-col items-center text-center px-3 py-1",
                !isLast
                  ? "border-b-2 md:border-b-0 md:border-r-3 border-dotted border-[#f25c2a] pb-4 md:pb-1"
                  : "",
              ].join(" ")}
            >
              <span className="text-base sm:text-lg font-black tracking-wider uppercase text-[#f25c2a] mb-2">
                {col.label}
              </span>
              <div className="space-y-1 text-sm sm:text-[15px] font-extrabold text-[#1e6b43] leading-snug">
                {col.items.map((item, itemIdx) => (
                  <p key={itemIdx}>
                    {item.highlight && (
                      <span className="font-black text-[#145332] mr-1">
                        {item.highlight}
                      </span>
                    )}
                    {item.text}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
