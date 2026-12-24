export function canAccessDashboard(role?: string | null) {
  return role === "SUPER_ADMIN" || role === "CONTENT_EDITOR";
}
