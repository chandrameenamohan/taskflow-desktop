document.addEventListener('DOMContentLoaded', async () => {
  const version = await window.taskflow.app.getVersion();
  document.getElementById('version').textContent = `v${version}`;

  window.taskflow.on('window:focus', () => {
    document.body.classList.remove('blurred');
  });

  window.taskflow.on('window:blur', () => {
    document.body.classList.add('blurred');
  });
});
