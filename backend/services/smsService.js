// backend/services/smsService.js

import axios from "axios";

export const sendSMS = async (mobile, message) => {
  try {
    const response = await axios.post(
      "https://control.msg91.com/api/v5/flow/",
      {
        mobiles: `91${mobile}`,
        message
      },
      {
        headers: {
          authkey: process.env.MSG91_AUTH_KEY,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("SMS Sent:", response.data);
  } catch (error) {
    console.log("SMS Error:", error.response?.data || error.message);
  }
};