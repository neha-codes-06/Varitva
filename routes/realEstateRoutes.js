const express=require("express")
const router = express.Router();
const {getCampaigns,getProjects,getAmenities,getLocations,getProjectHighlights, getProjectOverview,getProjectBenefits}=require("../controllers/realEstateControllers")


router.get("/campaigns",getCampaigns)
router.get("/projects",getProjects)
router.get("/amenities",getAmenities)
router.get("/locations",getLocations)
router.get("/projectHighlights",getProjectHighlights)
router.get("/projectBenefits",getProjectBenefits)
router.get("/projectOverview",getProjectOverview)

module.exports = router;