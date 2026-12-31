import type { IconType } from "@icons-pack/react-simple-icons";
interface SocialLinkProps {
  href: string;
  icon: IconType;
  label: string;
}

function SocialLink({ href, icon: Icon, label }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full
      border border-slate-700 text-slate-400 transition-all duration-300
      hover:border-orange-500 hover:bg-orange-500 hover:text-white"
    >
      {<Icon />}
    </a>
  );
}

export default SocialLink;
