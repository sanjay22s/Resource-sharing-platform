import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    description: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model("Subject", subjectSchema);
