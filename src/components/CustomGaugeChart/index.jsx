import { Typography } from '@mui/material';
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';


const GaugeChart = ({ rating=0, title = 'Feedback Average' }) => {
    const normalizedRating = (rating + 1) * 50;
    const data = [
        { name: 'Rating', value: normalizedRating },
        { name: 'Remaining', value: 100 - normalizedRating },
    ];
    const getColor = () => {
        if (rating < 0) return '#FF0000';
        if (rating == 0) return '#FFA500';
        return '#03d332';
    };

    return (
        <div style={{ textAlign: "center" }}>
            <Typography variant="h6">{title}</Typography>
            <ResponsiveContainer height={275} width={250} style={{ margin: "auto", marginTop: "30px" }}>
                <PieChart>
                    <Pie
                        data={data}
                        startAngle={180}
                        endAngle={0}
                        innerRadius="70%"
                        outerRadius="100%"
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? getColor() : '#D3D3D3'} />
                        ))}
                    </Pie>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize={24}
                        fontWeight="bold"
                    >
                        {rating.toFixed(2)}
                    </text>
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GaugeChart;
