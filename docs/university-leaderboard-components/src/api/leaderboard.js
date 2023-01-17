import axios from "axios";
import { API_URL } from "./constants";

export const getLeaderboardResult = async () => {
  let authTokens = localStorage.getItem("accessToken")
    ? JSON.parse(localStorage.getItem("accessToken"))
    : null;

  const res = await axios.get(`${API_URL}/v1/leaderboard`, {
    headers: {
      authorization: `Bearer ${authTokens}`,
    },
  });

  return res;
};
