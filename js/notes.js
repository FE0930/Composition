// =================================
// 音符の種類
// =================================

const noteTypes = {

    1: {
        name: "全音符",
        symbol: "𝅝",
        duration: 4
    },

    2: {
        name: "2分音符",
        symbol: "𝅗𝅥",
        duration: 2
    },

    3: {
        name: "4分音符",
        symbol: "♩",
        duration: 1
    },

    4: {
        name: "8分音符",
        symbol: "♪",
        duration: 0.5
    },

    5: {
        name: "16分音符",
        symbol: "♬",
        duration: 0.25
    }

};


// =================================
// 初期状態
// =================================

// 初期選択は4分音符

let selectedNote = 3;


// =================================
// 音符を選択
// =================================

function selectNote(number) {

    if (!noteTypes[number]) {
        return;
    }

    selectedNote = number;


    // すべての選択を解除

    document.querySelectorAll(
        ".note-buttons button"
    ).forEach(button => {

        button.classList.remove("selected");

    });


    // 選択したボタンだけ色を変更

    document.getElementById(
        "note-" + number
    ).classList.add("selected");


    // 選択中の音符を表示

    const note = noteTypes[number];

    document.getElementById(
        "selected-note"
    ).textContent =
        "選択中：" +
        note.name +
        "（" +
        number +
        "）";

}