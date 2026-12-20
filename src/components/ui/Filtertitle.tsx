interface FilterTitleProps {
  text: string;
}

function FilterTitle({ text }: FilterTitleProps) {
  return (
    <h3 className="w-fit text-lg font-semibold border-b mb-2 border-gray-300 pb-.5">
      {text}
    </h3>
  );
}

export default FilterTitle;
