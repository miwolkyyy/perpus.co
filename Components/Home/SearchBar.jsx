import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaBookOpen } from "react-icons/fa";
import Card from "../Book/Card";
import Link from "next/link";

function SearchBar({ result, loading }) {
  console.log("SearchResult rendered - loading:", loading, "result count:", result.length);
  if (loading) {
    return (
      <div className="flex justify-center items-center">
        <AiOutlineLoading3Quarters />
      </div>
    );
  }
  if (!result || result.length === 0) {
    return <p>buku tidak di temukan</p>;
  }
  return (
    <>
      <div className="px-3">
        <div className="">saerch result :({result.length})</div>
        <div className="grid grid-cols-3 xl:grid-cols-6 gap-4">
          {result.map((item, idx) => {
            const WorkId = item.key?.replace("/works/", "");
            const coverImg = item.cover_i ? `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg` : <FaBookOpen size={40} />;
            return (
              <Link key={idx} href={`/books/${WorkId}}`}>
                <Card>
                  <Card.Head title={item.title} />
                  <Card.Body img={coverImg} />
                  <Card.Footer footer={item.author_name ? item.author_name.join(", ") : "Unknown Author"} />
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default SearchBar;
