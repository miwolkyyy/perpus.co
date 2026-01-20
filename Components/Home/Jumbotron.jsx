import Image from "next/image";
import React from "react";
import Input from "./Input";

function Jumbotron({ onSearch }) {
  return (
    <>
      <div className="w-full min-h-screen relative">
        <Image src="/library.jpg" fill="true" alt="img" className=" fill-amber-400" />
        <div className="absolute top-0 left-0 w-full h-screen bg-black/75 flex flex-col items-center justify-center">
          <h1 className="text-6xl text-white/55 drop-shadow-[#d4af37] shadow-md capitalize font-semibold font-ephesis">library.co</h1>
          <p className="font-ephesis text-xl text-gray-500">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa laudantium ducimus maiores.</p>
          <Input onSearch={onSearch} />
        </div>
      </div>
    </>
  );
}

export default Jumbotron;
