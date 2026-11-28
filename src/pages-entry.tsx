import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider, createRootRouteWithContext, createRoute, Outlet } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Index } from "./routes/index";
import { Login } from "./routes/login";
import { ProtectedAtelier } from "./routes/atelie";
import "./styles.css";
const queryClient = new QueryClient();
const rootRoute = createRootRouteWithContext<{queryClient: QueryClient}>()({
  component: () => <QueryClientProvider client={queryClient}><Outlet /></QueryClientProvider>,
});
const index = createRoute({getParentRoute:()=>rootRoute,path:"/",component:Index});
const login = createRoute({getParentRoute:()=>rootRoute,path:"/login",component:Login});
const atelier = createRoute({getParentRoute:()=>rootRoute,path:"/atelie",component:ProtectedAtelier});
const router = createRouter({routeTree:rootRoute.addChildren([index,login,atelier]),basepath:import.meta.env.BASE_URL,context:{queryClient}});
createRoot(document.getElementById("root")!).render(<RouterProvider router={router}/>);
