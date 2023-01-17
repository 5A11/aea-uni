import axios from "axios";
import { API_URL } from "./config";

export const getLeaderboardResult = async () => {
  let authTokens = localStorage.getItem("accessToken")
    ? JSON.parse(localStorage.getItem("accessToken"))
    : null;

  const res = await axios.get(`${API_URL}/v1/exam/leaderboard`, {
    headers: {
      authorization: `Bearer ${authTokens}`,
    },
  });

  return res;
};
