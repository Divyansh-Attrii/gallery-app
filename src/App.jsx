import React, { useEffect, useState } from "react";
import axios from "axios";
import { MoveRight, MoveLeft } from "lucide-react";
import Card from "./components/Card.jsx";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    try {
      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=18`,
      );

      setUserData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = (
    <h3 className="text-gray-800 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((elem) => {
      return (
        <div key={elem.id} >
          <Card
            elem={elem}
            url={`https://picsum.photos/id/${elem.id}/500/500`}
            author={elem.author}
          />
        </div>
      );
    });
  }

  const prevPage = () => {
    if (index > 1) {
      setIndex(index - 1);
      setUserData([]);
    }
  };

  const nextPage = () => {
    setIndex(index + 1);
    setUserData([]);
  };

  return (
    <div className="flex flex-col items-center min-h-screen lg:px-20">
      <h1 className="text-4xl font-bold my-4">Image Gallery</h1>

      <div className="flex flex-wrap lg:gap-x-12 gap-x-8 gap-y-5 px-10 py-5 h-[80%]">
        {printUserData}
      </div>

      {/* Pagination */}

      <div className="flex justify-center items-center lg:gap-8 gap-2 m-4">
        {/* Previous Page Button */}

        {index > 1 && (
          <button
            id="btn"
            className="rounded-full lg:px-4 px-3 lg:py-3 py-2 font-semibold active:scale-90 cursor-pointer duration-100 flex flex-wrap lg:gap-3 gap-1"
            onClick={prevPage}
          >
            <MoveLeft />
            <span> Prev </span>
          </button>
        )}

        {/* Paging */}

        <div className="flex flex-wrap lg:gap-4 gap-3">
          {/* Previous Page */}

          {index > 1 && (
            <button
              onClick={prevPage}
              id="btn"
              className="rounded lg:px-4 px-3 lg:py-3 py-2 font-semibold active:scale-90 cursor-pointer duration-100"
            >
              <span>{index - 1}</span>
            </button>
          )}

          {/* Current Page */}

          <span
            id="btn"
            className="rounded lg:px-4 px-3 lg:py-3 py-2 font-semibold duration-100 scale-120"
          >
            {index}
          </span>

          {/* Next Page */}

          <button
            onClick={nextPage}
            id="btn"
            className="rounded lg:px-4 px-3 lg:py-3 py-2 font-semibold active:scale-90 cursor-pointer duration-100"
          >
            <span>{index + 1}</span>
          </button>
        </div>

        {/* Next Page Button */}

        <button
          id="btn"
          className="rounded-full lg:px-4 px-3 lg:py-3 py-2 font-semibold active:scale-90 cursor-pointer duration-100 flex flex-wrap lg:gap-3 gap-1"
          onClick={nextPage}
        >
          <span> Next </span>
          <MoveRight />
        </button>
      </div>
    </div>
  );
};

export default App;
