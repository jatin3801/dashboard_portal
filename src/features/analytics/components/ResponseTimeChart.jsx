import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Typography } from "@mui/material";
import { convertResponseTimeMetrics } from "../../../utils/helper";
const ResponseTimeChart = ({ data = [] }) => {
  return (
    <Box sx={{ padding: 2, textAlign: "center" }}>
      <Typography variant="h6">Response Time Metrics</Typography>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={convertResponseTimeMetrics(data)}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis
            tickFormatter={(tick) => `${tick} sec`} // Add "sec" to the Y-axis values
          />
          <Tooltip formatter={(value) => `${value} sec`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--primary-color)"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default ResponseTimeChart;
