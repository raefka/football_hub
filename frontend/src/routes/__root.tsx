import { Outlet, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GoogleOAuthProvider } from '@react-oauth/google';


const queryClient = new QueryClient();
const client_id = import.meta.env.VITE_CLIENT_ID;
console.log(client_id)

export const Route = createRootRoute({
  component: () => (
    <>
    <GoogleOAuthProvider clientId={client_id!}>
      <QueryClientProvider client={queryClient}>
        <Outlet />
        <TanStackRouterDevtools />
      </QueryClientProvider>
      </GoogleOAuthProvider>
    </>
  ),
});
