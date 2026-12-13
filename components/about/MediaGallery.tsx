"use client";

import { motion } from "framer-motion";

export default function MediaGallery() {
  return (
    <div className="mx-auto mt-12 grid max-w-[65rem] grid-cols-2 gap-2 md:mt-[4.5rem] md:gap-4">
      {[2025, 2024, 2023, 2022].map((year, index) => (
        <article
          className="relative aspect-[512/353] overflow-hidden bg-black"
          key={year}
        >
          {index === 2 && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_bottom,#000000,var(--caseit-red),var(--caseit-rose))]"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 1, ease: [0, 0, 0.2, 1] }}
              viewport={{ once: true, amount: 0.25 }}
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            />
          )}
          <span className="absolute inset-0 flex items-center justify-center font-din text-[2rem] font-medium text-white md:text-[3.5rem]">
            {year}
          </span>
        </article>
      ))}
    </div>
  );
}
