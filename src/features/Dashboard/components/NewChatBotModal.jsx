import React, { useState } from "react";
import Modal from "../../../components/Modal/Modal";
import { Button, TextField } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useAddNewBot } from "../api/use-add-bot";
import { useUserStore } from "../../../store/use-user-store";
import CustomSnackbar from "../../../components/CustomSnackbar/CustomSnackbar";

const useStyles = makeStyles((theme) => ({
  contentCont: {
    width: "400px",
  },
  buttonCont: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "12px",
  },
}));

const NewChatBotModal = ({
  open = false,
  handleClose = () => {},
  title = "",
}) => {
  const [botName, setBotName] = useState("");
  const { userDetails } = useUserStore();
  const classes = useStyles();
  const addBot = useAddNewBot();

  const handleBotInput = (e) => {
    setBotName(e.target.value);
  };

  const handleOnSave = async () => {
    const payload = {
      client_id: userDetails?.client_id,
      bot_name: botName,
    };
    try {
      await addBot.mutateAsync(payload);
    } catch (err) {
      console.log(err);
    } finally {
      setBotName("");
      handleClose();
    }
  };

  const onCancel = () => {
    handleClose();
    setBotName("");
  };

  return (
    <>
      <Modal
        open={open}
        handleClose={handleClose}
        title={title}
        outsideClose={true}
      >
        <div className={classes.contentCont}>
          <div>
            <TextField
              label="Enter bot name"
              variant="outlined"
              margin="normal"
              value={botName}
              onChange={handleBotInput}
              fullWidth
              disabled={addBot?.isPending}
            />
          </div>
          <div className={classes.buttonCont}>
            <Button variant="outlined" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleOnSave}
              disabled={addBot?.isPending}
            >
              Save
            </Button>
          </div>
        </div>
      </Modal>
      {addBot?.isSuccess && (
        <CustomSnackbar message="New bot has created Sucessfully!" />
      )}
    </>
  );
};

export default NewChatBotModal;
