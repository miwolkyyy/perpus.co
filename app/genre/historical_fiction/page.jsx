import React from "react";
import Card from "@/Components/Book/Card";
import Link from "next/link";
import { libraryGenre } from "@/Services/ApiServices";
import { FaBookOpen } from "react-icons/fa";

async function HistoricalFictionPage() {
  const List = libraryGenre.find((item) => item.subject === "historycal_fiction").url;

  const data = await fetch(List, { next: { revalidate: 3600 } });
  const post = await data.json();

  function cover(id) {
    if (id) return `https://covers.openlibrary.org/b/id/${id}-M.jpg`;
  }

  return (
    <div className="w-full min-h-screen bg-linear-180 from-gray-200 to-gray-500 p-5">
      <h1 className="capitalize text-4xl font-semibold font-ephesis mb-5 text-gray-700">Historical Fiction</h1>
      <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-5">
        {post.works &&
          post.works.map((item, idx) => (
            <Card key={idx}>
              <Link href={`/books/${item.key.replace("/works/", "")}`}>
                <Card.Head title={item.title} />
                <Card.Body img={cover(item.cover_id) ? cover(item.cover_id) : <FaBookOpen size={30} />} />
                <Card.Footer footer={item.authors?.[0]?.name || "Unknown Author"} />
              </Link>
            </Card>
          ))}
      </div>
    </div>
  );
}

export default HistoricalFictionPage;
