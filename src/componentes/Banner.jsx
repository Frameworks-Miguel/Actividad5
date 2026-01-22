import React from 'react';
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/9b/4e/e6/9b4ee61ebce259ac82be16a456a4d5c3.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="container relative z-10 py-24 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Domina el Terreno de Juego con el calzado que marca la diferencia
          <span className="text-secondary"></span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl mb-8"
        >
          Envío a todo México
        </motion.p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.1, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-secondary font-semibold px-6 py-3 rounded-md hover:bg-gray-100 duration-300"
        >
          Comprar Ahora
        </motion.button>
      </div>
    </motion.section>
  );
};

export default Banner;
