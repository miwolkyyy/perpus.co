import Image from "next/image";
import React from "react";
import { FaBookOpen } from "react-icons/fa";

async function page({ params }) {
  const { id } = await params;
  const detail = await fetch(`https://openlibrary.org/works/${id}.json`);
  const data = await detail.json();
  const cover = data.covers?.[0] ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-M.jpg` : null;
  const res = await fetch(`https://openlibrary.org/search.json?q=${id}`);
  const author = await res.json();
  console.log(author?.docs[0].first_publish_year);
  return (
    <>
      <div className="w-full min-h-screen relative">
        <Image src={`/1.jpg`} fill="true" alt="background" />
        <div className="w-full h-full absolute top-0 left-0 bg-white/25 py-5">
          <div className="max-w-[75dvw] min-h-[80dvh] bg-white/30 mx-auto backdrop-blur-sm px-3.5 py-2">
            <div className="flex flex-col mb-1.5">
              <h1 className="text-3xl font-ephesis -ml-1.5">{data.title}</h1>
              <p className="capitalize text-sm text-gray-500">author:{author?.docs[0].author_name[0]}</p>
              <p className="capitalize text-sm text-gray-500">first publish:{author?.docs[0].first_publish_year}</p>
            </div>
            <article className="space-x-3">
              <img width={140} height={140} alt={cover} src={cover} className="float-left rounded-md" />
              <p>{data.description ? data.description : "descriptions not available"}</p>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}

export default page;
