import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { MotionProvider } from "@/providers/MotionProvider";
import Layout from "./components/Layout";
import AppRoutes from "./AppRoutes";

const queryClient = new QueryClient();

function AppContent() {
  // Initialize smooth scrolling
  useSmoothScroll();

  return (
    <>
      <ScrollProgress />
      <Layout>
        <AppRoutes />
      </Layout>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <MotionProvider>
            <AppContent />
          </MotionProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
