"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  ["Home", "/"],
  ["Blog", "/blog"],
  ["Docs", "/docs"],
  ["Downloads", "/downloads"],
  ["Training", "/training"],
];

export default function SiteShell({ children }) {
  const pathname = usePathname();

  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

useEffect(() => {
  const checkLogin = () => {
    setIsLoggedIn(
      localStorage.getItem("oktacon-demo-session") === "true"
    );
  };

  checkLogin();

  window.addEventListener("oktacon-auth-change", checkLogin);

  return () => {
    window.removeEventListener("oktacon-auth-change", checkLogin);
  };
}, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setDark(localStorage.getItem("tech-theme") === "dark");
      } catch {}

      setReady(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("tech-theme", dark ? "dark" : "light");
      } catch {}
    }
  }, [dark, ready]);

  const isLoginPage = pathname === "/login";

  return (
    <div className={`site ${dark ? "dark" : ""}`}>
      {isLoginPage ? (
        <main className="page-content" id="main-content">
          {children}
        </main>
      ) : (
        <>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>

          <header className="navbar">
            <div className="container nav-inner">
              <Link
                href="/"
                className="logo"
                aria-label="Oktacon Blogs home"
                onClick={() => setMenu(false)}
              >
                <Image
                  src="/images/oktacon-logo.webp"
                  alt="Oktacon Blogs"
                  width={240}
                  height={57}
                  priority
                />
              </Link>

              <nav
                id="main-nav"
                className={menu ? "nav-open" : ""}
                aria-label="Main navigation"
              >
                {navigation.map(([label, href]) => {
                  const active =
                    href === "/"
                      ? pathname === "/"
                      : pathname === href ||
                        pathname.startsWith(href + "/");

                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenu(false)}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>

              <div className="nav-actions">
  {isLoggedIn ? (
    <button
      className="auth-button"
      onClick={() => {
        localStorage.removeItem("oktacon-demo-session");
        setIsLoggedIn(false);
        setMenu(false);
      }}
    >
      Logout
    </button>
  ) : (
    <Link
      href="/login"
      className="auth-button"
      onClick={() => setMenu(false)}
    >
      Login
    </Link>
  )}

  <button
    className="theme-toggle"
    onClick={() => setDark((value) => !value)}
    aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    title={dark ? "Light mode" : "Dark mode"}
  >
    {dark ? "☀" : "◐"}
  </button>

  <button
    className="menu-button"
    aria-label="Toggle navigation"
    aria-expanded={menu}
    aria-controls="main-nav"
    onClick={() => setMenu((value) => !value)}
  >
    ☰
  </button>
</div>

            </div>
          </header>

          <div className="page-content" id="main-content" tabIndex={-1}>
            {children}
          </div>

          <footer className="footer">
            <div className="container footer-inner">
              <div>
                <Link href="/" className="footer-brand">
                  <Image
                    src="/images/oktacon-logo.webp"
                    alt="Oktacon Blogs"
                    width={200}
                    height={47}
                  />
                </Link>

                <p>Developer resources and engineering insights.</p>
              </div>

              <nav className="footer-links" aria-label="Footer navigation">
                {navigation.slice(1).map(([label, href]) => (
                  <Link href={href} key={href}>
                    {label}
                  </Link>
                ))}
              </nav>

              <small>
                © {new Date().getFullYear()} Oktacon. All rights reserved.
              </small>
            </div>
          </footer>
        </>
      )}
    </div>
  );
  
}
