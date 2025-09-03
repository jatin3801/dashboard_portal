import { IoClose, IoMailOutline } from "react-icons/io5";
import { MdRefresh } from "react-icons/md";
import { FaArrowLeftLong } from "react-icons/fa6";
import { makeStyles } from "@mui/styles";
import { getImageUrl } from "../../../utils/helper";

const useStyles = makeStyles((theme) => ({
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    backgroundColor: "var(--primary-color)",
  },
  header_image: {
    "& img": {
      height: "40px",
      width: "40px",
      borderRadius: "50%",
      objectFit: "cover",
      backgroundColor: "white",
    },
  },
  header_title: {
    flexGrow: 1,
    marginLeft: "10px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#fff",
  },
  icon_container: {
    display: "flex",
    alignItems: "center",
  },
  icon: {
    marginLeft: "15px",
    fontSize: "30px",
    cursor: "pointer",
    color: "#fff",
    transition: "color 0.3s ease",
    "&:hover": {
      color: "#000",
    },
  },
}));

const ChatHeader = ({ onReset = () => {}, botData = {} }) => {
  const themeColor = botData?.color_schema;

  const classes = useStyles();
  return (
    <div className={classes.container} style={{background:themeColor}}>
      <div className={classes.header_image}>
        <img src={getImageUrl(botData?.bot_image)} />
      </div>
      <p className={classes.header_title}>{botData?.bot_name}</p>
      <div className={classes.icon_container}>
        <MdRefresh
          className={classes.icon}
          onClick={onReset}
          title="Reset Chat"
        />
      </div>
    </div>
  );
};

export default ChatHeader;
