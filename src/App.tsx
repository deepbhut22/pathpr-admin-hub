
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import RecentDraws from "./pages/RecentDraws";
import LatestNews from "./pages/LatestNews";
import Consultants from "./pages/Consultants";
import NotFound from "./pages/NotFound";
import useAdminStore from "./store/adminStore";
import { useEffect } from "react";
import useAdminData from "./hooks/adminData";
import Login from "./pages/Login";
import BlogManagement from "./pages/Blogs";
  // const queryClient = new QueryClient();



const App = () => {

  const { isLoading } = useAdminStore();
  const { login } = useAdminData();

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">
      <div className="w-10 h-10 border-t-transparent border-solid animate-spin rounded-full border-blue-500 border-8"></div>
    </div>;
  }

  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
            <Route path="/" element={
              <ProtectedRoute>
                <MainLayout><Dashboard /></MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/draws" element={
              <ProtectedRoute>
                <MainLayout><RecentDraws /></MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/news" element={
              <ProtectedRoute>
                <MainLayout><LatestNews /></MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/consultants" element={
              <ProtectedRoute>
                <MainLayout><Consultants /></MainLayout>
              </ProtectedRoute>
            } />
            <Route path="/blogs" element={
              <ProtectedRoute>
                <MainLayout><BlogManagement /></MainLayout>
              </ProtectedRoute>
            } />

          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  // </QueryClientProvider>
);
}
export default App;



interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const isAuthenticated = useAdminStore((state) => state.isAuthenticated);
  const isLoading = useAdminStore((state) => state.isLoading);
  const location = useLocation();

  // Show loading spinner while checking authentication status
  if (isLoading) {
    return <div className="flex justify-center items-center h-screen">
      <div className="w-10 h-10 border-t-transparent border-solid animate-spin rounded-full border-blue-500 border-8"></div>
    </div>;
    // return <LoadingSpinner fullScreen size="large" message="Verifying access..." />;
  }

  // Only redirect if we've finished loading AND user is not authenticated
  if (!isLoading && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User is authenticated, show the protected content
  return <>{children}</>;
}
