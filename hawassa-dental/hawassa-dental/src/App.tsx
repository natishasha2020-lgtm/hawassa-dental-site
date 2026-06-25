import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ServicePage from "@/pages/services/ServicePage";
import { getServiceBySlug } from "@/data/services";
import DoctorChat from "@/components/DoctorChat";
import AppointmentModal from "@/components/AppointmentModal";

const queryClient = new QueryClient();

function ServiceRoute({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) return <NotFound />;
  return <ServicePage service={service} />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services/:slug" component={ServiceRoute} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
        <DoctorChat />
        <AppointmentModal />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
