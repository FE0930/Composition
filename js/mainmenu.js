// =================================
// 設定画面を開く
// =================================

function openModal() {

    document.getElementById("modal")
        .classList.add("show");

}


// =================================
// 設定画面を閉じる
// =================================

function closeModal() {

    document.getElementById("modal")
        .classList.remove("show");

}


// =================================
// BPMを変更する
// =================================

function changeBPM(value) {

    const bpm = document.getElementById("bpm");

    let number = Number(bpm.value) + value;

    if (number < 1) {

        number = 1;

    }

    if (number > 300) {

        number = 300;

    }

    bpm.value = number;

}


// =================================
// 拍子を選択する
// =================================

function selectTime(button) {

    const buttons = document.querySelectorAll(
        ".time-buttons button"
    );

    buttons.forEach(function(item) {

        item.classList.remove("selected");

    });

    button.classList.add("selected");

}


// =================================
// 楽譜を作成する
// =================================

function createSong() {


    // 曲名を取得

    const title = document.getElementById(
        "song-title"
    ).value.trim();


    // BPMを取得

    const bpm = Number(
        document.getElementById("bpm").value
    );


    // 拍子を取得

    const selectedButton = document.querySelector(
        ".time-buttons button.selected"
    );


    // 入力確認

    if (title === "") {

        alert("曲名を入力してください。");

        return;

    }


    if (!Number.isInteger(bpm) || bpm < 1 || bpm > 300) {

        alert("BPMは1～300で入力してください。");

        return;

    }


    if (!selectedButton) {

        alert("拍子を選択してください。");

        return;

    }


    const selectedTime =
        selectedButton.textContent.trim();


    // 設定内容をまとめる

    const songSettings = {

        title: title,

        bpm: bpm,

        time: selectedTime

    };


    // ブラウザに保存

    localStorage.setItem(
        "songSettings",
        JSON.stringify(songSettings)
    );


    // 作曲画面へ移動

    location.href = "create.html";

}