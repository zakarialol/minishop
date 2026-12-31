import { Link } from "react-router-dom";
type NavItem =
  | {
      id: string;
      text: string;
      type: "link";
      href: string;
    }
  | {
      id: string;
      text: string;
      type: "button";
    };
//?--------------returning jsx-----------------
export default function Nav() {
  const navObject: NavItem[] = [
    {
      id: "home",
      text: "home",
      type: "link",
      href: "/",
    },
    { id: "favorite", text: "favorite", type: "link", href: "/favorites" },
    {
      id: "cart",
      text: "cart",
      type: "button",
    },
  ];
  return (
    <>
      {navObject.map((btn) =>
        btn.type === "link" ? (
          <Link
            to={btn.href}
            key={btn.id}
            id={btn.id}
            className="py-4 mx-4 text-left capitalize text-gray-500"
          >
            {btn.text}
          </Link>
        ) : (
          <button
            key={btn.id}
            id={btn.id}
            className="py-4 mx-4 text-left capitalize text-gray-500"
          >
            {btn.text}
          </button>
        ),
      )}
    </>
  );
}
