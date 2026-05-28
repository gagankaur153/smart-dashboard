import { NextFunction, Request, Response } from "express";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const leadStatuses = ["New", "Contacted", "Qualified", "Lost"];
const leadSources = ["Website", "Instagram", "Referral"];
const userRoles = ["admin", "sales"];

const fail = (res: Response, message: string) =>
  res.status(400).json({ message, success: false });

export const validateRegister = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return fail(res, "Name, email and password are required");
  }

  if (!emailPattern.test(email)) {
    return fail(res, "Valid email is required");
  }

  if (String(password).length < 6) {
    return fail(res, "Password must be at least 6 characters");
  }

  if (role && !userRoles.includes(role)) {
    return fail(res, "Role must be either admin or sales");
  }

  next();
};

export const validateLogin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return fail(res, "Email and password are required");
  }

  if (!emailPattern.test(email)) {
    return fail(res, "Valid email is required");
  }

  next();
};

export const validateLead = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name, email, status, source } = req.body;

  if (!name || !email || !source) {
    return fail(res, "Name, email and source are required");
  }

  if (!emailPattern.test(email)) {
    return fail(res, "Valid lead email is required");
  }

  if (status && !leadStatuses.includes(status)) {
    return fail(res, "Invalid lead status");
  }

  if (!leadSources.includes(source)) {
    return fail(res, "Invalid lead source");
  }

  next();
};

export const validateLeadUpdate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, status, source } = req.body;

  if (email && !emailPattern.test(email)) {
    return fail(res, "Valid lead email is required");
  }

  if (status && !leadStatuses.includes(status)) {
    return fail(res, "Invalid lead status");
  }

  if (source && !leadSources.includes(source)) {
    return fail(res, "Invalid lead source");
  }

  next();
};
