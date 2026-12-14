import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";

const ROUTE_TITLES: { path: string; title: string }[] = [
  { path: "/", title: "My Projects" },
  { path: "/projects/create", title: "Create Project" },
  { path: "/projects/:projectId", title: "Project Details" },
  { path: "/projects/:projectId/edit", title: "Edit Project" },
  { path: "/projects/:projectId/team", title: "Manage Team" },
  { path: "/profile", title: "My Profile" },
  { path: "/profile/password", title: "Change Password" },
  { path: "/auth/login", title: "Login" },
  { path: "/auth/register", title: "Create Account" },
  { path: "/auth/confirm-account", title: "Confirm Account" },
  { path: "/auth/request-code", title: "Request Code" },
  { path: "/auth/forgot-password", title: "Reset Password" },
  { path: "/auth/new-password", title: "New Password" },
];

export default function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const match = ROUTE_TITLES.find((route) =>
      matchPath({ path: route.path, end: true }, pathname),
    );
    const title = match ? match.title : "Page Not Found";
    document.title = `${title} - SprintDeck`;
  }, [pathname]);

  return null;
}
