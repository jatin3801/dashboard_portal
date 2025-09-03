import { useQuery } from "@tanstack/react-query";
import api from "../../../utils/api";
import { useUserStore } from "../../../store/use-user-store";

const getSettingsData = async ({ queryKey }) => {
  const { botId } = queryKey[1];

  const url = `/settings?bot_id=${botId}`;
  const response = await api.get(url, { includeToken: true });
  return response?.data?.data;
};

export const useGetSettings = () => {
  const { selectedBot } = useUserStore();
  const botId = selectedBot?.bot_id;

  return useQuery({
    queryKey: ["use-get-settings", { botId }],
    queryFn: getSettingsData,
    enabled:!!botId
  });
};
