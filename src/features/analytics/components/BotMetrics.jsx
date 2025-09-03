import React, { useEffect, useState } from "react";
import { useMertics } from "../api";
import BotMetircsCard from "../../../components/BotMetricsCard/BotMetircsCard";
import { makeStyles } from "@mui/styles";
import { PiWechatLogoBold } from "react-icons/pi";
import { BiMessageSquareDetail } from "react-icons/bi";
import { IoMdStopwatch } from "react-icons/io";
import { IoChatbubblesOutline } from "react-icons/io5";
import { CircularProgress, MenuItem, Select, Typography } from "@mui/material";
import ResponseTimeChart from "./ResponseTimeChart";

const useStyles = makeStyles((theme) => ({
  cardsCont: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
  },
  icon: {
    color: "var(--primary-color)",
    fontSize: "24px",
  },
  filterCont: {
    display: "flex",
    justifyContent: "flex-end",
    padding: "16px",
  },
  timeChartCont: {
    padding: "16px",
    border: "2px  solid #ececec",
    borderRadius: "16px",
    margin: "16px 0px",
  },
  spinerCont: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "10%",
  },
  noResultText: {
    fontSize: "18px",
    color: "gray",
    textAlign: "center",
    padding: "57px 0px",
    fontWeight: "700",
  },
}));

const filterData = [
  { key: "last-week", value: "Last Week" },
  { key: "last-month", value: "Last Month" },
];
const BotMetrics = () => {
  const [selectedDate, setSelectedDate] = useState("");
  const payload = { date_range: selectedDate };
  const { data: metricsData, isLoading } = useMertics(payload);
  const classes = useStyles();

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value);
  };

  useEffect(() => {
    setSelectedDate("last-week");
  }, []);

  return (
    <>
      {isLoading ? (
        <div className={classes.spinerCont}>
          <CircularProgress />
        </div>
      ) : (
        <>
          <div>
            <div className={classes.filterCont}>
              <Select
                labelId="bot-select-label"
                id="bot-select"
                value={selectedDate}
                onChange={handleDateChange}
              >
                {(filterData || []).map((item) => (
                  <MenuItem key={item.key} value={item.key}>
                    {item.value}
                  </MenuItem>
                ))}
              </Select>
            </div>
          </div>
          <div className={classes.cardsCont}>
            <BotMetircsCard
              title="Total ChatLogs"
              value={metricsData?.totalChatLogs || 0}
              Icon={<PiWechatLogoBold className={classes.icon} />}
            />
            <BotMetircsCard
              title="Total Sessions"
              value={metricsData?.totalSessions  || 0}
              Icon={<IoChatbubblesOutline className={classes.icon} />}
            />
            <BotMetircsCard
              title="Avg. Messages Per Session"
              value={metricsData?.avgMessagesPerSession  || 0}
              Icon={<BiMessageSquareDetail className={classes.icon} />}
            />
            <BotMetircsCard
              title="Avg. Session Duration"
              value={metricsData?.avgSessionDuration  || 0}
              Icon={<IoMdStopwatch className={classes.icon} />}
              withFraction
            />
          </div>
          <div className={classes.timeChartCont}>
            <ResponseTimeChart data={metricsData?.responseTimeMetrics} />
          </div>
        </>
      )}
    </>
  );
};

export default BotMetrics;
