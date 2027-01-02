const chart = new Chart('chart', {
  type: 'line',
  data: {
    labels: ['10:00', '10:01', '10:02', '10:03'],
    datasets: [{label: 'Temperature', data: [32, 38, 61, 40], pointRadius: 6, pointHoverRadius: 14}]
  },
  options: {events: ['click'], scales: {y: {min: 20, max: 70}}}
});
const readings = [55, 47, 36, 58];
let minute = 4;
document.getElementById('add').onclick = () => {
  const {labels, datasets: [{data}]} = chart.data;
  labels.shift();
  data.shift();
  labels.push(`10:0${minute % 10}`);
  data.push(readings[minute++ % readings.length]);
  chart.update();
};
