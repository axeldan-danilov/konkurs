const header_popup = document.querySelector(".header-popup");
const header_avatar = document.querySelector(".header-container-from-avatar");
const btn_profile = document.querySelector(".header-popup__profile");
const btn_logout = document.querySelector(".header-popup__logout");

header_avatar.addEventListener("click", function () {
	if (header_popup.style.display == "none") {
		header_popup.style.display = "flex";

		btn_profile.addEventListener("click", function () {
			window.location.href =
				"../pages/profile.html";
		});

		btn_logout.addEventListener("click", function () {
			deleteCookie("class");
			deleteCookie("id");
			deleteCookie("username");
			deleteCookie("code");
			window.location.href = "";
		});
	} else {
		header_popup.style.display = "none";
	}
});
