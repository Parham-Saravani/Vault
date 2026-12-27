import { FolderOpen } from "lucide-react";
import React from "react";

function EmptyRecentFiles() {
  return (
    <div className="flex flex-col items-center justify-center pt-4 pb-10 font-inter">
      <span className="w-13 h-13  bg-teal-tint rounded-full flex items-center justify-center mb-3">
        <FolderOpen size={25} className="text-teal-700" />
      </span>

      <p className="font-semibold max-sm:text-sm text-Ink font-inter">
        No recent activity yet
      </p>

      <p className="text-sm max-sm:text-xs text-text-mute mt-1">
        Files you upload will appear here.
      </p>
    </div>
  );
}

export default EmptyRecentFiles;
