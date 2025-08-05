// ページ読み込み後に実行
document.addEventListener("DOMContentLoaded", () => {
  const redirectUrl = "https://www.fate-go.jp/download/";
  const delay = 3000; // 3秒（3000ミリ秒）

  // 3秒後にリダイレクト
  setTimeout(() => {
    window.location.href = redirectUrl;
  }, delay);
});