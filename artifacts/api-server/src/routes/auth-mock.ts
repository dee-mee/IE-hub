import { Router, type IRouter } from "express";
import {
  RegisterBody,
  LoginBody,
  LoginResponse,
  GetCurrentUserResponse,
} from "@workspace/api-zod";

declare module "express-session" {
  interface SessionData {
    userId: number;
    user: any;
  }
}

const router: IRouter = Router();

// Mock user storage (in production, use a real database)
const mockUsers: any[] = [];
let nextId = 1;

router.post("/auth/register", async (req, res): Promise<void> => {
  const parsed = RegisterBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { email, password, fullName } = parsed.data;

  // Check if user already exists
  const existingUser = mockUsers.find(u => u.email === email);
  if (existingUser) {
    res.status(400).json({ error: "User already exists" });
    return;
  }

  // Create new user (without password hashing for simplicity in testing)
  const user = {
    id: nextId++,
    email,
    fullName,
    password, // In production, always hash passwords
    role: "user",
    createdAt: new Date().toISOString(),
  };

  mockUsers.push(user);
  req.session.userId = user.id;
  req.session.user = user;

  const response = LoginResponse.parse({
    id: user.id,
    email: user.email,
    fullName: user.fullName,
  });

  res.status(201).json(response);
});

router.post("/auth/login", async (req, res): Promise<void> => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { email, password } = parsed.data;

  const user = mockUsers.find(u => u.email === email && u.password === password);

  if (!user) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  req.session.userId = user.id;
  req.session.user = user;

  const response = LoginResponse.parse({
    id: user.id,
    email: user.email,
    fullName: user.fullName,
  });

  res.json(response);
});

router.post("/auth/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ error: "Failed to logout" });
      return;
    }
    res.status(204).end();
  });
});

router.get("/auth/me", async (req, res): Promise<void> => {
  if (!req.session.userId || !req.session.user) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const response = GetCurrentUserResponse.parse({
    id: req.session.user.id,
    email: req.session.user.email,
    fullName: req.session.user.fullName,
  });

  res.json(response);
});

export default router;
