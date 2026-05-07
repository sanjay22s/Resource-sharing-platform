import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    category: { type: String, required: true },
    department: { type: String, required: true },
    subject: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileType: { type: String, required: true },
    cloudinaryId: { type: String },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    downloads: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    tags: [String],
    previewImage: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model("Resource", resourceSchema);
