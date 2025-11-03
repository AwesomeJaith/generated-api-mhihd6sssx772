import express, { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { validate } from "../middleware/validation";
import { companies, companyLocations, companyContacts } from "../data/mockData";
import { Company, CompanyLocation, CompanyContact } from "../models/company";

const router = express.Router();

// Validation schemas
const getCompaniesQuerySchema = z.object({
  name: z.string().optional(),
});

const getCompanyParamsSchema = z.object({
  id: z.string().regex(/^\d+$/),
});

// GET /api/companies?name=...
router.get(
  "/",
  validate({ query: getCompaniesQuerySchema }),
  (req: Request<{}, {}, {}, z.infer<typeof getCompaniesQuerySchema>>, res: Response, next: NextFunction) => {
    try {
      const { name } = req.query;
      let filteredCompanies = companies;
      if (name) {
        const lowerName = name.toLowerCase();
        filteredCompanies = companies.filter((c) => c.name.toLowerCase().includes(lowerName));
      }
      // Return basic info only
      const result = filteredCompanies.map(({ id, name, industry, description }) => ({
        id,
        name,
        industry,
        description,
      }));
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
);

// GET /api/companies/:id
router.get(
  "/:id",
  validate({ params: getCompanyParamsSchema }),
  (req: Request<z.infer<typeof getCompanyParamsSchema>>, res: Response, next: NextFunction) => {
    try {
      const id = Number(req.params.id);
      const company = companies.find((c) => c.id === id);
      if (!company) {
        res.status(404).json({ error: "Company not found" });
        return;
      }

      // Primary location: first location for company
      const locations = companyLocations.filter((loc) => loc.company_id === id);
      const primaryLocation = locations.length > 0 ? locations[0] : null;

      // All contacts
      const contacts = companyContacts.filter((contact) => contact.company_id === id);

      const response = {
        id: company.id,
        name: company.name,
        industry: company.industry,
        description: company.description,
        primaryLocation: primaryLocation
          ? {
              address_line1: primaryLocation.address_line1,
              address_line2: primaryLocation.address_line2,
              city: primaryLocation.city,
              state: primaryLocation.state,
              postal_code: primaryLocation.postal_code,
              country: primaryLocation.country,
            }
          : null,
        contacts: contacts.map((c) => ({
          id: c.id,
          type: c.type,
          value: c.value,
          is_primary: c.is_primary,
        })),
      };

      res.json(response);
    } catch (error) {
      next(error);
    }
  }
);

export default router;
