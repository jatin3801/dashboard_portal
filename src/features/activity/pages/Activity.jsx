import React, { useEffect, useMemo, useState } from "react";
import "../styles/Activity.css";
import { IoMdChatbubbles } from "react-icons/io";
import { SiGoogleads } from "react-icons/si";
import { TbBrandGoogleAnalytics } from "react-icons/tb";
import { formatDate } from "date-fns";
import ChatConversation from "../components/ChatConversation";
import DateRangePicker from "../components/DateRangePicker";
import MainLayout from "../../../layouts/MainLayout";
import { Button, Typography } from "@mui/material";
import { generatePDF } from "../../../utils/helper";
import { useUserStore } from "../../../store/use-user-store";
import { useGetActivity } from "../api";

const Activity = () => {
  const { userDetails, selectedBot } = useUserStore();
  const [activeTab, setActiveTab] = useState("Chat Logs");
  const [date, setDate] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [pdfData, setPdfData] = useState(null);
  const selectedBotId = selectedBot?.bot_id;
  //  !!!userDetails?.bots[0]?.length
  //   ? userDetails?.bots[0]?.bot_id
  //   : "";
  const payload = { selectedBotId, date };
  const { data, isLoading } = useGetActivity(payload);

  useEffect(() => {
    if (data) {
      setSessions(data?.sessions);
      setPdfData(data);
    }
  }, [data, date]);

  const handleDateChange = async (dates) => {
    const { startDate, endDate } = dates;
    if (startDate && endDate) {
      setDate({ startDate, endDate });
    }
  };

  useEffect(() => {
    handleDateChange({
      startDate: formatDate(new Date(), "yyyy-MM-dd"),
      endDate: formatDate(new Date(), "yyyy-MM-dd"),
    });
  }, []);

  const renderContent = useMemo(() => {
    switch (activeTab) {
      case "Chat Logs":
        return (
          <>
            <Typography variant="h2">Activity</Typography>
            <div className="filter-container">
              <div className="filters">
                <DateRangePicker onDateChange={handleDateChange} selectedDate={date} />
              </div>
              <Button
                variant="outlined"
                title="export as pdf"
                onClick={() =>
                  generatePDF(pdfData, userDetails?.client_name, date)
                }
                disabled={sessions?.length == 0}
              >
                Export ⬇
              </Button>
            </div>
            {isLoading ? (
              <ChatConversation isLoading />
            ) : (
              <>
                {sessions.length > 0 ? (
                  <ChatConversation sessions={sessions} />
                ) : (
                  <div className="no-data">No Result Found</div>
                )}
              </>
            )}
          </>
        );
      case "Leads":
        return (
          <>
            <h2>Leads</h2>
            <div className="analytics-content">
              Leads data will be displayed here...
            </div>
          </>
        );
      case "Analytics":
        return (
          <>
            <h2>Analytics</h2>
            <div className="analytics-content">
              Analytics data will be displayed here...
            </div>
          </>
        );
      default:
        return null;
    }
  }, [sessions]);

  return (
    <MainLayout>
      <div className="activity-container">
        {/* <div className="sidebar">
          <h3 className="sidebar-heading">Activity</h3>
          <ul>
            <li
              className={`sidebar-item ${
                activeTab === "Chat Logs" ? "active" : ""
              }`}
              onClick={() => setActiveTab("Chat Logs")}
            >
              <IoMdChatbubbles style={{ paddingTop: "3px" }} /> Chat Logs
            </li>
            <li
              className={`sidebar-item ${
                activeTab === "Leads" ? "active" : ""
              }`}
              onClick={() => setActiveTab("Leads")}
            >
              <SiGoogleads style={{ paddingTop: "3px" }} /> Leads
            </li>
            <li
              className={`sidebar-item ${
                activeTab === "Analytics" ? "active" : ""
              }`}
              onClick={() => setActiveTab("Analytics")}
            >
              <TbBrandGoogleAnalytics style={{ paddingTop: "3px" }} /> Analytics
            </li>
          </ul>
        </div> */}

        {/* Main content area */}
        <div className="activity-content">{renderContent}</div>
      </div>
    </MainLayout>
  );
};

export default Activity;
