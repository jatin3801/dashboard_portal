import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";

const getActivityData = async ({ queryKey }) => {
  const { payload } = queryKey[1];

  const url = `/activity?bot_id=${payload?.selectedBotId}&start_date=${payload?.date.startDate}&end_date=${payload?.date.endDate}`;
  const response = await api.get(url, { includeToken: true });
  return response.data;
};

export const useGetActivity = (payload) => {
  return useQuery({
    queryKey: ["get-activity", { payload }],
    queryFn: getActivityData,
  });
};
