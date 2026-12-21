export function assertAdminEmail(email: unknown) {
  const allowedEmails = (process.env["ADMIN_EMAILS"] ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  if (allowedEmails.length === 0) {
    throw new Error("Admin access is not configured. Set ADMIN_EMAILS on the server.");
  }

  if (typeof email !== "string" || !allowedEmails.includes(email.trim().toLowerCase())) {
    throw new Error("Unauthorized: this account cannot access the admin dashboard.");
  }
}
