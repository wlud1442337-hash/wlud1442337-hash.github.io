/**
 * 占卜結果資料（全部集中在此，方便日後修改文字與項目）
 * 包含：類型名稱(type)、工作(work)、學業(study)、愛情(love)、金錢(wealth)、結語(closing)
 */
const fortunes = [
    {
        type: "✨ 宇宙大吉 ✨",
        work: "貴人相助，專案順利推進，有望獲得長官賞識！",
        study: "思緒清晰，過目不忘，考試能發揮超常水準。",
        love: "魅力爆棚！單身者有浪漫邂逅，有伴者甜蜜升溫。",
        wealth: "財運亨通，投資眼光精準，可能會有意外之財。",
        closing: "今天你是宇宙的寵兒，放手去做吧！"
    },
    {
        type: "🌟 幸運中吉 🌟",
        work: "步調平穩，雖然稍顯忙碌，但都能如期完成。",
        study: "穩扎穩打，付出會有相對應的收穫，保持現在的節奏。",
        love: "平順溫馨，適合安排一場輕鬆的約會增進感情。",
        wealth: "收支平衡，適合規劃長期理財，不宜衝動消費。",
        closing: "好運常伴左右，知足就是最大的幸福！"
    },
    {
        type: "🍀 平安小吉 🍀",
        work: "例行公事為主，小心處理細節就能安然度過。",
        study: "偶爾會分心，建議換個環境讀書能提升專注力。",
        love: "平淡是真，多給對方一些微笑與包容。",
        wealth: "正財穩定，偏財較弱，守住荷包最重要。",
        closing: "平平淡淡也是一種難得的福氣喔！"
    },
    {
        type: "⚡ 驚喜突變 ⚡",
        work: "將面臨突如其來的挑戰，但這也是展現能力的絕佳舞台！",
        study: "可能會遇到沒見過的題型，靈活應變是過關關鍵。",
        love: "一個無心的舉動可能會帶來意想不到的感情發展。",
        wealth: "花費可能超出預期，但如果是為了投資自己就值得。",
        closing: "擁抱變化，驚喜就在轉角處！"
    },
    {
        type: "🔮 神秘未知 🔮",
        work: "局勢尚未明朗，多看少做，先觀察風向再行動。",
        study: "需要打破常規，嘗試新的學習方法會有奇效。",
        love: "有些事情還在發酵，給彼此多一點時間和空間。",
        wealth: "暫時看不出明顯的收益，耐心等待下一個時機。",
        closing: "順其自然，時間會給你最好的答案。"
    },
    {
        type: "🔥 能量爆發 🔥",
        work: "行動力滿點！今天適合處理那些拖延已久的困難任務。",
        study: "靈感湧現，寫作或創作會有意想不到的好作品。",
        love: "主動出擊！大膽表達自己的心意，成功率極高。",
        wealth: "適合主動爭取機會，你的積極會帶來實質回報。",
        closing: "燃燒吧！今天是屬於你的行動日！"
    },
    {
        type: "🌙 寧靜蟄伏 🌙",
        work: "適合做些幕後準備與整理工作，不宜強出頭。",
        study: "需要給大腦休息的時間，不要熬夜，睡眠很重要。",
        love: "享受一個人的獨處時光也是不錯的選擇。",
        wealth: "守成為上，避免任何高風險的財務操作。",
        closing: "休息是為了走更長遠的路，好好充個電吧！"
    },
    {
        type: "🌸 桃花盛開 🌸",
        work: "人際關係極佳，跨部門合作會因為你的溝通而非常順暢。",
        study: "適合與同學組建討論小組，互相交流能獲益良多。",
        love: "今天你就是萬人迷，注意身邊那些默默注視你的眼光！",
        wealth: "可能會收到朋友的禮物或請客，人緣好財運跟著好。",
        closing: "散發你的魅力，今天是充滿愛的一天！"
    },
    {
        type: "🛡️ 穩如泰山 🛡️",
        work: "遇到突發狀況也能冷靜處理，你是團隊中的定心丸。",
        study: "基礎打得很紮實，不管怎麼考都難不倒你。",
        love: "給予對方滿滿的安全感，感情堅不可摧。",
        wealth: "儲蓄穩定增長，你的理財觀念非常正確。",
        closing: "保持你的穩定節奏，一切都在掌握之中！"
    },
    {
        type: "🌈 雨過天晴 🌈",
        work: "之前的困難與阻礙終於消除，接下來是一條康莊大道。",
        study: "終於搞懂了那個卡關很久的觀念，豁然開朗！",
        love: "誤會冰釋，如果之前有爭吵，今天是和好的最佳時機。",
        wealth: "財務壓力減輕，終於可以稍微喘口氣了。",
        closing: "最壞的已經過去，美好的事物正在向你招手！"
    }
];

// 取得 DOM 節點
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const drawSection = document.getElementById('draw-section');
const resultSection = document.getElementById('result-section');

// 結果卡片上的文字節點
const resultType = document.getElementById('result-type');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultWealth = document.getElementById('result-wealth');
const resultClosing = document.getElementById('result-closing');

// 進行占卜的函數
function drawFortune() {
    // 1. 隨機選出一個運勢
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const fortune = fortunes[randomIndex];

    // 2. 更新畫面上的文字內容
    resultType.textContent = fortune.type;
    resultWork.textContent = fortune.work;
    resultStudy.textContent = fortune.study;
    resultLove.textContent = fortune.love;
    resultWealth.textContent = fortune.wealth;
    resultClosing.textContent = fortune.closing;

    // 3. 切換畫面狀態 (加上一點延遲製造神秘感)
    drawSection.classList.remove('active');
    drawSection.classList.add('hidden');
    
    setTimeout(() => {
        resultSection.classList.remove('hidden');
        resultSection.classList.add('active');
    }, 400); // 延遲讓舊畫面消失後再顯示新畫面
}

// 重新占卜的函數
function resetFortune() {
    // 隱藏結果區塊
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    
    // 顯示抽取區塊
    setTimeout(() => {
        drawSection.classList.remove('hidden');
        drawSection.classList.add('active');
    }, 400);
}

// 綁定按鈕點擊事件
drawBtn.addEventListener('click', drawFortune);
redrawBtn.addEventListener('click', resetFortune);
