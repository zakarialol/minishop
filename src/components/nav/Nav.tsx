export default function Nav() {
  const navObject = [
    { id: "home", text: "home" },
    { id: "favorite", text: "favorite" },
    { id: "shop", text: "card" },
    { id: "card", text: "card" },
  ];
  return (
    <>
      {navObject.map((btn) => (
        <button
          key={btn.id}
          id={btn.id}
          className="py-4 mx-4 text-left capitalize text-gray-500"
        >
          {btn.text}
        </button>
      ))}
    </>
  );
}
