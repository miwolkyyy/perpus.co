import React from "react";
import SearchClient from "../ui/SearchClient";
import BookCard from "../Book/BookCard";
import List from "../FirstDisplay/List";

async function HomePages() {
  return (
    <div>
      <SearchClient />
      <main>
        <List />
      </main>
    </div>
  );
}

export default HomePages;
