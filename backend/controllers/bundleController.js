import pool from "../db/index.js";

export const getBundles = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM bundles");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const buyBundle = async (req, res) => {
  const { userId } = req.body;
  const { bundleId } = req.params;

  try {
    await pool.query(
      "INSERT INTO entitlements (user_id, bundle_id, valid_until) VALUES ($1, $2, NOW() + INTERVAL '30 days')",
      [userId, bundleId]
    );

    res.json({ message: "Bundle purchased successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
