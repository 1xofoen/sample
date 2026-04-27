let currentStoryId = '';

const stories = {
    kongjwi: {
        title: "콩쥐팥쥐",
        content: `옛날 옛적에 마음씨 착한 콩쥐와 심술쟁이 팥쥐가 살고 있었어요.<br><br>
        팥쥐 엄마는 콩쥐에게만 힘든 일을 시켰지만, 콩쥐는 동물 친구들의 도움으로 무사히 일을 마칠 수 있었어요.<br><br>
        어느 날 잔치가 열렸는데, 콩쥐는 요정의 도움으로 예쁜 옷과 꽃신을 신고 잔치에 갔답니다.<br><br>
        집으로 돌아오다가 그만 꽃신 한 짝을 떨어뜨렸고, 그것을 주운 원님이 꽃신의 주인을 찾다가 콩쥐를 만나 행복하게 살았답니다!`
    },
    prince: {
        title: "어린왕자",
        content: `사하라 사막에 비행기가 불시착했어요. 조종사는 그곳에서 아주 작은 별에서 온 '어린왕자'를 만났어요.<br><br>
        어린왕자는 자신의 별에 있는 장미꽃과 화산들을 이야기해 주었고, 우주를 여행하며 만난 이상한 어른들 이야기도 해 주었죠.<br><br>
        지구에 와서 여우를 만난 어린왕자는 '길들인다'는 것의 진짜 의미를 깨달았어요.<br><br>
        "정말 중요한 것은 눈에 보이지 않아. 마음으로 보아야 해." 어린왕자의 말은 우리 마음속에 영원히 남았답니다.`
    }
};

const quizzes = {
    kongjwi: [
        { question: "콩쥐팥쥐에서 콩쥐를 도와준 동물 친구가 아닌 것은?", options: ["두꺼비", "참새", "사자", "소"], answer: 2 },
        { question: "콩쥐가 잔치에 가다가 떨어뜨린 것은?", options: ["유리구두", "꽃신", "은수저", "비녀"], answer: 1 }
    ],
    prince: [
        { question: "어린왕자가 자신의 별에 남겨두고 온 것은?", options: ["장미꽃", "강아지", "자전거", "여우"], answer: 0 },
        { question: "어린왕자에게 '길들인다'는 것을 알려준 동물은?", options: ["사막여우", "토끼", "뱀", "호랑이"], answer: 0 }
    ]
};

function goHome() {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById('home').classList.add('active');
    
    // reset dashboard
    document.getElementById('dashboard-content').classList.add('hidden');
    document.getElementById('reader-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.add('hidden');
}

function openStoryDashboard(id) {
    currentStoryId = id;
    
    // Switch view
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById('story-dashboard').classList.add('active');
    
    document.getElementById('dashboard-title').innerText = stories[id].title;
    
    // Reset views
    document.getElementById('dashboard-content').classList.add('hidden');
    document.getElementById('reader-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.add('hidden');

    // Trigger chatbot
    const chatbot = document.getElementById('chatbot-container');
    if (chatbot.classList.contains('chatbot-hidden')) {
        toggleChatbot();
        addBotMessage(`'${stories[id].title}' 이야기를 골랐구나! 내가 도와줄게.`);
    }
}

function showReader() {
    document.getElementById('dashboard-content').classList.remove('hidden');
    document.getElementById('reader-view').classList.remove('hidden');
    document.getElementById('quiz-view').classList.add('hidden');
    
    document.getElementById('story-text').innerHTML = stories[currentStoryId].content;
}

function showQuiz() {
    document.getElementById('dashboard-content').classList.remove('hidden');
    document.getElementById('reader-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.remove('hidden');
    
    // Reset Quiz UI
    document.getElementById('quiz-question').innerHTML = '퀴즈를 시작해볼까?';
    document.getElementById('quiz-options').innerHTML = '<button class="quiz-btn" onclick="startQuiz()">시작하기 🚀</button>';
    document.getElementById('quiz-feedback').innerHTML = '';
    document.getElementById('quiz-score').classList.add('hidden');
}

// --- Quiz Logic ---
let currentQuizIndex = 0;
let score = 0;

function startQuiz() {
    currentQuizIndex = 0;
    score = 0;
    document.getElementById('quiz-score').classList.add('hidden');
    document.getElementById('quiz-feedback').innerHTML = '';
    showQuestion();
}

function showQuestion() {
    const qData = quizzes[currentStoryId][currentQuizIndex];
    document.getElementById('quiz-question').innerHTML = `${currentQuizIndex + 1}. ${qData.question}`;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.innerHTML = opt;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const qData = quizzes[currentStoryId][currentQuizIndex];
    const feedback = document.getElementById('quiz-feedback');
    
    if (selectedIndex === qData.answer) {
        feedback.innerHTML = '🎉 딩동댕! 정답이야!';
        feedback.style.color = '#84fab0';
        score++;
    } else {
        feedback.innerHTML = '❌ 앗, 틀렸어. 다시 생각해봐!';
        feedback.style.color = '#ff9a9e';
    }
    
    const btns = document.querySelectorAll('.quiz-btn');
    btns.forEach(btn => btn.disabled = true);
    
    setTimeout(() => {
        currentQuizIndex++;
        if (currentQuizIndex < quizzes[currentStoryId].length) {
            feedback.innerHTML = '';
            showQuestion();
        } else {
            endQuiz();
        }
    }, 1500);
}

function endQuiz() {
    document.getElementById('quiz-question').innerHTML = '퀴즈가 모두 끝났어! 🎉';
    document.getElementById('quiz-options').innerHTML = '<button class="quiz-btn" onclick="startQuiz()">다시 하기 🔄</button>';
    document.getElementById('quiz-feedback').innerHTML = '';
    
    const scoreDiv = document.getElementById('quiz-score');
    scoreDiv.classList.remove('hidden');
    document.getElementById('score-val').innerText = score;
}

// --- Chatbot Logic ---
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot-container');
    chatbot.classList.toggle('chatbot-hidden');
}

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    // Add user message
    const messagesContainer = document.getElementById('chat-messages');
    messagesContainer.innerHTML += `<div class="message user">${msg}</div>`;
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Simulate bot response
    setTimeout(() => {
        let response = "미안해, 아직 배우는 중이라 그 말은 잘 모르겠어. 콩쥐팥쥐나 어린왕자에 대해 물어볼래?";
        if (msg.includes('안녕')) {
            response = "반가워! 오늘 기분은 어때?";
        } else if (msg.includes('콩쥐')) {
            response = "콩쥐는 정말 착한 아이야. 동물 친구들이 도와주는 장면이 멋지지!";
        } else if (msg.includes('어린왕자') || msg.includes('왕자')) {
            response = "어린왕자의 여우가 한 말이 기억나? '중요한 건 눈에 보이지 않아!'";
        } else if (msg.includes('책') || msg.includes('추천')) {
            response = "오늘은 재미있는 전래동화 '콩쥐팥쥐'를 읽어보는 건 어때?";
        }
        
        addBotMessage(response);
    }, 1000);
}

function addBotMessage(text) {
    const messagesContainer = document.getElementById('chat-messages');
    messagesContainer.innerHTML += `<div class="message bot">${text}</div>`;
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}
