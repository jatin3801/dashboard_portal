import api from "../../../utils/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const sendImage = async (formData) => {
  const response = await api.post("/post-image", formData, {
    includeToken: true,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};

export const useSendImage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sendImage,
    onSuccess: () => {
      queryClient.invalidateQueries(["use-get-settings"]);
    },
    onError: () => {},
  });
};
