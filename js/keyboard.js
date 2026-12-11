
// =================================
// キーボード操作
// =================================

document.addEventListener("keydown", function(event) {

    // 入力フォームを操作しているときは無視
    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA" ||
        event.target.isContentEditable
    ) {
        return;
    }

    // 1～5：音符の長さを選択
    if (event.key >= "1" && event.key <= "5") {
        selectNote(Number(event.key));
        return;
    }

    // 左矢印：入力位置を左へ
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveInputCursor(-1);
        return;
    }

    // 右矢印：入力位置を右へ
    if (event.key === "ArrowRight") {
        event.preventDefault();
        moveInputCursor(1);
        return;
    }

    // 上矢印：音階を上げる
    if (event.key === "ArrowUp") {
        event.preventDefault();
        moveInputPitch(1);
        return;
    }

    // 下矢印：音階を下げる
    if (event.key === "ArrowDown") {
        event.preventDefault();
        moveInputPitch(-1);
        return;
    }

    // Tab：上段と下段を切り替え
    if (event.key === "Tab") {
        event.preventDefault();
        switchInputStaff();
        return;
    }

    // Enter：プレビュー中の音符を確定
    if (event.key === "Enter") {
        event.preventDefault();
        addNoteByPitch(selectedPitch);
        return;
    }

    // Delete / Backspace：選択した音符を削除
    if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        deleteSelectedNote();
        return;
    }

    // Escape：選択解除
    if (event.key === "Escape") {
        selectedNoteId = null;
        selectedStaffType = null;

        renderNotes("treble");
        renderNotes("bass");

        updateInputStatus();
        renderInputCursor();
        return;
    }

    // A～G：音階を選択
    const key = event.key.toLowerCase();

    if (keyboardPitches[key]) {
        selectInputPitch(keyboardPitches[key]);
        return;
    }
});
