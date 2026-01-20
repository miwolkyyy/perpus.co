import { libraryGenre } from "@/Services/ApiServices";
import Link from "next/link";

function pages() {
  return (
    <>
      <div className="w-full min-h-screen bg-black flex flex-col ">
        {libraryGenre.map((item, idx) => (
          <Link href={`/genre/${item.subject}`} key={idx} className=" text-center text-white text-3xl font-ephesis hover:underline transition-all hover:text-4xl hover:text-amber-700 cursor-pointer inline-block">
            <p className="">{item.label}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default pages;
