import { query } from '../config/db.js';

export async function list(req, res) {
  try {
    const themes = await query('SELECT id, name, preview_image, layout_config FROM themes ORDER BY id');
    return res.json(themes);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
