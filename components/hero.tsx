"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="gradient-blob-hero absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Sarkasmeter
          </h1>
          <p className="mt-4 text-balance font-display text-lg font-medium text-primary sm:text-xl">
            Ukur nada sindiran di balik setiap kalimat.
          </p>
          <p className="mt-4 text-balance text-base leading-relaxed text-foreground/65 sm:text-lg">
            Tempel atau tulis kalimat berbahasa Indonesia, lalu lihat apakah
            model kami menangkap nada sarkastik di baliknya — lengkap dengan
            tingkat keyakinan dan model yang dipakai.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
