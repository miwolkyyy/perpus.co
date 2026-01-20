import React from "react";
import ScienceFiction from "./ScienceFiction";
import Horror from "./Horror";
import History from "./History";
import Fantasy from "./Fantasy";

function List() {
  return (
    <>
      <div className="bg-transparent">
        <ScienceFiction />
        <Horror />
        <History />
        <Fantasy className="overflow-y-hidden" />
      </div>
    </>
  );
}

export default List;
