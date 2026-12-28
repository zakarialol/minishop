import CustomCheckbox from "./CostomeCheckbox";

export interface categoryProps {
  category: string;
  productCategory: string;
  onclick: () => void;
}
export default function Category({
  category,
  productCategory,
  onclick,
}: categoryProps) {
  //--------actions
  return (
    <label className="text-start capitalize cursor-pointer">
      <CustomCheckbox
        onclick={onclick}
        category={category}
        productCategory={productCategory}
      />
      <p>{productCategory}</p>
    </label>
  );
}
