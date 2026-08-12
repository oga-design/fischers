/* =========================================================
   Fischer's site — main.js
   ------------------------------------------------------
   1. IntersectionObserver でスクロール登場アニメーションを一度だけ再生
   2. data-stagger を使って要素ごとに時間差をつける
   3. スマホ（hoverなし）ではタップでメンバー画像・SNSアイコンが
      ホバーと同じように反応する
   4. prefers-reduced-motion のユーザーには即表示にする
========================================================= */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var STAGGER_STEP_MS = 90; // 要素間の時間差

  /* ---------------------------------------------------------
     1. スクロール登場アニメーション
  --------------------------------------------------------- */
  function initScrollReveal() {
    var targets = document.querySelectorAll("[data-animate]");

    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      // 動きを好まない/未対応環境ではそのまま表示
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          var el = entry.target;
          var stagger = parseInt(el.getAttribute("data-stagger"), 10);
          var delay = isNaN(stagger) ? 0 : stagger * STAGGER_STEP_MS;

          window.setTimeout(function () {
            el.classList.add("is-visible");
          }, delay);

          observer.unobserve(el); // 一度だけ再生
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------
     2. スマホでのタップ演出
     （メンバー画像・RELATED LINKSアイコンなど、hoverで動く
     要素に「tap-active」クラスを一時的に付けてホバーと
     同じ見た目を再現する）
  --------------------------------------------------------- */
  function initTapPop() {
    if (prefersReducedMotion) return;

    var isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) return;

    var tapTargets = document.querySelectorAll(
      ".member-img-wrapper, .tap-pop-target"
    );

    tapTargets.forEach(function (el) {
      el.addEventListener(
        "touchstart",
        function () {
          el.classList.add("tap-active");
          window.clearTimeout(el._tapTimeout);
          el._tapTimeout = window.setTimeout(function () {
            el.classList.remove("tap-active");
          }, 900);
        },
        { passive: true }
      );
    });
  }

  /* ---------------------------------------------------------
     init
  --------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initScrollReveal();
    initTapPop();
  });
})();
