import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";
import { useUserStore } from "../../../store/use-user-store";

const getMetricsData = async ({ queryKey }) => {
  const { selectedBot, payload } = queryKey[1];

  const url = `/bot-metrics?bot_id=${selectedBot?.bot_id}&date_range=${payload?.date_range}`;
  const response = await api.get(url, { includeToken: true });

  return response?.data?.data;
};

export const useMertics = (payload) => {
  const { selectedBot } = useUserStore();

  return useQuery({
    queryKey: ["get-metrics-data", { selectedBot, payload }],
    queryFn: getMetricsData,
  });
};
