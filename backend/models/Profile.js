import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    fullName: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    educationLevel: {
      type: String,
      required: true
    },
    caste: {
      type: String,
      required: true
    },
    income: {
      type: Number,
      required: true
    },
    cgpa: {
      type: Number
    },
    city: {
      type: String
    },
    state: {
      type: String
    },
    address: {
      type: String
    }
  },
  { timestamps: true }
);

const Profile = mongoose.model("Profile", profileSchema);

export default Profile;