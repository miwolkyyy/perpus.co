import React from "react";

function Footer() {
  return (
    <>
      <div className="w-full bg-black text-center py-3">
        <h1 className="text-white text-xl">
          website ini memperoleh API dari :
          <br />
          <a className="text-sm text-gray-500 hover:text-gray-100 transition-all delay-200" href="https://openlibrary.org/developers/api">
            https://openlibrary.org/developers/api
          </a>
        </h1>
      </div>
    </>
  );
}

export default Footer;
