import React, { createContext } from "react";
type featuerContext = {
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
};
export const featuerData = createContext<featuerContext | null>(null);
