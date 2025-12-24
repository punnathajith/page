import { motion } from "motion/react";

const FloatingWhatsapp = ({ show }: { show: boolean }) => {
  return (
    <motion.a
      href="https://wa.me/918606300929" // replace with your number
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
        <img
          src="/image/whatsapp.svg"
          alt="WhatsApp"
          className="w-7 h-7"
        />
      </div>
    </motion.a>
  );
};

export default FloatingWhatsapp;
