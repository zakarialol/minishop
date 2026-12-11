import type { SVGProps } from "react";

type serviceProps = {
  icon: React.ComponentType<SVGProps<SVGElement>>;
  title: string;
  description: string;
};
export default function service({
  icon: Icon,
  title,
  description,
}: serviceProps) {
  return (
    <div className="flex gap-4">
      <div>
        <Icon />
      </div>
      <div>
        <p className="font-semibold text-slate-800">{title}</p>
        <p className="text-sm leading-relaxed text-slate-500">{description}</p>
      </div>
    </div>
  );
}
