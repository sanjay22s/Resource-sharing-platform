import Department from "../models/Department.js";
import Subject from "../models/Subject.js";

export const getCategories = async (req, res) => {
  const departments = await Department.find().sort({ name: 1 });
  const subjects = await Subject.find().sort({ name: 1 });
  res.json({ departments, subjects });
};

export const createDepartment = async (req, res) => {
  const { name, description } = req.body;
  const existing = await Department.findOne({ name });
  if (existing)
    return res.status(409).json({ message: "Department already exists" });
  const department = await Department.create({ name, description });
  res.status(201).json(department);
};

export const createSubject = async (req, res) => {
  const { name, department, description } = req.body;
  const existing = await Subject.findOne({ name });
  if (existing)
    return res.status(409).json({ message: "Subject already exists" });
  const subject = await Subject.create({ name, department, description });
  res.status(201).json(subject);
};
