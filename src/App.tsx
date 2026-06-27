import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Preloader from "@/components/Preloader";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useState } from "react";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Preloader onComplete={() => setLoaded(true)} />
        <WouterRouter base="/">
          <div
            className="dark min-h-screen bg-background text-foreground"
            style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
          >
            <Router />
          </div>
        </WouterRouter>
        <WhatsAppFloat />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
