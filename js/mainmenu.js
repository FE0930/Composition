// 設定画面を開く

function openModal() {
    document.getElementById("modal")    //<div id="modal">の取得
        .classList.add("show");         
}
// 設定画面を閉じる

function closeModal() {                //モーダルを閉じる
    document.getElementById("modal")    
        .classList.remove("show");
}
// BPMを変更する

function changeBPM(value) {     //＋、ーの数値の変更
    const bpm = document.getElementById("bpm");
    let number = Number(bpm.value) + value;
    if (number < 1) {       //下限値の設定
        number = 1;
    }
    if (number > 300) {     //上限値の設定
        number = 300;
    }
    bpm.value = number;    // 入力欄へ戻る
}
// 拍子を選択する
function selectTime(button) {   //拍子ボタンの処理
    const buttons = document.querySelectorAll(
        ".time-buttons button"
    );                          //すべてのボタンの取得
    buttons.forEach(function(item) {
        item.classList.remove("selected");
    });                         //ボタンを一つ一つ処理
    button.classList.add("selected");       
}
// 楽譜を作成する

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