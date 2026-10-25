import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

/**
 * @param {{ items: { label: string, to?: string }[] }} props
 * Last item is rendered as plain text (current page).
 */
const Breadcrumb = ({ items = [] }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <Link
        to="/"
        className="flex items-center gap-1 rounded-md p-1 transition-colors hover:text-primary"
        aria-label="Home"
      >
        <Home size={15} />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-1.5">
            <ChevronRight size={14} className="text-border" aria-hidden="true" />
            {isLast || !item.to ? (
              <span className="max-w-[220px] truncate font-medium text-foreground" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="max-w-[160px] truncate rounded-md transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
