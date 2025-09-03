import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";

const getSummary = async ({ queryKey }) => {
  const { payload } = queryKey[1];

  const url = `/summary?bot_id=${payload?.botId}&session_id=${payload?.sessionId}`;
  const response = await api.get(url, { includeToken: true });
  return response.data?.data;
};

export const useGetSummary = (payload) => {
  return useQuery({
    queryKey: ["get-chat-summary", { payload }],
    queryFn: getSummary,
    enabled: payload?.showSummary && !!payload?.botId && !!payload?.sessionId,
  });
};
