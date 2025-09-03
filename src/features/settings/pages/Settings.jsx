import React, { useMemo, useState } from "react";
import "../styles/Settings.css";
import MainLayout from "../../../layouts/MainLayout";
import { IoSettingsOutline } from "react-icons/io5";
import General from "../components/General";
import { BsStars } from "react-icons/bs";
import { useGetSettings } from "../api/use-get-settings";
import AI from "../components/AI";

const sideBarItems = [
  { itemName: "General", itemIcon: IoSettingsOutline },
  { itemName: "AI", itemIcon: BsStars },
];
const Settings = () => {
  const [activeTab, setActiveTab] = useState("General");
  const { data: settingsData, isFetched, isLoading } = useGetSettings();

  const renderContent = useMemo(() => {
    switch (activeTab) {
      case "AI":
        return (
          <AI
            tabName={activeTab}
            onSubmit={(e) => console.log(e)}
            aiData={settingsData}
            isFetched={isFetched}

          />
        );
      case "General":
        return (
          <General
            tabName={activeTab}
            GeneralData={settingsData}
            isFetched={isFetched}
            isLoading={isLoading}
          />
        );
      default:
        return null;
    }
  }, [activeTab, settingsData]);

  return (
    <MainLayout>
      <div className="activity-container">
        <aside className="sidebar">
          <ul>
            {sideBarItems.map((item) => (
              <li
                key={item.itemName}
                className={`sidebar-item ${activeTab === item.itemName ? "active" : ""
                  }`}
                onClick={() => setActiveTab(item.itemName)}
              >
                <item.itemIcon className="sidebar-icon" />
                {item.itemName}
              </li>
            ))}
          </ul>
        </aside>
        <main className="main-content">{renderContent}</main>
      </div>
    </MainLayout>
  );
};

export default Settings;
