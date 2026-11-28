const container1 = document.getElementById("container");
const login_btn = document.getElementById("login");
const send_btn = document.getElementById("send");

login_btn.addEventListener("click", () => {
	container1.classList.add("active");
});

send_btn.addEventListener("click", () => {
	container1.classList.remove("active");
});
