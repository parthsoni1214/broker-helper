import { Route, Switch, Router as WouterRouter } from 'wouter';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import BottomNav from '@/components/BottomNav';
import { LanguageProvider } from '@/lib/i18n';

// Pages
import Dashboard from '@/pages/Dashboard';
import PropertyList from '@/pages/PropertyList';
import PropertyForm from '@/pages/PropertyForm';
import PropertyDetail from '@/pages/PropertyDetail';
import ClientList from '@/pages/ClientList';
import ClientForm from '@/pages/ClientForm';
import Tasks from '@/pages/Tasks';
import Search from '@/pages/Search';

function Router() {
  return (
    <div className="pb-[68px] min-h-screen bg-gray-50 flex flex-col">
      <Switch>
        <Route path="/" component={Dashboard} />

        <Route path="/properties" component={PropertyList} />
        <Route path="/properties/add" component={PropertyForm} />
        <Route path="/properties/:id/edit" component={PropertyForm} />
        <Route path="/properties/:id" component={PropertyDetail} />

        <Route path="/clients" component={ClientList} />
        <Route path="/clients/add" component={ClientForm} />
        <Route path="/clients/:id/edit" component={ClientForm} />

        <Route path="/tasks" component={Tasks} />
        <Route path="/search" component={Search} />

        <Route component={NotFound} />
      </Switch>
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <TooltipProvider>
        <WouterRouter>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </LanguageProvider>
  );
}

export default App;
