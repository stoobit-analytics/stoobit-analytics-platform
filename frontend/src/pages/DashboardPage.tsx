import * as React from 'react';

import { BarChart } from "@mui/x-charts/BarChart";
import { useNavigate, useParams } from "react-router";

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardid } = useParams();

    return <BarChart
        xAxis={[{ scaleType: 'band', data: ['group A', 'group B', 'group C'] }]}
        series={[{ data: [4, 3, 5] }, { data: [1, 6, 3] }, { data: [2, 5, 6] }]}
        height={300}
    />;
}

export default DashboardPage;