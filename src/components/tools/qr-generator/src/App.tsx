import { Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { AppLayout } from "@/components/layout/app-layout";
import Dashboard from "@/pages/dashboard";
import GeneratePage from "@/pages/generate";
import HistoryPage from "@/pages/history";
import SettingsPage from "@/pages/settings";
import DownloadPage from "@/pages/download";

export function QRAppRouter() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/generate" component={GeneratePage} />
        <Route path="/history" component={HistoryPage} />
        <Route path="/settings" component={SettingsPage} />
        <Route path="/download" component={DownloadPage} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

export function EmbeddedQRApp() {
  return (
    <TooltipProvider>
      <QRAppRouter />
      <Toaster />
    </TooltipProvider>
  );
}

function App() {
  return <EmbeddedQRApp />;
}

export default App;
