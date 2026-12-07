// スプラトゥーン3 全ブキデータ
const weapons = [
  // --- シューター ---
  { name: "わかばシューター", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "もみじシューター", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "スプラシューター", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "スプラシューターコラボ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "スプラシューター煌", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ヒーローシューター レプリカ", category: "shooter", categoryName: "シューター", isReplica: true },
  { name: "オーダーシューター レプリカ", category: "shooter", categoryName: "シューター", isReplica: true },
  { name: "オクタシューター レプリカ", category: "shooter", categoryName: "シューター", isReplica: true },
  { name: "PETシューター レプリカ", category: "shooter", categoryName: "シューター", isReplica: true },
  { name: "プロモデラーMG", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "プロモデラーRG", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "プロモデラー彩", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "N-ZAP85", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "N-ZAP89", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "スペースシューター", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "スペースシューターコラボ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ボールドマーカー", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ボールドマーカーネオ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "プライムシューター", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "プライムシューターコラボ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "プライムシューターFRZN", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: ".52ガロン", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: ".52ガロンデコ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "L3リールガン", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "L3リールガンD", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "L3リールガン箔", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ジェットスイーパー", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ジェットスイーパーカスタム", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ジェットスイーパーCOBR", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "シャープマーカー", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "シャープマーカーネオ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "シャープマーカーGECK", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: ".96ガロン", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: ".96ガロンデコ", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: ".96ガロン爪", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ボトルガイザー", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "ボトルガイザーフォイル", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "H3リールガン", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "H3リールガンD", category: "shooter", categoryName: "シューター", isReplica: false },
  { name: "H3リールガンSNAK", category: "shooter", categoryName: "シューター", isReplica: false },

  // --- ローラー ---
  { name: "スプラローラー", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "スプラローラーコラボ", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "オーダーローラー レプリカ", category: "roller", categoryName: "ローラー", isReplica: true },
  { name: "カーボンローラー", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "カーボンローラーデコ", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "カーボンローラーANGL", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ダイナモローラー", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ダイナモローラーテスラ", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ダイナモローラー冥", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ヴァリアブルローラー", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ヴァリアブルローラーフォイル", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ワイドローラー", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ワイドローラーコラボ", category: "roller", categoryName: "ローラー", isReplica: false },
  { name: "ワイドローラー惑", category: "roller", categoryName: "ローラー", isReplica: false },

  // --- チャージャー ---
  { name: "スプラチャージャー", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "スプラチャージャーコラボ", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "スプラチャージャーFRST", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "オーダーチャージャー レプリカ", category: "charger", categoryName: "チャージャー", isReplica: true },
  { name: "スプラスコープ", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "スプラスコープコラボ", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "スプラスコープFRST", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "スクイックリンα", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "スクイックリンβ", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "リッター4K", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "リッター4Kカスタム", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "4Kスコープ", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "4Kスコープカスタム", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "14式竹筒銃・甲", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "14式竹筒銃・乙", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "ソイチューバー", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "ソイチューバーカスタム", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "R-PEN/5H", category: "charger", categoryName: "チャージャー", isReplica: false },
  { name: "R-PEN/5B", category: "charger", categoryName: "チャージャー", isReplica: false },

  // --- スロッシャー ---
  { name: "バケットスロッシャー", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "バケットスロッシャーデコ", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "オーダースロッシャー レプリカ", category: "slosher", categoryName: "スロッシャー", isReplica: true },
  { name: "ヒッセン", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "ヒッセン・ヒュー", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "ヒッセンASH", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "スクリュースロッシャー", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "スクリュースロッシャーネオ", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "オーバーフロッシャー", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "オーバーフロッシャーデコ", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "エクスプロッシャー", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "エクスプロッシャーカスタム", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "モップリン", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "モップリンD", category: "slosher", categoryName: "スロッシャー", isReplica: false },
  { name: "モップリン角", category: "slosher", categoryName: "スロッシャー", isReplica: false },

  // --- スピナー ---
  { name: "バレルスピナー", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "バレルスピナーデコ", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "オーダースピナー レプリカ", category: "splatling", categoryName: "スピナー", isReplica: true },
  { name: "スプラスピナー", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "スプラスピナーコラボ", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "スプラスピナーPYTN", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "ハイドラント", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "ハイドラントカスタム", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "ハイドラント圧", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "ノーチラス47", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "ノーチラス79", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "クーゲルシュライバー", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "クーゲルシュライバーヒュー", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "イグザミナー", category: "splatling", categoryName: "スピナー", isReplica: false },
  { name: "イグザミナーヒュー", category: "splatling", categoryName: "スピナー", isReplica: false },

  // --- マニューバー ---
  { name: "スプラマニューバー", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "スプラマニューバーコラボ", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "スプラマニューバー耀", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "オーダーマニューバー レプリカ", category: "dualies", categoryName: "マニューバー", isReplica: true },
  { name: "デュアルスイーパー", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "デュアルスイーパーカスタム", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "デュアルスイーパー蹄", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "ケルビン525", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "ケルビン525デコ", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "クアッドホッパーブラック", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "クアッドホッパーホワイト", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "スパッタリー", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "スパッタリーヒュー", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "スパッタリーOWL", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "ガエンFF", category: "dualies", categoryName: "マニューバー", isReplica: false },
  { name: "ガエンFFカスタム", category: "dualies", categoryName: "マニューバー", isReplica: false },

  // --- シェルター ---
  { name: "パラシェルター", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "パラシェルターソレーラ", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "オーダーシェルター レプリカ", category: "brella", categoryName: "シェルター", isReplica: true },
  { name: "キャンピングシェルター", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "キャンピングシェルターソレーラ", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "キャンピングシェルターCREM", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "スパイガジェット", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "スパイガジェットソレーラ", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "スパイガジェット繚", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "24式張替傘・甲", category: "brella", categoryName: "シェルター", isReplica: false },
  { name: "24式張替傘・乙", category: "brella", categoryName: "シェルター", isReplica: false },

  // --- ブラスター ---
  { name: "ホットブラスター", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ホットブラスターカスタム", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ホットブラスター艶", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "オーダーブラスター レプリカ", category: "blaster", categoryName: "ブラスター", isReplica: true },
  { name: "ラピッドブラスター", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ラピッドブラスターデコ", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ノヴァブラスター", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ノヴァブラスターネオ", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ロングブラスター", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "ロングブラスターカスタム", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "クラッシュブラスター", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "クラッシュブラスターネオ", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "Rブラスターエリート", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "Rブラスターエリートデコ", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "RブラスターエリートWNTR", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "S-BLAST92", category: "blaster", categoryName: "ブラスター", isReplica: false },
  { name: "S-BLAST91", category: "blaster", categoryName: "ブラスター", isReplica: false },

  // --- フデ ---
  { name: "パブロ", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "パブロヒュー", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "オーダーブラシ レプリカ", category: "brush", categoryName: "フデ", isReplica: true },
  { name: "ホクサイ", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "ホクサイヒュー", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "ホクサイ彗", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "フィンセント", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "フィンセントヒュー", category: "brush", categoryName: "フデ", isReplica: false },
  { name: "フィンセントBRNZ", category: "brush", categoryName: "フデ", isReplica: false },

  // --- ストリンガー ---
  { name: "トライストリンガー", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "トライストリンガーコラボ", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "トライストリンガー燈", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "オーダーストリンガー レプリカ", category: "stringer", categoryName: "ストリンガー", isReplica: true },
  { name: "LACT-450", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "LACT-450デコ", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "LACT-450MILK", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "フルイドⅤ", category: "stringer", categoryName: "ストリンガー", isReplica: false },
  { name: "フルイドⅤカスタム", category: "stringer", categoryName: "ストリンガー", isReplica: false },

  // --- ワイパー ---
  { name: "ドライブワイパー", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "ドライブワイパーデコ", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "ドライブワイパーRUST", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "オーダーワイパー レプリカ", category: "splatana", categoryName: "ワイパー", isReplica: true },
  { name: "ジムワイパー", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "ジムワイパーヒュー", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "ジムワイパー封", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "デンタルワイパーミント", category: "splatana", categoryName: "ワイパー", isReplica: false },
  { name: "デンタルワイパースミ", category: "splatana", categoryName: "ワイパー", isReplica: false }
];

// DOM要素の取得
const spinBtn = document.getElementById("spin-btn");
const categorySelect = document.getElementById("category");
const excludeReplicaCheckbox = document.getElementById("exclude-replica");
const modeBtns = document.querySelectorAll(".mode-btn");
const rerollBtns = document.querySelectorAll(".reroll-btn");

const singleArea = document.getElementById("single-area");
const teamArea = document.getElementById("team-area");
const splitArea = document.getElementById("split-area");

const weaponNameEl = document.getElementById("weapon-name");
const weaponCategoryEl = document.getElementById("weapon-category");
const cards = [0, 1, 2, 3].map(i => document.getElementById(`player-${i}`));

// チーム分け用DOM
const memberInput = document.getElementById("member-input");
const memberCountBadge = document.getElementById("member-count");
const assignWeaponsCheckbox = document.getElementById("assign-weapons-on-split");
const alphaListEl = document.getElementById("alpha-list");
const bravoListEl = document.getElementById("bravo-list");
const spectatorBoxEl = document.getElementById("spectator-box");
const spectatorListEl = document.getElementById("spectator-list");

let currentMode = "single"; // "single" | "team" | "split"
let currentTeam = [null, null, null, null];
let isSpinning = false;
let timer = null;

// 前回入力したメンバー名を復元
const STORAGE_KEY = "splatoon_roulette_members";
const savedMembers = localStorage.getItem(STORAGE_KEY);
if (savedMembers) {
  memberInput.value = savedMembers;
}

// 入力欄からメンバー配列を取得（改行・全角半角スペース・カンマ区切り対応）
function parseMembers() {
  return memberInput.value
    .split(/[\s,、]+/)
    .map(name => name.trim())
    .filter(name => name.length > 0);
}

function updateMemberCount() {
  const members = parseMembers();
  memberCountBadge.textContent = `${members.length}人`;
  localStorage.setItem(STORAGE_KEY, memberInput.value);
}

memberInput.addEventListener("input", updateMemberCount);
updateMemberCount();

// 条件に合致するブキ一覧を取得
function getFilteredWeapons() {
  const selectedCategory = categorySelect.value;
  const excludeReplica = excludeReplicaCheckbox.checked;

  return weapons.filter(w => {
    const matchCategory = selectedCategory === "all" || w.category === selectedCategory;
    const matchReplica = !excludeReplica || !w.isReplica;
    return matchCategory && matchReplica;
  });
}

// 操作ロックの切り替え
function setBusyState(busy) {
  isSpinning = busy;
  spinBtn.disabled = busy;
  categorySelect.disabled = busy;
  excludeReplicaCheckbox.disabled = busy;
  memberInput.disabled = busy;
  assignWeaponsCheckbox.disabled = busy;

  modeBtns.forEach(btn => {
    btn.disabled = busy;
  });

  rerollBtns.forEach(btn => {
    const idx = Number(btn.dataset.player);
    btn.disabled = busy || currentTeam[idx] === null;
  });
}

// モード切替処理
modeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (isSpinning) return;

    modeBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;

    singleArea.classList.add("hidden");
    teamArea.classList.add("hidden");
    splitArea.classList.add("hidden");

    if (currentMode === "single") {
      singleArea.classList.remove("hidden");
      spinBtn.textContent = "スタート！";
    } else if (currentMode === "team") {
      teamArea.classList.remove("hidden");
      spinBtn.textContent = "4人分を抽選！";
    } else {
      splitArea.classList.remove("hidden");
      spinBtn.textContent = "チーム分けスタート！";
    }
  });
});

// 配列をシャッフルして先頭count件を重複なしで返す
function pickUniqueItems(list, count) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

// 4人チームカードの描画更新
function renderPlayerCard(idx, weapon, isDecided) {
  const card = cards[idx];
  const subTextEl = card.querySelector(".sub-text");
  const weaponEl = card.querySelector(".card-weapon");

  if (!weapon) {
    subTextEl.textContent = "---";
    weaponEl.textContent = "待機中";
    weaponEl.classList.remove("decided");
    card.classList.remove("card-decided");
    return;
  }

  subTextEl.textContent = weapon.categoryName;
  weaponEl.textContent = weapon.name;

  if (isDecided) {
    weaponEl.classList.add("decided");
    card.classList.add("card-decided");
  } else {
    weaponEl.classList.remove("decided");
    card.classList.remove("card-decided");
  }
}

// チーム分け結果の描画
function renderSplitTeam(containerEl, memberObjects) {
  containerEl.innerHTML = "";

  if (memberObjects.length === 0) {
    const hint = document.createElement("p");
    hint.className = "empty-hint";
    hint.textContent = "メンバーなし";
    containerEl.appendChild(hint);
    return;
  }

  memberObjects.forEach(item => {
    const row = document.createElement("div");
    row.className = "split-member-card";

    const nameSpan = document.createElement("span");
    nameSpan.className = "member-name-label";
    nameSpan.textContent = item.name;
    row.appendChild(nameSpan);

    if (item.weapon) {
      const weaponSpan = document.createElement("span");
      weaponSpan.className = "member-weapon-tag";
      weaponSpan.textContent = item.weapon.name;
      row.appendChild(weaponSpan);
    }

    containerEl.appendChild(row);
  });
}

// メンバーをアルファ・ブラボー・観戦枠へ振り分ける
function buildSplitResult(members, filteredWeapons, withWeapons) {
  const shuffledMembers = pickUniqueItems(members, members.length);

  // 最大8人までを試合参加枠（アルファ最大4人・ブラボー最大4人）、9人目以降は観戦枠へ
  const activeCount = Math.min(shuffledMembers.length, 8);
  const activeMembers = shuffledMembers.slice(0, activeCount);
  const spectators = shuffledMembers.slice(8);

  // アルファとブラボーに交互に均等割り当て（例：6人なら3対3、7人なら4対3）
  const alphaMembers = [];
  const bravoMembers = [];

  // 参加人数分のブキを重複なしで抽選（9人以上でもactiveCount分だけ確保）
  const assignedWeapons = withWeapons
    ? pickUniqueItems(filteredWeapons, activeCount)
    : [];

  activeMembers.forEach((name, idx) => {
    const entry = {
      name,
      weapon: withWeapons ? assignedWeapons[idx] : null
    };
    if (idx % 2 === 0) {
      alphaMembers.push(entry);
    } else {
      bravoMembers.push(entry);
    }
  });

  const spectatorEntries = spectators.map(name => ({ name, weapon: null }));

  return { alphaMembers, bravoMembers, spectatorEntries };
}

// メインボタン押下時の抽選実行
spinBtn.addEventListener("click", () => {
  if (isSpinning) return;

  const filteredWeapons = getFilteredWeapons();

  if (currentMode === "single") {
    if (filteredWeapons.length < 1) {
      alert("条件に合うブキがありません！条件を緩めてください。");
      return;
    }

    setBusyState(true);
    let count = 0;
    const maxSpins = 25;
    weaponNameEl.classList.remove("decided");

    timer = setInterval(() => {
      const [picked] = pickUniqueItems(filteredWeapons, 1);
      weaponCategoryEl.textContent = picked.categoryName;
      weaponNameEl.textContent = picked.name;
      count++;

      if (count >= maxSpins) {
        clearInterval(timer);
        weaponNameEl.classList.add("decided");
        setBusyState(false);
      }
    }, 50);

  } else if (currentMode === "team") {
    if (filteredWeapons.length < 4) {
      alert(`条件に合うブキが${filteredWeapons.length}種類しかないため、重複なしで4人分を選べません！条件を緩めてください。`);
      return;
    }

    setBusyState(true);
    currentTeam = [null, null, null, null];
    cards.forEach((_, idx) => renderPlayerCard(idx, null, false));

    let count = 0;
    const maxSpins = 25;
    let latestTeam = [];

    timer = setInterval(() => {
      latestTeam = pickUniqueItems(filteredWeapons, 4);
      latestTeam.forEach((weapon, idx) => renderPlayerCard(idx, weapon, false));
      count++;

      if (count >= maxSpins) {
        clearInterval(timer);
        currentTeam = latestTeam;
        currentTeam.forEach((weapon, idx) => renderPlayerCard(idx, weapon, true));
        setBusyState(false);
      }
    }, 50);

  } else if (currentMode === "split") {
    const members = parseMembers();
    if (members.length < 2) {
      alert("チーム分けをするには、参加メンバーを2人以上入力してください！");
      return;
    }

    const withWeapons = assignWeaponsCheckbox.checked;
    const activePlayerCount = Math.min(members.length, 8);

    if (withWeapons && filteredWeapons.length < activePlayerCount) {
      alert(`条件に合うブキが${filteredWeapons.length}種類しかないため、${activePlayerCount}人分のブキを重複なしで選べません！条件を緩めてください。`);
      return;
    }

    setBusyState(true);
    let count = 0;
    const maxSpins = 22;

    timer = setInterval(() => {
      const result = buildSplitResult(members, filteredWeapons, withWeapons);
      renderSplitTeam(alphaListEl, result.alphaMembers);
      renderSplitTeam(bravoListEl, result.bravoMembers);

      if (result.spectatorEntries.length > 0) {
        spectatorBoxEl.classList.remove("hidden");
        renderSplitTeam(spectatorListEl, result.spectatorEntries);
      } else {
        spectatorBoxEl.classList.add("hidden");
      }

      count++;
      if (count >= maxSpins) {
        clearInterval(timer);
        setBusyState(false);
      }
    }, 55);
  }
});

// 各プレイヤー（1P〜4P）ごとの個別引き直し処理
rerollBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (isSpinning) return;

    const targetIdx = Number(btn.dataset.player);
    if (!currentTeam[targetIdx]) return;

    const filteredWeapons = getFilteredWeapons();
    const otherPlayerNames = new Set(
      currentTeam
        .map((w, idx) => (idx !== targetIdx && w ? w.name : null))
        .filter(Boolean)
    );

    let candidates = filteredWeapons.filter(
      w => !otherPlayerNames.has(w.name) && w.name !== currentTeam[targetIdx].name
    );

    if (candidates.length === 0) {
      candidates = filteredWeapons.filter(w => !otherPlayerNames.has(w.name));
    }

    if (candidates.length === 0) {
      alert("他のプレイヤーと重複せずに引き直せるブキがありません！条件を緩めてください。");
      return;
    }

    setBusyState(true);
    let count = 0;
    const maxSpins = 16;
    let latestPicked = null;

    const card = cards[targetIdx];
    card.classList.remove("card-decided");
    card.querySelector(".card-weapon").classList.remove("decided");

    timer = setInterval(() => {
      [latestPicked] = pickUniqueItems(candidates, 1);
      renderPlayerCard(targetIdx, latestPicked, false);
      count++;

      if (count >= maxSpins) {
        clearInterval(timer);
        currentTeam[targetIdx] = latestPicked;
        renderPlayerCard(targetIdx, latestPicked, true);
        setBusyState(false);
      }
    }, 50);
  });
});