import { createContext, useContext, ReactNode, useEffect } from "react";
import { 
  useGetCurrentUser, 
  useLogin, 
  useRegister, 
  useLogout,
  User 
} from "@workspace/api-client-react";
import { toast } from "./use-toast";
import { useQueryClient } from "@tanstack/react-query";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const { data: user, isLoading, error } = useGetCurrentUser({
    query: {
      retry: false,
      staleTime: Infinity,
    }
  });

  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const logoutMutation = useLogout();

  const login = async (data: any) => {
    try {
      await loginMutation.mutateAsync({ data });
      queryClient.invalidateQueries({ queryKey: ["/auth/me"] });
      toast({ title: "Welcome back!", description: "Successfully logged in." });
    } catch (err: any) {
      toast({ 
        title: "Login failed", 
        description: err.data?.error || "Invalid credentials", 
        variant: "destructive" 
      });
      throw err;
    }
  };

  const register = async (data: any) => {
    try {
      await registerMutation.mutateAsync({ data });
      queryClient.invalidateQueries({ queryKey: ["/auth/me"] });
      toast({ title: "Account created", description: "Successfully registered." });
    } catch (err: any) {
      toast({ 
        title: "Registration failed", 
        description: err.data?.error || "Could not create account", 
        variant: "destructive" 
      });
      throw err;
    }
  };

  const logout = async () => {
    try {
      await logoutMutation.mutateAsync({});
      queryClient.setQueryData(["/auth/me"], null);
      toast({ title: "Logged out", description: "See you soon!" });
    } catch (err) {
      toast({ title: "Logout failed", variant: "destructive" });
    }
  };

  return (
    <AuthContext.Provider value={{ user: user || null, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
