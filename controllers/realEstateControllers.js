const {
  getAllCampaigns,
  getAllProjects,
  getAllAmenities,
  getAllLocations,
  getAllProjectHighlights,
  getAllProjectBenefits,
  getAllProjectOverview,
  searchCampaign,
} = require("../models/realEstateModel");

const getCampaigns = async (req, res) => {
  try {
    const data = await getAllCampaigns();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getProjects = async (req, res) => {
  try {
    const data = await getAllProjects();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getAmenities = async (req, res) => {
  try {
    const data = await getAllAmenities();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getLocations = async (req, res) => {
  try {
    const data = await getAllLocations();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getProjectHighlights = async (req, res) => {
  try {
    const data = await getAllProjectHighlights();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getProjectBenefits = async (req, res) => {
  try {
    const data = await getAllProjectBenefits();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getProjectOverview = async (req, res) => {
  try {
    const data = await getAllProjectOverview();
    res.status(200).json({
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const searchbyCampaign = async (req, res) => {
  try {
    const { keyword, page, pageSize } = req.query;
    const data = await searchCampaign(
      keyword,
      Number(page) || 1,
      Number(pageSize) || 20,
    );

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
module.exports = {
  getCampaigns,
  getProjects,
  getAmenities,
  getLocations,
  getProjectHighlights,
  getProjectBenefits,
  getProjectOverview,
  searchbyCampaign,
};
