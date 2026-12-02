// キーボード操作
//キーボードで1～5を押したときに音符を選択する処理

document.addEventListener("keydown", function(event) {
    // 数字キー1～5
    if (
        event.key >= "1" &&
        event.key <= "5"
    ) {
        selectNote(Number(event.key));
    }
});