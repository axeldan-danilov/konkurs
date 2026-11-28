setInterval(() => {
	let d = document.createElement("div");
	d.className = "snow";
	d.style.left = Math.random() * window.innerWidth + "px";
	d.style.width = Math.random() * 50 + 50 + "px";
	snow_scene.appendChild(d);
	let r = Math.random() * 10000 + 15000;
	setTimeout(() => d.classList.add("snow_hide"), r);
	setTimeout(() => d.remove(), r + 2000);
}, 2000);
