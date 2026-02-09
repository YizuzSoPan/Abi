setInterval(() => {
const h = document.createElement('div');
h.className = 'heart';
h.innerHTML = '❤';
h.style.left = Math.random() * 100 + 'vw';
h.style.fontSize = Math.random() * 30 + 20 + 'px';
h.onclick = () => h.style.transform = 'scale(1.5)';
document.body.appendChild(h);
setTimeout(() => h.remove(), 7000);
}, 250);