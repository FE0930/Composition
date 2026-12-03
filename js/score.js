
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
 // 4/4なら16単位、3/4なら12単位、6/8なら12単位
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

     // 最低1小節までにする
     if (newCount < 1) return;

     // 小節を減らす場合、削除される小節に音符がないか確認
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

     updateScoreWidth();
     initializeScore();
     updateMeasureCount();

     console.log("現在の小節数：" + measureCount);
 }

 // =================================
 // 小節線を追加
 // =================================

 function addBarLines(id) {
     const area = document.getElementById(id);
     if (!area) return;

     area.replaceChildren();

     // 小節線を160px間隔で配置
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
     // 4分音符を4単位として計算
     return noteTypes[noteType].duration * 4;
 }

 // =================================
 // 音符の配置位置が空いているか確認
 // =================================

 function isPositionAvailable(staffType, measure, startUnit, durationUnits) {
     const notes = scoreNotes[staffType];

     // 小節からはみ出す場合は配置できない
     if (startUnit + durationUnits > barUnits) {
         return false;
     }

     // 既存の音符と重なっていないか確認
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

 // キーボードで入力できる音程
 const keyboardPitches = {
     c: "C4",
     d: "D4",
     e: "E4",
     f: "F4",
     g: "G4",
     a: "A4",
     b: "B4"
 };

 // ト音記号の音程
 // 下からC4、D4、E4、F4...の順番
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
 // 音程から五線譜上の高さを計算
 // =================================

 function getPitchY(staffType, pitch) {
     const notes = staffType === "treble"
         ? trebleNotes
         : bassNotes;

     const index = notes.indexOf(pitch);

     if (index === -1) return 82;

     // ト音記号
     if (staffType === "treble") {
         // C4は下の加線、E4は一番下の線
         return 100 - index * 9;
     }

     // ヘ音記号：G2が一番下の線
     return 82 - index * 9;
 }

 // =================================
 // 入力する五線譜を切り替える
 // =================================

 function switchInputStaff() {
     inputStaff = inputStaff === "treble" ? "bass" : "treble";

     console.log(
         "入力先：" +
         (inputStaff === "treble" ? "ト音記号" : "ヘ音記号")
     );

     updateInputStatus();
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

     if (status) {
         status.textContent =
             "入力先：" +
             (inputStaff === "treble"
                 ? "ト音記号（上段）"
                 : "ヘ音記号（下段）");
     }
 }

 // =================================
 // 音符をキーボードから入力
 // =================================

 function addNoteByPitch(pitch) {
     const durationUnits = getNoteDurationUnits(selectedNote);

     // 現在の入力位置
     const absolutePosition = inputPositions[inputStaff];

     // 小節番号
     const measure = Math.floor(absolutePosition / barUnits);

     // 小節内の位置
     const startUnit = absolutePosition % barUnits;

     // 小節数を超えていないか確認
     if (measure >= measureCount) {
         alert("最後の小節まで入力されています。小節を追加してください。");
         return;
     }

     // 音符が小節からはみ出す場合
     if (startUnit + durationUnits > barUnits) {
         alert("この音符は小節内に入りません。別の音符の長さを選択してください。");
         return;
     }

     // 音符が重なっていないか確認
     if (!isPositionAvailable(
         inputStaff,
         measure,
         startUnit,
         durationUnits
     )) {
         alert("この位置にはすでに音符があります。");
         return;
     }

     // 音符データを作成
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

     console.log("入力した音符：" + pitch);

     updateInputStatus();
 }

 // =================================
 // 休符を配置
 // =================================

 function addRests(staffType) {
     const area = document.getElementById(staffType + "-notes");
     if (!area) return;

     // 既存の休符だけを削除
     area.querySelectorAll(".rest-symbol").forEach(rest => {
         rest.remove();
     });

     // 1拍の長さを16分音符単位で計算
     const beatUnits = 16 / scoreDenominator;

     // 各小節の休符を配置
     for (let measure = 0; measure < measureCount; measure++) {
         for (let unit = 0; unit < barUnits; unit += beatUnits) {

             // この位置が音符で使用されているか確認
             const isUsed = scoreNotes[staffType].some(note => {
                 if (note.measure !== measure) return false;

                 return (
                     unit >= note.startUnit &&
                     unit < note.startUnit + note.durationUnits
                 );
             });

             if (isUsed) continue;

             const rest = document.createElement("span");
             rest.classList.add("rest-symbol");
             rest.textContent = "𝄽";

             // 小節内の休符位置
             const position =
                 measure * measureWidth +
                 (unit / barUnits) * measureWidth +
                 (beatUnits / barUnits) * measureWidth / 2;

             rest.style.left = position + "px";

             area.appendChild(rest);
         }
     }
 }

 // =================================
 // 音符を選択
 // =================================

 function selectPlacedNote(staffType, noteId) {
     selectedNoteId = noteId;
     selectedStaffType = staffType;

     renderNotes("treble");
     renderNotes("bass");

     console.log("音符を選択しました：" + noteId);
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

     // 入力位置は自動では戻さない
     selectedNoteId = null;
     selectedStaffType = null;

     renderNotes(staffType);
     addRests(staffType);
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

     // 既存の音符だけを削除
     area.querySelectorAll(".note-symbol").forEach(note => {
         note.remove();
     });

     // 音符を一つずつ表示
     scoreNotes[staffType].forEach(note => {
         const element = document.createElement("span");

         element.classList.add("note-symbol");
         element.textContent = noteTypes[note.noteType].symbol;

         // 小節の開始位置
         const measureStart = note.measure * measureWidth;

         // 小節内の音符の開始位置
         const noteStart =
             (note.startUnit / barUnits) * measureWidth;

         // 音符の長さの半分
         const noteCenter =
             (note.durationUnits / 2 / barUnits) * measureWidth;

         // 音符の中央に配置
         const x = measureStart + noteStart + noteCenter;

         element.style.left = x + "px";
         element.style.top = note.y + "px";

         element.dataset.pitch = note.pitch;
         element.dataset.noteType = note.noteType;
         element.dataset.measure = note.measure;

         // 選択中の音符を強調
         if (
             selectedNoteId === note.id &&
             selectedStaffType === staffType
         ) {
             element.classList.add("selected-note");
         }

         // マウスで音符を選択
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

     // 上段の音符と休符
     renderNotes("treble");
     addRests("treble");

     // 下段の音符と休符
     renderNotes("bass");
     addRests("bass");

     // 入力先の表示
     updateInputStatus();

     console.log("五線譜の初期化が完了しました。");
 }

 // =================================
 // 初期実行
 // =================================

 updateTimeSignature();
 updateScoreWidth();
 initializeScore();
 updateMeasureCount();
