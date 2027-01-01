
"use client";

import toast from "react-hot-toast";

// 1. Copy article link to clipboard
export async function copyLink(url = window.location.href) {
  try {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  } catch {
    toast.error("Failed to copy link.");
  }
}

// 2. Copy code to clipboard
export async function copyCode(code) {
  try {
    await navigator.clipboard.writeText(code);
    toast.success("Code copied successfully!");
  } catch {
    toast.error("Failed to copy code.");
  }
}

// 3. Validate email address
export function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.trim())) {
    toast.error("Please enter a valid email address.");
    return false;
  }

  return true;
}
