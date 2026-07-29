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

const searchCampaign = async (search, page = 1, pageSize = 20) => {
  const searchValue = `%${search}%`
  const offset = (page - 1) * pageSize;

  const result = await pool.query(
    `
    SELECT
      c.id,
      c.title,
      c.address,
      COALESCE(amenities.list, '[]'::json) AS amenities,
      COALESCE(highlights.list, '[]'::json) AS project_highlights,
      COALESCE(overview.list, '[]'::jsonb) AS project_overview,
      COALESCE(benefits.list, '[]'::json) AS project_benefits,
      COALESCE(infra_group.list, '[]'::json) AS social_infra_group,
      COALESCE(infra_item.list, '[]'::json) AS social_infra_item,
      COALESCE(images.list, '[]'::json) AS images

    FROM campaign_master_table c

    LEFT JOIN LATERAL (
      SELECT json_agg(ca.name) AS list
      FROM campaign_amenities ca
      WHERE ca.campaign_id = c.id
    ) amenities ON true

    LEFT JOIN LATERAL (
      SELECT json_agg(json_build_object('title', cph.title, 'text', cph.text)) AS list
      FROM campaign_project_highlights cph
      WHERE cph.campaign_id = c.id
    ) highlights ON true

    LEFT JOIN LATERAL (
      SELECT jsonb_agg(jsonb_build_object(fact->>'key', fact->>'value')) AS list
      FROM campaign_project_overview cpo,
      LATERAL jsonb_array_elements(cpo.facts::jsonb) AS fact
      WHERE cpo.campaign_id = c.id
    ) overview ON true

    LEFT JOIN LATERAL (
      SELECT json_agg(cpb.items) AS list
      FROM campaign_project_benefits cpb
      WHERE cpb.campaign_id = c.id
    ) benefits ON true

    LEFT JOIN LATERAL (
      SELECT json_agg(csig.title) AS list
      FROM campaign_social_infra_group csig
      WHERE csig.campaign_id = c.id
    ) infra_group ON true

    LEFT JOIN LATERAL (
      SELECT json_agg(json_build_object('name', csii.name, 'value', csii.value)) AS list
      FROM campaign_social_infra_group csig
      JOIN campaign_social_infra_item csii ON csii.group_id = csig.id
      WHERE csig.campaign_id = c.id
    ) infra_item ON true

    LEFT JOIN LATERAL (
      SELECT json_agg(cpi.images) AS list
      FROM campaign_project_images cpi
      WHERE cpi.campaign_id = c.id
    ) images ON true

    WHERE
      c.title ILIKE $1
      OR c.address ILIKE $1
      OR EXISTS (
        SELECT 1 FROM campaign_amenities ca
        WHERE ca.campaign_id = c.id AND ca.name ILIKE $1
      )
      OR EXISTS (
        SELECT 1 FROM campaign_social_infra_group csig
        JOIN campaign_social_infra_item csii ON csii.group_id = csig.id
        WHERE csig.campaign_id = c.id AND csii.name ILIKE $1
      )
      OR EXISTS (
        SELECT 1 FROM campaign_project_benefits cpb
        WHERE cpb.campaign_id = c.id AND cpb.items::text ILIKE $1
      )
      OR EXISTS (
        SELECT 1 FROM campaign_project_overview cpo
        WHERE cpo.campaign_id = c.id AND cpo.facts::text ILIKE $1
      )
      OR EXISTS (
        SELECT 1 FROM campaign_social_infra_group csig
        WHERE csig.campaign_id = c.id AND csig.title ILIKE $1
      )

    ORDER BY c.id
    LIMIT $2 OFFSET $3
    `,
    [searchValue, pageSize, offset]
  );

  return result.rows;
};

const getAllProjects = async () => {
  const result = await pool.query(
    `SELECT* FROM campaign_master_table LIMIT 10 OFFSET 10`,
  );
  return result.rows;
};

const getAllAmenities = async () => {
  const result = await pool.query(`SELECT * FROM campaign_amenities`);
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
  searchCampaign
 
};
