import Profile from "../models/Profile.js";
import Scholarship from "../models/Scholarship.js";


// 🔹 Create Profile
// 🔹 Create OR Update Profile
export const createProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    const profile = await Profile.findOneAndUpdate(
      { user: userId },        // Find by logged-in user
      {
        fullName: req.body.fullName,
        phone: req.body.phone,
        educationLevel: req.body.educationLevel,
        caste: req.body.caste,
        income: req.body.income,
        cgpa: req.body.cgpa,
        city: req.body.city,
        state: req.body.state,
        address: req.body.address
      },
      { new: true, upsert: true }  // 🔥 This makes it CREATE if not exists, UPDATE if exists
    );

    res.status(200).json({
      message: "Profile saved successfully",
      profile
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Get Logged-in User Profile
export const getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.json(profile);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMatchedScholarships = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const matchedScholarships = await Scholarship.find({
  "Max Family Income (INR)": { $gte: profile.income },
  $or: [
    { "Category/Gender": { $regex: profile.caste, $options: "i" } },
    { "Category/Gender": "All" }
  ],
  "Eligible Level": { $regex: profile.educationLevel, $options: "i" }
});

    res.json({
      totalMatches: matchedScholarships.length,
      matchedScholarships
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};