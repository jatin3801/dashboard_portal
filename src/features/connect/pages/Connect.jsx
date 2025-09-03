import React from "react";
import { Typography } from "@mui/material";
import MainLayout from "../../../layouts/MainLayout";
import "../styles/Connect.css";
import CopyToClipboard from "../../../components/CopyToClipBoard/CopyToClipBoard";
import { useUserStore } from "../../../store/use-user-store";

const Connect = () => {
  const { selectedBot } = useUserStore();
  const scripLineOne = `<script> window.chatbotConfig = {bot_id: "${selectedBot?.bot_id}", organization: "${selectedBot?.bot_name}"};</script>`;
  const scripLineTwo = `<script src="https://dev.d3hjunzjj6tked.amplifyapp.com/chatAssistant.bundle.js"></script>`;
  return (
    <MainLayout>
      <div className="connect-container">
        <div className="connect-content">
          <Typography variant="h2">Embed</Typography>
          <Typography variant="h5" color={'#4b4b4b'}>
            To add the chatbot any where on your website, add this script to
            your html code
          </Typography>
          <div className="connect-outer-script-cont">
            <div className="connect-script-cont">
              <Typography variant="h6">
                <div>{scripLineOne}</div>
                <div>{scripLineTwo}</div>
              </Typography>
            </div>
            <div className="connect-copy-cont">
              Copy script
              <CopyToClipboard textToCopy={scripLineOne + scripLineTwo} />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Connect;
