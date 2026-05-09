// ====================================================
// 拾迹造游 会场体验版 - 核心逻辑 (修复版)
// ====================================================

const state = {
    currentScreen: 's-login',
    personalityScores: { sharp: 0, romantic: 0, orderly: 0, healing: 0, star: 0 },
    currentQuestion: 0,
    matchedRole: null,
    uploadedPhotos: [],
    isTyping: false
};

const QUESTIONS = [
    {
        title: "开启一场City Walk沉浸式漫游，你最想做的是？",
        options: [
            { text: "提前做攻略，解锁城市隐藏打卡点", type: "sharp" },
            { text: "随心漫步，记录沿途的烟火气", type: "romantic" },
            { text: "不走常规路线，探索小众秘境", type: "star" }
        ]
    },
    {
        title: "面对古城里的历史建筑，你会优先？",
        options: [
            { text: "仔细观察建筑结构，梳理历史脉络", type: "orderly" },
            { text: "用镜头捕捉美感，记录当下心境", type: "romantic" },
            { text: "寻找特殊标记，猜测隐藏线索", type: "sharp" }
        ]
    },
    {
        title: "当你完成一个小任务（如找到指定形状），你更在意？",
        options: [
            { text: "过程很轻松，感受到了满足和愉悦", type: "healing" },
            { text: "是否还有隐藏任务，解锁更多成就", type: "sharp" },
            { text: "完成得是否规范、完整，无遗漏", type: "orderly" }
        ]
    },
    {
        title: "游览时遇到陌生的场景，你的第一反应是？",
        options: [
            { text: "立刻上前探索，感受未知的乐趣", type: "star" },
            { text: "慢慢观察，适应场景后再逐步深入", type: "healing" },
            { text: "先了解背景，再按规律探索", type: "orderly" }
        ]
    },
    {
        title: "你更倾向于用哪种方式记录本次漫游？",
        options: [
            { text: "拍摄照片、写下短句记录情绪", type: "romantic" },
            { text: "整理成清单，记录打卡完成情况", type: "orderly" },
            { text: "拍摄小众视角视频，分享独特经历", type: "star" }
        ]
    },
    {
        title: "面对一个需要解谜的关卡，你会？",
        options: [
            { text: "主动思考，尝试多种方法破解", type: "sharp" },
            { text: "慢慢琢磨，解不出就寻求提示", type: "healing" },
            { text: "按步骤分析，梳理线索条理破解", type: "orderly" }
        ]
    }
];

const ROLES = {
    sharp: { name: "古城探秘侦探", icon: "🔍", desc: "你拥有一双敏锐的锐角之眼...", task: "拍摄 6 张 锐角/三角形照片", need: 6, script: "6枚锐角符文已全部解锁。" },
    orderly: { name: "历史秩序守护者", icon: "⚖️", desc: "你追求规律与方正...", task: "拍摄 5 张 正方形/矩形照片", need: 5, script: "5枚方形符文解锁。" },
    star: { name: "未知秘境冒险家", icon: "🚀", desc: "常规不属于你，星芒才是指引...", task: "拍摄 2 张 五角星/菱形照片", need: 2, script: "2枚星芒符文解锁。" },
    romantic: { name: "城市浪漫记录官", icon: "📷", desc: "你是生活里的诗人...", task: "拍摄 3 张 心形照片", need: 3, script: "3枚心形符文集齐。" },
    healing: { name: "都市治愈漫游者", icon: "🛁", desc: "圆满即是你的初心...", task: "拍摄 4 张 圆形/环形照片", need: 4, script: "4枚圆形符文集齐。" }
};

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
    state.currentScreen = id;
}

function startPersonalityGame() {
    state.personalityScores = { sharp: 0, romantic: 0, orderly: 0, healing: 0, star: 0 };
    state.currentQuestion = 0;
    renderQuestion();
    showScreen('s-personality-test');
}

function renderQuestion() {
    const q = QUESTIONS[state.currentQuestion];
    document.getElementById('current-q-num').innerText = state.currentQuestion + 1;
    document.getElementById('question-text').innerText = q.title;
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = "w-full p-5 glass-card rounded-2xl text-left font-bold border-2 border-transparent active:border-primary active:bg-orange-50 transition-all";
        btn.innerHTML = `<span class="text-primary mr-2">${String.fromCharCode(65 + idx)}.</span> ${opt.text}`;
        btn.onclick = () => selectOption(opt.type);
        container.appendChild(btn);
    });
}

function selectOption(type) {
    state.personalityScores[type]++;
    if (state.currentQuestion < QUESTIONS.length - 1) {
        state.currentQuestion++;
        renderQuestion();
    } else {
        calculateResult();
    }
}

function calculateResult() {
    const s = state.personalityScores;
    const order = ['sharp', 'orderly', 'star', 'romantic', 'healing'];
    let best = 'sharp';
    order.forEach(type => { if (s[type] > s[best]) best = type; });
    state.matchedRole = ROLES[best];
    document.getElementById('res-title').innerText = state.matchedRole.name;
    document.getElementById('res-icon').innerText = state.matchedRole.icon;
    document.getElementById('res-desc').innerText = state.matchedRole.desc;
    document.getElementById('res-task').innerText = state.matchedRole.task;
    document.getElementById('total-needed').innerText = state.matchedRole.need;
    showScreen('s-personality-result');
}

function mockUpload() {
    if (!state.matchedRole || state.uploadedPhotos.length >= state.matchedRole.need) return;
    const mockImg = "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=200&q=80";
    state.uploadedPhotos.push(mockImg);
    updatePhotoGrid();
}

function updatePhotoGrid() {
    if (!state.matchedRole) return;
    const grid = document.getElementById('photo-grid');
    const count = state.uploadedPhotos.length;
    const need = state.matchedRole.need;
    const lastBtn = grid.querySelector('div[onclick="mockUpload()"]');
    const btnHtml = lastBtn ? lastBtn.outerHTML : '';
    grid.innerHTML = '';
    state.uploadedPhotos.forEach((img, i) => {
        const div = document.createElement('div');
        div.className = "aspect-square rounded-3xl relative overflow-hidden shadow-sm";
        div.innerHTML = `<img src="${img}" class="w-full h-full object-cover"><div onclick="removePhoto(${i})" class="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">✕</div>`;
        grid.appendChild(div);
    });
    if (count < need) grid.insertAdjacentHTML('beforeend', btnHtml);
    document.getElementById('upload-count').innerText = count;
    document.getElementById('progress-bar').style.width = (count / need) * 100 + '%';
    const submitBtn = document.getElementById('btn-submit-capture');
    if (count >= need) {
        submitBtn.disabled = false;
        submitBtn.classList.remove('bg-gray-400', 'opacity-30');
        submitBtn.classList.add('btn-primary');
    } else {
        submitBtn.disabled = true;
        submitBtn.classList.add('bg-gray-400', 'opacity-30');
    }
}

function removePhoto(i) {
    state.uploadedPhotos.splice(i, 1);
    updatePhotoGrid();
}

function generateAIScript() {
    showScreen('s-ai-script');
    const content = document.getElementById('ai-script-content');
    content.innerText = '';
    const text = state.matchedRole.script;
    let i = 0;
    function type() {
        if (i < text.length) {
            content.innerText += text.charAt(i);
            i++;
            setTimeout(type, 50);
        } else {
            document.getElementById('btn-script-next').classList.remove('hidden');
        }
    }
    type();
}

function resetGame() {
    state.uploadedPhotos = [];
    state.personalityScores = { sharp: 0, romantic: 0, orderly: 0, healing: 0, star: 0 };
    state.matchedRole = null;
    showScreen('s-home');
}

function showSettings() { document.getElementById('settingsModal').style.display = 'flex'; }
function hideSettings() { document.getElementById('settingsModal').style.display = 'none'; }