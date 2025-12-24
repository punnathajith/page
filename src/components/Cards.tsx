  
  
const Cards = ({ url, name }: { url: string; name: string }) => {
  return (
    <div className="group w-full max-w-sm mx-auto overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <img
          src={url}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="p-5 text-center">
        <p className="text-lg font-semibold font-inter text-gray-800">
          {name}
        </p>
      </div>
    </div>
  );
};

export default Cards;
