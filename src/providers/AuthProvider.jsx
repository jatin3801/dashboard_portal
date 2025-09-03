// import { useUserStore } from "../store/use-user-store";
// import { useGetUser } from "../features/auth/services/authService";
// import { useEffect } from "react";
// import { Navigate } from "react-router-dom";
// import { CircularProgress } from "@mui/material";

// const AuthProvider = ({ children }) => {
//   const { isLoading, data } = useGetUser();
//   const { setUser, setUserDetails, isAuthenticated } = useUserStore();

//   useEffect(() => {
//     if (isAuthenticated) {
//       if (data?.data) {
//         const userObject = {
//           client_id: data?.data?.client_id,
//           client_name: data?.data?.client_name,
//         };

//         setUser(userObject);
//         setUserDetails(data?.data);
//       }
//     }
//   }, [isAuthenticated, data]);

//   if (isLoading)
//     return (
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           margin: "25%",
//         }}
//       >
//         <CircularProgress />
//       </div>
//     );

//   return <>{children}</>;
// };

// export default AuthProvider;

// function useCurrentUser() {
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       res({ user: "Complere" });
//     }, 2000);
//   });
// }

import { useUserStore } from "../store/use-user-store";
import { useGetUser } from "../features/auth/services/authService";
import { useEffect } from "react";
import { CircularProgress } from "@mui/material";
import { hasKeyExpired } from "../utils/helper";

const AuthProvider = ({ children }) => {
  const { isLoading, data } = useGetUser();
  const {
    setUser,
    setUserDetails,
    isAuthenticated,
    userDetails,
    setSelectedBot,
  } = useUserStore();

  useEffect(() => {
    const tokenExpiration = localStorage.getItem("tokenExpiration");

    if (tokenExpiration && hasKeyExpired(parseInt(tokenExpiration, 10))) {
      localStorage.clear();
      return;
    }

    if (isAuthenticated) {
      if (data?.data) {
        const userObject = {
          client_id: data?.data?.client_id,
          client_name: data?.data?.client_name,
        };

        setUser(userObject);
        setUserDetails(data?.data);
      }
    }
  }, [isAuthenticated, data, setUser, setUserDetails]);

  useEffect(() => {
    if (!!userDetails?.bots?.length) {
      setSelectedBot(userDetails?.bots[0]);
    }
  }, [userDetails]);
  if (isLoading)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "25%",
        }}
      >
        <CircularProgress />
      </div>
    );

  return <>{children}</>;
};

export default AuthProvider;

function useCurrentUser() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res({ user: "Complere" });
    }, 2000);
  });
}
