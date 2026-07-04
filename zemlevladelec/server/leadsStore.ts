import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { nanoid } from "nanoid";
import type { CreateLeadInput, Lead, LeadStatus } from "../shared/leads.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, "..", "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readLeads(): Lead[] {
  ensureDataDir();
  if (!fs.existsSync(LEADS_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(LEADS_FILE, "utf-8");
    return JSON.parse(raw) as Lead[];
  } catch {
    return [];
  }
}

function writeLeads(leads: Lead[]) {
  ensureDataDir();
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
}

export function createLead(input: CreateLeadInput): Lead {
  const leads = readLeads();
  const lead: Lead = {
    id: nanoid(),
    name: input.name.trim(),
    phone: input.phone.trim(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
  leads.unshift(lead);
  writeLeads(leads);
  return lead;
}

export function listLeads(): Lead[] {
  return readLeads();
}

export function updateLeadStatus(id: string, status: LeadStatus): Lead | null {
  const leads = readLeads();
  const index = leads.findIndex((lead) => lead.id === id);
  if (index === -1) return null;
  leads[index] = { ...leads[index], status };
  writeLeads(leads);
  return leads[index];
}

export function deleteLead(id: string): boolean {
  const leads = readLeads();
  const next = leads.filter((lead) => lead.id !== id);
  if (next.length === leads.length) return false;
  writeLeads(next);
  return true;
}
