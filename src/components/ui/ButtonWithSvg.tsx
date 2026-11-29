import type React from "react";
//-------------
type buttonWithSvg = React.ComponentProps<"button"> & {
  className?: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick: () => void;
};
//---------------
export default function ButtonWithSvg({
  className = "",
  type = "button",
  icon: Icon,
  onClick,
}: buttonWithSvg) {
  return (
    <button className={className} type={type} onClick={onClick}>
      <Icon width={24} height={24} />
    </button>
  );
}
