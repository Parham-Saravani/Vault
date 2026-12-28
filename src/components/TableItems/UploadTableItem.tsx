import { UploadTableItemType } from "@/types/type";
import { fileColors } from "@/lib/constants";

function UploadTableItem({
  type,
  name,
  progress,
  speed,
  timeLeft,
}: UploadTableItemType) {
  const color = fileColors[type];

  return (
    <tr className="border-t rounded-xl border-border">
      <td>
        <div className="flex items-center pl-4 gap-4 py-3">
          <span
            className="text-surface text-[11px] rounded-xl w-10 h-10 flex justify-center items-center"
            style={{ backgroundColor: color || "#64748B" }}
          >
            {type.toLocaleUpperCase()}
          </span>
          <p className=" font-semibold max-sm:text-sm">{name}</p>
        </div>
      </td>
      <td className="text-text-mute font-medium max-md:text-sm max-w-0 pr-13">
        <div className="flex items-center gap-2">
          <div className="w-[70%] bg-border h-1.5 rounded-xl">
            <div
              className={`bg-teal-primary h-full rounded-xl`}
              style={{ width: progress + "%" }}
            ></div>
          </div>
          <p className="text-sm">{progress + "%"}</p>
        </div>
      </td>
      <td className="text-text-mute font-medium text-sm max-sm:hidden">
        {speed}
      </td>
      <td className="text-text-mute text-sm font-medium">{timeLeft}</td>
    </tr>
  );
}

export default UploadTableItem;
