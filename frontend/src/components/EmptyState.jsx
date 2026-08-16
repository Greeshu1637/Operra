import { motion } from "framer-motion";

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      {Icon && (
        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
          <Icon className="h-10 w-10 text-slate-400" />
        </div>
      )}
      <h3 className="mb-2 text-lg font-semibold text-slate-800">{title}</h3>
      {description && (
        <p className="mb-6 max-w-md text-sm text-slate-500">{description}</p>
      )}
      {action}
    </motion.div>
  );
}
