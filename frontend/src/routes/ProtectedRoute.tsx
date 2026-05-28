import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/axios";

interface Props {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const [auth, setAuth] = useState<"loading" | "yes" | "no">("loading");

  useEffect(() => {
    api
      .get("/auth/me")
      .then(() => setAuth("yes"))
      .catch(() => setAuth("no"));
  }, []);

  if (auth === "loading") {
    return <div className="p-6 text-center">Checking auth...</div>;
  }

  if (auth === "no") {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
