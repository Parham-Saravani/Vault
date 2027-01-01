import { Files } from "lucide-react";
import { motion } from "motion/react";

function EmptyUploadQueue() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.45,
            ease: "easeOut",
            staggerChildren: 0.12,
          },
        },
      }}
      className="flex flex-col items-center justify-center pt-4 pb-10 font-inter"
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, scale: 0.7, rotate: -12 },
          visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: {
              type: "spring",
              stiffness: 220,
            },
          },
        }}
        className="w-14 h-14 bg-teal-tint rounded-full flex items-center justify-center mb-3"
      >
        <Files size={25} className="text-teal-700" />
      </motion.span>

      <motion.p
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: { opacity: 1, y: 0 },
        }}
        className="font-semibold max-sm:text-sm text-Ink font-inter"
      >
        Your upload queue is empty
      </motion.p>

      <motion.p
        variants={{
          hidden: { opacity: 0, y: 8 },
          visible: { opacity: 1, y: 0 },
        }}
        className="text-sm max-sm:text-xs text-text-mute mt-1 text-center"
      >
        Files you upload will appear here.
      </motion.p>
    </motion.div>
  );
}

export default EmptyUploadQueue;
