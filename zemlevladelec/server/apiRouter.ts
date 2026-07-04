import { Router, type Request, type Response, type NextFunction } from "express";
import {
  createSessionToken,
  extractBearerToken,
  isValidSession,
  revokeSession,
  verifyPassword,
} from "./auth.js";
import {
  createLead,
  deleteLead,
  listLeads,
  updateLeadStatus,
} from "./leadsStore.js";
import type { LeadStatus } from "../shared/leads.js";

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = extractBearerToken(req.headers.authorization);
  if (!isValidSession(token)) {
    res.status(401).json({ error: "Требуется авторизация" });
    return;
  }
  next();
}

export function createApiRouter(): Router {
  const router = Router();

  router.post("/leads", (req, res) => {
    const name = String(req.body?.name ?? "").trim();
    const phone = String(req.body?.phone ?? "").trim();

    if (!name || name.length < 2) {
      res.status(400).json({ error: "Укажите имя" });
      return;
    }

    if (!phone || phone.length < 6) {
      res.status(400).json({ error: "Укажите корректный телефон" });
      return;
    }

    const lead = createLead({ name, phone });
    res.status(201).json({ ok: true, id: lead.id });
  });

  router.post("/admin/login", (req, res) => {
    const password = String(req.body?.password ?? "");
    if (!verifyPassword(password)) {
      res.status(401).json({ error: "Неверный пароль" });
      return;
    }
    const token = createSessionToken();
    res.json({ token });
  });

  router.post("/admin/logout", requireAdmin, (req, res) => {
    const token = extractBearerToken(req.headers.authorization);
    if (token) revokeSession(token);
    res.json({ ok: true });
  });

  router.get("/admin/leads", requireAdmin, (_req, res) => {
    res.json({ leads: listLeads() });
  });

  router.patch("/admin/leads/:id", requireAdmin, (req, res) => {
    const status = req.body?.status as LeadStatus;
    if (status !== "new" && status !== "processed") {
      res.status(400).json({ error: "Некорректный статус" });
      return;
    }
    const lead = updateLeadStatus(req.params.id, status);
    if (!lead) {
      res.status(404).json({ error: "Заявка не найдена" });
      return;
    }
    res.json({ lead });
  });

  router.delete("/admin/leads/:id", requireAdmin, (req, res) => {
    const deleted = deleteLead(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Заявка не найдена" });
      return;
    }
    res.json({ ok: true });
  });

  return router;
}
