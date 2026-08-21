/**
 * Local email/password (this app's Better Auth DB — not the broker).
 *
 * Flip `emailAndPasswordEnabled` here. Do not rewrite `server.ts`.
 *
 * Password-reset email is not wired to SMTP in the starter. `sendResetPassword`
 * stores the link on the server so the forgot-password page can show it in
 * preview. Replace this callback with a real mailer when you ship.
 */
export const emailAndPasswordEnabled = true;

type ResetMail = { user: { email: string }; url: string };

const resetStore = globalThis as typeof globalThis & {
  __meridianResetLinks__?: Map<string, string>;
};

function inbox() {
  resetStore.__meridianResetLinks__ ??= new Map();
  return resetStore.__meridianResetLinks__;
}

export function rememberResetLink(email: string, url: string) {
  inbox().set(email.trim().toLowerCase(), url);
}

export function takeResetLink(email: string) {
  return inbox().get(email.trim().toLowerCase()) ?? null;
}

export async function sendResetPassword({ user, url }: ResetMail) {
  rememberResetLink(user.email, url);
  console.info(`[meridian] password reset for ${user.email}\n${url}`);
}

export const emailAndPasswordOptions = {
  enabled: true as const,
  minPasswordLength: 8,
  sendResetPassword,
};
