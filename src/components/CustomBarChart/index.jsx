import { Typography } from '@mui/material';
import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Cell,
} from 'recharts';
const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                backgroundColor: '#fff',
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '5px',
                boxShadow: '0 0 10px rgba(0,0,0,0.2)'
            }}>
                <p style={{ fontWeight: 'bold' }}>{`${payload[0]?.payload?.name}`}</p>
                <p>{`Value: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

const CustomBarChart = ({
    data = [],
    title = 'Highlights of Positive Feedback',
    xAxisTitle = '',
    yAxisTitle = 'Count',
    filters,
    noData = false
}) => {
    return (
        <div>
            <Typography variant='h6' style={{ textAlign: "center" }}>{title}</Typography>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
                {filters}
            </div>

            {
                noData ?
                    <Typography variant="h6"
                        style={{
                            fontSize: "18px",
                            color: "gray",
                            textAlign: "center",
                            padding: "57px 0px",
                            fontWeight: "700",
                        }}>
                        No Result Found
                    </Typography>
                    :
                    <ResponsiveContainer width="100%" height={300} style={{ marginTop: "36px" }}>
                        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <XAxis dataKey="" label={{ value: xAxisTitle, position: 'insideBottomRight', offset: -5 }} />
                            <YAxis label={{ value: yAxisTitle, angle: -90, position: 'insideLeft', offset: 0 }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend />
                            <Bar dataKey="value" animationDuration={500}>
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.value > 0 ? '#F36A40' : '#f0f0f0'}
                                        style={{ transition: 'all 0.3s ease' }}
                                        onMouseEnter={(e) => {
                                            e.target.setAttribute('fill', '#82ca9d');
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.setAttribute('fill', entry.value > 0 ? '#F36A40' : '#f0f0f0');
                                        }}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
            }
        </div>
    );
};

export default CustomBarChart;
