const pool=require("../config/db")
const getAllCampaigns=async()=>{
    const result=await pool.query(
        `SELECT*FROM campaign_master_table c
         LEFT JOIN campaign_amenities a 
         ON c.id=a.campaign_id
         LEFT JOIN campaign_hero_data h
         ON c.id=h.campaign_id
         LEFT JOIN campaign_project_highlights ph
         ON c.id=ph.campaign_id
        LEFT JOIN campaign_project_benefits pb
         ON c.id=pb.campaign_id
         LEFT JOIN campaign_size_floor s
         ON c.id=s.campaign_id
         LEFT JOIN campaign_social_infra_group sig
         ON c.id=sig.campaign_id
         LEFT JOIN campaign_project_overview po
         ON c.id=po.campaign_id
         


         `)
    return result.rows
}

const getAllProjects=async(req,res)=>{
    const result=await pool.query(`SELECT*FROM campaign_master_table`)
    return result.rows
}


const getAllAmenities=async(req,res)=>{
    const result=await pool.query(`SELECT*FROM campaign_amenities`)
    return result.rows
}

const getAllLocations=async(req,res)=>{
    const result=await pool.query(`SELECT id,title,address FROM campaign_master_table`)
    return result.rows
}


const getAllProjectHighlights=async(req,res)=>{
    const result=await pool.query(`SELECT* FROM campaign_project_highlights`)
    return result.rows
}

const getAllProjectBenefits=async(req,res)=>{
    const result=await pool.query(`SELECT* FROM campaign_project_benefits`)
    return result.rows
}
const getAllProjectOverview=async(req,res)=>{
    const result=await pool.query(`SELECT* FROM campaign_project_overview`)
    return result.rows
}


module.exports={
    getAllCampaigns,
    getAllProjects,
    getAllAmenities,
    getAllLocations,
    getAllProjectHighlights,
    getAllProjectBenefits,
    getAllProjectOverview

}

