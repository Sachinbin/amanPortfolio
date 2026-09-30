import React, { memo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

const ImageCard = memo(({ images }) => {
  const [open, setOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <div>
      <motion.div
        whileHover={shouldReduceMotion ? {} : { scale: 1.02, y: -4 }}
        transition={{ duration: 0.3 }}
        onClick={() => setOpen(true)}
        className="group relative overflow-hidden rounded-2xl bg-white/10 h-80 cursor-pointer"
      >
        {/* Skeleton placeholder while loading */}
        {!isLoaded && (
          <div className="absolute inset-0 animate-pulse bg-neutral-800/80">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
          </div>
        )}

        <img
          loading="lazy"
          decoding="async"
          src={images}
          alt="portfolio"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover object-top transition-all duration-500 group-hover:scale-110 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        />

        <div className="absolute inset-0 bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100" />
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.button
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
              className="absolute top-6 right-6 text-white hover:text-[#B6FF3B] transition z-10 p-2 rounded-full bg-black/50 hover:bg-black/80"
            >
              <X size={28} />
            </motion.button>

            <motion.img
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              src={images}
              alt="preview"
              className="max-h-[90vh] max-w-[95vw] h-auto w-auto object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
})

export default ImageCard

