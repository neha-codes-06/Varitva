const express = require("express");
const router = express.Router();
const {
  getCampaigns,
  getProjects,
  getAmenities,
  getLocations,
  getProjectHighlights,
  getProjectOverview,
  getProjectBenefits,
  searchbyCampaign,
} = require("../controllers/realEstateControllers");

/**
 * @swagger
 * /real-estate/campaigns:
 *   get:
 *     summary: Get all campaigns
 *     responses:
 *       200:
 *         description: List of campaigns
 */

router.get("/campaigns", getCampaigns);
/**
 * @swagger
 * /real-estate/projects:
 *   get:
 *     summary: Get all projects
 *     responses:
 *       200:
 *         description: List of projects
 */
router.get("/projects", getProjects);
/**
 * @swagger
 * /real-estate/amenities:
 *   get:
 *     summary: Get all amenities
 *     responses:
 *       200:
 *         description: List of amenities
 */
router.get("/amenities", getAmenities);
/**
 * @swagger
 * /real-estate/locations:
 *   get:
 *     summary: Get all locations
 *     responses:
 *       200:
 *         description: List of locations
 */
router.get("/locations", getLocations);
/**
 * @swagger
 * /real-estate/projectHighlights:
 *   get:
 *     summary: Get all project Highlights
 *     responses:
 *       200:
 *         description: List of Project Highlights
 */

router.get("/projectHighlights", getProjectHighlights);
/**
 * @swagger
 * /real-estate/projectBenefits:
 *   get:
 *     summary: Get all projectBenefits
 *     responses:
 *       200:
 *         description: List of Project Benefits
 */
router.get("/projectBenefits", getProjectBenefits);

/**
 * @swagger
 * /real-estate/projectOverview:
 *   get:
 *     summary: Get all projectOverview
 *     responses:
 *       200:
 *         description: List of Project Overview
 */

router.get("/projectOverview", getProjectOverview);
/**
 * @swagger
 * /real-estate/search:
 *   get:
 *     summary: Search real estate projects
 *     parameters:
 *       - in: query
 *         name: keyword
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by location, BHK, amenities, price,title,nearby landmarks etc.
 *         example: Delhi
 *     responses:
 *       200:
 *         description: Search results
 */

router.get("/search", searchbyCampaign);

module.exports = router;
