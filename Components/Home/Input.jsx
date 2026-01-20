"use client";

function Input({ onSearch }) {
  const handleInput = (e) => {
    if (typeof onSearch === "function") {
      onSearch(e.target.value);
    }
  };

  return (
    <>
      <input onChange={handleInput} type="text" className="w-[60dvw] bg-white/35 text-xl py-0.5 px-2 rounded-xl focus:outline-none focus:bg-white/55 transition-all" />
    </>
  );
}

export default Input;
