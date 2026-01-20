import { libraryGenre } from "@/Services/ApiServices";
import Card from "./Card";
import Link from "next/link";
import { FaBookOpen } from "react-icons/fa";

export const revalidate = 3600; // Cache selama 1 jam

async function BookCard() {
  const list = libraryGenre.find((item) => item.subject === "history").url;
  const data = await fetch(list, {
    next: { revalidate: 3600 },
  });
  const post = await data.json();

  function cover(idCover) {
    if (idCover) {
      return `https://covers.openlibrary.org/b/id/${idCover}-M.jpg`;
    }
  }

  function author(id) {
    if (id) {
      return `https://openlibrary.org/authors/${id}.json`;
    }
  }

  return (
    <>
      <div className="w-full min-h-screen grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3 space-y-3 justify-center p-3.5 ">
        {post.works &&
          post.works.map((item, idx) => {
            return (
              <Card key={idx} className="mx-auto">
                <Link href="/">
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

export default BookCard;
