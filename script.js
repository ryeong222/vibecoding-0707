document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================
     1. Emotion Weather Board
     ========================================== */
  const emotionButtons = document.querySelectorAll('.emotion-btn');
  const feedbackCard = document.getElementById('emotion-feedback-card');
  const feedbackEmoji = document.getElementById('feedback-emoji');
  const feedbackTitle = document.getElementById('feedback-title');
  const feedbackMessage = document.getElementById('feedback-message');

  const emotionFeedbacks = {
    happy: {
      emoji: '😊',
      title: '우와! 기분 좋은 하루네요!',
      message: '이 밝고 따뜻한 에너지를 주변 친구들에게도 나누어 주는 건 어떨까요? 작은 미소나 인사 한마디로도 충분해요.'
    },
    calm: {
      emoji: '🍃',
      title: '마음이 아주 차분하고 평화로워요.',
      message: '지금 이 상태는 무언가에 집중하거나 생각을 정리하기에 딱 좋은 때입니다. 좋아하는 책을 읽거나 차분하게 오늘을 돌아보세요.'
    },
    sad: {
      emoji: '😢',
      title: '속상하고 슬픈 일이 있으셨군요.',
      message: '슬픈 감정도 소중한 내 감정의 일부예요. 눈물이 난다면 참지 말고 마음껏 울어도 괜찮습니다. 믿을 수 있는 선생님이나 부모님께 속마음을 이야기해보세요.'
    },
    anxious: {
      emoji: '😰',
      title: '마음이 조마조마하고 걱정이 많으신가요?',
      message: '걱정의 대부분은 시간이 지나면 자연스레 사라진답니다. 아래에 준비된 "마음 숨쉬기(4-4-4 호흡)"를 진행하며 조용히 마음을 가라앉혀 보아요.'
    },
    angry: {
      emoji: '😡',
      title: '화가 나거나 답답함이 밀려오는군요!',
      message: '화가 날 때는 잠시 행동을 멈추고 심호흡을 해야 해요. 억지로 감정을 참기보다는 주먹을 쥐었다 펴거나 물을 한 모금 마시며 숨을 깊게 쉬어 보세요.'
    }
  };

  emotionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active classes from all buttons
      emotionButtons.forEach(b => {
        const emoType = b.getAttribute('data-emotion');
        b.classList.remove(`active-${emoType}`);
      });

      // Add active class to clicked button
      const emotion = btn.getAttribute('data-emotion');
      btn.classList.add(`active-${emotion}`);

      // Update feedback card
      const feedback = emotionFeedbacks[emotion];
      feedbackEmoji.textContent = feedback.emoji;
      feedbackTitle.textContent = feedback.title;
      feedbackMessage.textContent = feedback.message;

      // Add pulse animation on update
      feedbackCard.style.animation = 'none';
      setTimeout(() => {
        feedbackCard.style.animation = 'pulse 1.5s ease-out';
      }, 10);
    });
  });


  /* ==========================================
     2. Breathing Sanctuary (4-4-4 Breathing)
     ========================================== */
  const breathingCircleOuter = document.getElementById('breathing-circle-outer');
  const breathingInstruction = document.getElementById('breathing-instruction');
  const btnBreathingControl = document.getElementById('btn-breathing-control');
  const btnBreathingReset = document.getElementById('btn-breathing-reset');
  const breathingPhaseInfo = document.getElementById('breathing-phase-info');

  let breathingInterval = null;
  let breathingState = 'idle'; // idle, running, paused
  let phaseIndex = 0; // 0: Inhale, 1: Hold, 2: Exhale
  let phaseTimer = 4; // 4 seconds for each phase

  const phases = [
    { name: 'inhale', text: '들이마시기', desc: '코로 숨을 천천히 들이마십니다 (4초)' },
    { name: 'hold', text: '멈추기', desc: '잠시 숨을 멈추고 머물러 봅니다 (4초)' },
    { name: 'exhale', text: '내쉬기', desc: '입으로 천천히 숨을 모두 내보냅니다 (4초)' }
  ];

  function updateBreathingUI() {
    const currentPhase = phases[phaseIndex];
    
    // Remove old state classes
    breathingCircleOuter.className = 'breathing-circle-outer';
    // Add current phase class
    breathingCircleOuter.classList.add(currentPhase.name);

    breathingInstruction.textContent = `${currentPhase.text} (${phaseTimer})`;
    breathingPhaseInfo.textContent = currentPhase.desc;
  }

  function runBreathingCycle() {
    if (phaseTimer > 1) {
      phaseTimer--;
      const currentPhase = phases[phaseIndex];
      breathingInstruction.textContent = `${currentPhase.text} (${phaseTimer})`;
    } else {
      // Transition to next phase
      phaseIndex = (phaseIndex + 1) % phases.length;
      phaseTimer = 4;
      updateBreathingUI();
    }
  }

  function startBreathing() {
    breathingState = 'running';
    btnBreathingControl.textContent = '일시 정지';
    btnBreathingReset.removeAttribute('disabled');
    
    updateBreathingUI();
    breathingInterval = setInterval(runBreathingCycle, 1000);
  }

  function pauseBreathing() {
    breathingState = 'paused';
    btnBreathingControl.textContent = '다시 시작';
    clearInterval(breathingInterval);
  }

  function resetBreathing() {
    clearInterval(breathingInterval);
    breathingState = 'idle';
    phaseIndex = 0;
    phaseTimer = 4;
    
    // Reset classes
    breathingCircleOuter.className = 'breathing-circle-outer';
    breathingInstruction.textContent = '준비';
    breathingPhaseInfo.textContent = '숨을 천천히 들이마시고 내쉬는 3단계 훈련입니다.';
    
    btnBreathingControl.textContent = '호흡 시작하기';
    btnBreathingReset.setAttribute('disabled', 'true');
  }

  btnBreathingControl.addEventListener('click', () => {
    if (breathingState === 'idle' || breathingState === 'paused') {
      startBreathing();
    } else if (breathingState === 'running') {
      pauseBreathing();
    }
  });

  btnBreathingReset.addEventListener('click', resetBreathing);


  /* ==========================================
     3. Affirmation Card Generator
     ========================================== */
  const inputUserName = document.getElementById('input-user-name');
  const selectCardTheme = document.getElementById('select-card-theme');
  const textareaAffirmation = document.getElementById('textarea-affirmation');
  const btnGenerateCard = document.getElementById('btn-generate-card');
  const btnSaveGallery = document.getElementById('btn-save-gallery');
  
  const previewCardElement = document.getElementById('preview-card-element');
  const previewMessage = document.getElementById('preview-message');
  const previewAuthor = document.getElementById('preview-author');
  
  const galleryGridElement = document.getElementById('gallery-grid-element');
  const galleryEmptyText = document.getElementById('gallery-empty-text');

  let currentCardData = null;

  // Real-time preview handlers
  inputUserName.addEventListener('input', () => {
    const name = inputUserName.value.trim();
    previewAuthor.textContent = name ? `${name}가 나에게` : '나에게';
  });

  textareaAffirmation.addEventListener('input', () => {
    const text = textareaAffirmation.value.trim();
    previewMessage.textContent = text ? `"${text}"` : '"여기에 나만의 멋진 응원 한마디가 들어갑니다!"';
  });

  selectCardTheme.addEventListener('change', () => {
    const theme = selectCardTheme.value;
    previewCardElement.className = `preview-card ${theme}`;
  });

  // Generate Card button click
  btnGenerateCard.addEventListener('click', () => {
    const name = inputUserName.value.trim() || '나';
    const message = textareaAffirmation.value.trim();
    const theme = selectCardTheme.value;

    if (!message) {
      alert('나에게 보내고 싶은 응원 한마디를 입력해 주세요!');
      return;
    }

    currentCardData = {
      id: Date.now(),
      name: name,
      message: message,
      theme: theme
    };

    // Update preview
    previewMessage.textContent = `"${message}"`;
    previewAuthor.textContent = `${name}가 나에게`;
    previewCardElement.className = `preview-card ${theme}`;

    // Enable "Save to Gallery" button
    btnSaveGallery.removeAttribute('disabled');
  });

  // Save to Gallery
  btnSaveGallery.addEventListener('click', () => {
    if (!currentCardData) return;

    let savedCards = JSON.parse(localStorage.getItem('sel_cards') || '[]');
    savedCards.unshift(currentCardData); // Add to the front
    localStorage.setItem('sel_cards', JSON.stringify(savedCards));

    // Render gallery
    renderGallery();

    // Reset current state
    currentCardData = null;
    btnSaveGallery.setAttribute('disabled', 'true');
    textareaAffirmation.value = '';
    inputUserName.value = '';
    previewMessage.textContent = '"여기에 나만의 멋진 응원 한마디가 들어갑니다!"';
    previewAuthor.textContent = '나에게';
  });

  // Delete Card from Gallery
  window.deleteCard = function(id) {
    let savedCards = JSON.parse(localStorage.getItem('sel_cards') || '[]');
    savedCards = savedCards.filter(card => card.id !== id);
    localStorage.setItem('sel_cards', JSON.stringify(savedCards));
    renderGallery();
  };

  // Render Saved Cards
  function renderGallery() {
    const savedCards = JSON.parse(localStorage.getItem('sel_cards') || '[]');
    
    // Clear dynamic cards
    const cards = galleryGridElement.querySelectorAll('.gallery-card');
    cards.forEach(c => c.remove());

    if (savedCards.length === 0) {
      galleryEmptyText.style.display = 'block';
      return;
    }

    galleryEmptyText.style.display = 'none';

    savedCards.forEach(card => {
      const cardDiv = document.createElement('div');
      cardDiv.className = `gallery-card ${card.theme}`;
      cardDiv.innerHTML = `
        <button class="delete-btn" onclick="deleteCard(${card.id})" aria-label="삭제">✕</button>
        <p class="card-message">"${card.message}"</p>
        <div class="card-author">
          <span class="author-name">${card.name}가 나에게</span>
        </div>
      `;
      galleryGridElement.appendChild(cardDiv);
    });
  }

  // Initial gallery load
  renderGallery();
});
