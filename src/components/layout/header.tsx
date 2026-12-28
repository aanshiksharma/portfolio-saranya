import { useState } from "react";

import { links } from "@/data/links.data";
import { Link } from "react-router-dom";
import Button from "@/components/ui/button";
import { Menu } from "@/components/icons/menu";

export default function Header() {
  const [navigationOpen, setNavigationOpen] = useState<boolean>(false);
  return (
    <>
      <header
        className={`
          pointer-events-none fixed z-100 inset-0
          px-4 py-4
          ${navigationOpen ? "bg-background/1 backdrop-blur-xl" : ""}
          transition-all ease-out duration-300
        `}
      >
        <div
          className={`
            pointer-events-auto flex items-center justify-between
            w-full max-w-sm mx-auto px-6 py-4 rounded-full
            ${navigationOpen ? "bg-background" : "bg-background/80"}
            backdrop-blur-xl
            transition-all ease-out duration-300
          `}
        >
          <Link
            to="/"
            className="text-2xl transition-all ease-out duration-300"
          >
            Saranya
          </Link>

          <nav className="hidden">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={{
                      pathname: link.url,
                      hash: link.hash,
                    }}
                    className="capitalize text-muted-foreground hover:text-foreground transition ease-out duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            variant="ghost"
            onClick={() => {
              setNavigationOpen((prev) => !prev);
            }}
          >
            <Menu />
          </Button>
        </div>
      </header>
    </>
  );
}
