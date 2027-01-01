"use client";

import { StatCardProps } from "@/types/type";
import { motion } from "motion/react";

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
        filter: "blur(4px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        x: 24,
        filter: "blur(4px)",
        transition: {
          duration: 0.2,
          ease: "easeIn",
        },
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="col-span-1 bg-surface border border-border p-4.5 rounded-xl h-37 flex flex-col justify-center"
    >
      <p className="font-inter text-text-mute text-[14px]">{title}</p>
      <p className="font-gortesk text-Ink font-bold text-[32px] max-xl:text-[28px] max-lg:text-[30px]">
        {value}
      </p>
      <p className="font-inter text-teal-primary text-[14px]">{description}</p>
    </motion.div>
  );
}

export default StatCard;
