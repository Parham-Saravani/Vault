"use client";
import { FolderOpen } from "lucide-react";
import { motion } from "motion/react";

function EmptyRecentFiles() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            ease: "easeOut",
            staggerChildren: 0.12,
          },
        },
      }}
      className="flex flex-col items-center justify-center pt-4 pb-10 font-inter"
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, scale: 0.75, y: 8 },
          visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
              type: "spring",
              stiffness: 200,
              damping: 15,
            },
          },
        }}
        className="w-13 h-13 bg-teal-tint rounded-full flex items-center justify-center mb-3"
      >
        <FolderOpen size={25} className="text-teal-700" />
      </motion.span>

      <motion.p
        variants={{
          hidden: { opacity: 0, y: 7 },
          visible: { opacity: 1, y: 0 },
        }}
        className="font-semibold max-sm:text-sm text-Ink font-inter"
      >
        No recent activity yet
      </motion.p>

      <motion.p
        variants={{
          hidden: { opacity: 0, y: 7 },
          visible: { opacity: 1, y: 0 },
        }}
        className="text-sm max-sm:text-xs text-text-mute mt-1"
      >
        Files you upload will appear here.
      </motion.p>
    </motion.div>
  );
}

export default EmptyRecentFiles;
