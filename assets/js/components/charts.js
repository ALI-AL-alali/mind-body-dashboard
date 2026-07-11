/**
 * Chart Components - Pure CSS/JS Charts
 */
const Charts = {
  initBarCharts() {
    document.querySelectorAll('.bar-chart').forEach(chart => {
      const bars = chart.querySelectorAll('.bar-chart-item');
      bars.forEach((bar, i) => {
        setTimeout(() => {
          bar.style.opacity = '1';
        }, i * 100);
      });
    });
  },

  initHeatmapCharts() {
    document.querySelectorAll('.heatmap-chart').forEach(chart => {
      const items = chart.querySelectorAll('.heatmap-item');
      items.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity = '1';
        }, i * 100);
      });
    });
  },

  animateProgressBars() {
    document.querySelectorAll('.progress-bar-fill, .mini-progress-bar-fill').forEach(bar => {
      const width = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => {
        bar.style.width = width;
      }, 100);
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Charts.initBarCharts();
  Charts.initHeatmapCharts();
  Charts.animateProgressBars();
});
