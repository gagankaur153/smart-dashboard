import { Request, Response } from "express";
import { QueryFilter, Types } from "mongoose";
import Lead, { ILead, LeadSource, LeadStatus } from "../models/leadmodel";
import { AuthRequest } from "../middlewares/authmiddleware";
import { AppError } from "../middlewares/errormiddleware";

export const createLead = async (req: AuthRequest, res: Response) => {
  const { name, email, status, source } = req.body;

  const lead = await Lead.create({
    name,
    email,
    status: status || "New",
    source,
    createdBy: req.user?.id
  });

  return res.status(201).json({
    message: "Lead created successfully",
    lead
  });
};

export const getLeads = async (req: AuthRequest, res: Response) => {
  const { status, source, search, sort = "latest", page = "1" } = req.query;

  const limit = 10;
  const currentPage = Math.max(Number(page) || 1, 1);
  const skip = (currentPage - 1) * limit;
  const filter: QueryFilter<ILead> = {};

  if (req.user?.role !== "admin") {
    filter.createdBy = new Types.ObjectId(req.user?.id);
  }

  if (status) filter.status = String(status) as LeadStatus;
  if (source) filter.source = String(source) as LeadSource;

  if (search) {
    const searchTerm = String(search);
    filter.$or = [
      { name: { $regex: searchTerm, $options: "i" } },
      { email: { $regex: searchTerm, $options: "i" } }
    ];
  }

  const sortOption = sort === "oldest" ? 1 : -1;

  const [leads, totalLeads] = await Promise.all([
    Lead.find(filter).sort({ createdAt: sortOption }).skip(skip).limit(limit),
    Lead.countDocuments(filter)
  ]);

  return res.status(200).json({
    message: "Leads fetched successfully",
    leads,
    pagination: {
      totalLeads,
      currentPage,
      totalPages: Math.ceil(totalLeads / limit) || 1,
      limit
    }
  });
};

export const getSingleLead = async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new AppError("Lead not found", 404);
  }

  if (req.user?.role !== "admin" && lead.createdBy.toString() !== req.user?.id) {
    throw new AppError("Access denied", 403);
  }

  return res.status(200).json({ lead });
};

export const updateLead = async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new AppError("Lead not found", 404);
  }

  if (req.user?.role !== "admin" && lead.createdBy.toString() !== req.user?.id) {
    throw new AppError("Access denied", 403);
  }

  const allowedUpdates = {
    name: req.body.name,
    email: req.body.email,
    status: req.body.status,
    source: req.body.source
  };

  const updatedLead = await Lead.findByIdAndUpdate(req.params.id, allowedUpdates, {
    new: true,
    runValidators: true
  });

  return res.status(200).json({
    message: "Lead updated successfully",
    lead: updatedLead
  });
};

export const deleteLead = async (req: AuthRequest, res: Response) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    throw new AppError("Lead not found", 404);
  }

  if (req.user?.role !== "admin" && lead.createdBy.toString() !== req.user?.id) {
    throw new AppError("Access denied", 403);
  }

  await Lead.findByIdAndDelete(req.params.id);

  return res.status(200).json({
    message: "Lead deleted successfully"
  });
};

export const exportLeadsCSV = async (req: Request, res: Response) => {
  const leads = await Lead.find().sort({ createdAt: -1 });

  const csvHeader = "Name,Email,Status,Source,Created At\n";
  const escapeCSV = (value: string | Date) =>
    `"${String(value).replace(/"/g, '""')}"`;

  const csvRows = leads.map((lead) =>
    [lead.name, lead.email, lead.status, lead.source, lead.createdAt.toISOString()]
      .map(escapeCSV)
      .join(",")
  );

  const csvData = csvHeader + csvRows.join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", "attachment; filename=leads.csv");

  return res.status(200).send(csvData);
};
