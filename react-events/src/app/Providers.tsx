import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { createBrowserRouter, RouterProvider } from "react-router";
import App from "../App";
import ContactPage from "../features/contact/pages/ContactPage";
import EventsPage from "../features/events/pages/EventsPage";
import EventsDetailPage from "../features/events/pages/EventsDetailPage";
import FavoritesProvider from "../features/events/context/FavoritesProvider";
import FavoritesPage from "../features/favorites/pages/FavoritesPage";
import RootLayout from "../shared/layout/RootLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ProtectedRoute from "../shared/components/ProtectedRoute";
import AuthProvider from "../features/auth/context/AuthProvider";

const queryClient = new QueryClient({});

const browserRouter = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/events",
        children: [
          {
            index: true,
            element: (
              <ProtectedRoute>
                <EventsPage />
              </ProtectedRoute>
            ),
          },
          {
            path: ":id",
            element: <EventsDetailPage />,
          },
          {
            path: ":id/venues",
            element: <App />,
          },
        ],
      },
      {
        path: "favorites",
        element: <FavoritesPage />,
      },
      {
        path: "/contact",
        element: <ContactPage />,
      },
    ],
  },
  {
    path: "login",
    element: <LoginPage />,
  },
  {
    path: "register",
    element: <RegisterPage />,
  },
  // {
  //   path: "/admin",
  //   element: <AdminLayout />,
  //   children: []
  // }
]);

const Providers = () => {
  return (
    <FavoritesProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RouterProvider router={browserRouter} />
        </AuthProvider>
      </QueryClientProvider>
    </FavoritesProvider>
  );
};

export default Providers;
