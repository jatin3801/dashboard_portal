import React from "react";
import MainLayout from "../../../layouts/MainLayout";
import "../styles/Dashboard.css";
import BotCard from "../../../components/BotCard/BotCard";
import { useUserStore } from "../../../store/use-user-store";
import { Typography } from "@mui/material";
import { useDisclosure } from "../../../hooks/useDisclosure";
import NewChatBotModal from "../components/NewChatBotModal";
import { IoIosAddCircleOutline } from "react-icons/io";

const Dashboard = () => {
  const { userDetails } = useUserStore();
  const chatBotModal = useDisclosure();

  return (
    <MainLayout isFromDashboard>
      <div className="dashboard-container">
        <div className="dashboard-content">
          <div className="add-bot-cont" onClick={chatBotModal.open}>
            <div>
              <div className="add-bot-icon-cont">
                <IoIosAddCircleOutline size={"36px"} />
              </div>
              <Typography variant="body">Add new bot</Typography>
            </div>
          </div>
          {!!userDetails?.bots?.length ? (
            <BotCard data={userDetails?.bots} />
          ) : (
            <div className="dashboard-no-data">No Result Found</div>
          )}
        </div>
      </div>
      <NewChatBotModal
        open={chatBotModal.isOpen}
        handleClose={chatBotModal.close}
        title="Create New Chat Bot"
      />
    </MainLayout>
  );
};

export default Dashboard;
