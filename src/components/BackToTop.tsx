import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SCROLL_TOP_THRESHOLD } from "@/lib/constants";

interface BackToTopProps {
  onScrollTop?: () => void;
}

export default function BackToTop({ onScrollTop }: BackToTopProps) {
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > SCROLL_TOP_THRESHOLD;
      if (next !== visibleRef.current) {
        visibleRef.current = next;
        setVisible(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    if (onScrollTop) {
      onScrollTop();
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.2 }}
          onClick={handleClick}
          aria-label="回到顶部"
          data-live2d-hover="back-to-top"
          className="fixed bottom-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-accent/90 text-white shadow-lg shadow-accent/30 backdrop-blur-md transition-colors hover:bg-accent-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
