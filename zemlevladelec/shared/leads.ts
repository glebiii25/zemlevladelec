export type LeadStatus = "new" | "processed";

export interface Lead {
  id: string;
  name: string;
  phone: string;
  status: LeadStatus;
  createdAt: string;
}

export interface CreateLeadInput {
  name: string;
  phone: string;
}
