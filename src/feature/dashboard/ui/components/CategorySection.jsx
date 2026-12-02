import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router";
import { categories } from "../../api/category";

const CategorySection = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [revealedCategory, setRevealedCategory] = useState(null);

  return (
    <div className="w-full">
      {categories.map((item, index) => (
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: index * 0.07 }}
          whileHover={{ x: 6, scale: 1.01, backgroundColor: "#000000" }}
          onClick={() => {
            if (
              window.matchMedia("(max-width: 767px)").matches &&
              item.images?.length > 0 &&
              revealedCategory !== item.id
            ) {
              setRevealedCategory(item.id);
              return;
            }

            navigate(`/${item.id}`);
          }}
          className="group w-full px-10 lg:px-20 py-12 border-b border-gray-300 bg-white text-black md:hover:bg-black md:hover:text-white transition duration-300 cursor-pointer"
        >
          {item.images?.length > 0 && (
            <div className="relative mb-6 md:hidden">
              <img
                src={item.images[6] || item.images[2] || item.images[0]}
                alt={`${item.title} preview`}
                loading="lazy"
                className="h-48 w-full object-cover"
              />
              {revealedCategory === item.id && (
                <div className="absolute inset-0 flex flex-col justify-end gap-2 bg-black/65 p-5 text-white">
                  <h2 className="text-2xl font-extrabold tracking-wide text-[#B6FF3B]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-white/80">{item.desc}</p>
                </div>
              )}
            </div>
          )}
          {!item.images?.length && (
            <div className="flex flex-col gap-3 md:hidden">
              <h2 className="text-2xl font-extrabold tracking-wide">{item.title}</h2>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          )}
          <div className="hidden md:flex md:justify-between md:items-center">
            <h1 className="text-3xl lg:text-5xl font-extrabold tracking-wide group-hover:text-[#B6FF3B] transition">
              {item.title}
            </h1>

            <p className="max-w-md text-sm text-gray-400 opacity-0 translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition duration-500">
              {item.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CategorySection;