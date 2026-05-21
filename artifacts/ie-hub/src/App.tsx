import { Switch, Route, Redirect, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/auth-context";
import ProtectedRoute from "@/components/protected-route";
import NotFound from "@/pages/not-found";
import Layout from "./components/layout";
import Home from "./pages/home";
import About from "./pages/about";
import Resources from "./pages/resources";
import Research from "./pages/research";
import Training from "./pages/training";
import CourseDetails from "./pages/course-details";
import News from "./pages/news";
import Members from "./pages/members";
import Donate from "./pages/donate";
import Contact from "./pages/contact";
import Accessibility from "./pages/accessibility";
import Login from "./pages/login";
import Register from "./pages/register";
import AdminDashboard from "./pages/admin/dashboard";
import AdminUsers from "./pages/admin/users";
import AdminCourses from "./pages/admin/courses";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/resources" component={Resources} />
        <Route path="/research" component={Research} />
        <Route path="/news" component={News} />
        <Route path="/members" component={Members} />
        <Route path="/donate" component={Donate} />
        <Route path="/contact" component={Contact} />
        <Route path="/accessibility" component={Accessibility} />
        
        {/* Authentication Routes */}
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        
        {/* Protected eLearning Routes */}
        <Route path="/training">
          <ProtectedRoute>
            <Training />
          </ProtectedRoute>
        </Route>
        <Route path="/training/:id">
          <ProtectedRoute>
            <CourseDetails />
          </ProtectedRoute>
        </Route>
        
        {/* eLearning Redirects */}
        <Route path="/elearning">
          <Redirect to="/training" />
        </Route>
        <Route path="/courses">
          <Redirect to="/training" />
        </Route>
        <Route path="/academy">
          <Redirect to="/training" />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin">
          <ProtectedRoute requireAdmin>
            <AdminDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/users">
          <ProtectedRoute requireAdmin>
            <AdminUsers />
          </ProtectedRoute>
        </Route>
        <Route path="/admin/courses">
          <ProtectedRoute requireAdmin>
            <AdminCourses />
          </ProtectedRoute>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
