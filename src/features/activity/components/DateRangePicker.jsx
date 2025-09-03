// import React, { useEffect, useState } from "react";
// import { TextField, Box } from "@mui/material";
// import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
// import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFnsV3";
// import { format, formatDate } from "date-fns";

// const DateRangePicker = ({ onDateChange }) => {
//   const [dates, setDates] = useState({
//     startDate: null,
//     endDate: null,
//   });

//   const handleDateChange = (key, value) => {
//     const newDates = { ...dates, [key]: value };
//     setDates(newDates);
//     onDateChange({
//       startDate: newDates.startDate
//         ? format(newDates.startDate, "yyyy-MM-dd")
//         : null,
//       endDate: newDates.endDate ? format(newDates.endDate, "yyyy-MM-dd") : null,
//     });
//   };

//   useEffect(() => {
//     setDates({
//       startDate: new Date(),
//       endDate: new Date(),
//     });
//   }, []);

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <Box display="flex" alignItems={"baseline"} gap={2}>
//         From
//         <DatePicker
//           value={dates.startDate}
//           onChange={(date) => handleDateChange("startDate", date)}
//           renderInput={(params) => <TextField {...params} />}
//         />
//         To
//         <DatePicker
//           value={dates.endDate}
//           onChange={(date) => handleDateChange("endDate", date)}
//           renderInput={(params) => <TextField {...params} />}
//         />
//       </Box>
//     </LocalizationProvider>
//   );
// };

// export default DateRangePicker;

import React, { useEffect, useState, useRef } from "react";
import { Box, Popper, Paper, Typography } from "@mui/material";
import { LocalizationProvider, DateCalendar } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFnsV3";
import { format } from "date-fns";
import { SlCalender } from "react-icons/sl";
import { Close } from "@mui/icons-material";
import { setCustomDate } from "../../../utils/helper";

const StyledPopperDiv = ({ children }) => (
  <Paper
    style={{
      position: "relative",
      padding: "16px",
      border: "1px solid #ccc",
      backgroundColor: "#fff",
    }}
  >
    {children}
    <div
      style={{
        position: "absolute",
        top: "-10px",
        left: "10px",
        width: 0,
        height: 0,
        borderLeft: "10px solid transparent",
        borderRight: "10px solid transparent",
        borderBottom: "10px solid #fff",
      }}
    />
  </Paper>
);

const DateRangePicker = ({ onDateChange = () => { }, selectedDate = null }) => {
  const [dates, setDates] = useState({
    startDate: null,
    endDate: null,
  });
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const popperRef = useRef(null);

  useEffect(() => {
    setDates({
      startDate: new Date(),
      endDate: new Date(),
    });
  }, []);

  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "20px" }}>
      <Typography variant="body1">Select Date : </Typography>
      <div
        onClick={() => setAnchorEl(anchorEl ? null : popperRef.current)}
        style={{
          border: "1px solid #A8AFB9",
          borderRadius: "5px",
          padding: "6px 17px",
          display: "flex",
          alignItems: "baseline",
          gap: "48px",
          cursor: "pointer",
          width: "fit-content",
        }}
        ref={popperRef}
      >
        {selectedDate?.startDate} ~ {selectedDate?.endDate} <SlCalender />
      </div>

      <Popper
        open={open}
        anchorEl={anchorEl}
        placement="bottom-start"
        disableInteractive
      >
        <StyledPopperDiv>
          <CustomizedDateRangePicker
            onClose={() => {
              setAnchorEl(false);
            }}
            handleDateChange={onDateChange}
            selectedDate={dates}
            setSelectedDate={setDates}
          />
        </StyledPopperDiv>
      </Popper>
    </div>
  );
};

export default DateRangePicker;

const customSelectArray = [
  { id: 1, title: "Today" },
  { id: 2, title: "Yesterday" },
  { id: 3, title: "Last 7 Days" },
  { id: 4, title: "Last 30 Days" },
  { id: 5, title: "Last Month" },
  { id: 6, title: "This Month" },
];

const CustomizedDateRangePicker = ({
  onClose = () => { },
  handleDateChange = () => { },
  selectedDate = "",
  setSelectedDate = () => { },
}) => {


  const handleCalendersDate = (key, value) => {
    const newDates = { ...selectedDate, [key]: value };
    setSelectedDate(newDates);
    handleDateChange({
      startDate: newDates.startDate
        ? format(newDates.startDate, "yyyy-MM-dd")
        : null,
      endDate: newDates.endDate ? format(newDates.endDate, "yyyy-MM-dd") : null,
    });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          padding: "6px 8px",
          borderRight: "1.3px solid var(--primary-color)",
        }}
      >
        {customSelectArray.map((item) => (
          <Typography
            key={item.id}
            style={{ color: "var(--primary-color)", cursor: "pointer" }}
            onClick={() => {
              setCustomDate(item.title, handleDateChange, onClose);
            }}
          >
            {item.title}
          </Typography>
        ))}
      </div>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Box display="flex" gap={2}>
          <DateCalendar
            value={selectedDate?.startDate}
            onChange={(date) => handleCalendersDate("startDate", date)}
            views={["day"]}
            disableFuture
          />
          <DateCalendar
            value={selectedDate?.endDate}
            onChange={(date) => handleCalendersDate("endDate", date)}
            views={["day"]}
            disableFuture
          />
          <Close onClick={onClose} />
        </Box>
      </LocalizationProvider>
    </div>
  );
};
