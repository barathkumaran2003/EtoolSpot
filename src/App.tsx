import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { initializeStorage } from "@/lib/mock-api";
import GSTCalculator from "@/pages/tools/gst";
import ExperienceCalculator from "@/pages/tools/experience";
import UnlockPDF from "@/pages/tools/unlock-pdf";
import ImageTool from "@/pages/tools/image-tool";
import TestingTools from "./pages/tools/testing";

// ONLY KEEP WHAT WE NEED
import Tools from "@/pages/tools";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import QRPage from "@/pages/tools/qr";
import BarcodePage from "@/pages/tools/barcode";
import PrivacyPage from "@/pages/tools/privacy";
import TextPage from "@/pages/tools/text";
import NotFound from "@/pages/not-found";
import MainLayout from "@/layouts/MainLayout";
import ESignProPDF from "./pages/tools/esign-pro";

const queryClient = new QueryClient();

// Initialize mock DB
initializeStorage();

function Router() {
  return (
    <Switch>
      {/* 🔥 HOME = TOOL GRID (like iLovePDF) */}
      <Route path="/" component={Tools} />

      {/* 🔥 DIRECT TOOL ACCESS */}
      <Route path="/tool/qr" component={QRPage} />
      <Route path="/tool/barcode" component={BarcodePage} />
      <Route path="/tool/privacy" component={PrivacyPage} />
      <Route path="/tool/text" component={TextPage} />
      <Route path="/tool/image" component={ImageTool} />
      <Route path="/tool/testing" component={TestingTools} />

      <Route path="/tool/esign-pdf" component={ESignProPDF} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/tool/gst" component={GSTCalculator} />
      <Route path="/tool/experience" component={ExperienceCalculator} />
      <Route path="/tool/unlock" component={UnlockPDF} />

      <Route component={NotFound} />
    </Switch>
  );
}

function GlobalSettingsApplier() {
  useEffect(() => {
    const theme = localStorage.getItem("etoolspot_theme") || "dark";
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, []);
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <GlobalSettingsApplier />

        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <MainLayout>
            <Router />
          </MainLayout>
        </WouterRouter>

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
