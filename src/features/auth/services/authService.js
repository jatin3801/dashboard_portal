import { useUserStore } from "../../../store/use-user-store";
import api from "../../../utils/api";
import { useMutation, useQuery } from "@tanstack/react-query";
import { setItemToLocal } from "../../../utils/localstorage";

export const useLoginMutation = () => {
  const { setIsAuthenticated, setUser } = useUserStore();
  return useMutation({
    mutationFn: async ({ email, password }) => {
      const response = await api.post("/login", { email, password });
      return response.data;
    },
    onSuccess: (data) => {
      const userObject = {
        client_id: data.data.client_id,
        client_name: data.data.client_name,
      };
      setUser(userObject);
      setIsAuthenticated(true);
      setItemToLocal("token", data.data.token);
      setItemToLocal("tokenExpiration", data.data.tokenExpiresIn);
    },
  });
};

export const useGetUser = () => {
  const { isAuthenticated } = useUserStore();
  return useQuery({
    queryKey: ["use-get-user"],
    refetchOnWindowFocus: false,
    enabled: isAuthenticated,
    queryFn: async () => {
      const response = await api.get("/user-details", { includeToken: true });
      return response.data;
    },
  });
};
