import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, maxlength: 120 },
  message: { type: String, required: true, maxlength: 500 },
  link: { type: String, default: "" },
  isRead: { type: Boolean, default: false, index: true }
}, { timestamps: true });

export default mongoose.model("Notification", notificationSchema);
