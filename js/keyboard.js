// =================================
// キーボード操作
// =================================

document.addEventListener("keydown", function(event) {

    // 数字キー1～5

    if (
        event.key >= "1" &&
        event.key <= "5"
    ) {

        selectNote(Number(event.key));

    }

});