import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  hover = false,
  padding = "default",
  ...props
}) {
  const paddings = {
    none: "",
    sm: "p-4",
    default: "p-6",
    lg: "p-8",
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      className={`
        bg-white rounded-[20px] shadow-lg shadow-slate-200/50
        border border-slate-100 transition-shadow
        ${hover ? "hover:shadow-xl cursor-pointer" : ""}
        ${paddings[padding]} ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
