import mongoose from "mongoose";

const downloadSchema = new mongoose.Schema(
  {
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resource",
      required: true,
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    downloadedAt: { type: Date, default: Date.now },
    ipAddress: { type: String },
  },
  { timestamps: true },
);

export default mongoose.model("Download", downloadSchema);
