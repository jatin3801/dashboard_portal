import React, { useEffect, useState } from "react";
import "./styles/Header.css";
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar, MenuItem, Select, Tooltip } from "@mui/material";
import { Button } from "@mui/material";
import { useUserStore } from "../../store/use-user-store";
import { clearLocalStorage } from "../../utils/localstorage";

const tabs = [
  { tabName: "Activity", tabUrl: "/activity" },
  { tabName: "Playground", tabUrl: "/playground" },
  { tabName: "Analytics", tabUrl: "/analytics" },
  { tabName: "Connect", tabUrl: "/connect" },
  { tabName: "Settings", tabUrl: "/settings" },
];

const Header = ({ isFromDashboard = false }) => {
  const {
    setIsAuthenticated,
    setUser,
    userDetails,
    selectedBot,
    setSelectedBot,
  } = useUserStore();
  const navigate = useNavigate();

  const handleLogOut = () => {
    setUser(null);
    setIsAuthenticated(false);
    clearLocalStorage();
  };

  const handleChange = (event) => {
    setSelectedBot(event.target.value);
  };

  const handleRedirectToDashboard = () => {
    navigate("/dashboard");
  };

  // useEffect(() => {
  //   if (!!userDetails?.bots?.length) {
  //     setSelectedBot(userDetails?.bots[0]);
  //   }
  // }, [userDetails]);

  return (
    <div className="header">
      <div className="info-box">
        <div className="left-section">
          <div className="user-info">
            <span className="companyIconP1">{`[`}</span>
            <span className="companyIconP3">C</span>
            <span className="companyIconP2">{`]`}</span>
          </div>
          {!!!isFromDashboard && (
            <div className="project-info">
              <Select
                labelId="bot-select-label"
                id="bot-select"
                value={selectedBot}
                onChange={handleChange}
                fullWidth
                variant="standard"
                style={{ borderBottom: "none" }}
                sx={{
                  ".MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                  "&::before": {
                    borderBottom: "none",
                  },
                  "&::after": {
                    borderBottom: "none",
                  },
                  "&::hover": {
                    borderBottom: "none",
                  },
                }}
              >
                {(userDetails?.bots || []).map((bot) => (
                  <MenuItem key={bot.bot_id} value={bot}>
                    {bot.bot_name}
                  </MenuItem>
                ))}
              </Select>
            </div>
          )}
        </div>

        <div className="right-section">
          <Button variant="outlined" onClick={handleLogOut}>
            Log Out
          </Button>
          <div className="profile-icon">
            <Tooltip title={userDetails?.client_name}>
              <Avatar
                alt={userDetails?.client_name}
                src=" "
                style={{ background: "var(--primary-color)" }}
              />
            </Tooltip>
          </div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        {!isFromDashboard && (
          <div onClick={handleRedirectToDashboard} className="dashboard-button">
            Dashboard
          </div>
        )}
        <div className="tabs-cont" style={{ width: "-webkit-fill-available" }}>
          <div className="center-section">
            {!!!isFromDashboard ? (
              <>
                {tabs?.map((item) => (
                  <NavLink
                    to={item.tabUrl}
                    className={({ isActive }) =>
                      isActive ? "active-link" : "inactive-link"
                    }
                  >
                    {item.tabName}
                  </NavLink>
                ))}
              </>
            ) : (
              <div className="active-link" style={{ height: "30px" }}>
                Chatbots
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
