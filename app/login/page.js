
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./login.module.css";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("");
  const router = useRouter();

  function handleSubmit(event) {
  event.preventDefault();

  localStorage.setItem("oktacon-demo-session", "true");

  window.dispatchEvent(new Event("oktacon-auth-change"));

  router.push("/");
}

  function handleSocialLogin(provider) {
    setStatus(
      `${provider} authentication will be connected in the integration phase.`
    );
  }

  return (
    <main className={styles.loginPage}>
      {/* Left branding section */}
      <section className={styles.brandPanel}>
        <Link href="/" className={styles.brandLogo}>
          <Image
            src="/images/oktacon-logo.webp"
            alt="Oktacon"
            width={210}
            height={50}
            priority
          />
        </Link>

        <div className={styles.brandContent}>
          <span className={styles.eyebrow}>
            TECHNOLOGY · INNOVATION · KNOWLEDGE
          </span>

          <h1>
            Build your knowledge.
            <br />
            <span>Shape the future.</span>
          </h1>

          <p>
            Explore technology, discover new ideas and
            stay connected with the world of software
            engineering.
          </p>

          <div className={styles.brandLine} />

          <div className={styles.brandFooter}>
            <span>INSIGHTS THAT MOVE TECHNOLOGY FORWARD</span>
          </div>
        </div>

        <div className={styles.decorCircle} />
      </section>

      {/* Right login section */}
      <section className={styles.formPanel}>
        <div className={styles.formContainer}>
          <Link href="/" className={styles.backLink}>
            ← Back to website
          </Link>

          <div className={styles.formHeading}>
            <span className={styles.welcomeLabel}>
              WELCOME BACK
            </span>

            <h2>Sign in to Oktacon</h2>

            <p>
              Enter your details to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <div className={styles.passwordLabel}>
                <label htmlFor="password">Password</label>
                <button
                  type="button"
                  className={styles.forgotButton}
                  onClick={() =>
                    setStatus(
                      "Password recovery will be available after authentication is connected."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className={styles.passwordInput}>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className={styles.rememberRow}>
              <label>
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
            </div>

            <button type="submit" className={styles.signInButton}>
              Sign in
              <span>→</span>
            </button>
          </form>

          {status && (
            <p className={styles.statusMessage} role="status">
              {status}
            </p>
          )}

          <div className={styles.divider}>
            <span />
            <p>OR CONTINUE WITH</p>
            <span />
          </div>

          <div className={styles.socialButtons}>
            <button
              type="button"
              onClick={() => handleSocialLogin("Google")}
            >
              <span className={styles.googleIcon}>G</span>
              Google
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin("GitHub")}
            >
              <span className={styles.githubIcon}>GH</span>
              GitHub
            </button>
          </div>

          <div className={styles.securityNote}>
            <span>◇</span>
            <p>Your account security matters to us.</p>
          </div>

          <p className={styles.bottomText}>
            © {new Date().getFullYear()} Oktacon. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
