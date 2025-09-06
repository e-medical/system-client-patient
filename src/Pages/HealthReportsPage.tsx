import React, { useState } from "react";
import { Tabs, Tab, Box } from "@mui/material";
import GeneralReportCards from "../Components/GeneralReportCards.tsx";
import Diagnosiscards from "../Components/Diagnosiscards.tsx";
import ResultsCards from "../Components/ResultsCards.tsx";

const tabData = [
    { label: "General Reports", content: <GeneralReportCards /> },
    { label: "Diagnosis", content: <Diagnosiscards /> },
    { label: "Lab Results", content: <ResultsCards /> },
];

const HealthReportsPage: React.FC = () => {
    const [value, setValue] = useState(0);

    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <div className="w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Tabs
                value={value}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                textColor="primary"
                indicatorColor="primary"
                className="mb-4"
                sx={{
                    "& .MuiTabs-indicator": {
                        backgroundColor: "#579B93",
                    },
                    "& .MuiTab-root.Mui-selected": {
                        color: "#579B93",
                    },
                }}
            >
                {tabData.map((tab, index) => (
                    <Tab
                        key={index}
                        label={tab.label}
                        className="capitalize font-semibold text-sm sm:text-base"
                    />
                ))}
            </Tabs>

            <Box className="p-4">
                {tabData[value].content}
            </Box>
        </div>
    );
};

export default HealthReportsPage;
