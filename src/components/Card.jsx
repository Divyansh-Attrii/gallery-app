import React from "react";

const Card = (props) => {
  return (
    <div>
      <a href={props.url} target="_blank">
        <div className="lg:h-55 h-40 lg:w-60 w-37 bg-white hover:scale-110 active:scale-100 transition-all duration-150 rounded-2xl overflow-hidden items-center justify-center flex flex-wrap hover:shadow-[0_7px_29px_0_#000000] hover:rounded-none">
          <img
            loading="lazy"
            src={props.url}
            alt={props.author}
            className="h-full w-full object-cover"
          />
        </div>
      </a>
      <h2 className="font-bold mt-5 text-center lg:text-l text-sm w-37 lg:w-60">{props.author}</h2>
    </div>
  );
};

export default Card;
