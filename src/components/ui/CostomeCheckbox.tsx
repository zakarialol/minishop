import { useState, useEffect } from "react";
interface CustomCheckboxProps {
  onclick: () => void;
  className?: string;
  productCategory: string;
  category: string;
}
function CustomCheckbox({
  productCategory,
  category,
  onclick,
  className = "",
}: CustomCheckboxProps) {
  //------------------actions-------
  // const [checked, setChecked] = useState(productCategory === category);
  const checked =
    productCategory.toLocaleLowerCase().trim() ===
    category.toLocaleLowerCase().trim();
  //------------------------
  return (
    <label className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <input
        type="radio"
        name="category"
        className="peer sr-only"
        checked={checked}
        //
        onClick={() => {
          onclick();
        }}
        onChange={() => {}}
      />

      <span
        className={`flex h-5 w-5 items-center justify-center rounded border transition-colors
          ${
            checked
              ? "border-orange-500 bg-orange-500"
              : "border-gray-300 bg-white"
          }`}
      >
        {checked && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            className="h-3.5 w-3.5"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
        )}
      </span>
    </label>
  );
}

export default CustomCheckbox;
