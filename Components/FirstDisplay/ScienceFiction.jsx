import React from "react";
import Card from "../Book/Card";
import Link from "next/link";
import { libraryGenre } from "@/Services/ApiServices";
import { FaBookOpen } from "react-icons/fa";

async function ScienceFiction() {
  const List = libraryGenre.find((item) => item.subject === "science_fiction").url;

  const data = await fetch(List, { next: { revalidate: 3600 } });
  const post = await data.json();

  function cover(id) {
    if (id) return `https://covers.openlibrary.org/b/id/${id}-M.jpg`;
  }

  function author(id) {
    if (id) `https://openlibrary.org/authors/${id}.json`;
  }
  return (
    <>
      <Link href="/genre/science_fiction" className="pl-4 capitalize mt-1 font-semibold text-4xl text-gray-700 font-ephesis underline hover:text-black transition-colors inline">
        science fiction
      </Link>
      <div className="flex w-full overflow-x-scroll scroll-smooth gap-5 p-3 no-scrollbar ">
        {post.works &&
          post.works.map((item, idx) => {
            return (
              <Card key={idx} className="mx-auto">
                <Link href={`/books/${item.key.replace("/works/", "")}`}>
                  <Card.Head title={item.title} />
                  <Card.Body img={cover(item.cover_id) ? cover(item.cover_id) : <FaBookOpen size={30} />} />
                  <Card.Footer footer={item.authors?.[0]?.name} />
                </Link>
              </Card>
            );
          })}
      </div>
    </>
  );
}

export default ScienceFiction;
