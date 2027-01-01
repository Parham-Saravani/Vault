import React from "react";

function TableItemSkeleton() {
  return (
    <tr className="border-t rounded-lg border-border">
      <td>
        <div className="flex items-center pl-4 gap-4 py-3">
          <span className="bg-border text-[11px] rounded-lg w-10 h-10 flex justify-center items-center animate-pulse"></span>
          <div className="bg-border rounded-lg w-50 h-5 animate-pulse"></div>
        </div>
      </td>
      <td className="font-medium max-md:text-sm max-w-0">
        <div className="bg-border rounded-lg w-20 h-5 animate-pulse"></div>
      </td>
      <td className="font-medium max-md:text-sm max-sm:hidden">
        <div className="bg-border rounded-lg w-20 h-5 animate-pulse"></div>
      </td>
      <td className="font-medium max-md:text-sm">
        <div className="bg-border rounded-lg w-20 h-5 animate-pulse"></div>
      </td>
    </tr>
  );
}

export default TableItemSkeleton;
