import { FaPaperPlane } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles((theme) => ({
  inputContainer: {
    display: "flex",
    alignItems: "center",
    padding: "5px 20px 5px 10px",
    backgroundColor: "white",
    borderTop: "1px solid #ddd",
    // borderRadius: "0 0 var(--widget-border-radius) var(--widget-border-radius)",
  },
  input: {
    flex: 1,
    padding: "4px",
    border: "none",
    outline: "none",
    fontSize: "16px",
    backgroundColor: "white",
    marginRight: "10px",
    transition: "background-color 0.2s ease",
    "&::placeholder": {
      color: "#aaa",
    },
  },
  sendButton: {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "transform 0.3s ease",
    color: "var(--primary-color)",
    "&:hover": {
      transform: "scale(1.1)",
    },
    "&:active": {
      transform: "scale(0.95)",
    },
  },
}));

const ChatInput = ({ onSend = () => {}, botData = {} }) => {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);
  const classes = useStyles();
  const themeColor = botData?.color_schema;

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSend(inputValue);
      setInputValue("");
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef.current]);

  return (
    <div className={classes.inputContainer}>
      <form onSubmit={handleSend} style={{ display: "flex", flex: 1 }}>
        <input
          ref={inputRef}
          type="text"
          className={classes.input}
          placeholder={"Type a message..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          type="submit"
          className={classes.sendButton}
          style={{ color: themeColor }}
        >
          <FaPaperPlane size={20} />
        </button>
      </form>
    </div>
  );
};

export default ChatInput;
