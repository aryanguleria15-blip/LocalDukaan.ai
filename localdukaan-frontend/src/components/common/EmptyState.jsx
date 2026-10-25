import { motion } from "framer-motion";
import { SearchX } from "lucide-react";

/**
 * Reusable empty-state block.
 *
 * @param {object} props
 * @param {React.ComponentType} [props.icon] - lucide-react icon component
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {React.ReactNode} [props.action] - optional CTA (e.g. a Button/Link)
 */
const EmptyState = ({ icon: Icon = SearchX, title, description, action }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-20 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon size={30} aria-hidden="true" />
      </div>

      <h3 className="mt-6 text-2xl font-bold text-foreground">{title}</h3>

      {description && (
        <p className="mt-2 max-w-sm text-muted-foreground">{description}</p>
      )}

      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
};

export default EmptyState;
