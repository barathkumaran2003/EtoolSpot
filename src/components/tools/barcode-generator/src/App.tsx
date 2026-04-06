import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "@/components/layout/Layout";
import Dashboard from "@/pages/Dashboard";
import  Generate  from "@/pages/Generate";
import { BulkUpload } from "@/pages/BulkUpload";
import { History } from "@/pages/History";
import { Settings } from "@/pages/Settings";
import NotFound from "@/pages/not-found";
import { useEffect } from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function ThemeInitializer() {
  // Initialize theme from localStorage before render
  useEffect(() => {
    try {
      const data = localStorage.getItem("barcode_settings");
      if (data) {
        const settings = JSON.parse(data);
        if (settings.theme === "light") {
          document.documentElement.classList.add("light");
          document.documentElement.classList.remove("dark");
        } else {
          document.documentElement.classList.add("dark");
          document.documentElement.classList.remove("light");
        }
      }
    } catch (e) {
      // fallback to dark
    }
  }, []);
  return null;
}

export  function BarcodeAppRouter() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/generate" component={Generate} />
        <Route path="/bulk" component={BulkUpload} />
        <Route path="/history" component={History} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

export function EmbeddedBarcodeApp() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeInitializer />
        <BarcodeAppRouter />
        <Toaster position="bottom-right" />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function App() {
  return <EmbeddedBarcodeApp />;
}

export default App;
