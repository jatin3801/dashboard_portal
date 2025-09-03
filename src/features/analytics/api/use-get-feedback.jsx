import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";
import { useUserStore } from "../../../store/use-user-store";

const getFeedback = async ({ queryKey }) => {
  const { selectedBot, payload } = queryKey[1];

  const url = `/feedback-metrics?bot_id=${selectedBot?.bot_id}&start_date=${payload?.date_range?.startDate
    }&end_date=${payload?.date_range?.endDate
    }&page=${(payload?.skip / payload?.limit) + 1}&itemsPerPage=${payload?.limit}`;
  const response = await api.get(url, { includeToken: true });
  return response?.data?.data;
};

export const useFeedback = (payload) => {
  const { selectedBot } = useUserStore();

  return useQuery({
    queryKey: ["get-feedback-data", { selectedBot, payload }],
    queryFn: getFeedback,
    enabled:
      !!selectedBot && !!payload?.date_range?.startDate && !!payload?.date_range?.endDate,
  });
};
