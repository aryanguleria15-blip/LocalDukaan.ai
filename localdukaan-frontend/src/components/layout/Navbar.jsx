
import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Store,
  Menu,
  X,
  ShoppingCart,
  Heart,
  User,
  Crown,
  LogOut,
  LayoutDashboard,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCommerce } from "@/hooks/useCommerce";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Stores", to: "/stores" },
  { label: "Categories", to: "/categories" },
  { label: "AI Assistant", to: "/assistant" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { cartCount, wishlistCount, isPremium } = useCommerce();
  const { isAuthenticated, user, logout, isAdmin, isSeller } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close user dropdown when clicking outside.
  useEffect(() => {
    if (!userMenuOpen) return;

    const close = (event) => {
      if (!event.target.closest("#user-menu-wrapper")) {
        setUserMenuOpen(false);
      }
    };

    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [userMenuOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      setUserMenuOpen(false);
      setMobileOpen(false);
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Unable to log out. Please try again.");
    }
  };

  const navLinkClasses = ({ isActive }) =>
    cn(
      "relative py-2 font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:rounded-full after:bg-gradient-marigold after:transition-all after:duration-300",
      isActive
        ? "text-foreground after:w-full"
        : "after:w-0 hover:after:w-full"
    );

  const roleLabel = isAdmin ? "Admin" : isSeller ? "Seller" : "Member";

  const roleColor = isAdmin
    ? "text-destructive bg-destructive/10"
    : isSeller
      ? "text-jade bg-jade/10"
      : "text-violet bg-violet/10";

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-card/85 shadow-card backdrop-blur-xl"
          : "border-b border-transparent bg-background/60 backdrop-blur-xl"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300",
          scrolled ? "h-16" : "h-20"
        )}
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-2xl font-medium tracking-tight text-foreground"
          aria-label="LocalDukaan.ai home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-marigold text-white shadow-glow-marigold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <Store size={20} aria-hidden="true" />
          </div>

          <span className="font-display">
            Local<span className="text-gradient-marigold">Dukaan</span>
            <span className="text-muted-foreground">.ai</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-6 lg:gap-8 md:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={navLinkClasses}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          {isPremium && (
            <Link
              to="/profile"
              className="mr-1 inline-flex items-center gap-1 rounded-full bg-violet/10 px-2.5 py-1.5 text-xs font-bold text-violet"
            >
              <Crown size={13} />
              Premium
            </Link>
          )}

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
          >
            <Heart size={19} />
            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/10 hover:text-primary"
          >
            <ShoppingCart size={19} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div id="user-menu-wrapper" className="relative ml-2">
              <button
                id="user-menu-btn"
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2.5 rounded-xl border border-border px-3 py-2 font-medium text-foreground transition-all hover:border-primary/40 hover:bg-primary/5"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-marigold text-xs font-bold text-white">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>

                <span className="max-w-24 truncate text-sm">
                  {user?.name?.split(" ")[0]}
                </span>

                <ChevronDown
                  size={14}
                  className={cn(
                    "transition-transform",
                    userMenuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl border border-border bg-card p-2 shadow-card"
                  >
                    <div className="mb-1 px-3 py-2">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user?.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {user?.email}
                      </p>
                      <span
                        className={cn(
                          "mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                          roleColor
                        )}
                      >
                        {roleLabel}
                      </span>
                    </div>

                    <div className="mb-1 h-px bg-border" />

                    <Link
                      to="/profile"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                    >
                      <User size={15} />
                      Profile
                    </Link>

                    {(isAdmin || isSeller) && (
                      <Link
                        to={isAdmin ? "/admin" : "/seller"}
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                      >
                        <LayoutDashboard size={15} />
                        {isAdmin ? "Admin Panel" : "Seller Dashboard"}
                      </Link>
                    )}

                    <Link
                      to="/assistant"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                    >
                      <Sparkles size={15} className="text-violet" />
                      AI Assistant
                    </Link>

                    <div className="my-1 h-px bg-border" />

                    <button
                      type="button"
                      id="logout-btn"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <LogOut size={15} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="ml-2 rounded-xl border border-border px-5 py-2 font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-soft"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-gradient-marigold px-6 py-2.5 font-semibold text-white shadow-glow-marigold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted"
              >
                Get Started →
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-border bg-card md:hidden"
            aria-label="Mobile"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    cn(
                      "rounded-xl px-4 py-3 font-medium text-muted-foreground transition-colors",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted hover:text-foreground"
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="mt-2 flex items-center gap-2 border-t border-border pt-4">
                <Link
                  to="/wishlist"
                  onClick={closeMobileMenu}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-3 font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Heart size={18} />
                  Wishlist
                </Link>

                <Link
                  to="/cart"
                  onClick={closeMobileMenu}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-3 font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <ShoppingCart size={18} />
                  Cart
                </Link>
              </div>

              {isAuthenticated ? (
                <>
                  <div className="mt-3 rounded-2xl border border-border bg-muted/50 p-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-marigold text-sm font-bold text-white">
                        {user?.name?.[0]?.toUpperCase() || "U"}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {user?.name}
                        </p>
                        <span
                          className={cn(
                            "inline-flex items-center rounded-full px-1.5 py-px text-[10px] font-bold uppercase tracking-wide",
                            roleColor
                          )}
                        >
                          {roleLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/profile"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm text-foreground hover:bg-muted"
                  >
                    <User size={16} />
                    Profile
                  </Link>

                  {(isAdmin || isSeller) && (
                    <Link
                      to={isAdmin ? "/admin" : "/seller"}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm text-foreground hover:bg-muted"
                    >
                      <LayoutDashboard size={16} />
                      {isAdmin ? "Admin Panel" : "Seller Dashboard"}
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm text-destructive hover:bg-destructive/10"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <div className="mt-2 flex items-center gap-3">
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border py-3 font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <User size={18} />
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="flex-1 rounded-xl bg-gradient-marigold py-3 text-center font-semibold text-white shadow-glow-marigold"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
