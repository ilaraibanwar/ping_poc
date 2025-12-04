import callPingPDP from "../utils/pingAuthorize.js";

export const checkAccess = async (req, res) => {
  const { userId, productId } = req.body;

  const decision = await callPingPDP(userId, productId);

  if (decision.allow) {
    return res.json({ allow: true });
  } else {
    return res.json({ allow: false, message: "Access Denied. Buy a bundle." });
  }
};
