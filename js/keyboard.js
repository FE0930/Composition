// =================================
// キーボード操作
// =================================

document.addEventListener("keydown", function(event) {

    // 入力欄を操作中は反応させない
    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA" ||
        event.target.isContentEditable
    ) {
        return;
    }

    // 数字キー1～5で音符の種類を選択
    if (event.key >= "1" && event.key <= "5") {
        selectNote(Number(event.key));
        return;
    }

    // Tabキーで入力先を切り替える
    if (event.key === "Tab") {
        event.preventDefault();
        switchInputStaff();
        return;
    }

    // DeleteまたはBackspaceで選択した音符を削除
    if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        deleteSelectedNote();
        return;
    }

    // Escapeで選択解除
    if (event.key === "Escape") {
        selectedNoteId = null;
        selectedStaffType = null;

        renderNotes("treble");
        renderNotes("bass");
        return;
    }

    // C～Bキーで音程を入力
    const key = event.key.toLowerCase();

    if (keyboardPitches[key]) {
        const pitch = keyboardPitches[key];

        // 音符を選択中なら、その音符の音程を変更
        if (selectedNoteId !== null) {
            changeSelectedPitch(pitch);
            return;
        }

        // 選択中でなければ新しい音符を入力
        addNoteByPitch(pitch);
    }
});
