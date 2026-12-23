"use client"

import Image from "next/image"
import { Ban } from "lucide-react"
import { motion } from "motion/react"

export default function Home_static() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center gap-6"
    >
      <div className="flex items-center justify-center w-90 h-90 rounded-full bg-white p-8 shadow">
        <Image
          src="/corvus-logotype2.svg"
          alt="corbeau"
          width={100}
          height={60}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-col gap-4 items-center justify-center">
        <p className="font-sans text-3xl text-white text-center">Laisser libre cours à sa créativité.</p>
        <div className="flex gap-2 items-center justify-center">
          <p className="font-sans text-xl text-white/80 text-center">Site temporairement à l&apos;arrêt...</p>
          <Ban className="text-white/80" />
        </div>
      </div>
    </motion.section>
  )
}