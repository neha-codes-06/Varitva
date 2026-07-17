const pool=require("../config/db")
const getAllCampaigns=async()=>{
    const result=await pool.query(
        `SELECT
            c.*,
            COALESCE(a.items,   '[]') AS amenities,
            COALESCE(ph.items,  '[]') AS project_highlights,
            COALESCE(pb.items,  '[]') AS project_benefits,
            COALESCE(s.items,   '[]') AS size_floor,
            COALESCE(sig.items, '[]') AS social_infra_group,
            COALESCE(po.items,  '[]') AS project_overview
            
         FROM campaign_master_table c
         LEFT JOIN (SELECT campaign_id, json_agg(campaign_amenities.name)FILTER (WHERE campaign_amenities.name <> 'The project offers a wide range of lifestyle amenities, including:')          AS items FROM campaign_amenities          GROUP BY campaign_id) a   ON c.id=a.campaign_id
         LEFT JOIN (SELECT campaign_id, json_agg(campaign_project_highlights.*) AS items FROM campaign_project_highlights GROUP BY campaign_id) ph  ON c.id=ph.campaign_id
         LEFT JOIN (SELECT campaign_id, json_agg(campaign_project_benefits.*)   AS items FROM campaign_project_benefits   GROUP BY campaign_id) pb  ON c.id=pb.campaign_id
         LEFT JOIN (SELECT campaign_id, json_agg(campaign_size_floor.*)         AS items FROM campaign_size_floor         GROUP BY campaign_id) s   ON c.id=s.campaign_id
         LEFT JOIN (SELECT campaign_id, json_agg(campaign_social_infra_group.*) AS items FROM campaign_social_infra_group GROUP BY campaign_id) sig ON c.id=sig.campaign_id
         LEFT JOIN (SELECT campaign_id, json_agg(campaign_project_overview.*)   AS items FROM campaign_project_overview   GROUP BY campaign_id) po  ON c.id=po.campaign_id
         LEFT JOIN campaign_hero_data h ON c.id=h.campaign_id`)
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