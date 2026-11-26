// =================================
// 小節管理
// =================================

let measureCount = 4;


// =================================
// 拍子に応じた休符の設定
// =================================

const [scoreNumerator, scoreDenominator] = time.split("/");

const restCount = Number(scoreNumerator);

if (scoreDenominator === "4") {

    restSymbol = "𝄽";

} else if (scoreDenominator === "8") {

    restSymbol = "𝄾";

}


// =================================
// 小節線を追加
// =================================

function addBarLines(id) {

    const area = document.getElementById(id);

    area.replaceChildren();

    for (let i = 1; i < measureCount; i++) {

        const line = document.createElement("i");

        line.style.left =
            `${i * 100 / measureCount}%`;

        area.appendChild(line);

    }

}


// =================================
// 休符を配置
// =================================

function addRests(staffType) {

    const area = document.getElementById(
        staffType + "-notes"
    );

    area.replaceChildren();


    // 4小節分の休符を配置

    for (let measure = 0; measure < measureCount; measure++) {

        for (let beat = 0; beat < restCount; beat++) {

            const rest = document.createElement("span");

            rest.classList.add("rest-symbol");

            rest.textContent = restSymbol;


            // 等間隔の位置を計算

            const position =
                (
                    measure * restCount +
                    beat +
                    0.5
                ) /
                (measureCount * restCount) * 100;


            rest.style.left = position + "%";


            // 最初の上段の休符を青色にする

            if (
                staffType === "treble" &&
                measure === 0 &&
                beat === 0
            ) {

                rest.classList.add("selected-rest");

            }


            rest.dataset.measure = measure;

            rest.dataset.beat = beat;

            area.appendChild(rest);

        }

    }

}


// =================================
// 五線譜を初期化
// =================================

function initializeScore() {

    // 小節線

    addBarLines("treble-bars");

    addBarLines("bass-bars");


    // 上段の休符

    addRests("treble");


    // 下段の休符

    addRests("bass");


    console.log("五線譜の初期化が完了しました。");

}


// =================================
// 初期実行
// =================================

initializeScore();