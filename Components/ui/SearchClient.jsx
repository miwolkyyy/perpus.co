"use client";
import { useState, useEffect } from "react";
import Jumbotron from "../Home/Jumbotron";
import SearchBar from "../Home/SearchBar";

function SearchClient() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);
  const [laoding, setLoading] = useState(false);
  // useEffect(() => {
  //   if (!query.trim()) {
  //     setLoading(false);
  //     setResult([]);
  //     return;
  //   }
  //   const controler = new AbortController();
  //   let timeOutID;

  //   const SearchBook = async () => {
  //     try {
  //       setLoading(true);
  //       const res = await fetch(`https://openlibrary.org/search.json?q=${query}`, {
  //         signal: controler.signal,
  //       });
  //       const data = await res.json();
  //       setResult(data.docs || []);
  //     } catch (error) {
  //       if (error.name !== "AbrorError") {
  //         console.error("abror error", error);
  //         setResult([]);
  //       }
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   timeOutID = setTimeout(() => {
  //     SearchBook();
  //   }, 500);
  //   SearchBook();

  //   return () => {
  //     clearTimeout(timeOutID);
  //     controler.abort();
  //   };
  // }, [query]);

  useEffect(() => {
    if (!query.trim()) {
      setResult([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    let timeoutId;

    async function searchBooks() {
      try {
        setLoading(true);
        console.log("Searching for:", query);
        const res = await fetch(`https://openlibrary.org/search.json?q=${query}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        console.log("Search results:", data.docs);
        setResult(data.docs || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Search error:", error);
          setResult([]);
        }
      } finally {
        setLoading(false);
      }
    }

    timeoutId = setTimeout(() => {
      searchBooks();
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  return (
    <>
      <Jumbotron onSearch={setQuery} />
      <main>{query && <SearchBar result={result} loading={laoding} />}</main>
    </>
  );
}

export default SearchClient;
