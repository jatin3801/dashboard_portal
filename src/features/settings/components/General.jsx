import { Button, CircularProgress, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useUserStore } from "../../../store/use-user-store";
import { makeStyles } from "@mui/styles";
import CustomSnackbar from "../../../components/CustomSnackbar/CustomSnackbar";
import CopyToClipboard from "../../../components/CopyToClipBoard/CopyToClipBoard";
import { useSendImage, useSendInstructions } from "../api";
import axios from "axios";
import { Close } from "@mui/icons-material";
import { useDisclosure } from "../../../hooks/useDisclosure";
import { getImageUrl } from "../../../utils/helper";

const useStyles = makeStyles((theme) => ({
  spinnerCont: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "10%",
  },
  btnCont: {
    display: "flex",
    justifyContent: "flex-end",
  },
  botIdCopyCont: {
    marginTop: "-12px",
  },
  botIdCont: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  imageUpload: {
    marginTop: "16px",
    marginBottom: "16px",
  },
  imagePreview: {
    maxWidth: "100%",
    maxHeight: "300px",
    marginTop: "10px",
  },
}));

const General = ({ tabName = "", GeneralData = null, isFetched = false, isLoading = false }) => {
  const [botName, setBotName] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [botImage, setBotImage] = useState(null);
  const showImageError = useDisclosure(false);
  const { selectedBot } = useUserStore();
  const saveGeneral = useSendInstructions();
  const uploadImage = useSendImage();
  const classes = useStyles();

  // function getImageUrl(bot_image) {
  //   let imgSrc;

  //   if (bot_image) {
  //     if (bot_image.contentType === "image/svg+xml") {
  //       imgSrc = `data:image/svg+xml,${encodeURIComponent(
  //         bot_image.base64Data
  //       )}`;
  //     } else {
  //       imgSrc = `data:${bot_image.contentType};base64,${bot_image.base64Data}`;
  //     }
  //   }

  //   return imgSrc;
  // }

  const Base64Image = () => {
    return (
      <div>
        <img
          style={{ width: "200px", height: "200px" }}
          src={getImageUrl(botImage)}
          alt="Loading..."
        />
      </div>
    );
  };

  const handleBotNameChange = (e) => {
    setBotName(e.target.value);
  };

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if ((selectedFile?.size / 1024).toFixed(2) <= 100) {
      setImagePreview(URL.createObjectURL(e.target.files[0]));
      // setSelectedImage(e.target.files[0]);
      const formData = new FormData();
      formData.append("bot_id", selectedBot?.bot_id);
      // formData.append("bot_image", selectedImage);
      formData.append("bot_image", e.target.files[0]);
      // console.log("File size in KB:", (selectedFile?.size / 1024).toFixed(2)); // Size in KB
      uploadImage.mutateAsync(formData);
    } else {
      showImageError.open();
      setTimeout(() => {
        showImageError.close();
      }, 2000);
    }
  };

  const handleOnSave = async () => {
    const payload = {
      ...GeneralData,
      bot_name: botName,
    };

    // const formData = new FormData();
    // formData.append("bot_id", selectedBot?.bot_id);
    // formData.append("bot_image", selectedImage);
    saveGeneral.mutateAsync(payload);
    // uploadImage.mutateAsync(formData);
  };

  useEffect(() => {
    if (isFetched) {
      setBotName(GeneralData?.bot_name);
      setBotImage(GeneralData?.bot_image);
    }
  }, [GeneralData]);

  return (
    <>
      {
        !!isLoading ?
          <div className={classes.spinnerCont}>
            <CircularProgress />
          </div>
          : <div>
            <Typography variant="h2">{tabName}</Typography>
            <Typography variant="body4">Chatbot ID</Typography>
            <div className={classes.botIdCont}>
              <Typography variant="body1">{selectedBot?.bot_id}</Typography>
              <div className={classes.botIdCopyCont}>
                <CopyToClipboard textToCopy={selectedBot?.bot_id} />
              </div>
            </div>
            <Typography variant="body4">Name</Typography>
            <TextField
              variant="outlined"
              placeholder="Enter Bot Name"
              fullWidth
              value={botName}
              onChange={handleBotNameChange}
              disabled={saveGeneral.isPending}
              error={botName?.length === 0}
              helperText={botName?.length === 0 && "Please enter the bot name!"}
              sx={{
                "& .MuiFormHelperText-root": {
                  marginTop: "-8px",
                },
              }}
            />
            <div>
              <Typography variant="body4">Upload Bot Image</Typography>
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className={classes.imageUpload}
                />
              </div>
              {/* {!!selectedImage && !!imagePreview && (
          <Close
            onClick={() => {
              setImagePreview("");
              setSelectedImage("");
            }}
          />
        )} */}
              <div
                style={{
                  width: "fit-content",
                  padding: "8px",
                  border: "2px solid var(--border-color)",
                }}
              >
                <Base64Image base64Data={botImage?.base64Data} />
              </div>
            </div>

            <div className={classes.btnCont}>
              <Button
                variant="contained"
                onClick={handleOnSave}
                disabled={botName?.length === 0 || saveGeneral.isPending}
              >
                Save
              </Button>
            </div>
            {saveGeneral?.isSuccess && (
              <CustomSnackbar message="Your changes have been saved successfully!" />
            )}
            {showImageError?.isOpen && (
              <CustomSnackbar
                variant="error"
                message="The image size must not exceed 100 KB."
              />
            )}
          </div>
      }
    </>
  );
};

export default General;
