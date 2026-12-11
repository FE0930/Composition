
// =================================
// 音符の種類
// =================================

const noteTypes = {
    1: { name: "全音符", symbol: "𝅝", duration: 4 },
    2: { name: "2分音符", symbol: "𝅗𝅥", duration: 2 },
    3: { name: "4分音符", symbol: "♩", duration: 1 },
    4: { name: "8分音符", symbol: "♪", duration: 0.5 },
    5: { name: "16分音符", symbol: "𝅘𝅥𝅯", duration: 0.25 }
};

// 初期状態：4分音符
let selectedNote = 3;

// =================================
// 音符を選択
// =================================

function selectNote(number) {
    if (!noteTypes[number]) return;

    selectedNote = number;

    document.querySelectorAll(".note-buttons button").forEach(button => {
        button.classList.remove("selected");
    });

    const selectedButton = document.getElementById("note-" + number);

    if (selectedButton) {
        selectedButton.classList.add("selected");
    }

    const selectedInfo = document.getElementById("selected-note");

    if (selectedInfo) {
        selectedInfo.textContent =
            "選択中：" + noteTypes[number].name + "（" + number + "）";
    }

    // プレビューを更新
    if (typeof renderInputCursor === "function") {
        renderInputCursor();
    }

    if (typeof updateInputStatus === "function") {
        updateInputStatus();
    }
}
