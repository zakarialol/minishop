interface categoryProps {
  category: string;
}
export default function Category({ category }: categoryProps) {
  return (
    <button className="text-start capitalize cursor-pointer">{category}</button>
  );
}
