const today = new Date().getDate();
document.querySelectorAll('.day').forEach(d => {
if (parseInt(d.dataset.day) > today) d.classList.add('locked');
});