import pool from "../db/index.js";

export const login = async (req, res) => {
  const { username } = req.body;

  try {
    const result = await pool.query(
      "SELECT user_id FROM users WHERE username = $1",
      [username]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "User not found" });

    return res.json({ userId: result.rows[0].user_id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
