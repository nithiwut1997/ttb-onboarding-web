import axios from "axios";

const options = {
  baseUrl: process.env.NEXT_PUBLIC_ONBOARDING_API_URL,
};

export const axiosRequest = axios.create(options);
