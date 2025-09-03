import { FaRobot } from "react-icons/fa"; // Import FaClipboard
// import LoadingIndicator from "./LoadingIndicator";
import React, { useState } from "react";
// import FollowUpQuestions from "./FollowUpQuestions";
// import MessageFeedback from "./MessageFeedback";
import { format } from "date-fns";
import { marked } from "marked";
import { MdOutlineContentCopy } from "react-icons/md";
// import { customParse } from "../utils/custom-parse";
// import CollapsibleFollowUps from "./CollapsibleFollowUps";
import { makeStyles } from "@mui/styles";
import { CircularProgress, LinearProgress } from "@mui/material";
import parse from 'html-react-parser';

const useStyles = makeStyles((theme) => ({
  messagesContainer: {
    flexGrow: 1,
    overflowY: "auto",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    background: "white",
    height: "350px",
    width: "425px",
    // Custom scrollbar styles (for Webkit browsers)
    "&::-webkit-scrollbar": {
      width: "8px",
    },
    "&::-webkit-scrollbar-track": {
      background: "#f1f1f1",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#888",
      "&:hover": {
        background: "#555",
      },
    },
    // Custom scrollbar styles (for Firefox)
    scrollbarWidth: "thin",
    scrollbarColor: "#888 #fff",
  },
  messageRow: {
    display: "flex",
    alignItems: "flex-start",
    marginBottom: "10px",
  },
  aiIcon: {
    marginRight: "10px",
    color: "var(--widget-primary-color)",
  },
  messageBubble: {
    backgroundColor: "#f5f5f5",
    padding: "8px 12px",
    borderRadius: "10px",
    maxWidth: "380px",
    fontSize: "14px",
    lineHeight: 1.4,
    overflowY: "hidden",
    wordWrap: "break-word",
    "& a": {
      textDecoration: "none",
      color: "var(--widget-primary-color)",
      "&:hover": {
        textDecoration: "underline",
      },
    },
    "& ul, & ol": {
      paddingLeft: "20px",
    },
    "& li": {
      marginBottom: "5px",
    },
  },
  messageRowUser: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "10px",
  },
  messageBubbleUser: {
    backgroundColor: "#e0f7fa",
    padding: "8px 12px",
    borderRadius: "10px",
    maxWidth: "80%",
    fontSize: "14px",
    lineHeight: 1.4,
    alignSelf: "flex-end",
  },
  messageFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "5px",
  },
  timestamp: {
    fontSize: "12px",
    color: "#888",
  },
  copyIcon: {
    cursor: "pointer",
    color: "#888",
    display: "flex",
    alignItems: "center",
    transition: "color 0.2s ease",
    "&:hover": {
      color: "#555",
    },
  },
  copyFeedback: {
    fontSize: "12px",
    marginLeft: "5px",
    color: "green",
  },
  loadingCont: {
    background: "#e5e5e5",
    borderRadius: "1.5rem 1.5rem 1.5rem 0.25rem",
    padding: "1rem",
    boxShadow:
      "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
    width: "fit-content",

    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: 'red', // Uncomment if needed
  },
}));

const ChatMessages = (props) => {
  const {
    messages = [],
    loading = false,
    handleUserMessage = () => {},
    botData = {},
  } = props;

  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const themeColor = botData?.color_schema;

  const classes = useStyles();

  const handleFollowUpClick = (question) => {
    handleUserMessage(question);
  };

  const formatTimestamp = (timestamp) => {
    return format(new Date(timestamp), "hh:mm a");
  };

  const handleCopyMessage = (messageId, content) => {
    navigator.clipboard.writeText(content);
    setCopiedMessageId(messageId);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  return (
    <div id="chat-message-ai-complere" className={classes.messagesContainer}>
      {messages?.map((msg) => (
        <div
          key={msg.messageId}
          className={
            msg.role === "user" ? classes.messageRowUser : classes.messageRow
          }
        >
          {msg.role === "assistant" && (
            <div className={classes.aiIcon}>
              <FaRobot size={24} />
            </div>
          )}
          <div
            className={
              msg.role === "user"
                ? classes.messageBubbleUser
                : classes.messageBubble
            }
          >
            {/* {customParse(marked(msg.content))} */}
            {parse(marked(msg.content))}

            <div className={classes.messageFooter}>
              {msg?.timestamp && (
                <span className={classes.timestamp}>
                  {formatTimestamp(msg.timestamp)}
                </span>
              )}
              {msg.role === "assistant" && !msg.isWelcomeMessage && (
                <span
                  className={classes.copyIcon}
                  onClick={() =>
                    handleCopyMessage(msg.bot_conversation_log_id, msg.content)
                  }
                  title="Copy to clipboard"
                >
                  <MdOutlineContentCopy size={16} />
                  {copiedMessageId === msg.bot_conversation_log_id && (
                    <span className={classes.copyFeedback}>Copied!</span>
                  )}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}

      {loading && <LinearProgress style={{ background: themeColor }} />}
    </div>
  );
};

export default ChatMessages;
