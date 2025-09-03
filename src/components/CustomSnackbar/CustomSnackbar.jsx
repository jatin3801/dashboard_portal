import React, { useState, useEffect } from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";

const CustomSnackbar = ({
  variant = "success",
  message = "Notification",
  duration = 10000,
}) => {
  const [open, setOpen] = useState(false);

  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    setOpen(true);
    const timer = setTimeout(() => {
      setOpen(false);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
    >
      <MuiAlert
        severity={variant}
        sx={{
          backgroundColor: variant === "success" ? "#4CAF50" : "#F44336",
          color: "#fff",
          width: "100%",
        }}
        elevation={6}
        variant="filled"
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {message}
          <CloseIcon style={{ cursor: "pointer" }} onClick={onClose} />
        </div>
      </MuiAlert>
    </Snackbar>
  );
};

export default CustomSnackbar;
