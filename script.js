// Data harga emas (IDR per gram) per bulan tahun 2025
const dataEmas = [
  ['Jan', 1388800],
  ['Feb', 1489000],
  ['Mar', 1539000],
  ['Apr', 1660000],
  ['Mei', 1693000],
  ['Jun', 1723000],
  ['Jul', 1716000],
  ['Agu', 1729000],
  ['Sep', 1889000],
  ['Okt', 2081000],
 
];

// Inisialisasi grafik
Highcharts.chart('chart-container', {
  chart: {
    type: 'line',
    backgroundColor: '#fff',
    borderRadius: 10
  },
  title: {
    text: 'Sumber Data: Exchange-Rates.org Gold Price History (United States, 2025)'
  },
  subtitle: {
    text: 'Data simulasi (IDR/gram)'
  },
  xAxis: {
    categories: dataEmas.map(item => item[0]),
    title: { text: 'Bulan' }
  },
  yAxis: {
    title: { text: 'Harga (Rp)' },
    labels: {
      formatter: function() {
        return 'Rp ' + this.value.toLocaleString();
      }
    }
  },
  tooltip: {
    valuePrefix: 'Rp ',
    valueDecimals: 0,
    shared: true
  },
  series: [{
    name: 'Harga Emas',
    data: dataEmas.map(item => item[1]),
    color: '#f4b400'
  }]
});
