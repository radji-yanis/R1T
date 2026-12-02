import { pool } from "../db.js";

export const getAll = async (format, dateDebut, dateFin, lat, lng, radius) => {
  let query = `
        SELECT 
            rencontre.*, 
            COALESCE(inscrits.nb_inscrits, 0) AS nb_inscrits
        FROM rencontre
        LEFT JOIN (
            SELECT
            rencontre_id,
            COUNT(*) AS nb_inscrits
            FROM inscription_rencontre
            GROUP BY rencontre_id
        ) AS inscrits
            ON rencontre.id = inscrits.rencontre_id
        WHERE rencontre.statut != 'annulee'
        AND rencontre.date_heure >= NOW()
    `;

  const params = [];

  if (dateDebut) {
    params.push(dateDebut);
    query += ` AND rencontre.date_heure >= $${params.length}::date`;
  }
  if (dateFin) {
    params.push(dateFin);
    query += ` AND rencontre.date_heure < ($${params.length}::date + INTERVAL '1 day')`;
  }
  if (format) {
    params.push(format);
    query += ` AND rencontre.format = $${params.length}`;
  }

  if (lat && lng) {
    params.push(lat, lng, radius);
    const center = `ll_to_earth($${params.length - 2}::float8, $${params.length - 1}::float8)`;
    const radiusMeters = `$${params.length}::float8 * 1000`;
    const point = `ll_to_earth(rencontre.latitude, rencontre.longitude)`;

    query += `
        AND earth_box(${center}, ${radiusMeters}) @> ${point}
        AND earth_distance(${point}, ${center}) <= ${radiusMeters}
      `;
  }

  query += " ORDER BY rencontre.date_heure";

  const { rows } = await pool.query(query, params);

  return rows;
};

export const getById = async (id) => {
  const { rows } = await pool.query(
    `SELECT rencontre.id, rencontre.titre, rencontre.description, rencontre.lieu, rencontre.date_heure, rencontre.format, rencontre.statut, rencontre.organisateur_id, 
        COUNT(inscription_rencontre.utilisateur_id) AS nb_inscrits
        FROM rencontre
        LEFT JOIN inscription_rencontre ON rencontre.id = inscription_rencontre.rencontre_id
        WHERE rencontre.id = $1
        GROUP BY rencontre.id`,
    [id],
  );

  return rows[0] ?? null;
};

export const getInscritsById = async (id) => {
  const { rows } = await pool.query(
    `SELECT utilisateur.id, utilisateur.pseudo, utilisateur.avatar_id
         FROM inscription_rencontre
         JOIN utilisateur ON utilisateur.id = inscription_rencontre.utilisateur_id
         WHERE inscription_rencontre.rencontre_id = $1
         ORDER BY inscription_rencontre.date_inscription`,
    [id],
  );

  return rows ?? null;
};

export const cancelById = async (id) => {
  const { rows } = await pool.query(
    `UPDATE rencontre
         SET statut = 'annulee'
         WHERE id = $1 AND statut != 'annulee'
         RETURNING *`,
    [id],
  );

  return rows[0] ?? null;
};

export async function create({
  titre,
  lieu,
  format,
  date_heure,
  description,
  organisateur_id,
  latitude,
  longitude,
}) {
  const { rows } = await pool.query(
    `INSERT INTO rencontre (titre, lieu, format, date_heure, description, organisateur_id, latitude, longitude)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING *`,
    [
      titre,
      lieu,
      format,
      date_heure,
      description,
      organisateur_id,
      latitude,
      longitude,
    ],
  );

  return rows[0];
}

export const getOrganizedByUserId = async (userId) => {
  const { rows } = await pool.query(
    `SELECT
      rencontre.*,
      COALESCE(inscrits.nb_inscrits, 0)::int AS nb_inscrits
    FROM rencontre
    LEFT JOIN (
      SELECT rencontre_id, COUNT(*) AS nb_inscrits
      FROM inscription_rencontre
      GROUP BY rencontre_id
    ) AS inscrits
      ON rencontre.id = inscrits.rencontre_id
    WHERE rencontre.organisateur_id = $1
      AND rencontre.statut != 'annulee'
      AND rencontre.date_heure >= NOW()
    ORDER BY rencontre.date_heure`,
    [userId],
  );
  return rows;
};
