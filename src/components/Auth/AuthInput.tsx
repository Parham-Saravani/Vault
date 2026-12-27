"use client";

import { AuthInputProps } from "@/types/type";
import { TriangleExclamationPoint } from "lucide-react";
import { useId } from "react";

function AuthInput({
  placeholder,
  type,
  label,
  value,
  setState,
  error,
  errorMessage,
}: AuthInputProps) {
  const id = useId();

  return (
    <div className="flex flex-col">
      <label
        className="font-inter font-medium text-[13px]"
        htmlFor={id + label}
      >
        {label}
      </label>
      <input
        value={value}
        onChange={(event) => setState(event.target.value)}
        autoComplete="off"
        className={`pl-3 pr-11 py-3.5 bg-surface placeholder:text-text-mute font-inter text-[13px] mt-2 border ${error ? "border-error!" : "border-border"} rounded-lg w-full focus:border-teal-primary/70 outline-none transition-colors duration-300`}
        id={id + label}
        type={type}
        placeholder={placeholder}
      />

      <span
        className={`flex items-center font-inter text-xs text-error transition-all duration-300 ${error && errorMessage?.length ? "opacity-100 h-8" : "opacity-0 h-0"}`}
      >
        <TriangleExclamationPoint size={15} />
        <p className="ml-1 mt-px">{errorMessage}</p>
      </span>
    </div>
  );
}

export default AuthInput;
