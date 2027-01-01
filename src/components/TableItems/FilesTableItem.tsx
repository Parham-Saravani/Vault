"use client";

import calculateSize from "@/lib/calculateFileSize";
import { fileColors } from "@/lib/constants";
import useUserData from "@/stores/useUserData";
import { FilesTableItemProps } from "@/types/type";
import { motion } from "motion/react";

const months: { [key: string]: string } = {
  January: "Jan",
  February: "Feb",
  March: "Mar",
  April: "Apr",
  May: "May",
  June: "Jun",
  July: "Jul",
  August: "Aug",
  September: "Sep",
  October: "Oct",
  November: "Nov",
  December: "Dec",
};

function FilesTableItem({
  name,
  type,
  owner,
  modified,
  size,
}: FilesTableItemProps) {
  const userData = useUserData((state) => state.userData);
  const color = fileColors[type];
  const date = new Date(modified);
  const shortDate = date.toLocaleDateString("en-US", { month: "long" });
  const day = date.toLocaleDateString("en-US", { day: "2-digit" });
  const fileOwner = userData?.fullName === owner ? "You" : owner;

  return (
    <motion.tr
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
      className="border-t rounded-xl border-border"
    >
      <td>
        <div className="flex items-center pl-4 gap-4 py-3">
          <span
            className="text-surface text-[7.5px] rounded-xl min-w-9 min-h-9 max-sm:min-w-8 max-sm:min-h-8 flex justify-center items-center"
            style={{ backgroundColor: color || "#64748B" }}
          >
            {type.toLocaleUpperCase()}
          </span>
          <p className="font-semibold text-sm max-lg:text-[12px] max-lg:pr-20 truncate max-xl:pr-10 max-sm:text-sm">
            {name}
          </p>
        </div>
      </td>
      <td className="text-text-mute text-xs font-medium  max-w-0">
        {fileOwner}
      </td>
      <td className="text-text-mute text-xs font-medium  max-sm:hidden">
        {months[shortDate] + " " + day}
      </td>
      <td className="text-text-mute text-xs font-medium">
        {calculateSize(size)}
      </td>
    </motion.tr>
  );
}

export default FilesTableItem;
