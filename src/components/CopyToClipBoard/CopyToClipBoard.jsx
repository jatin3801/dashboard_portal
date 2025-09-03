import React, { useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

const CopyToClipboard = ({
  textToCopy='',
  tooltipMessage = "Copy",
  copiedMessage = "Copied!",
}) => {
  const [tooltipText, setTooltipText] = useState(tooltipMessage);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy).then(
      () => setTooltipText(copiedMessage),
      () => setTooltipText("Failed to copy!")
    );

    // Reset the tooltip text after a few seconds
    setTimeout(() => setTooltipText(tooltipMessage), 1500);
  };

  return (
    <Tooltip title={tooltipText} arrow>
      <IconButton aria-label="copy" onClick={handleCopy}>
        <ContentCopyIcon />
      </IconButton>
    </Tooltip>
  );
};

export default CopyToClipboard;
