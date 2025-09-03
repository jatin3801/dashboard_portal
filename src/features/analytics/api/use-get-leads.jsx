import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";
import { useUserStore } from "../../../store/use-user-store";

const getLeadsData = async ({ queryKey }) => {
  const { selectedBot, payload } = queryKey[1];

  const url = `/leads-metrics?bot_id=${selectedBot?.bot_id}&start_date=${payload?.date?.startDate}&end_date=${payload?.date?.endDate}&page=${(payload?.skip / payload?.limit) + 1}&itemsPerPage=${payload?.limit}`;
  const response = await api.get(url, { includeToken: true });
  return response?.data?.data;
};

export const useLeads = (payload) => {
  const { selectedBot } = useUserStore();

  return useQuery({
    queryKey: ["get-leads-data", { selectedBot, payload }],
    queryFn: getLeadsData,
    enabled:
      !!selectedBot && !!payload?.date?.startDate && !!payload?.date?.endDate,
  });
};
