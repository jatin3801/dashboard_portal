import { Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import React from "react";

const useStyles = makeStyles((theme) => ({
  outerCont: {
    display: "flex",
    width: "224px",
    border: "2px  solid #ececec",
    padding: "16px",
    borderRadius: "16px",
  },
  card: {},
  iconCont: {
    background: '#ffc9b9',
    borderRadius: '69%',
    width: 'fit-content',
    padding: '10px',
    display: 'flex',
    alignItems: 'center',
  },
  textCont: {
    padding: "6px 0px 0px 2px"
  },
  title: {
    color: "#818181"
  }
}));

const BotMetircsCard = ({
  title = "",
  Icon,
  value = 0,
  withFraction = false,
}) => {
  const classes = useStyles();
  return (
    <div className={classes.outerCont}>
      <div className={classes.card}>
        <div className={classes.iconCont}>{Icon}</div>
        <div className={classes.textCont}>
          <Typography variant="h6">
            {withFraction ? value : parseInt(value).toFixed(0)}
          </Typography>
          <Typography variant="h6" className={classes.title}>{title}</Typography>
        </div>
      </div>
    </div>
  );
};

export default BotMetircsCard;
