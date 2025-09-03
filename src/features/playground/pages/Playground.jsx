import React from "react";
import MainLayout from "../../../layouts/MainLayout";
import { makeStyles } from "@mui/styles";
import { useUserStore } from "../../../store/use-user-store";
import Chatbot from "../components/ChatBot";

const useStyles = makeStyles((theme) => ({
}));

export const Playground = () => {
  const classes = useStyles();
  const { selectedBot } = useUserStore();
  
  return (
    <MainLayout>
     <Chatbot botId={selectedBot?.bot_id} />
    </MainLayout>
  );
};


// import React from "react";
// import MainLayout from "../../../layouts/MainLayout";
// import { makeStyles } from "@mui/styles";
// import ChatBot from "../components/ChatBot";
// import { useUserStore } from "../../../store/use-user-store";

// const useStyles = makeStyles((theme) => ({
//   playgroundContainer: {
//     paddingBottom: "200px",
//     justifyContent: "center",
//     display: "flex",
//   },
//   playgroundContent: {
//     flexGrow: 1,
//     padding: "20px 20px 40px 20px",
//     border: "2px solid #ececec",
//     marginTop: "50px",
//     borderRadius: "9px",
//     maxWidth: "1238px",
//     background: `
//         radial-gradient(circle, #d3d3d3 10%, #f3f3f3 20%),
//         radial-gradient(circle, #d3d3d3 10%, #f3f3f3 20%)
//       `,
//     backgroundSize: "30px 30px",
//     backgroundPosition: "0 0, 15px 15px",
//     display: "flex",
//     alignItems: "flex-start",
//     justifyContent: "center",
//   },
// }));

// export const Playground = () => {
//   const classes = useStyles();
//   const { selectedBot } = useUserStore();
  
//   return (
//     <MainLayout>
//       <div className={classes.playgroundContainer}>
//         <div className={classes.playgroundContent}>
//           {!!selectedBot && <ChatBot selectedBot={selectedBot} />}
//         </div>
//       </div>
//     </MainLayout>
//   );
// };
