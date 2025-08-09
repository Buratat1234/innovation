// Global
function renderIcons(){ if (typeof lucide !== 'undefined') { lucide.createIcons(); } }

function navigate(viewId){
  document.querySelectorAll('section[id^="view-"]').forEach(sec => sec.classList.add('hidden'));
  const target = document.getElementById(viewId);
  if (target) target.classList.remove('hidden');
  window.scrollTo(0,0);
  renderIcons();
  if (viewId === 'view-entrepreneur') initCharts();
}

function openModal(id){
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
  renderIcons();
}
function closeModal(id){
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
}

// Charts (optional)
let progressChartInstance = null;
function initCharts(){
  const ctx = document.getElementById('progressChart');
  if (!ctx) return;
  if (progressChartInstance) progressChartInstance.destroy();
  progressChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['การสร้างธุรกิจเบื้องต้น','SDGs และความยั่งยืน','Digital Marketing 101'],
      datasets: [{ data: [75, 20, 40], backgroundColor: ['#0A2342','#3EB489','#FFD700'], hoverOffset: 4 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
  });
}

window.addEventListener('load', () => {
  renderIcons();
  navigate('view-landing');
});
