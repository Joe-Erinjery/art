
// Simple client-side filter for the gallery search box
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('searchInput');
  const grid = document.getElementById('galleryGrid');
  if (!input || !grid) return;
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    grid.querySelectorAll('.card').forEach(card => {
      const text = card.innerText.toLowerCase();
      card.parentElement.style.display = text.includes(q) ? '' : 'none';
    });
  });
});
