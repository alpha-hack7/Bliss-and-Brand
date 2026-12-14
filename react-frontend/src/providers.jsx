import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";
import { ToastContainer } from "react-toastify";
import Loader from "./components/general/loader";
import { AuthProvider } from "./context/AuthProvider";
import { ThemeProvider } from "./context/ThemeProvider";

const Providers = ({ children }) => {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <Suspense fallback={<Loader />}>{children}</Suspense>
          <ToastContainer />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default Providers;
