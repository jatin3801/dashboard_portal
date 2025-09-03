import api from "../../../utils/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const addChatBot = async (payload) => {
  const response = await api.post("/register-bot", payload, {
    includeToken: true,
  });
  return response;
};

export const useAddNewBot = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addChatBot,
    onSuccess: () => {
      queryClient.invalidateQueries(["use-get-user"]);
    },
    onError: () => {},
  });
};
