import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export default async function callPingPDP(userId, productId) {
  try {
    const response = await axios.post(process.env.PING_PDP_URL, {
      subject: { userId },
      resource: { productId },
      action: "viewProduct"
    });

    return response.data;
  } catch (err) {
    console.error("PDP Error:", err.message);
    return { allow: false };
  }
}
