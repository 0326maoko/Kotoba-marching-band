// ナビゲーションメニューの開閉処理
(function () {
	function initMenu() {
		var nav = document.querySelector(".site-nav");
		var toggleBtn = document.querySelector(".menu-toggle");

		if (!nav || !toggleBtn) return;

		// ボタンクリック（タップ）で開閉切り替え
		toggleBtn.addEventListener("click", function (e) {
			e.preventDefault();
			e.stopPropagation();
			var isOpen = nav.classList.toggle("is-open");
			toggleBtn.setAttribute("aria-expanded", String(isOpen));
		});

		// メニュー内のリンククリックで閉じる
		var links = nav.querySelectorAll("a");
		for (var i = 0; i < links.length; i++) {
			links[i].addEventListener("click", function () {
				nav.classList.remove("is-open");
				toggleBtn.setAttribute("aria-expanded", "false");
			});
		}

		// ヘッダー外クリックで閉じる
		document.addEventListener("click", function (e) {
			if (!nav.contains(e.target)) {
				nav.classList.remove("is-open");
				toggleBtn.setAttribute("aria-expanded", "false");
			}
		});

		// PC幅（1015px以上）に戻ったらメニュー状態をリセット
		window.addEventListener("resize", function () {
			if (window.innerWidth > 1014) {
				nav.classList.remove("is-open");
				toggleBtn.setAttribute("aria-expanded", "false");
			}
		});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initMenu);
	} else {
		initMenu();
	}
})();
