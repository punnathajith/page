import { motion, useInView } from "motion/react";
import { useRef} from "react";
import Cards from "./Cards";
import FloatingWhatsapp from "./FloatingWhatsapp";



const services = [
  {
    url: "/image/6mmbabychilli.jpeg",
    name: "6MM Baby Chilli",
    usecase: "Perfect for plastering & fine concrete finishing.",
    desc:"Fine, evenly graded 6MM Baby Chilli metal for plastering, tile bedding and paver laying. Gives a smooth, crack-free finish and excellent surface bonding."
  },
  {
    url: "/image/12mmmetal.jpeg",
    name: "12MM Metal",
    usecase: "Ideal for RCC works like slabs and beams.",
    desc: "Versatile 12MM metal ideal for light RCC work, floor screeds and pathways. Easier to compact than coarse metal while still achieving strong, durable concrete."
  },
  {
    url: "/image/20mmmetal.jpeg",
    name: "20MM Metal",
    usecase: "Best choice for strong foundations and columns.",
    desc:"Ideal for RCC works, offering excellent strength, compaction, and durability for slabs, beams, columns, and foundations."
  },
  {
    url: "/image/40mm metal.jpeg",
    name: "40MM Metal",
    usecase: "Used for heavy load concrete and road works.",
    desc:"Coarse aggregate designed for heavy-duty foundations and mass concrete, suitable for high load-bearing and road sub-base applications."
  },
  {
    url: "/image/msand.jpeg",
    name: "M Sand",
    usecase: "High quality manufactured sand for construction.",
    desc: "Machine-crushed and precisely graded for strong, durable concrete. Ensures better bonding, lower cement usage, and long-lasting performance."
  },
  {
    url: "/image/psand.jpeg",
    name: "P Sand",
    usecase: "Smooth sand for plastering and finishing works.",
    desc: "Finely processed for smooth plastering and finishing. Delivers easy workability, uniform thickness, and crack-free finishes."
  },
  {
    url: "/image/GSB.jpeg",
    name: "GSB",
    usecase: "Strong base layer for roads and pavements",
    desc: "GSB is a well-graded mix used as a base layer for roads and pavements. It provides excellent load distribution, drainage, and long-term stability for heavy traffic surfaces."
  },
  {
    url:"/image/Boulder.jpeg",
    name: "Boulder",
    usecase: "Ideal for retaining walls and erosion control.",
    desc: "Natural boulders used for heavy construction works, retaining walls, and erosion control. Known for high strength, durability, and long-lasting performance in large-scale projects."
  }
];

const Main = () => {
  const sectionRef = useRef(null);


  const isInView = useInView(sectionRef, { amount: 0.2 });

  return (
    <>
      <section ref={sectionRef} className="py-16 ">
        <div className="flex justify-center text-center pb-5">
          <h2 className=" mt-10 relative inline-block text-5xl font-black font-old-standard-tt mb-5 text-center
  after:absolute after:left-0 after:-bottom-2
  after:h-[3px] after:w-0 after:bg-black
  after:transition-all after:duration-500 after:ease-out
  hover:after:w-full">
          Our Products
        </h2>
        </div>

        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="relative group overflow-hidden rounded-xl"
            >
              <Cards url={service.url} name={service.name} />

              <div className="absolute inset-0 bg-white/60 flex flex-col items-center justify-center text-center px-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-2">{service.name}</h3>
                <p className="text-gray-600 font-bold text-sm">
                  {service.usecase}
                </p>
                <p className="text-gray-700 font-bold text-xs mt-2 md:px-10">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <FloatingWhatsapp show={isInView} />
    </>
  );
};

export default Main;