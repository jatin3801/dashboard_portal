import React, { useEffect, useState } from "react";
import {
  Autocomplete,
  Button,
  MenuItem,
  Select,
  Slider,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { IoIosInformationCircleOutline } from "react-icons/io";
import "../styles/AI.css";
import { useSendInstructions } from "../api/use-send-instructions";
import { useUserStore } from "../../../store/use-user-store";
import { HexColorPicker } from "react-colorful";
import CustomSnackbar from "../../../components/CustomSnackbar/CustomSnackbar";

const models = [
  { modelKey: "gpt-35-turbo-16k", modelValue: "GPT-35 Turbo 16k" },
  { modelKey: "gpt-4o", modelValue: "GPT-4o" },
];

const AI = ({ tabName = "", aiData = null, isFetched = false }) => {
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [showFollowUps, setShowFollowUps] = useState(false);
  const [instructionInput, setInstructionInput] = useState("");
  const [sliderValue, setSliderValue] = useState(0.2);
  const saveInstructions = useSendInstructions();
  const { selectedBot } = useUserStore();
  const [color, setColor] = useState("#000000");
  const [error, setError] = useState("");
  const [suggestionsQuestions, setSuggestionsQuestions] = useState([]);
  const [keywordAnalysisTopic, setKeywordAnalysisTopic] = useState([]);
  const [customDomains, setCustomDomains] = useState([]);
  const [initialQuestions, setInitialQuestions] = useState([]);
  const [rateLimit, setRateLimit] = useState(0);
  const [selectedModel, setSelectedModel] = useState("");

  const handleChange = (event, newValue) => {
    setSuggestionsQuestions(newValue);
  };

  const handleDomainChange = (event, newValue) => {
    setCustomDomains(newValue);
  };

  const handleInitialQuestonChange = (event, newValue) => {
    setInitialQuestions(newValue);
  };

  const handleColorChange = (newColor) => {
    if (newColor.toLowerCase() === "#ffffff") {
      setError("White color is not allowed. Please select another color.");
      return;
    } else {
      setError("");
      setColor(newColor);
    }
  };
  const handleOnColorInputChange = (e) => {
    if (
      e.target.value.includes("#") &&
      e.target.value.toLowerCase() !== "#ffffff"
    ) {
      setError("");
      setColor(e.target.value);
      return;
    } else {
      setError("Invalid Color. Please select another color.");
    }
  };

  const handleRateLimitChange = (e) => {
    setRateLimit(e.target.value);
  };

  const handleKeywordAnalysisTopicChange = (event, newValue) => {
    setKeywordAnalysisTopic(newValue);
  };

  const valuetext = (value) => `${value}`;

  const handleSubmit = async () => {
    const payload = {
      bot_id: aiData?.bot_id,
      instructions: instructionInput,
      temperature: sliderValue,
      color_schema: color,
      suggested_questions: suggestionsQuestions,
      domain: customDomains,
      rate_limit: rateLimit,
      bot_name: aiData?.bot_name,
      model: selectedModel,
      welcome_message: welcomeMessage,
      show_follow_up: showFollowUps,
      initial_questions: initialQuestions,
      keyword_analysis_topics: keywordAnalysisTopic
    };

    try {
      await saveInstructions.mutateAsync(payload);
    } catch (error) {
      console.error(error);
    }
  };

  const handleWelcomeMessageChange = (e) => {
    setWelcomeMessage(e.target.value);
  };

  const handleInstructionChange = (e) => {
    setInstructionInput(e.target.value);
  };

  const handleSliderChange = (event, newValue) => {
    setSliderValue(newValue);
  };

  const handleChangeModel = (event) => {
    setSelectedModel(event.target.value);
  };

  const handleShowFollowUpsChange = (event) => {
    setShowFollowUps(event.target.checked);
  };

  useEffect(() => {
    if (isFetched) {
      setColor(aiData?.color_schema || color);
      setInstructionInput(aiData?.instructions || instructionInput);
      setSuggestionsQuestions(
        aiData?.suggested_questions || suggestionsQuestions
      );
      setSliderValue(aiData?.temperature || sliderValue);
      setCustomDomains(aiData?.domain || customDomains);
      setRateLimit(aiData?.rate_limit || rateLimit);
      setSelectedModel(aiData?.model || selectedModel);
      setWelcomeMessage(aiData?.welcome_message || welcomeMessage);
      setShowFollowUps(aiData?.show_follow_up || showFollowUps);
      setInitialQuestions(aiData?.initial_questions || initialQuestions);
      setKeywordAnalysisTopic(aiData?.keyword_analysis_topics || keywordAnalysisTopic)
    }
  }, [aiData]);

  return (
    <div>
      <Typography variant="h2">{tabName}</Typography>
      <div>
        <Typography className="field-title_with_info" variant="h6" gutterBottom>
          Welcome Message
          <IoIosInformationCircleOutline title="Display a welcome message to the user upon their first visit to the chatbot" />
        </Typography>
        <TextField
          label="Enter Welcome Message"
          variant="outlined"
          multiline
          rows={3}
          fullWidth
          margin="normal"
          value={welcomeMessage}
          onChange={handleWelcomeMessageChange}
        />
      </div>
      <div>
        <Typography className="field-title_with_info" variant="h6" gutterBottom>
          Show Follow-Ups
          <IoIosInformationCircleOutline title="With this option, you can control the display of follow-up questions in the bot's response." />
        </Typography>
        <Switch onChange={handleShowFollowUpsChange} checked={showFollowUps} />
      </div>
      <div>
        <Typography className="field-title_with_info" variant="h6" gutterBottom>
          Specific Instructions
          <IoIosInformationCircleOutline title="Provide detailed instructions or guidelines for the chatbot. This will help define how the chatbot should respond to users and handle different types of interactions." />
        </Typography>
        <TextField
          label="Enter Specific Instructions"
          variant="outlined"
          multiline
          rows={6}
          fullWidth
          margin="normal"
          value={instructionInput}
          onChange={handleInstructionChange}
        />
      </div>
      <div className="temp-cont">
        <Typography className="field-title_with_info" variant="h6" gutterBottom>
          Temperature
          <IoIosInformationCircleOutline title="Choosing a lower temperature (like 0.2) will give you more predictable and consistent responses, while a higher temperature (like 1.0) will produce more varied and creative outputs. Adjust the temperature based on whether you want more coherence or more creativity in your application. The temperature setting can range from 0 to 1." />
        </Typography>
      </div>
      <Slider
        value={sliderValue}
        getAriaValueText={valuetext}
        valueLabelDisplay="auto"
        step={0.1}
        marks
        min={0}
        max={1}
        onChange={handleSliderChange}
      />
      <div className="picker-cont">
        <Typography className="field-title_with_info" variant="h6" gutterBottom>
          Color Picker
          <IoIosInformationCircleOutline title="Select the color scheme for your chatbot. This will customize the appearance of the chatbot interface to match your brand or website design." />
        </Typography>
        <div className="color-input-cont">
          <div
            className="color-box"
            style={{
              background: color,
            }}
          />
          <TextField
            label="Enter Color"
            variant="outlined"
            margin="normal"
            value={color}
            onChange={handleOnColorInputChange}
          />
        </div>
        <div>
          <HexColorPicker color={color} onChange={handleColorChange} />
          <div className="color-error">
            {error && <p style={{ color: "red" }}>{error}</p>}
          </div>
        </div>
        <div>
          <Typography
            className="field-title_with_info"
            variant="h6"
            gutterBottom
          >
            Keyword Analysis Topics
            <IoIosInformationCircleOutline title="Add keyword analysis topics to view the analytics of these keywords in the analytics section." />
          </Typography>
          <div className="auto-complete">
            <Autocomplete
              multiple
              id="tags-filled"
              options={[]}
              value={keywordAnalysisTopic}
              freeSolo
              onChange={handleKeywordAnalysisTopicChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="outlined"
                  label="Keyword Analysis Topics"
                />
              )}
            />
          </div>
        </div>

        <div>
          <Typography
            className="field-title_with_info"
            variant="h6"
            gutterBottom
          >
            Suggested Questions
            <IoIosInformationCircleOutline title="Add suggested questions that users can ask the chatbot. This helps guide users and improve their experience by providing examples of common or useful queries" />
          </Typography>
          <div className="auto-complete">
            <Autocomplete
              multiple
              id="tags-filled"
              options={[]}
              value={suggestionsQuestions}
              freeSolo
              onChange={handleChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="outlined"
                  label="Suggested Questions"
                />
              )}
            />
          </div>
        </div>
        <div>
          <Typography
            className="field-title_with_info"
            variant="h6"
            gutterBottom
          >
            Initial Questions
            <IoIosInformationCircleOutline title="Add Initial questions that users can ask the chatbot. This helps guide users and improve their experience by providing examples of common or useful queries" />
          </Typography>
          <div className="auto-complete">
            <Autocomplete
              multiple
              id="tags-filled"
              options={[]}
              value={initialQuestions}
              freeSolo
              onChange={handleInitialQuestonChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="outlined"
                  label="Initial Questions"
                />
              )}
            />
          </div>
        </div>
        <div>
          <Typography
            className="field-title_with_info"
            variant="h6"
            gutterBottom
          >
            Custom Domains
            <IoIosInformationCircleOutline title="Enter a custom domain to securely host your chatbot under a personalized URL. Using a custom domain helps ensure that communications are trusted and secure, enhancing both user confidence and brand integrity." />
          </Typography>
          <div className="auto-complete">
            <Autocomplete
              multiple
              id="tags-filled"
              options={[]}
              value={customDomains}
              freeSolo
              onChange={handleDomainChange}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="outlined"
                  label="Custom Domains"
                />
              )}
            />
          </div>
        </div>
        <div>
          <Typography
            variant="h6"
            className="field-title_with_info"
            gutterBottom
          >
            Rate Limit
            <IoIosInformationCircleOutline
              size="15px"
              title="Your rate limit configuration will define the maximum number of queries allowed per minute."
            />
          </Typography>
          <TextField
            label="Enter Rate Limit"
            variant="outlined"
            rows={1}
            fullWidth
            margin="normal"
            value={rateLimit}
            onChange={handleRateLimitChange}
            type="number"
          />
        </div>
        <div>
          <Typography
            className="field-title_with_info"
            variant="h6"
            gutterBottom
          >
            Model
            <IoIosInformationCircleOutline title="Choose the type of model your chatbot will use to generate responses. Different models have different strengths, so pick one that fits your needs and provides the best interaction for your users." />
          </Typography>
          <div className="model-field">
            <Select
              labelId="bot-select-label"
              id="bot-select"
              value={selectedModel}
              onChange={handleChangeModel}
              fullWidth
            >
              {(models || []).map((item) => (
                <MenuItem key={item.modelKey} value={item.modelKey}>
                  {item.modelValue}
                </MenuItem>
              ))}
            </Select>
          </div>
        </div>
        <div className="btn-cont">
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saveInstructions?.isPending}
          >
            Save
          </Button>
        </div>
      </div>
      {saveInstructions?.isSuccess && (
        <CustomSnackbar message="Your changes has saved sucessfully!" />
      )}
    </div>
  );
};

export default AI;
