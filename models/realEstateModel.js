const pool = require("../config/db");
const getAllCampaigns = async () => {
  const result = await pool.query(
    `SELECT c.id,c.title,c.address,
    COALESCE((SELECT json_agg(ca.name) FILTER (WHERE ca.name IS NOT NULL)
    FROM campaign_amenities ca
    WHERE ca.campaign_id=c.id),'[]') AS amenities,

    COALESCE((SELECT json_agg(json_build_object('title', cph.title,'text',cph.text)) 
    FROM campaign_project_highlights cph
    WHERE cph.campaign_id=c.id),'[]'::json) AS project_highlights,
    
    COALESCE((SELECT json_agg(cpb.items)
    FROM campaign_project_benefits cpb
    WHERE cpb.campaign_id=c.id),'[]'::json) AS project_benefits,

    COALESCE((SELECT json_agg(csig.title)
    FROM campaign_social_infra_group csig
    WHERE csig.campaign_id=c.id),'[]'::json) AS social_infra_group,

    COALESCE((SELECT json_agg(json_build_object('name',csii.name,'value',csii.value))
    FROM campaign_social_infra_item csii
    WHERE csii.group_id=c.id),'[]'::json) AS social_infra_item,

    COALESCE((SELECT jsonb_agg(jsonb_build_object(fact->>'key',fact->>'value'))
    FROM campaign_project_overview cpo,
    LATERAL jsonb_array_elements(cpo.facts::jsonb) AS fact
    WHERE cpo.campaign_id=c.id),'[]'::jsonb) AS project_overview,

    COALESCE((SELECT json_agg(cpi.images)
    FROM campaign_project_images cpi
    WHERE cpi.campaign_id=c.id),'[]'::json) AS project_images

   
     FROM campaign_master_table as c `,
  );
  return result.rows;
};

const searchCampaign = async (search) => {
  const searchValue = `%${search}%`;
  const result = await pool.query(
    `SELECT c.id,
            c.title,
            c.address,
            json_agg(DISTINCT ca.name) AS amenities,
            jsonb_agg(DISTINCT jsonb_build_object('title', cph.title,'text',cph.text)) AS project_highlights,
            jsonb_agg( DISTINCT jsonb_build_object(fact->>'key',fact->>'value')) AS project_overview,
            json_agg(DISTINCT cpb.items) AS project_benefits,
            json_agg(DISTINCT csig.title) AS social_infra_group,
            jsonb_agg(DISTINCT jsonb_build_object('name',csii.name,'value',csii.value)) AS social_infra_item,
            json_agg(DISTINCT cpi.images)AS images,


    FROM campaign_master_table c
    
    LEFT JOIN campaign_amenities ca
    ON c.id=ca.campaign_id


    LEFT JOIN campaign_project_highlights cph
    ON c.id=cph.campaign_id

    LEFT JOIN campaign_project_overview cpo
    ON c.id=cpo.campaign_id
    LEFT JOIN LATERAL jsonb_array_elements(cpo.facts::jsonb) AS fact ON TRUE


    LEFT JOIN campaign_project_benefits cpb
    ON c.id=cpb.campaign_id

   

    LEFT JOIN campaign_social_infra_group csig
    ON c.id=csig.campaign_id

    LEFT JOIN campaign_social_infra_item csii
    ON csig.id=csii.group_id

    LEFT JOIN campaign_project_images cpi
    ON c.id=cpi.campaign_id

    WHERE 
    c.title ILIKE $1
    OR c.address ILIKE $1
    OR ca.name ILIKE $1
    OR csii.name ILIKE $1
    OR cpb.items::text ILIKE $1
    OR csig.title ILIKE $1


    GROUP BY c.id


    `,
    [searchValue],
  );

  return result.rows;
};

const getAllProjects = async () => {
  const result = await pool.query(`SELECT*FROM campaign_master_table`);
  return result.rows;
};

const getAllAmenities = async () => {
  const result = await pool.query(`SELECT*FROM campaign_amenities`);
  return result.rows;
};

const getAllLocations = async () => {
  const result = await pool.query(
    `SELECT id,title,address FROM campaign_master_table`,
  );
  return result.rows;
};

const getAllProjectHighlights = async () => {
  const result = await pool.query(`SELECT* FROM campaign_project_highlights`);
  return result.rows;
};

const getAllProjectBenefits = async () => {
  const result = await pool.query(`SELECT* FROM campaign_project_benefits`);
  return result.rows;
};
const getAllProjectOverview = async () => {
  const result = await pool.query(`SELECT* FROM campaign_project_overview`);
  return result.rows;
};

module.exports = {
  getAllCampaigns,
  getAllProjects,
  getAllAmenities,
  getAllLocations,
  getAllProjectHighlights,
  getAllProjectBenefits,
  getAllProjectOverview,
  searchCampaign,
};
