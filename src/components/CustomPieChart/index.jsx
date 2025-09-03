import React from "react";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { Typography } from "@mui/material";

const CustomPieChart = ({ data = [], title = 'Feedback Distribution', colors = ["#36A2EB", "#FF6384"], showRingPieChart = false }) => {
    const COLORS = colors;
    const noData = data?.reduce((i, a) => { return i + a.value }, 0)
    return (
        <div style={{ textAlign: "center" }}>
            <Typography variant="h6"> {title}</Typography>
            <ResponsiveContainer height={300} width={300} style={{ margin: "auto" }} >
                {!!!noData ?
                    <div style={{
                        fontSize: "18px",
                        color: "gray",
                        textAlign: "center",
                        padding: "57px 0px",
                        fontWeight: 700,
                        paddingTop: "50%"
                    }}>
                        No Data
                    </div> :
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={showRingPieChart && 50}
                            outerRadius={showRingPieChart && 90}
                            fill="#8884d8"
                            paddingAngle={0.5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>}
            </ResponsiveContainer>
        </div>
    );
};

export default CustomPieChart;
