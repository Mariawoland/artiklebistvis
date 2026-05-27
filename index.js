        let wordsToAsk = [];
        let currentWordIndex = null;
        
        function initQuiz() {
            const learnedIds = JSON.parse(localStorage.getItem('learnedWords')) || [];
            
            wordsToAsk = allWords.filter(w => !learnedIds.includes(w.id));
            
            if (wordsToAsk.length > 0) {
                showNextWord();
            } else {
                showFinishScreen();
            }
        }

        function showNextWord() {
            currentWordIndex = Math.floor(Math.random() * wordsToAsk.length);
            document.getElementById('word-to-translate').innerText = wordsToAsk[currentWordIndex].de;
            document.getElementById('answer-input').value = '';
            document.getElementById('feedback').innerText = '...';
        }

        function checkAnswer() {
    const input = document.getElementById('answer-input');
    const feedback = document.getElementById('feedback');
    const userAnswer = input.value.trim().toLowerCase();
    
    // ვიღებთ მიმდინარე სიტყვის ობიექტს, რომ კოდი უფრო სუფთა იყოს
    const currentWordObject = wordsToAsk[currentWordIndex];
    const correctAnswer = currentWordObject.ka.toLowerCase();

    if (userAnswer === correctAnswer) {
        feedback.innerText = "სწორია! ✨";
        feedback.className = "success";
        
        saveProgress(currentWordObject.id);
        wordsToAsk.splice(currentWordIndex, 1);
        
        setTimeout(() => {
            if (wordsToAsk.length > 0) {
                showNextWord();
            } else {
                showFinishScreen();
            }
        }, 1000);
    } else {
        // აქ შევცვალეთ: ვიყენებთ currentWordObject-ს და ვაჩვენებთ სწორ პასუხს
        feedback.innerHTML = `არასწორია! ❌ <br> სწორი პასუხია: <b>${currentWordObject.ka}</b>`;
        feedback.className = "error";
        input.value = '';
        input.focus(); // სერვისისთვის: კურსორი ისევ ინპუტზე რჩება
    }
}

        function saveProgress(id) {
            let learned = JSON.parse(localStorage.getItem('learnedWords')) || [];
            if (!learned.includes(id)) {
                learned.push(id);
                localStorage.setItem('learnedWords', JSON.stringify(learned));
            }
        }

        function showFinishScreen() {
            document.getElementById('quiz-container').classList.add('hidden');
            document.getElementById('finish-msg').classList.remove('hidden');
        }

        function resetProgress() {
            localStorage.removeItem('learnedWords');
            window.location.reload();
        }

        // ენტერზე დაჭერა რომ მუშაობდეს
        document.getElementById('answer-input').addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                checkAnswer();
            }
        });

        window.checkAnswer = checkAnswer;
window.resetProgress = resetProgress;

        initQuiz();