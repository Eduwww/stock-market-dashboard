const ctx = document.getElementById('stockChart');

new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['1', '5', '10', '15', '20', '25', '30'],
    datasets: [{
      label: 'Apple Stock',
      data: [120, 135, 128, 150, 140, 160, 150],
      borderColor: '#4CAF50',
      backgroundColor: 'rgba(76, 175, 80, 0.2)',
      tension: 0.4,
      fill: true
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    }
  }
});
