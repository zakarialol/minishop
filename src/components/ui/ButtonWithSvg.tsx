import type React from "react";
//-------------
type buttonWithSvg = React.ComponentProps<"button"> & {
  className?: string;
  disabled?: boolean;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick: () => void;
};
//---------------
export default function ButtonWithSvg({
  className = "",
  type = "button",
  icon: Icon,
  disabled,
  onClick,
}: buttonWithSvg) {
  return (
    <button
      disabled={disabled}
      className={className}
      type={type}
      onClick={onClick}
    >
      <Icon width={24} height={24} />
    </button>
  );
}
