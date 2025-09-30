import axios from "axios";

const ApiBaseUrl = import.meta.env.VITE_APP_BASE_URL;

export const ContactFormData = async (data) => {
  try {
    const response = await axios.post(`${ApiBaseUrl}/api/`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error(" ERROR OCCURRED During Fill THE FORM", error);
    throw error;
  }
};

export const GetAllContact = async () => {
  try {
    const response = await axios.get(`${ApiBaseUrl}/api/`);
    return response.data; 
  } catch (error) {
    console.error(" Error fetching contacts:", error);
    throw error;
  }
};