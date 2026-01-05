const backBtn = document.getElementById('back');
if (backBtn) {
  backBtn.addEventListener('click', () => {
    window.api.loadPage('index.html');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM is ready');
});
