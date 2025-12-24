const Aboutus = () => {
  return (
    <section>
      <div id="about" className="text-center my-10 px-4 md:px-0">
        <h1
          className="relative inline-block text-5xl font-black font-old-standard-tt mb-5 text-center
  after:absolute after:left-0 after:-bottom-2
  after:h-[3px] after:w-0 after:bg-black
  after:transition-all after:duration-500 after:ease-out
  hover:after:w-full"
        >
          About Us
        </h1>

        <p className="text-md font-inter px-5 mt-3">
          Established in 2016, Indian Sand is a trusted supplier of quality
          construction materials in Calicut. We deliver carefully processed sand
          and aggregates that meet industry standards at fair, transparent
          prices.
        </p>
        <p className="text-md font-inter px-5 mt-3">
          With a commitment to consistency, timely delivery, and dependable
          service, we support residential, commercial, and infrastructure
          projects with materials you can build on with confidence.
        </p>
      </div>
    </section>
  );
};

export default Aboutus;
