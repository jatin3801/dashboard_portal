import jsPDF from "jspdf";
import "jspdf-autotable";
import { format, subDays, startOfMonth, endOfMonth } from "date-fns";

export const activityLogs = async (date) => {
  try {
    const response = await fetch(
      `https://tzrd69nb5e.execute-api.ap-south-1.amazonaws.com/serverless_lambda_stage_dev/activity?bot_id=30794a7b-147e-4204-bc93-a4036d929310&start_date=${date.startDate}&end_date=${date.endDate}`
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching the data:", error);
  }
};

export const generatePDF = (data, client_name, dates) => {
  const doc = new jsPDF();

  // Add title to PDF
  doc.setFontSize(12);
  doc.text("Chatbot Sessions Report", 12, 22);

  // Add a table for the Chatbot Info
  doc.setFontSize(10);
  doc.autoTable({
    startY: 30,
    head: [["Chatbot ID", "Chatbot Name", "Start Date", "End Date"]],
    body: [[data.bot_id, client_name, dates.startDate, dates.endDate]],
    styles: {
      cellPadding: 2,
      fontSize: 8,
      halign: "center",
      valign: "middle",
    },
    headStyles: {
      fillColor: "#f36a40",
    },
    columnStyles: {
      0: { cellWidth: 60 },
      1: { cellWidth: 50 },
      2: { cellWidth: 30 },
      3: { cellWidth: 30 },
    },
  });

  // Loop through sessions and create tables for each
  data.sessions.forEach((session, index) => {
    // Adding space between tables
    const startY = doc.previousAutoTable.finalY + 10;

    doc.setFontSize(14);
    doc.text(`Conversation ID: ${session.session_id}`, 12, startY);

    doc.setFontSize(12);
    doc.autoTable({
      startY: startY + 10,
      head: [["Role", "Message"]],
      body: session.queryResultPairs.flatMap((pair) => [
        ["User", pair.query],
        ["Assistant", pair.result.replace(/<\/?[^>]+(>|$)/g, "")], // Remove HTML tags if any
      ]),
      styles: {
        cellPadding: 3,
        fontSize: 8,
        valign: "middle",
        halign: "left",
      },
      headStyles: {
        fillColor: "#f36a40",
      },
      columnStyles: {
        0: { cellWidth: 30 }, // Role column
        1: { cellWidth: 140, overflow: "linebreak" }, // Message column
      },
    });
  });

  // Save the PDF
  doc.save("chatbot_sessions.pdf");
};

export function removeOuterPTags(htmlString) {
  // Trim the string to handle any leading or trailing whitespace/newlines
  htmlString = htmlString.trim();

  // Check if the string starts and ends with <p> tags
  if (htmlString.startsWith("<p>") && htmlString.endsWith("</p>")) {
    // Remove the outer <p> tags
    return htmlString.slice(3, -4).trim(); // Remove <p> (3 chars) from the start and </p> (4 chars) from the end
  }

  // Return the string unchanged if no outer <p> tags are present
  return htmlString;
}

export const hasKeyExpired = (timestamp) => {
  const expirationTime = new Date(timestamp);
  const currentISTTime = new Date();
  currentISTTime.setHours(currentISTTime.getHours() + 5);
  currentISTTime.setMinutes(currentISTTime.getMinutes() + 30);
  return currentISTTime > expirationTime;
};

export const setCustomDate = (title, dateChanger, closer) => {
  const today = new Date();
  let startDate, endDate;

  switch (title) {
    case "Today":
      startDate = today;
      endDate = today;
      break;

    case "Yesterday":
      startDate = subDays(today, 1);
      endDate = subDays(today, 1);
      break;

    case "Last 7 Days":
      startDate = subDays(today, 6); // Includes today
      endDate = today;
      break;

    case "Last 30 Days":
      startDate = subDays(today, 29); // Includes today
      endDate = today;
      break;

    case "Last Month":
      startDate = startOfMonth(subDays(today, 30));
      endDate = endOfMonth(subDays(today, 30));
      break;

    case "This Month":
      startDate = startOfMonth(today);
      endDate = endOfMonth(today);
      break;

    default:
      break;
  }

  dateChanger({
    startDate: startDate ? format(startDate, "yyyy-MM-dd") : null,
    endDate: endDate ? format(endDate, "yyyy-MM-dd") : null,
  });

  closer();
};

export const convertResponseTimeMetrics = (responseTimeMetrics) => {
  return [
    { name: "Average", value: parseFloat(responseTimeMetrics.average) },
    { name: "Minimum", value: parseFloat(responseTimeMetrics.minimum) },
    { name: "Maximum", value: parseFloat(responseTimeMetrics.maximum) },
  ];
};

export function getImageUrl(bot_image) {
  let imgSrc;

  if (bot_image) {
    if (bot_image.contentType === "image/svg+xml") {
      imgSrc = `data:image/svg+xml,${encodeURIComponent(bot_image.base64Data)}`;
    } else {
      imgSrc = `data:${bot_image.contentType};base64,${bot_image.base64Data}`;
    }
  }

  return imgSrc;
}

export const transformMetricsToArray = (positiveMetrics) => {
  return Object?.entries(positiveMetrics || {})
    .filter(([_, value]) => value > 0)
    .map(([name, value]) => ({
      name,
      value,
    }));
};
