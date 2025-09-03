import React, { useEffect, useState } from "react";
import { makeStyles } from "@mui/styles";
import { CircularProgress } from "@mui/material";
import CustomTable from "../../../components/CustomTable/CustomTable";
import { useFeedback } from "../api";
import CustomPieChart from "../../../components/CustomPieChart";
import CustomGaugeChart from "../../../components/CustomGaugeChart";
import CustomBarChart from "../../../components/CustomBarChart";
import { transformMetricsToArray } from "../../../utils/helper";
import DateRangePicker from "../../activity/components/DateRangePicker";
import { formatDate } from "date-fns";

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
  ringChartCont: {
    width: "50%",
    padding: "16px",
    border: "2px  solid #ececec",
    borderRadius: "16px",
  },
  feedbackTable: {
    // padding: "12px",
    // border: "2px  solid #ececec",
    // borderRadius: "16px",
    marginTop: "16px"
  },
  gaugeChart: {
    width: "50%",
    padding: "16px",
    border: "2px  solid #ececec",
    borderRadius: "16px",
  },
  graphContainers: {
    display: "flex",
    alignItems: "center",
    gap: "16px"
  },
  barChartCont: {
    padding: "16px",
    border: "2px  solid #ececec",
    borderRadius: "16px",
    marginTop: "16px"
  }
}));

const headings = [
  { label: "Email", field: "email", truncate: false },
  {
    label: "Feedback",
    field: "rating",
    truncate: false,
    isLikeDislike: true,
  },
  {
    label: "Type",
    field: "type",
    truncate: false
  },

  {
    label: "Description",
    field: "description",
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
const Feedback = () => {
  const [selectedDate, setSelectedDate] = useState("last-week");
  const [limit, setLimit] = useState(5);
  const [skip, setSkip] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [date, setDate] = useState(null);
  const payload = { date_range: date, limit, skip };
  const classes = useStyles();
  const { data: feedbackData, isFetched, isLoading } = useFeedback(payload);
  const feedbackRingChartData = [
    { name: "Positive Feedback", value: feedbackData?.positiveFeedback },
    { name: "Negative Feedback", value: feedbackData?.negativeFeedback },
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

  useEffect(() => {
    if (!!isFetched) {
      setTableData(feedbackData?.feedbackDetails);
    }
  }, [limit, skip, feedbackData]);

  useEffect(() => {
    handleDateChange({
      startDate: formatDate(new Date(), "yyyy-MM-dd"),
      endDate: formatDate(new Date(), "yyyy-MM-dd"),
    });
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
              <DateRangePicker onDateChange={handleDateChange} selectedDate={date} />
              {/* <Select
                labelId="bot-select-label"
                id="bot-select"
                value={selectedDate}
                onChange={handleDateChange}
              > */}
              {/* {(filterData || []).map((item) => (
                <MenuItem key={item.key} value={item.key}>
                  {item.value}
                </MenuItem>
              ))}
            </Select> */}
            </div>
            <div>
              <div className={classes.graphContainers}>
                <div className={classes.ringChartCont}>
                  <CustomPieChart
                    data={feedbackRingChartData}
                    colors={["#03d332", "#e10000"]}
                    showRingPieChart
                  />
                </div>
                <div className={classes.gaugeChart}>
                  <CustomGaugeChart rating={Number(feedbackData?.averageFeedbackRating)} />
                </div>
              </div>
              <div className={classes.barChartCont} >
                <CustomBarChart data={transformMetricsToArray(feedbackData?.positiveMetrics) || []} />
              </div>
              <div className={classes.barChartCont} >
                <CustomBarChart data={transformMetricsToArray(feedbackData?.negativeMetrics)} title="Highlights of Negative Feedback" />
              </div>
              <div className={classes.feedbackTable}>
                <CustomTable
                  headings={headings}
                  data={tableData}
                  pagination={true}
                  limit={limit}
                  skip={skip}
                  total={feedbackData?.totalFeedback}
                  handleChangePage={handleChangePage}
                  handleChangeRowsPerPage={handleChangeRowsPerPage}
                />
              </div>
            </div>
          </div>
        </>
      )
      }
    </>
  );
};

export default Feedback;
