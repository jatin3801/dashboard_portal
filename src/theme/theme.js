import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#f36a40", // Primary color
    },
    secondary: {
      main: "#4caf50", // Secondary color
    },
    background: {
      default: "#f5f5f5", // Background color for the entire app
      paper: "#ffffff", // Background color for cards and paper components
    },
    text: {
      primary: "#333333", // Primary text color
      secondary: "#757575", // Secondary text color
    },
  },
  spacing: 8, // Default spacing unit (1 unit = 8px)
  typography: {
    fontFamily: "'Poppins', sans-serif",
    h1: {
      fontSize: "2rem",
      fontWeight: 700,
      marginBottom: "1rem",
    },
    h2: {
      fontSize: "1.75rem",
      fontWeight: 600,
      marginBottom: "1rem",
    },
    h3: {
      fontSize: "1.5rem",
      fontWeight: 600,
      marginBottom: "0.75rem",
    },
    h4: {
      fontSize: "1.25rem",
      fontWeight: 500,
      marginBottom: "0.625rem",
    },
    h5: {
      fontSize: "1rem",
      fontWeight: 500,
      marginBottom: "0.5rem",
    },
    h6: {
      fontSize: "0.875rem",
      fontWeight: 500,
      marginBottom: "0.375rem",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.5,
      marginBottom: "1rem", // Space below paragraphs
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
      marginBottom: "1rem",
    },
    body3: {
      fontSize: "1rem",
      lineHeight: 1,
      marginBottom: "1.5rem", // Space below paragraphs
    },
    body4: {
      fontSize: "0.775rem",
      lineHeight: 0.5,
      marginBottom: "1rem",
      color: "#666161",
    },
    button: {
      textTransform: "none", // Disable uppercase transformation for buttons
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "5px", // Rounded corners for buttons
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          padding: "16px", // Default padding for paper components
        },
      },
    },
  },
  shape: {
    borderRadius: 8, // Default border radius for components
  },
  shadows: ["none", ...Array(24).fill("0px 4px 20px rgba(0, 0, 0, 0.1)")], // Custom shadows
});
