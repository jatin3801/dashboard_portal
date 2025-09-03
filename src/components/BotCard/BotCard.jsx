import { Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import React from "react";
import { TbMessageChatbot } from "react-icons/tb";
import { useUserStore } from "../../store/use-user-store";
import { useNavigate } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  botListingCont: {
    display: "flex",
    flexWrap: "wrap",
  },
  botNameCont: {
    width: "200px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  botName: {
    width: "150px",
    textAlign: "center",
  },
  botCardCont: {
    width: "fit-content",
    border: "1px solid black",
    borderRadius: "24px",
    cursor: "pointer",
    margin: "0px 18px 24px 18px",
    "&:hover": {
      background: "var(--accent-color)",
    },
  },
  botIconCont: {
    display: "flex",
    justifyContent: "center",
  },
}));

const BotCard = ({ data = [] }) => {
  const { setSelectedBot } = useUserStore();
  const navigate = useNavigate();

  const handleOpenBot = (item) => {
    setSelectedBot(item);
    navigate("/activity");
  };

  const classes = useStyles();
  return (
    <div className={classes.botListingCont}>
      {data.map((i) => (
        <div className={classes.botCardCont} onClick={() => handleOpenBot(i)}>
          <div className={classes.botIconCont}>
            <TbMessageChatbot style={{ height: "150px", width: "100px" }} />
          </div>
          <div className={classes.botNameCont}>
            <Typography title={i.bot_name} className={classes.botName} noWrap>
              {i.bot_name}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BotCard;
