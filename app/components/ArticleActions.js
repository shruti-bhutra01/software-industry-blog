
"use client";

import { copyLink, copyCode } from "./toastUtils";

export function CopyLinkButton() {
  return (
    <button
      type="button"
      className="secondary-button"
      onClick={() => copyLink()}
    >
      🔗 Copy link
    </button>
  );
}

export function CopyCodeButton({ code }) {
  return (
    <button
      type="button"
      className="secondary-button"
      onClick={() => copyCode(code)}
    >
      Copy code
    </button>
  );
}
