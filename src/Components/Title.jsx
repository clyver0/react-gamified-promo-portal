import { motion } from "motion/react";
import { Animation } from "../data/Animation";

export const Title = ({ className, alt, titleImg }) => {
  return (
    <motion.div
      {...Animation()}

    >
      <img className={` title ${className}`} src={titleImg} alt={alt} />
    </motion.div>
  );
};
