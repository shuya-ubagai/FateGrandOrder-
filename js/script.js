// 推し英霊データ（必要に応じて追加・編集可能）
const servants = [
  {
    name: "アルトリア・ペンドラゴン",
    class: "セイバー",
    description: "伝説の騎士王。円卓の騎士であり正義感が強く、聖剣エクスカリバーを振るう。"
  },
  {
    name: "ギルガメッシュ",
    class: "アーチャー",
    description: "古代メソポタミアの王。「ギルガメッシュ叙事詩」に記された実在したとされる英雄王。圧倒的な宝具数を誇る。"
  },
  {
    name: "スカサハ",
    class: "ランサー",
    description: "死の国の女王。槍術と魔術に長けたクーフーリンの師匠。"
  },
  {
    name: "諸葛孔明（ロード・エルメロイⅡ世）",
    class: "キャスター",
    description: "中国三国時代の蜀の軍師として知られる歴史的英雄。FGOでは、彼の英霊としての霊基に、「ロード・エルメロイⅡ世（ウェイバー・ベルベット）」が憑依する。"
  },
  {
    name: "ジャック・ザ・リッパ―",
    class: "アサシン",
    description: "１９世紀イギリスのロンドンに実在したシリアルキラー。女性を殺した史実から女性特攻宝具を持っている。"
  },
  {
    name: "アキレウス",
    class: "ライダー",
    description: "人間のアキレス腱の名称の基となったギリシャ神話に登場する最強の英雄。神話で乗ったとされる馬に乗った宝具を使う。"
  },
  {
    name: "モルガン",
    class: "バーサーカー",
    description: "アーサー王伝説に登場する魔女であり、アルトリア（アーサー王）の異母姉妹。FGOでは妖精の女王として登場する。"
  },
];

// 英霊カードを表示する関数
function displayServants() {
  const section = document.createElement("section");
  section.className = "servant-section";

  const title = document.createElement("h2");
  title.textContent = "推し英霊紹介";
  section.appendChild(title);

  const list = document.createElement("ul");
  list.style.display = "grid";
  list.style.gridTemplateColumns = "repeat(auto-fit, minmax(250px, 1fr))";
  list.style.gap = "30px";
  list.style.listStyle = "none";
  list.style.padding = "0";

  servants.forEach(servant => {
    const card = document.createElement("li");
    card.className = "servant-card";

    const name = document.createElement("h3");
    name.textContent = servant.name;

    const servantClass = document.createElement("p");
    servantClass.textContent = `クラス: ${servant.class}`;

    const desc = document.createElement("p");
    desc.textContent = servant.description;

    card.appendChild(name);
    card.appendChild(servantClass);
    card.appendChild(desc);
    list.appendChild(card);
  });

  section.appendChild(list);
  document.querySelector("main.intro").appendChild(section);
}

// ページ読み込み時に表示
window.addEventListener("DOMContentLoaded", displayServants);

// アンケートフォームの送信処理
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#survey-form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault(); // ページの再読み込みを防ぐ

      // 入力値の取得
      const name = document.getElementById("name").value.trim();
      const favorite = document.getElementById("favorite").value.trim();
      const classChoice = document.getElementById("class").value;
      const style = document.querySelector('input[name="style"]:checked');
      const comment = document.getElementById("comment").value.trim();

      // 入力チェック
      if (!name || !favorite || !classChoice || !style || !comment) {
        alert("すべての項目を入力してください。");
        return;
      }

      // コンソール出力（確認用）
      console.log("アンケート送信内容:");
      console.log("ニックネーム:", name);
      console.log("推し英霊:", favorite);
      console.log("好きなクラス:", classChoice);
      console.log("プレイスタイル:", style.value);
      console.log("コメント:", comment);

      // ユーザーへの感謝メッセージ
      alert(`ご回答ありがとうございました！\n${name}さんの推しは「${favorite}」ですね！`);
      
      // フォームをリセット
      form.reset();
    });
  }
});