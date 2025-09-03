import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

export const query_client = new QueryClient();

export const QueryProvider = ({ children }) => {
  return (
    <QueryClientProvider client={query_client}>{children}</QueryClientProvider>
  );
};
