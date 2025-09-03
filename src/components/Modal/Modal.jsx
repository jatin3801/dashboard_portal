import React from "react";
import { Modal, Box, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  maxWidth: "800px",
  miniWidth: "600px",
  bgcolor: "background.paper",
  borderRadius: 1,
  boxShadow: 24,
  p: 5,
};

const contentStyle = {
  mt: 4,
  Padding: "0px 16px",
};

const CustomModal = ({
  open = false,
  handleClose = () => {},
  title = "",
  children,
}) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      // BackdropProps={{
      //   onClick: (e) => e.stopPropagation(), // Prevents the modal from closing on backdrop click
      // }}
    >
      <Box sx={style}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="baseline"
        >
          <Typography id="modal-title" variant="h3">
            {title}
          </Typography>
          <IconButton color="inherit" onClick={handleClose} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>
        <Box sx={contentStyle}>{children}</Box>
      </Box>
    </Modal>
  );
};

export default CustomModal;
