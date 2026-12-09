//states -------------
import { useContext } from "react";
import { featuerData } from "../../context/featuerData.ts";
//-----------------
import { data } from "../../data/product";
import DotBtn from "../ui/DotBtn";
const featuerProduct = Object.entries(data)
  .map(([, items]) => {
    return items.filter((item) => item.featured);
  })
  .flat();
type CarouselDot = {
  className?: string;
};
export default function CarouselDot({ className = "" }: CarouselDot) {
  const context = useContext(featuerData);
  if (!context) {
    throw new Error("Context is missing its Provider");
  }
  const { activeIndex, setActiveIndex } = context;
  //actions -----------
  function selectedFeatuer(index: number): void {
    console.log("hello");
    setActiveIndex(index);
  }
  //tsx *****************
  return (
    <div className={` flex items-center justify-center gap-4 ${className}`}>
      {featuerProduct.map((_, index) => (
        <DotBtn
          key={index}
          isActive={activeIndex === index}
          onClick={() => selectedFeatuer(index)}
        />
      ))}
    </div>
  );
}
