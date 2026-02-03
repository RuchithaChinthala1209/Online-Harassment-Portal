import { Request, Response } from "express";
import { loginAdmin } from "../services/admin.service";

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ success: false, message: "Username and password required" });

  try {
    const success = await loginAdmin(username, password);
    if (!success) return res.status(401).json({ success: false, message: "Invalid credentials" });
    res.json({ success: true, message: "Logged in" });
  } catch (err) {
    res.status(500).json({ success: false, error: "Login failed" });
  }
};
