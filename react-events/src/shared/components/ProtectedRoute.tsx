import React, { type PropsWithChildren } from "react";
import { Navigate } from "react-router";

const ProtectedRoute = (props: PropsWithChildren) => {
  const iSloggedIn = false;

  if (!iSloggedIn) {
    return <Navigate to="/login" />;
  }

  return props.children;
};

export default ProtectedRoute;
