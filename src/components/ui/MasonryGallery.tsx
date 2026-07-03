import { motion } from 'framer-motion';
import { LazyImage, cn } from './LazyImage';

interface MasonryGalleryProps {
  items: { id: string; url: string; alt: string }[];
  className?: string;
}

export function MasonryGallery({ items, className }: MasonryGalleryProps) {
  return (
    <div className={cn("columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4", className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "100px" }}
          transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
          className="break-inside-avoid"
        >
          <div className="relative group overflow-hidden rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
            <LazyImage
              src={item.url}
              alt={item.alt}
              className="w-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span className="text-white text-sm font-medium tracking-widest uppercase">View</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
