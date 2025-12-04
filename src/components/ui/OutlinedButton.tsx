import React, { FC, ReactNode } from "react";

interface OutlinedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const OutlinedButton: FC<OutlinedButtonProps> = ({ children, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`
        h-auto flex items-center justify-center gap-2.5
        px-1 sm:px-4 py-3 relative rounded-[888px] overflow-hidden
        hover:bg-white/10 transition-colors border-2 border-white
        ${className || ""}
      `}
    >
      <span className="relative w-fit [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-lg tracking-[0] leading-[normal]">
        {children}
      </span>
    </button>
  );
};

export default OutlinedButton;
