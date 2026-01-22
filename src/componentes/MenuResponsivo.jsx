import { AnimatePresence, motion } from "motion/react";


const MenuResponsivo = ({ open, navbarLinks }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.3 }}
          className="absolute top-20 left-0 w-full h-screen z-20"
        >
          <div className="bg-primary text-white rounded-b-md py-7 m-6">
            <ul className="flex flex-col items-center gap-10 text-xl uppercase">
              {navbarLinks.map(item => (
                <li key={item.id}>{item.title}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    
  );
};
<div className="bg-primary text-white text-center py-20 text-4xl font-bold">
  Bienvenido a nuestra plataforma de cursos
</div>
export default MenuResponsivo