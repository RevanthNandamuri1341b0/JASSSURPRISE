// ========================================
// SECTION 1: LANDING - TYPING ANIMATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    const line1 = document.getElementById('line1');
    const line2 = document.getElementById('line2');
    const line3 = document.getElementById('line3');
    const scrollHint = document.getElementById('scrollHint');
    const landingSection = document.getElementById('landing');

    // Typing animation sequence
    setTimeout(() => line1.classList.add('visible'), 500);
    setTimeout(() => line2.classList.add('visible'), 2000);
    setTimeout(() => line3.classList.add('visible'), 3500);
    setTimeout(() => scrollHint.classList.add('visible'), 5000);

    // Landing background warmth on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            landingSection.classList.add('scrolled');
        }
    });

    // ========================================
    // SECTION 2 & 3: SCROLL REVEAL ANIMATIONS
    // ========================================

    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    // Observe all story blocks, photos, and pause moments
    document.querySelectorAll('[data-scroll-reveal]').forEach(el => {
        revealObserver.observe(el);
    });

    document.querySelectorAll('[data-scroll-pause]').forEach(el => {
        revealObserver.observe(el);
    });

    // ========================================
    // SECTION 4: QUIET TRANSITION REVEAL
    // ========================================

    const transitionTexts = document.querySelectorAll('.transition-text');
    transitionTexts.forEach(text => {
        revealObserver.observe(text);
    });

    // ========================================
    // SECTION 5: GIFT UPLOAD
    // ========================================

    const giftUpload = document.getElementById('giftUpload');
    const uploadLabel = document.getElementById('uploadLabel');
    const cardFlipWrapper = document.getElementById('cardFlipWrapper');
    const cardFlipInner = document.getElementById('cardFlipInner');
    const uploadedImage = document.getElementById('uploadedImage');
    const flirtyTeaser = document.getElementById('flirtyTeaser');
    let cardFlipped = false;
    let riddleRevealed = false;

    giftUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            const reader = new FileReader();

            reader.onload = (event) => {
                uploadedImage.src = event.target.result;

                // Wait for image to load so the card sizes properly
                uploadedImage.onload = () => {
                    // Hide upload placeholder, show card
                    uploadLabel.style.display = 'none';
                    cardFlipWrapper.classList.add('visible');

                    // Show flirty teaser after a beat
                    setTimeout(() => {
                        flirtyTeaser.classList.add('visible');
                    }, 1200);
                };
            };

            reader.readAsDataURL(file);
        }
    });

    // Flip card on click
    cardFlipWrapper.addEventListener('click', () => {
        if (!cardFlipped) {
            cardFlipped = true;
            cardFlipInner.classList.add('flipped');

            // After flip animation completes, reveal the riddle word by word
            setTimeout(() => {
                if (!riddleRevealed) {
                    riddleRevealed = true;
                    revealRiddle();
                }
            }, 850);
        }
    });

    function revealRiddle() {
        const riddleText = "Think of a stone known for love and calm,\nPaired with a metal that never harms.\nSoft blush color meant to embrace.\nDangling gently in a cherished place.";
        const riddleContainerText = document.querySelector('.card-back .riddle-text');
        riddleContainerText.innerHTML = '';

        const lines = riddleText.split('\n');

        lines.forEach((line, lineIndex) => {
            const lineDiv = document.createElement('div');
            lineDiv.style.display = 'block';
            lineDiv.style.marginBottom = '0.5rem';

            const words = line.split(' ');
            words.forEach((word, wordIndex) => {
                const span = document.createElement('span');
                span.textContent = word;
                span.className = 'fade-word';

                lineDiv.appendChild(span);

                const delay = (lineIndex * 2500) + (wordIndex * 400);

                setTimeout(() => {
                    span.classList.add('revealed');
                }, delay);
            });

            riddleContainerText.appendChild(lineDiv);
        });
    }

    // ========================================
    // SECTION 6: MINI GAME LOGIC
    // ========================================

    let currentQuestionIndex = 0;
    const questions = [
        document.getElementById('q1'),
        document.getElementById('q2'),
        document.getElementById('q3'),
        document.getElementById('q4'),
        document.getElementById('q5'),
        document.getElementById('q6')
    ];

    // Randomized Feedback Arrays
    const correctFeedback = ["DAMN SWEETIE! PROUD OF YOU", "THATS MY SWEETIE PIE"];
    const wrongFeedback = ["ANTHE LE NENU ANTE ISTAM EE LEDU", "I THINK WE SHOULD RECONSIDER OUR CHOICES"];

    function getRandomFeedback(type) {
        const arr = type === 'correct' ? correctFeedback : wrongFeedback;
        return arr[Math.floor(Math.random() * arr.length)];
    }

    // Emoji Popper Function
    function popEmojis(emojiList) {
        const container = document.body;
        for (let i = 0; i < 20; i++) {
            const emoji = document.createElement('div');
            emoji.textContent = emojiList[Math.floor(Math.random() * emojiList.length)];
            emoji.className = 'floating-emoji';
            emoji.style.left = Math.random() * 100 + 'vw';
            emoji.style.top = Math.random() * 100 + 'vh';
            emoji.style.fontSize = (Math.random() * 2 + 1) + 'rem';
            emoji.style.animationDuration = (Math.random() * 1 + 1) + 's';
            container.appendChild(emoji);

            setTimeout(() => {
                emoji.remove();
            }, 2000);
        }
    }

    // QUESTION 1, 2, 3: Multiple Choice
    ['q1', 'q2', 'q3'].forEach(id => {
        setupMultipleChoice(id);
    });

    function setupMultipleChoice(questionId) {
        const questionCard = document.getElementById(questionId);
        const options = questionCard.querySelectorAll('.option-btn');
        const feedbackText = questionCard.querySelector('.feedback-text');

        options.forEach(option => {
            option.addEventListener('click', () => {
                if (option.classList.contains('selected')) return;

                options.forEach(opt => opt.style.pointerEvents = 'none');
                option.classList.add('selected');

                const isCorrect = option.hasAttribute('data-correct');
                feedbackText.textContent = isCorrect ? getRandomFeedback('correct') : getRandomFeedback('wrong');
                feedbackText.classList.add('visible');

                if (isCorrect) {
                    option.style.animation = 'gentleGlow 0.6s ease';
                    popEmojis(['❤️', '🎉', '🥰']);
                } else {
                    option.style.animation = 'gentleShake 0.4s ease';
                }

                setTimeout(() => nextQuestion(), 2500);
            });
        });
    }

    // QUESTION 4, 5, 6: Card/Tile Choice
    setupCardChoice('q4', (choice) => {
        if (choice === 'bike') {
            popEmojis(['🎉', '🥳', '🎈']);
            return "CORRECT ANSWER";
        } else {
            popEmojis(['👎', '😐']);
            return "SERIOUSLY 👎";
        }
    });

    setupCardChoice('q5', (choice) => {
        if (choice === 'you') {
            popEmojis(['😂', '🤣', '😹']);
            return "No Obviously Ankita";
        } else {
            popEmojis(['🔥', '🔥', '🔥']);
            return "OBVIOUSLY!!!!!!";
        }
    });

    setupCardChoice('q6', (choice) => {
        popEmojis(['😴', '😌', '🍕', '🎞️']);
        return "I can see you happily fed and entertained either way but Netflix and Biriyani with butt load of Extreme lazyness is HEAVEN.";
    });

    function setupCardChoice(questionId, feedbackCallback) {
        const questionCard = document.getElementById(questionId);
        const cards = questionCard.querySelectorAll('.choice-card');
        const revealText = questionCard.querySelector('.reveal-text');

        cards.forEach(card => {
            card.addEventListener('click', () => {
                if (card.classList.contains('selected')) return;

                cards.forEach(c => c.style.pointerEvents = 'none');
                card.classList.add('selected');

                const choice = card.getAttribute('data-choice');
                const message = feedbackCallback(choice);

                setTimeout(() => {
                    revealText.textContent = message;
                    revealText.classList.add('visible');
                }, 500);

                setTimeout(() => {
                    if (questionId === 'q6') {
                        showFinalMessage();
                    } else {
                        nextQuestion();
                    }
                }, 4000);
            });
        });
    }

    function nextQuestion() {
        questions[currentQuestionIndex].classList.remove('active');
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            questions[currentQuestionIndex].classList.add('active');
        }
    }

    // ========================================
    // SECTION 7: FINAL MESSAGE
    // ========================================

    function showFinalMessage() {
        const finalSection = document.getElementById('final');
        if (finalSection) {
            finalSection.scrollIntoView({ behavior: 'smooth' });

            setTimeout(() => {
                const l1 = document.getElementById('finalLine1');
                if (l1) l1.classList.add('visible');
            }, 1000);

            setTimeout(() => {
                const l2 = document.getElementById('finalLine2');
                if (l2) l2.classList.add('visible');
            }, 3000);

            setTimeout(() => {
                const l3 = document.getElementById('finalLine3');
                if (l3) l3.classList.add('visible');
            }, 5000);

            setTimeout(() => {
                const tag = document.getElementById('finalTagline');
                if (tag) tag.classList.add('visible');
            }, 7000);
        }
    }

    // ========================================
    // ANIMATIONS FOR BUTTONS
    // ========================================

    const style = document.createElement('style');
    style.textContent = `
        @keyframes gentleGlow {
            0%, 100% { box-shadow: 0 0 0 rgba(157, 140, 161, 0); }
            50% { box-shadow: 0 0 30px rgba(157, 140, 161, 0.6); }
        }
        
        @keyframes gentleShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);

    // ========================================
    // SECTION: MEMORIES (MOOD SWITCHER)
    // ========================================

    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.memory-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            contents.forEach(content => content.classList.remove('active'));

            const targetId = tab.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // ========================================
    // SECTION: DARK SECRET (FLASHLIGHT)
    // ========================================

    const darkSection = document.getElementById('dark-secret');
    const flashlightMask = document.querySelector('.flashlight-mask');

    if (darkSection && flashlightMask) {
        const updateFlashlight = (clientX, clientY) => {
            const rect = darkSection.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;

            flashlightMask.style.setProperty('--x', `${x}px`);
            flashlightMask.style.setProperty('--y', `${y}px`);
        };

        darkSection.addEventListener('mousemove', (e) => {
            updateFlashlight(e.clientX, e.clientY);
        });

        darkSection.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            updateFlashlight(touch.clientX, touch.clientY);
        }, { passive: false });
    }

    // ========================================
    // NAVIGATION BUBBLES
    // ========================================

    const navBubbles = document.querySelectorAll('.nav-bubble');

    navBubbles.forEach(bubble => {
        bubble.addEventListener('click', () => {
            const targetId = bubble.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);

            if (targetContent) {
                targetContent.scrollIntoView({ behavior: 'smooth' });

                bubble.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    bubble.style.transform = '';
                }, 200);
            }
        });
    });

    // ========================================
    // DYNAMIC BACKGROUND (DAY/NIGHT)
    // ========================================

    function checkTimeODay() {
        const hour = new Date().getHours();
        if (hour >= 6 && hour < 18) {
            document.body.classList.add('day-mode');
        } else {
            document.body.classList.remove('day-mode');
        }
    }

    checkTimeODay();

    // ========================================
    // SMOOTH SCROLL ENHANCEMENTS
    // ========================================

    let isScrollPaused = false;
    const pauseMoments = document.querySelectorAll('.pause-moment');

    const pauseObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isScrollPaused) {
                isScrollPaused = true;
                document.body.style.scrollBehavior = 'smooth';

                setTimeout(() => {
                    isScrollPaused = false;
                }, 2000);
            }
        });
    }, { threshold: 0.5 });

    pauseMoments.forEach(moment => {
        pauseObserver.observe(moment);
    });
});

// ========================================
// CUSTOMIZATION GUIDE
// ========================================

/*
TO EDIT TEXT:
1. Open index.html
2. Find the section you want to edit
3. Change text inside <p> tags
4. Text for questions is in .question-title and .option-btn elements

TO REPLACE PHOTOS:
1. Add your photos to the /assets folder
2. In index.html, find comments marked "REPLACE:"
3. Change src="assets/photo_X.jpg" to your actual photo filename
4. Keep the same naming pattern or update all references

TO EDIT GAME QUESTIONS:
1. Open index.html, find Section 6
2. Edit question text in <h2 class="question-title">
3. Edit answer options in <button class="option-btn">
4. To change feedback, edit script.js in the setupMultipleChoice() calls
5. Update the feedback object with your custom messages

TO ADJUST TIMING:
1. Open script.js
2. Find setTimeout() calls
3. Change the millisecond values (1000 = 1 second)
4. Landing animation: lines 14-17
5. Gift unlock: lines 83-92
6. Final message: lines 186-202

TO CHANGE COLORS:
1. Open style.css
2. Edit CSS variables in :root (lines 12-21)
3. Change gradient colors in section backgrounds
*/
