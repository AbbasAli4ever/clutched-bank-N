import React, { FC, ReactNode } from "react";

interface SolidButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

const SolidButton: FC<SolidButtonProps> = ({ children, onClick, className }) => {
  return (
    <div className="moving-border w-full sm:w-auto border-medium speed-fast rounded-full p-[0px] overflow-visible">
      <button
        onClick={onClick}
        className={`
          h-auto px-1 sm:px-4 py-3 rounded-[888px] overflow-hidden relative
          bg-transparent border border-transparent
          hover:shadow-[0_0_12px_rgba(238,217,136,0.40)]
          transition-all duration-[500ms] ease-in-out
          flex items-center justify-center group

          before:content-[''] before:absolute before:inset-[-8px]
          before:rounded-[900px]
          before:bg-black
          before:opacity-0 before:blur-[32px]
          hover:before:opacity-100
          before:transition-all before:duration-[500ms] before:ease-in-out
          before:-z-10

          after:content-[''] after:absolute after:inset-0
          after:rounded-[888px]
          after:border-[2px] after:border-[#EED988]
          after:opacity-0
          hover:after:opacity-100
          after:transition-opacity after:duration-500 after:ease-in-out

          ${className || ""}
        `}
      >
        {/* Gradient background that shrinks away on hover */}
        <div
          className="
          absolute top-[-113px] -left-2 -right-2
          w-[120%] h-[250px] rounded-full
          bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)]
          pointer-events-none transition-[width] duration-[600ms] ease-in-out origin-left z-[1]
          group-hover:w-0
        "
        />

        {/* Button Text */}
        <span
          className="
          relative z-10
          [font-family:'Plus_Jakarta_Sans',Helvetica]
          font-medium text-white text-lg tracking-[0] leading-normal
        "
        >
          {children}
        </span>
      </button>
    </div>
  );
};

export default SolidButton;
