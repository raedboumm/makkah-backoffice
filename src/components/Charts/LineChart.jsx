import React, { useRef, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const LineChart = ({ labels, values }) => {
    const chartRef = useRef(null);

    const defaultLabels = labels || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const defaultValues = values || [1200, 1500, 1800, 1400, 2100, 1950, 2300];

    const data = {
        labels: defaultLabels,
        datasets: [
            {
                label: 'مشاهدات',
                data: defaultValues,
                fill: true,
                backgroundColor: 'rgba(0,0,0,0)', // will be replaced with gradient
                borderColor: '#A67A52',
                tension: 0.35,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 900, easing: 'easeOutQuart' },
        plugins: {
            legend: { display: false },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(15,23,36,0.9)',
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 10,
                cornerRadius: 8,
            },
        },
        hover: {
            mode: 'nearest',
            intersect: true,
        },
        interaction: { mode: 'nearest', intersect: false },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: 'rgba(15,23,36,0.6)' },
            },
            y: {
                grid: { color: 'rgba(15,23,36,0.06)' },
                ticks: { color: 'rgba(15,23,36,0.6)' },
            },
        },
        elements: {
            line: { borderWidth: 2 },
            point: { hoverBorderWidth: 2 },
        },
    };

    useEffect(() => {
        const chart = chartRef.current;
        if (!chart) return;

        const updateGradient = () => {
            const ctx = chart.ctx;
            const chartArea = chart.chartArea;
            if (!chartArea) return;

            const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
            gradient.addColorStop(0, 'rgba(166,122,82,0.06)');
            gradient.addColorStop(0.5, 'rgba(166,122,82,0.12)');
            gradient.addColorStop(1, 'rgba(166,122,82,0.22)');

            const borderGradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
            borderGradient.addColorStop(0, 'rgba(124,90,58,0.6)');
            borderGradient.addColorStop(1, '#A67A52');

            chart.data.datasets[0].backgroundColor = gradient;
            chart.data.datasets[0].borderColor = borderGradient;
            chart.update('none');
        };

        // try immediately, otherwise layout may not be ready yet
        updateGradient();

        // Recalculate gradient on window resize to keep it crisp
        window.addEventListener('resize', updateGradient);

        // Cleanup
        return () => window.removeEventListener('resize', updateGradient);
    }, [labels, values]);

    return (
        <div style={{ height: 200 }} className="card-chart">
            <Line ref={chartRef} data={data} options={options} />
        </div>
    );
};

export default LineChart;
