import { useState } from 'react';
import { motion } from 'framer-motion';

export interface CardItem {
  src: string;
  alt: string;
}

const CARD_LAYOUT = [
  { rotate: -8, y: 12 },
  { rotate: -4, y: 4 },
  { rotate: 0, y: 0 },
  { rotate: 4, y: 4 },
  { rotate: 2, y: 12 },
];

export function FannedCardStack({ cards = [] }: { cards?: CardItem[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="flex items-center justify-center py-10">
      <div className="flex items-center">
        {cards.map((card, index) => {
          const base = CARD_LAYOUT[index] ?? { rotate: 0, y: 0 };
          const isHovered = hoveredIdx === index;

          // Push neighboring cards outward when one is hovered
          let pushX = 0;
          if (hoveredIdx !== null && !isHovered) {
            pushX = index < hoveredIdx ? -22 : 22;
          }

          return (
            <motion.div
              key={index}
              onHoverStart={() => setHoveredIdx(index)}
              onHoverEnd={() => setHoveredIdx(null)}
              initial={{ opacity: 0, y: 40, scale: 0.85, rotate: 0 }}
              whileInView={{
                opacity: 1,
                y: base.y,
                scale: 1,
                rotate: base.rotate,
              }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{
                x: pushX,
                y: isHovered ? base.y - 16 : base.y,
                scale: isHovered ? 1.08 : 1,
                rotate: isHovered ? 0 : base.rotate,
                zIndex: isHovered ? 20 : index + 1,
              }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: hoveredIdx === null ? index * 0.07 : 0,
              }}
              className={`relative h-[220px] w-[200px] cursor-pointer overflow-hidden rounded-[20px] border-[5px] border-white bg-white shadow-[0_14px_30px_rgba(15,23,42,0.18)] ${
                index !== 0 ? '-ml-20 sm:-ml-24' : ''
              }`}
            >
              <img
                src={card.src}
                alt={card.alt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
