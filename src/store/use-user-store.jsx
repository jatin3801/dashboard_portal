import { create } from "zustand";
// import { useBoundStore } from '..';

export const useUserStore = () => {
  const user = useUserStoreBase((state) => state.user);
  const isAuthenticated = useUserStoreBase((state) => state.isAuthenticated);
  const userDetails = useUserStoreBase((state) => state.userDetails);
  const selectedBot = useUserStoreBase((state) => state.selectedBot);

  const setUser = useUserStoreBase((state) => state.setUser);
  const setIsAuthenticated = useUserStoreBase(
    (state) => state.setIsAuthenticated
  );
  const setUserDetails = useUserStoreBase((state) => state.setUserDetails);
  const setSelectedBot = useUserStoreBase((state) => state.setSelectedBot);
  const resetUser = useUserStoreBase((state) => state.resetUser);

  return {
    user,
    isAuthenticated,
    selectedBot,
    setUser,
    setIsAuthenticated,
    resetUser,
    userDetails,
    setUserDetails,
    setSelectedBot,
  };
};

const INITIAL_STATE = {
  user: {},
  isAuthenticated: !!localStorage.getItem("token"),
  userDetails: null,
  selectedBot: "",
};

const useUserStoreBase = create((set) => ({
  ...INITIAL_STATE,

  setUser: (user) => set({ user }),
  setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setUserDetails: (userDetails) => set({ userDetails }),
  setSelectedBot: (selectedBot) => set({ selectedBot }),

  resetUser: () => set(INITIAL_STATE),
}));
