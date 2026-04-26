import Scholarship from "../models/Scholarship.js";

export const getRecommendations = async (req, res) => {
  try {
    const { income, category, level } = req.body;

    const scholarships = await Scholarship.find({
      "Max Family Income (INR)": { $gte: income },
      "Eligible Level": { $regex: level, $options: "i" }
    });

    const filtered = scholarships.filter(sch =>
      sch["Category/Gender"] === category ||
      sch["Category/Gender"] === "All"
    );

    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};