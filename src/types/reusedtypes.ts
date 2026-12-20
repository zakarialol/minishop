import type React from "react";
export type svgIcon = React.SVGProps<SVGSVGElement>;
export type product = {
  id: number;
  name: string;
  price: number;
  featured: boolean;
  category: string;
  image: string;
  description: string;
};
export type products = {
  headphones: product[];
  chkara: product[];
  snekers: product[];
  swatch: product[];
  earpuds: product[];
};
