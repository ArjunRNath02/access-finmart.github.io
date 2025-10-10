import { easeOut } from "framer-motion";

export const fadeParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

export const fadeItem = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
};
