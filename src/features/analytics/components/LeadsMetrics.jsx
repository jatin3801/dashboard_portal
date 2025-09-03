import React, { useEffect, useState } from "react";
import { useKeywords, useLeads } from "../api";
import CustomTable from "../../../components/CustomTable/CustomTable";
import { CircularProgress, MenuItem, Select, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import DateRangePicker from "../../activity/components/DateRangePicker";
import { formatDate } from "date-fns";
import CustomPieChart from "../../../components/CustomPieChart";
import BotMetircsCard from "../../../components/BotMetricsCard/BotMetircsCard";
import { PiWechatLogoBold } from "react-icons/pi";
import { IoMdTime } from "react-icons/io";
import { AiOutlineInteraction } from "react-icons/ai";
import { CgSync } from "react-icons/cg";
import CustomBarChart from "../../../components/CustomBarChart";

const useStyles = makeStyles((theme) => ({
  spinnerCont: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "10%",

  },
  noResultCont: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    border: "2px  solid #ececec",
    borderRadius: "16px",
    width: "100%",
    marginTop: "16px",
  },
  noResultText: {
    fontSize: "18px",
    color: "gray",
    textAlign: "center",
    padding: "57px 0px",
    fontWeight: "700",
  },
  filterCont: {
    display: "flex",
    padding: "16px 0px",
    justifyContent: "flex-end",
  },
  cardCont: {
    width: "50%",
    padding: "16px",
    border: "2px solid #ececec",
    borderRadius: "16px",
    display: "flex",
    flexWrap: "wrap"
  },
  ringChartCont: {
    width: "50%",
    padding: "16px",
    border: "2px solid #ececec",
    borderRadius: "16px",
  },
  feedbackTable: {
    marginTop: "16px"
  },
  icon: {
    color: "var(--primary-color)",
    fontSize: "36px",
  },
  graphCont: {
    display: "flex",
    gap: "16px"
  },
  barChartCont: {
    padding: "16px",
    border: "2px  solid #ececec",
    borderRadius: "16px",
    marginTop: "16px"
  }
}
));

const keywordFilter = [
  { key: "true", title: "Like" },
  { key: "false", title: "Dislike" },
];

const headings = [
  { label: "Name", field: "name", truncate: false },
  { label: "Email", field: "email", truncate: false },
  { label: "Phone", field: "phone", truncate: false },
  {
    label: "Description",
    field: "additional_info",
    truncate: true,
    wordsToShow: 4,
  },
  {
    label: "Created At",
    field: "created_at",
    truncate: false,
    isTimeField: true,
  },
  // { label: "Id", field: "id", truncate: false },
];

const LeadsMetrics = () => {
  const [date, setDate] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [limit, setLimit] = useState(5);
  const [skip, setSkip] = useState(0);
  const [keywordFilterValue, setKeywordFilterValue] = useState("true")
  const payload = { date, limit, skip };
  const keywordPayload = { date, rating: keywordFilterValue };
  const { data: leadsData, isFetched, isLoading } = useLeads(payload);
  const { data: keywordsdata, isFetched: keywordsFetched, isLoading: keywordsLoading } = useKeywords(keywordPayload);

  const classes = useStyles();
  const leadsRingChartData = [
    { name: "New Leads", value: leadsData?.metrics?.newLeadsCount },
    { name: "Repeat Leads", value: leadsData?.metrics?.repeatLeadsCount },
  ]

  const handleDateChange = async (dates) => {
    const { startDate, endDate } = dates;
    if (startDate && endDate) {
      setDate({ startDate, endDate });
    }
  };

  const handleChangePage = (newPage) => {
    setSkip(newPage * limit);
  };

  const handleChangeRowsPerPage = (newLimit) => {
    setLimit(newLimit);
    setSkip(0);
  };

  const handleKeywordFilterChange = (event) => {
    setKeywordFilterValue(event.target.value);
  };

  useEffect(() => {
    handleDateChange({
      startDate: formatDate(new Date(), "yyyy-MM-dd"),
      endDate: formatDate(new Date(), "yyyy-MM-dd"),
    });
  }, []);

  useEffect(() => {
    if (isFetched) {
      setTableData(leadsData?.leadsDetails);
    }
  }, [limit, skip, leadsData]);

  return (
    <div>
      <div className={classes.filterCont}>
        <DateRangePicker onDateChange={handleDateChange} selectedDate={date} />
      </div>
      {isLoading ? (
        <div className={classes.spinnerCont}>
          <CircularProgress />
        </div>
      ) : (
        <>
          <div className={classes.graphCont}>
            <div className={classes.ringChartCont}>
              <CustomPieChart
                data={leadsRingChartData}
                colors={["#03d332", "#e10000"]}
                showRingPieChart
                title={"Leads Distribution"}
              />
            </div>
            <div className={classes.cardCont}>
              <div style={{ display: "flex", gap: "8px", paddingBottom: "4px" }}>
                <BotMetircsCard
                  title="Total Leads"
                  value={leadsData?.metrics?.totalLeads || 0}
                  Icon={<PiWechatLogoBold className={classes.icon} />}
                />

                <BotMetircsCard
                  title="Conversion Rate"
                  withFraction
                  value={leadsData?.metrics?.conversionRate || 0}
                  Icon={<CgSync className={classes.icon} />}
                />
              </div>
              <div style={{ display: "flex", gap: "8px", paddingTop: "4px" }}>
                <BotMetircsCard
                  title="Average Time Conversion"
                  value={leadsData?.metrics?.averageTimeToConversion || 0}
                  Icon={<IoMdTime className={classes.icon} />}
                  withFraction
                />

                <BotMetircsCard
                  title="Chatbot Interaction Rate"
                  value={leadsData?.metrics?.chatbotInteractionRate || 0}
                  Icon={<AiOutlineInteraction className={classes.icon} />}
                />
              </div>
            </div>
          </div>
          <div className={classes.barChartCont} >
            <CustomBarChart data={keywordsdata?.keywords
              || []} title="Keyword Performance Analysis" filters={
                <Select
                  labelId="bot-select-label"
                  id="bot-select"
                  value={keywordFilterValue}
                  onChange={handleKeywordFilterChange}
                >
                  {keywordFilter?.map((item) => (
                    <MenuItem key={item.key} value={item.key}>
                      {item.title}
                    </MenuItem>
                  ))}
                </Select>
              }
              noData={keywordsdata?.keywords?.length === 0}
            />
          </div>

          {leadsData?.leadsDetails?.length ? (
            <div className={classes.feedbackTable}>
              <CustomTable
                headings={headings}
                data={tableData}
                pagination
                limit={limit}
                skip={skip}
                total={leadsData?.pagination?.totalItems}
                handleChangePage={handleChangePage}
                handleChangeRowsPerPage={handleChangeRowsPerPage}
              />
            </div>
          ) : (
            <div className={classes.noResultCont}>
              <Typography variant="h6" className={classes.noResultText}>
                No Result Found
              </Typography>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LeadsMetrics;
