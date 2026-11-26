// =================================
// 曲の設定を取得
// =================================

let settings = {};

try {

    settings = JSON.parse(
        localStorage.getItem("songSettings")
    ) || {};

} catch (error) {

    console.error("設定を読み込めませんでした。");

}


// =================================
// 曲情報を取得
// =================================

const title = String(
    settings.title || "新しい曲"
);


const bpmNumber = Number(settings.bpm);

const bpm =
    Number.isFinite(bpmNumber) &&
    bpmNumber >= 1 &&
    bpmNumber <= 300
        ? bpmNumber
        : 120;


const allowedTimes = [
    "4/4",
    "3/4",
    "6/8",
    "2/4"
];

const time = allowedTimes.includes(settings.time)
    ? settings.time
    : "4/4";


// =================================
// 曲情報を画面に反映
// =================================

document.getElementById("song-title").textContent =
    title;

document.getElementById("song-bpm").textContent =
    "♩ = " + bpm;

document.getElementById("score-bpm").textContent =
    "= " + bpm;

document.getElementById("song-time").textContent =
    time;


// =================================
// 拍子を五線譜に反映
// =================================

const [numerator, denominator] = time.split("/");

["treble-time", "bass-time"].forEach(id => {

    const element = document.getElementById(id);

    element.replaceChildren();

    [numerator, denominator].forEach(value => {

        const span = document.createElement("span");

        span.textContent = value;

        element.appendChild(span);

    });

});