import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";
import { useUserStore } from "../../../store/use-user-store";

const getKeywordsData = async ({ queryKey }) => {
    const { selectedBot, payload } = queryKey[1];

    const url = `/keyword-analysis?bot_id=${selectedBot?.bot_id}&start_date=${payload?.date?.startDate}&end_date=${payload?.date?.endDate}&rating=${payload?.rating}`;
    const response = await api.get(url, { includeToken: true });
    return response?.data?.data;
};

export const useKeywords = (payload) => {
    const { selectedBot } = useUserStore();

    return useQuery({
        queryKey: ["get-keywords-data", { selectedBot, payload }],
        queryFn: getKeywordsData,
        enabled:
            !!selectedBot && !!payload?.date?.startDate && !!payload?.date?.endDate,
    });
};
