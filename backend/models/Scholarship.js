import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema({
  "Scholarship Name": String,
  Provider: String,
  "Max Family Income (INR)": Number,
  "Max Award Amount (INR)": Number,
  "Eligibility Type": String,
  officialLink: String   // 👈 ADD THIS LINE
});

export default mongoose.model("Scholarship", scholarshipSchema);