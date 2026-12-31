// jsx
import SocialLink from "../ui/SocialLink";
//icons
import { Mail, Phone } from "lucide-react";
import {
  SiInstagram,
  SiFacebook,
  SiGithub,
} from "@icons-pack/react-simple-icons";
const icons = [
  { name: "instagram", icon: SiInstagram, href: "https://www.facebook.com/" },
  { name: "instagram", icon: SiFacebook, href: "https://www.instagram.com/" },
  { name: "instagram", icon: SiGithub, href: "https://www.github.com/" },
];
//! begin of the component
export default function Footer() {
  return (
    <footer className="mt-8 bg-slate-900 px-6 py-12 text-white md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-10">
        {/* Brand info */}
        <div className="col-span-2 md:col-span-1">
          <h2 className="text-2xl font-extrabold tracking-tight text-white">
            Zakaria <span className="text-orange-500">Shop.</span>
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-400">
            Discover quality products at great prices. From everyday essentials
            to your favorite accessories, find everything you need in one place.
          </p>

          <div className="mt-5 flex gap-3">
            {icons.map((iconLink) => (
              <SocialLink
                key={iconLink.href}
                href={iconLink.href}
                icon={iconLink.icon}
                label={iconLink.href}
              />
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-base font-semibold text-white">Quick Links</h3>
          <div className="mt-2 h-1 w-9 rounded-full bg-orange-500" />

          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <a className="cursor-pointer text-sm text-slate-400 transition-colors hover:text-orange-500">
                Home
              </a>
            </li>
            <li>
              <a className="cursor-pointer text-sm text-slate-400 transition-colors hover:text-orange-500">
                Favorites
              </a>
            </li>
            <li>
              <a className="cursor-pointer text-sm text-slate-400 transition-colors hover:text-orange-500">
                Cart
              </a>
            </li>
          </ul>
        </div>

        {/* Contact us */}
        <div className="col-span-2 md:col-span-1">
          <h3 className="text-base font-semibold text-white">Contact Us</h3>
          <div className="mt-2 h-1 w-9 rounded-full bg-orange-500" />

          <div className="mt-5 space-y-4">
            <a
              href="mailto:support@zakariashop.com"
              className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-orange-500"
            >
              <Mail size={18} className="shrink-0 text-orange-500" />
              support@zakariashop.com
            </a>

            <a
              href="tel:+212600000000"
              className="flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-orange-500"
            >
              <Phone size={18} className="shrink-0 text-orange-500" />
              +212 600 000 000
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-700 pt-6">
        <p className="text-center text-xs text-slate-400">
          © 2026 Zakaria Shop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
