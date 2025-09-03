import api from "../../../utils/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const sendInstructions = async (payload) => {
  const response = await api.post("/post-settings", payload, {
    includeToken: true,
  });
  return response;
};

export const useSendInstructions = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sendInstructions,
    onSuccess: () => {
      queryClient.invalidateQueries(["use-get-settings"]);
    },
    onError: () => {},
  });
};
