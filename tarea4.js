// Gráfica de Barras
const barCtx = document.getElementById('barChart').getContext('2d');
new Chart(barCtx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Flights',
            data: [40, 60, 80, 70, 90, 75],
            backgroundColor: '#f6ae2d',
            borderColor: '#f39c12',
            borderWidth: 1,
            borderRadius: 8,
            barThickness: 25
        }, {
            label: 'Previous',
            data: [35, 50, 65, 60, 70, 65],
            backgroundColor: '#ddd',
            borderColor: '#ccc',
            borderWidth: 1,
            borderRadius: 8,
            barThickness: 25
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                ticks: { stepSize: 20 }
            }
        }
    }
});

// Gráfica de Dona
const donutCtx = document.getElementById('donutChart').getContext('2d');
new Chart(donutCtx, {
    type: 'doughnut',
    data: {
        labels: ['Domestic', 'International', 'Charter'],
        datasets: [{
            data: [35, 45, 20],
            backgroundColor: ['#f6ae2d', '#74b9ff', '#00b894'],
            borderWidth: 0,
            cutout: '70%'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { padding: 20, font: { size: 12 } }
            }
        }
    },
    plugins: [{
        beforeDraw: function(chart) {
            const width = chart.width, height = chart.height, ctx = chart.ctx;
            ctx.restore();
            const fontSize = (height / 160).toFixed(2);
            ctx.font = fontSize + "em sans-serif";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#2d3436";
            const text = "68%", textX = Math.round((width - ctx.measureText(text).width) / 2), textY = height / 2;
            ctx.fillText(text, textX, textY);
            ctx.save();
        }
    }]
});

// Gráfica de Línea
const lineCtx = document.getElementById('lineChart').getContext('2d');
new Chart(lineCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Passengers',
            data: [150, 120, 100, 90, 80, 50],
            borderColor: '#f6ae2d',
            backgroundColor: 'rgba(246,174,45,0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#f6ae2d',
            pointRadius: 6,
            pointHoverRadius: 8
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.parsed.y + ' Passengers';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 180,
                ticks: { stepSize: 30 }
            }
        }
    }
});