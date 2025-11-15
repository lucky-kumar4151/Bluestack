import pool from '../config/database.js';
import { createHttpError } from '../utils/errors.js';

export const createCompanyProfile = async (companyData) => {
  const {
    owner_id,
    company_name,
    address,
    city,
    state,
    country,
    postal_code,
    website,
    logo_url,
    banner_url,
    industry,
    founded_date,
    description,
    social_links,
  } = companyData;

  const query = `
    INSERT INTO company_profile (
      owner_id, company_name, address, city, state, country, postal_code,
      website, logo_url, banner_url, industry, founded_date, description, social_links
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING *
  `;

  const values = [
    owner_id,
    company_name,
    address,
    city,
    state,
    country,
    postal_code,
    website || null,
    logo_url || null,
    banner_url || null,
    industry,
    founded_date || null,
    description || null,
    social_links ? JSON.stringify(social_links) : null,
  ];

  try {
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    if (error.code === '23503') {
      // Foreign key constraint violation
      throw createHttpError(404, 'User not found');
    }
    throw createHttpError(500, 'Failed to create company profile');
  }
};

export const getCompanyProfileByOwnerId = async (ownerId) => {
  const query = 'SELECT * FROM company_profile WHERE owner_id = $1';
  const result = await pool.query(query, [ownerId]);

  if (result.rows.length === 0) {
    return null;
  }

  const company = result.rows[0];
  if (company.social_links) {
    company.social_links = typeof company.social_links === 'string' 
      ? JSON.parse(company.social_links) 
      : company.social_links;
  }

  return company;
};

export const updateCompanyProfile = async (ownerId, companyData) => {
  const {
    company_name,
    address,
    city,
    state,
    country,
    postal_code,
    website,
    logo_url,
    banner_url,
    industry,
    founded_date,
    description,
    social_links,
  } = companyData;

  const updates = [];
  const values = [];
  let paramCount = 1;

  const fields = {
    company_name,
    address,
    city,
    state,
    country,
    postal_code,
    website,
    logo_url,
    banner_url,
    industry,
    founded_date,
    description,
    social_links,
  };

  Object.keys(fields).forEach((key) => {
    if (fields[key] !== undefined) {
      if (key === 'social_links' && fields[key] !== null) {
        updates.push(`${key} = $${paramCount++}`);
        values.push(JSON.stringify(fields[key]));
      } else {
        updates.push(`${key} = $${paramCount++}`);
        values.push(fields[key]);
      }
    }
  });

  if (updates.length === 0) {
    return await getCompanyProfileByOwnerId(ownerId);
  }

  updates.push('updated_at = CURRENT_TIMESTAMP');
  values.push(ownerId);

  const query = `
    UPDATE company_profile
    SET ${updates.join(', ')}
    WHERE owner_id = $${paramCount}
    RETURNING *
  `;

  try {
    const result = await pool.query(query, values);
    if (result.rows.length === 0) {
      throw createHttpError(404, 'Company profile not found');
    }

    const company = result.rows[0];
    if (company.social_links) {
      company.social_links = typeof company.social_links === 'string' 
        ? JSON.parse(company.social_links) 
        : company.social_links;
    }

    return company;
  } catch (error) {
    if (error.status) {
      throw error;
    }
    throw createHttpError(500, 'Failed to update company profile');
  }
};

