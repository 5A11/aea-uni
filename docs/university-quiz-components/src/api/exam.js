import axios from "axios";
import { API_URL } from "./constants";

export const storeResult = async (data) => {
  let authTokens = localStorage.getItem("accessToken")
    ? JSON.parse(localStorage.getItem("accessToken"))
    : null;
  const res = await axios.post(
    `${API_URL}/v1/exam/store-result`,
    { ...data },
    {
      headers: {
        "content-Type": "application/json",
        authorization: `Bearer ${authTokens}`,
      },
    }
  );

  return res;
};
