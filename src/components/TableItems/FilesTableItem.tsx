"use client";

import useUserData from "@/stores/useUserData";
import { FilesTableItemProps } from "@/types/type";

const fileColors: Record<string, string> = {
  pdf: "#B94040",
  doc: "#185ABD",
  docx: "#185ABD",
  xls: "#107C41",
  xlsx: "#107C41",
  ppt: "#C43E1C",
  pptx: "#C43E1C",
  csv: "#16865A",
  txt: "#64748B",
  md: "#343A40",
  json: "#B58B25",
  xml: "#D97706",
  html: "#E34F26",
  css: "#1572B6",
  js: "#D6A928",
  ts: "#3178C6",
  jsx: "#61DAFB",
  tsx: "#3178C6",
  png: "#0E7490",
  jpg: "#0E7490",
  jpeg: "#0E7490",
  svg: "#E9A23B",
  gif: "#8B5CF6",
  webp: "#0F766E",
  mp4: "#367A9A",
  mov: "#2563EB",
  mp3: "#9333EA",
  wav: "#7C3AED",
  zip: "#88742D",
  rar: "#A16207",
  "7z": "#A16207",
  fig: "#142D2B",
  psd: "#075985",
  ai: "#A34B16",
  apk: "#3DDC84",
  exe: "#475569",
};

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
    <tr className="border-t rounded-xl border-border">
      <td>
        <div className="flex items-center pl-4 gap-4 py-3">
          <span
            className="text-surface text-[11px] rounded-xl w-10 h-10 flex justify-center items-center"
            style={{ backgroundColor: color }}
          >
            {type.toLocaleUpperCase()}
          </span>
          <p className=" font-semibold max-sm:text-sm">{name}</p>
        </div>
      </td>
      <td className="text-text-mute font-medium max-md:text-sm max-w-0">
        {owner}
      </td>
      <td className="text-text-mute font-medium max-md:text-sm max-sm:hidden">
        {months[shortDate] + " " + day}
      </td>
      <td className="text-text-mute font-medium max-md:text-sm">{size}</td>
    </tr>
  );
}

export default FilesTableItem;
