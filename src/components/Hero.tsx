


const Hero = () => {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden rounded-3xl flex items-center justify-center ">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center text-white">
        <h1 className="text-2xl md:text-6xl font-bold font-playfair-display">
          Quality construction materials.<br></br> Delivered in Calicut.
        </h1>

        <p className="mt-4 text-xs md:text-xl font-inter font-bold">
          Aggregates, M-Sand, P-Sand and more – accurate weights, fair pricing, and on-time delivery.
        </p>
      </div>

    </section>
  );
};

export default Hero;

