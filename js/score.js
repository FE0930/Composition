
 // =================================
 // 小節管理
 // =================================

 // 小節数
 let measureCount = 4;

 // 1小節あたりの幅
 const measureWidth = 160;

 // 記号部分の幅
 const clefSpace = 115;

 // 16分音符単位で拍子を管理
 const [scoreNumerator, scoreDenominator] = time.split("/").map(Number);

 // 1小節の16分音符単位数
 const barUnits = scoreNumerator * (16 / scoreDenominator);

 // 音符の配置情報
 let scoreNotes = {
     treble: [],
     bass: []
 };

 // 現在の入力位置
 let inputPositions = {
     treble: 0,
     bass: 0
 };

 // 入力する五線譜
 let inputStaff = "treble";

 // 入力する音階
 let selectedPitch = "C4";

 // 選択中の音符
 let selectedNoteId = null;
 let selectedStaffType = null;

 // =================================
 // 拍子表示
 // =================================

 function updateTimeSignature() {
     document.querySelectorAll(".time-signature").forEach(element => {
         const numerator = element.querySelector(".time-numerator");
         const denominator = element.querySelector(".time-denominator");

         if (numerator) numerator.textContent = scoreNumerator;
         if (denominator) denominator.textContent = scoreDenominator;
     });
 }

 // =================================
 // 五線譜の横幅を更新
 // =================================

 function updateScoreWidth() {
     const scoreContent = document.querySelector(".score-content");
     const grandStaff = document.querySelector(".grand-staff");
     const measureControls = document.querySelector(".measure-controls");

     if (!scoreContent || !grandStaff) return;

     const staffWidth = clefSpace + measureCount * measureWidth;
     const totalWidth = 135 + staffWidth;

     scoreContent.style.width = staffWidth + "px";
     scoreContent.style.minWidth = staffWidth + "px";

     grandStaff.style.width = totalWidth + "px";
     grandStaff.style.minWidth = totalWidth + "px";
     grandStaff.style.gridTemplateColumns =
         `100px 35px ${staffWidth}px`;

     if (measureControls) {
         measureControls.style.width = totalWidth + "px";
     }
 }

 // =================================
 // 小節数の表示を更新
 // =================================

 function updateMeasureCount() {
     const countElement = document.getElementById("measure-count");

     if (countElement) {
         countElement.textContent = measureCount + "小節";
     }
 }

 // =================================
 // 小節を増減する
 // =================================

 function changeMeasure(change) {
     const newCount = measureCount + change;

     if (newCount < 1) return;

     if (change < 0) {
         const hasNotes = Object.values(scoreNotes).some(notes =>
             notes.some(note => note.measure >= newCount)
         );

         if (hasNotes) {
             alert("削除する小節に音符があります。先に音符を削除してください。");
             return;
         }
     }

     measureCount = newCount;

     const maxPosition = measureCount * barUnits;

     inputPositions.treble = Math.min(inputPositions.treble, maxPosition);
     inputPositions.bass = Math.min(inputPositions.bass, maxPosition);

     updateScoreWidth();
     initializeScore();
     updateMeasureCount();
 }

 // =================================
 // 小節線を追加
 // =================================

 function addBarLines(id) {
     const area = document.getElementById(id);
     if (!area) return;

     area.replaceChildren();

     for (let i = 1; i < measureCount; i++) {
         const line = document.createElement("i");
         line.style.left = (i * measureWidth) + "px";
         area.appendChild(line);
     }
 }

 // =================================
 // 音符の長さを取得
 // =================================

 function getNoteDurationUnits(noteType) {
     if (!noteTypes[noteType]) return 0;

     return noteTypes[noteType].duration * 4;
 }

 // =================================
 // 音符の配置位置が空いているか確認
 // =================================

 function isPositionAvailable(staffType, measure, startUnit, durationUnits) {
     const notes = scoreNotes[staffType];

     if (startUnit < 0 || startUnit + durationUnits > barUnits) {
         return false;
     }

     for (const note of notes) {
         if (note.measure !== measure) continue;

         const existingStart = note.startUnit;
         const existingEnd = existingStart + note.durationUnits;

         const newStart = startUnit;
         const newEnd = startUnit + durationUnits;

         if (newStart < existingEnd && newEnd > existingStart) {
             return false;
         }
     }

     return true;
 }

 // =================================
 // 音程の設定
 // =================================

 // A～Gキーで入力する音程
 // A=ド、B=レ、C=ミ、D=ファ、E=ソ、F=ラ、G=シ
 const keyboardPitches = {
     a: "C4",
     b: "D4",
     c: "E4",
     d: "F4",
     e: "G4",
     f: "A4",
     g: "B4"
 };

 // ト音記号の音程
 const trebleNotes = [
     "C4", "D4", "E4", "F4", "G4",
     "A4", "B4", "C5", "D5", "E5",
     "F5", "G5", "A5", "B5", "C6"
 ];

 // ヘ音記号の音程
 const bassNotes = [
     "G2", "A2", "B2", "C3", "D3",
     "E3", "F3", "G3", "A3", "B3",
     "C4", "D4", "E4", "F4", "G4",
     "A4", "B4"
 ];

 // =================================
 // 現在の五線譜の音程一覧を取得
 // =================================

 function getStaffPitchList(staffType) {
     return staffType === "treble" ? trebleNotes : bassNotes;
 }

 // =================================
 // 音程から五線譜上の高さを計算
 // =================================

 function getPitchY(staffType, pitch) {
     const notes = getStaffPitchList(staffType);
     const index = notes.indexOf(pitch);

     if (index === -1) return 82;

     if (staffType === "treble") {
         // E4（ミ）が一番下の線になるように調整
         return 109 - index * 9;
     }

     // ヘ音記号は今まで通り
     return 82 - index * 9;
 }

 // =================================
 // 音階を上下に変更
 // =================================

 function moveInputPitch(direction) {
     const notes = getStaffPitchList(inputStaff);
     let index = notes.indexOf(selectedPitch);

     if (index === -1) {
         index = inputStaff === "treble" ? 0 : 10;
     }

     const newIndex = index + direction;

     if (newIndex < 0 || newIndex >= notes.length) {
         return;
     }

     selectInputPitch(notes[newIndex]);
 }

 // =================================
 // 入力する五線譜を切り替える
 // =================================

 function switchInputStaff() {
     inputStaff = inputStaff === "treble" ? "bass" : "treble";

     selectedNoteId = null;
     selectedStaffType = null;

     const notes = getStaffPitchList(inputStaff);

     if (!notes.includes(selectedPitch)) {
         selectedPitch = inputStaff === "treble" ? "C4" : "C4";
     }

     updateInputStatus();
     renderInputCursor();
 }

 // =================================
 // 入力先の表示
 // =================================

 function updateInputStatus() {
     let status = document.getElementById("input-status");

     if (!status) {
         status = document.createElement("div");
         status.id = "input-status";

         const toolbar = document.querySelector(".note-toolbar");

         if (toolbar) {
             toolbar.appendChild(status);
         }
     }

     if (!status) return;

     const staffName = inputStaff === "treble"
         ? "ト音記号（上段）"
         : "ヘ音記号（下段）";

     const noteName = noteTypes[selectedNote].name;

     const position = inputPositions[inputStaff];
     const maxPosition = measureCount * barUnits;

     let measure;
     let unit;

     if (position >= maxPosition) {
         measure = measureCount;
         unit = barUnits;
     } else {
         measure = Math.floor(position / barUnits) + 1;
         unit = position % barUnits;
     }

     status.textContent =
         "入力先：" + staffName +
         " ／ 音符：" + noteName +
         " ／ 音階：" + selectedPitch +
         " ／ 位置：" + measure + "小節目・" + unit + "単位目";
 }

 // =================================
 // 音階を選択
 // =================================

 function selectInputPitch(pitch) {
     const notes = getStaffPitchList(inputStaff);

     if (!notes.includes(pitch)) return;

     selectedPitch = pitch;

     // 音符を選択している場合は音程を変更
     if (selectedNoteId !== null) {
         changeSelectedPitch(pitch);
     }

     updateInputStatus();
     renderInputCursor();
 }

 // =================================
 // カーソルと音符プレビューを表示
 // =================================

 function renderInputCursor() {
     document.querySelectorAll(".input-cursor").forEach(cursor => {
         cursor.remove();
     });

     document.querySelectorAll(".note-preview").forEach(preview => {
         preview.remove();
     });

     const area = document.getElementById(inputStaff + "-notes");
     if (!area) return;

     const absolutePosition = inputPositions[inputStaff];
     const maxPosition = measureCount * barUnits;

     const safePosition = Math.max(
         0,
         Math.min(absolutePosition, maxPosition)
     );

     // 横方向の位置
     // 入力位置0なら最初の小節の開始位置
     const x = (safePosition / barUnits) * measureWidth;

     // 縦方向の位置
     const y = getPitchY(inputStaff, selectedPitch);

     // カーソル
     const cursor = document.createElement("div");
     cursor.classList.add("input-cursor");
     cursor.style.left = x + "px";

     area.appendChild(cursor);

     // プレビュー
     const preview = document.createElement("span");
     preview.classList.add("note-preview");
     preview.textContent = noteTypes[selectedNote].symbol;
     preview.style.left = x + "px";
     preview.style.top = y + "px";

     area.appendChild(preview);
 }

 // =================================
 // カーソルを左右に移動
 // =================================

 function moveInputCursor(direction) {
     // 現在選択している音符の長さを取得
     const moveUnits = getNoteDurationUnits(selectedNote);

     if (moveUnits <= 0) return;

     const maxPosition = measureCount * barUnits;

     // 選択中の音符の長さ分だけ移動
     const newPosition =
         inputPositions[inputStaff] + direction * moveUnits;

     if (newPosition < 0 || newPosition > maxPosition) {
         return;
     }

     inputPositions[inputStaff] = newPosition;

     selectedNoteId = null;
     selectedStaffType = null;

     renderInputCursor();
     updateInputStatus();
 }

 // =================================
 // マウスクリックでカーソルを移動
 // =================================

 function setInputCursorByClick(event, staffType) {
     const area = document.getElementById(staffType + "-notes");
     if (!area) return;

     const rect = area.getBoundingClientRect();

     const x = Math.max(
         0,
         Math.min(event.clientX - rect.left, measureCount * measureWidth)
     );

     const y = event.clientY - rect.top;

     // 小節番号と小節内の位置
     const measure = Math.floor(x / measureWidth);
     const insideX = x % measureWidth;

     const unit = Math.round(
         (insideX / measureWidth) * barUnits
     );

     let position = measure * barUnits + unit;

     const maxPosition = measureCount * barUnits;
     position = Math.max(0, Math.min(position, maxPosition));

     // 縦方向の音階
     const notes = getStaffPitchList(staffType);

     // ト音記号のE4（ミ）が一番下の線になるように調整
     const baseY = staffType === "treble" ? 109 : 82;

     let pitchIndex = Math.round((baseY - y) / 9);
     pitchIndex = Math.max(0, Math.min(pitchIndex, notes.length - 1));

     inputStaff = staffType;
     inputPositions[staffType] = position;
     selectedPitch = notes[pitchIndex];

     selectedNoteId = null;
     selectedStaffType = null;

     updateInputStatus();
     renderInputCursor();
 }

 // =================================
 // 五線譜のクリック操作を設定
 // =================================

 function setupCursorClick() {
     ["treble", "bass"].forEach(staffType => {
         const area = document.getElementById(staffType + "-notes");

         if (!area || area.dataset.cursorClickSetup === "true") {
             return;
         }

         area.dataset.cursorClickSetup = "true";

         area.addEventListener("click", function(event) {
             if (event.target.closest(".note-symbol")) {
                 return;
             }

             setInputCursorByClick(event, staffType);
         });
     });
 }

 // =================================
 // カーソル位置に音符を入力
 // =================================

 function addNoteByPitch(pitch = selectedPitch) {
     const durationUnits = getNoteDurationUnits(selectedNote);

     if (durationUnits <= 0) return;

     const notes = getStaffPitchList(inputStaff);

     if (!notes.includes(pitch)) {
         alert("この五線譜では入力できない音階です。");
         return;
     }

     const absolutePosition = inputPositions[inputStaff];

     // 小節番号
     const measure = Math.floor(absolutePosition / barUnits);

     // 小節内の位置
     const startUnit = absolutePosition % barUnits;

     // 小節数を超えていないか確認
     if (absolutePosition >= measureCount * barUnits) {
         alert("最後の小節まで入力されています。小節を追加してください。");
         return;
     }

     // 小節からはみ出す場合
     if (startUnit + durationUnits > barUnits) {
         alert("この音符は小節内に入りません。別の音符の長さを選択してください。");
         return;
     }

     // 音符の重複を確認
     if (!isPositionAvailable(
         inputStaff,
         measure,
         startUnit,
         durationUnits
     )) {
         alert("この位置にはすでに音符があります。");
         return;
     }

     // 音符データ
     const newNote = {
         id: Date.now() + Math.random(),
         measure: measure,
         startUnit: startUnit,
         durationUnits: durationUnits,
         noteType: selectedNote,
         pitch: pitch,
         y: getPitchY(inputStaff, pitch)
     };

     scoreNotes[inputStaff].push(newNote);

     // 入力位置を音符の長さ分だけ進める
     inputPositions[inputStaff] += durationUnits;

     selectedNoteId = null;
     selectedStaffType = null;

     renderNotes(inputStaff);
     addRests(inputStaff);
     renderInputCursor();
     updateInputStatus();

     console.log("入力した音符：" + pitch);
 }

 // =================================
 // 休符の種類を取得
 // =================================

 function getRestSymbol(durationUnits) {
     const restSymbols = {
         4: "𝄽",
         2: "𝄾",
         1: "𝄿"
     };

     return restSymbols[durationUnits] || "𝄽";
 }

 // =================================
 // 休符を自動配置
 // =================================

 function addRests(staffType) {
     const area = document.getElementById(staffType + "-notes");
     if (!area) return;

     // 古い休符を削除
     area.querySelectorAll(".rest-symbol").forEach(rest => {
         rest.remove();
     });

     // 小節ごとに休符を作る
     for (let measure = 0; measure < measureCount; measure++) {
         const notes = scoreNotes[staffType]
             .filter(note => note.measure === measure)
             .slice()
             .sort((a, b) => a.startUnit - b.startUnit);

         let currentUnit = 0;

         // 音符の前後にある空白を休符にする
         const gaps = [];

         for (const note of notes) {
             if (note.startUnit > currentUnit) {
                 gaps.push({
                     start: currentUnit,
                     end: note.startUnit
                 });
             }

             currentUnit = Math.max(
                 currentUnit,
                 note.startUnit + note.durationUnits
             );
         }

         // 小節の最後の空白
         if (currentUnit < barUnits) {
             gaps.push({
                 start: currentUnit,
                 end: barUnits
             });
         }

         // 空白を休符に分割
         for (const gap of gaps) {
             let position = gap.start;
             let remaining = gap.end - gap.start;

             while (remaining > 0) {
                 let duration;

                 if (remaining >= 4) {
                     duration = 4;
                 } else if (remaining >= 2) {
                     duration = 2;
                 } else {
                     duration = 1;
                 }

                 const rest = document.createElement("span");
                 rest.classList.add("rest-symbol");
                 rest.textContent = getRestSymbol(duration);

                 // 休符の中心を時間区間の開始位置に合わせる
                 const center =
                     measure * measureWidth +
                     (position / barUnits) * measureWidth;

                 rest.style.left = center + "px";

                 area.appendChild(rest);

                 position += duration;
                 remaining -= duration;
             }
         }
     }
 }

 // =================================
 // 音符を選択
 // =================================

 function selectPlacedNote(staffType, noteId) {
     const note = scoreNotes[staffType].find(item => item.id === noteId);
     if (!note) return;

     selectedNoteId = noteId;
     selectedStaffType = staffType;
     inputStaff = staffType;
     selectedPitch = note.pitch;

     // 選択した音符の位置にカーソルを合わせる
     inputPositions[staffType] =
         note.measure * barUnits + note.startUnit;

     renderNotes("treble");
     renderNotes("bass");

     updateInputStatus();
     renderInputCursor();
 }

 // =================================
 // 選択した音符を削除
 // =================================

 function deleteSelectedNote() {
     if (selectedNoteId === null || selectedStaffType === null) {
         return;
     }

     const staffType = selectedStaffType;

     scoreNotes[staffType] = scoreNotes[staffType].filter(
         item => item.id !== selectedNoteId
     );

     selectedNoteId = null;
     selectedStaffType = null;

     renderNotes(staffType);
     addRests(staffType);
     updateInputStatus();
     renderInputCursor();
 }

 // =================================
 // 選択した音符の音程を変更
 // =================================

 function changeSelectedPitch(pitch) {
     if (selectedNoteId === null || selectedStaffType === null) {
         return false;
     }

     const note = scoreNotes[selectedStaffType].find(
         item => item.id === selectedNoteId
     );

     if (!note) return false;

     note.pitch = pitch;
     note.y = getPitchY(selectedStaffType, pitch);

     renderNotes(selectedStaffType);

     return true;
 }

 // =================================
 // 音符を画面に表示
 // =================================

 function renderNotes(staffType) {
     const area = document.getElementById(staffType + "-notes");
     if (!area) return;

     area.querySelectorAll(".note-symbol").forEach(note => {
         note.remove();
     });

     scoreNotes[staffType].forEach(note => {
         const element = document.createElement("span");

         element.classList.add("note-symbol");
         element.textContent = noteTypes[note.noteType].symbol;

         const measureStart = note.measure * measureWidth;

         const noteStart =
             (note.startUnit / barUnits) * measureWidth;

         const noteCenter =
             (note.durationUnits / 2 / barUnits) * measureWidth;

         const x = measureStart + noteStart + noteCenter;

         element.style.left = x + "px";
         element.style.top = note.y + "px";

         element.dataset.pitch = note.pitch;
         element.dataset.noteType = note.noteType;
         element.dataset.measure = note.measure;

         if (
             selectedNoteId === note.id &&
             selectedStaffType === staffType
         ) {
             element.classList.add("selected-note");
         }

         element.addEventListener("click", function(event) {
             event.stopPropagation();
             selectPlacedNote(staffType, note.id);
         });

         area.appendChild(element);
     });
 }

 // =================================
 // 五線譜を初期化
 // =================================

 function initializeScore() {
     // 小節線
     addBarLines("treble-bars");
     addBarLines("bass-bars");

     // 上段
     renderNotes("treble");
     addRests("treble");

     // 下段
     renderNotes("bass");
     addRests("bass");

     // カーソルクリック操作
     setupCursorClick();

     // 入力先とプレビュー
     updateInputStatus();
     renderInputCursor();

     console.log("五線譜の初期化が完了しました。");
 }

 // =================================
 // 初期実行
 // =================================

 updateTimeSignature();
 updateScoreWidth();
 initializeScore();
 updateMeasureCount();
