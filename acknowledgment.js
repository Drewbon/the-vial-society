document.getElementById('ack-form').onsubmit = e => {
  e.preventDefault();
  if (!document.getElementById('ack-check').checked) return;
  try { sessionStorage.setItem('vial-acknowledged', 'yes'); } catch {
    document.getElementById('ack-status').textContent = 'Browser session storage is unavailable.'; return;
  }
  location.replace('index.html');
};
document.getElementById('ack-leave').onclick = () => {
  document.getElementById('ack-form').hidden = true;
  document.getElementById('ack-status').textContent = 'You can close this tab.';
};
