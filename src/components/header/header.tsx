"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Search } from "lucide-react";
import styles from "./style.module.scss";
import { background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { CommandPalette } from "./command-palette";

interface HeaderProps {
  loader?: boolean;
  githubStars?: React.ReactNode;
}

const NAV_ITEMS = [
  { label: "Home", href: "/#hero", id: "hero" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Contact", href: "/contact", id: "contact" },
  { label: "Resume", href: "/resume", id: "resume" },
];

const Header = ({ loader, githubStars }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (pathname?.startsWith("/resume")) {
      setActiveSection("resume");
      return;
    }
    if (pathname?.startsWith("/contact")) {
      setActiveSection("contact");
      return;
    }
    if (!isHome) return;

    const sectionIds = ["hero", "about", "skills", "projects", "contact"];
    const onScroll = () => {
      const scrollY = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome, pathname]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-20 border-b border-border bg-background/80 backdrop-blur-md shadow-[0_18px_60px_rgba(0,0,0,0.16)]"
        )}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{
          delay: loader ? 3.5 : 0,
          duration: 0.6,
        }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 md:px-8">
          {/* Left: Monospace brand logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-mono text-sm font-bold tracking-tight text-foreground transition-opacity hover:opacity-80"
            >
              [abhishek.dev]
            </Link>
            <div className="hidden lg:flex items-center">{githubStars}</div>
          </div>

          {/* Center: Pill nav */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 rounded-full border border-border bg-surface/90 px-1.5 py-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-foreground/15 text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Theme Toggle, Hire Me CTA, Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search portfolio (Cmd+K)"
              title="Search (Cmd+K)"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface">
              <FunnyThemeToggle className="h-4 w-4" />
            </div>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-background transition-transform hover:scale-[1.02]"
            >
              HIRE ME
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <Button
              variant={"ghost"}
              onClick={() => setIsActive(!isActive)}
              aria-label={isActive ? "Close menu" : "Open menu"}
              aria-expanded={isActive}
              className={cn(
                styles.el,
                "md:hidden m-0 p-2 h-9 w-9 rounded-full border border-border bg-surface flex items-center justify-center"
              )}
            >
              <div
                className={`${styles.burger} ${
                  isActive ? styles.burgerActive : ""
                }`}
              />
            </Button>
          </div>
        </div>

        <motion.div
          variants={background}
          initial="initial"
          animate={isActive ? "open" : "closed"}
          onClick={() => setIsActive(false)}
          className={styles.background}
        />
        <AnimatePresence mode="wait">
          {isActive && <Nav setIsActive={setIsActive} />}
        </AnimatePresence>
      </motion.header>

      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

export default Header;
