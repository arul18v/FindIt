import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 2000 },
  category: { type: String, required: true, trim: true, index: true },
  type: { type: String, enum: ["lost", "found"], required: true, index: true },
  status: { type: String, enum: ["active", "claimed", "returned", "closed"], default: "active", index: true },
  imageUrls: [{ type: String }],
  locationName: { type: String, required: true, trim: true },
  coordinates: {
    latitude: { type: Number, min: -90, max: 90 },
    longitude: { type: Number, min: -180, max: 180 }
  },
  incidentDate: { type: Date, required: true }
}, { timestamps: true });

itemSchema.index({ title: "text", description: "text", locationName: "text" });

export default mongoose.model("Item", itemSchema);
