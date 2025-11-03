export interface Company {
  id: number;
  name: string;
  industry: string;
  description: string;
  createdAt: string; // ISO datetime string
  updatedAt: string; // ISO datetime string
}

export interface CompanyLocation {
  id: number;
  company_id: number;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompanyContact {
  id: number;
  company_id: number;
  type: string;
  value: string;
  is_primary: boolean;
  createdAt: string;
  updatedAt: string;
}
