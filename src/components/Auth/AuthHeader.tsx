import { AuthHeaderProps } from "@/types/type";

function AuthHeader({ title, decription }: AuthHeaderProps) {
  return (
    <>
      <h2 className="font-gortesk font-bold text-3xl">{title}</h2>
      <p className="font-inter text-sm mt-3 text-text-mute">{decription}</p>
    </>
  );
}

export default AuthHeader;
