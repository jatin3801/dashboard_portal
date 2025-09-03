import React, { useMemo, useState } from "react";
import "../styles/Analytics.css";
import MainLayout from "../../../layouts/MainLayout";
import { SiVictoriametrics } from "react-icons/si";
import { IoPeopleOutline } from "react-icons/io5";
import BotMetrics from "../components/BotMetrics";
import { MdOutlineFeedback } from "react-icons/md";
import Feedback from "../components/Feedback";
import LeadsMetrics from "../components/LeadsMetrics";

const sideBarItems = [
  { itemName: "Leads Metrics", itemIcon: IoPeopleOutline },
  // { itemName: "Bot Metrics", itemIcon: SiVictoriametrics },
  { itemName: "Feedback", itemIcon: MdOutlineFeedback },
];
const Analytics = () => {
  const [activeTab, setActiveTab] = useState("Leads Metrics");

  const renderContent = useMemo(() => {
    switch (activeTab) {
      case "Leads Metrics":
        return <LeadsMetrics />;
      case "Bot Metrics":
        return <BotMetrics />;
      case "Feedback":
        return <Feedback />;
      default:
        return null;
    }
  }, [activeTab]);

  return (
    <MainLayout>
      <div className="analytics-container">
        <aside className="analytics-sidebar">
          <ul>
            {sideBarItems.map((item) => (
              <li
                key={item.itemName}
                className={`analytics-sidebar-item ${activeTab === item.itemName ? "active" : ""
                  }`}
                onClick={() => setActiveTab(item.itemName)}
              >
                <item.itemIcon className="analytics-sidebar-icon" />
                {item.itemName}
              </li>
            ))}
          </ul>
        </aside>
        <main className="analytics-main-content">{renderContent}</main>
      </div>
    </MainLayout>
  );
};

export default Analytics;
