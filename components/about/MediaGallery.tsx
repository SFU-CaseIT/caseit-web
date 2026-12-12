"use client";

import { motion } from "framer-motion";

export default function MediaGallery() {
  return (
    <div className="mx-auto mt-12 grid aspect-[1.45] max-w-[78rem] grid-cols-2 grid-rows-2 gap-3">
      {[2025, 2024, 2023, 2022].map((year, index) => (
        <article
          className="relative aspect-[1.45] overflow-hidden bg-black"
          key={year}
        >
          {index === 2 && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_bottom,#000000,var(--caseit-red),var(--caseit-rose))]"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.4, 1] }}
              viewport={{ once: true, amount: 0.25 }}
              whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            />
          )}
          <span className="page-section-title absolute inset-0 flex items-center justify-center font-din font-medium text-white">
            {year}
          </span>
        </article>
      ))}
    </div>
  );
}
