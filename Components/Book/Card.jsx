import Image from "next/image";

function Card(props) {
  const { children } = props;
  return (
    <>
      <div className="min-w-[190px] h-[350px] md:h-[370px]  rounded-xl  text-center   px-2 py-1 flex flex-col items-center justify-evenly  bg-white mx-auto hover:scale-105 transition-transform group">{children}</div>
    </>
  );
}

export default Card;

const Head = ({ title }) => {
  const truncatedTitle = title.split(" ").slice(0, 5).join(" ");
  return <h1 className="text-2xl thi pb-1.5 font-ephesis">{truncatedTitle}</h1>;
};

const Body = ({ img }) => {
  return <img src={img} alt="Book Cover" className="w-full h-[250px] md:h-[270px] object-cover rounded-md " />;
};

const Footer = ({ footer }) => {
  return <p className="text-sm text-gray-400 group-hover:text-black transition-colors">{footer}</p>;
};

Card.Body = Body;
Card.Head = Head;
Card.Footer = Footer;
