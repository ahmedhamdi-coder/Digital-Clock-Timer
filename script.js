document.addEventListener('DOMContentLoaded', () => {

    
    const canvas = document.getElementById('particles-bg');
    const ctx = canvas.getContext('2d');
    let width, height, particles;

    function initCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        particles = [];
        

        const particleCount = Math.floor((width * height) / 15000);

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 1,
                speedX: Math.random() * 0.8 - 0.4,
                speedY: Math.random() * 0.8 - 0.4,

                color: Math.random() > 0.5 ? '#00ffff' : '#ff00ff'
            });
        }
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(p => {

            p.x += p.speedX;
            p.y += p.speedY;


            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;


            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
        });
        
        requestAnimationFrame(animateCanvas);
    }

    window.addEventListener('resize', initCanvas);
    initCanvas();
    animateCanvas();


    const modeClock = document.getElementById('mode-clock');
    const modeTimer = document.getElementById('mode-timer');
    const clockView = document.getElementById('clock-view');
    const timerView = document.getElementById('timer-view');

    modeClock.addEventListener('click', () => {
        modeClock.classList.add('active');
        modeTimer.classList.remove('active');
        clockView.classList.add('active');
        timerView.classList.remove('active');
    });

    modeTimer.addEventListener('click', () => {
        modeTimer.classList.add('active');
        modeClock.classList.remove('active');
        timerView.classList.add('active');
        clockView.classList.remove('active');
    });


    
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');
    const ampmEl = document.getElementById('ampm');
    const dateEl = document.getElementById('date-display');

    function updateClock() {
        const now = new Date();
        let h = now.getHours();
        let m = now.getMinutes();
        let s = now.getSeconds();
        
        const ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12;
        h = h ? h : 12; 


        hEl.textContent = h.toString().padStart(2, '0');
        mEl.textContent = m.toString().padStart(2, '0');
        sEl.textContent = s.toString().padStart(2, '0');
        ampmEl.textContent = ampm;


        const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
        dateEl.textContent = now.toLocaleDateString('en-US', options);
    }

    setInterval(updateClock, 1000);
    updateClock();


    const tHoursEl = document.getElementById('t-hours');
    const tMinEl = document.getElementById('t-minutes');
    const tSecEl = document.getElementById('t-seconds');
    const btnStart = document.getElementById('btn-start');
    const btnStop = document.getElementById('btn-stop');
    const btnReset = document.getElementById('btn-reset');
    const timerDisplay = document.querySelector('.timer-display');

    let timerInterval = null;
    let elapsedTime = 0; 
    let isRunning = false;



    function updateTimerDisplay() {
        const h = Math.floor(elapsedTime / 3600);
        const m = Math.floor((elapsedTime % 3600) / 60);
        const s = elapsedTime % 60;
        
        tHoursEl.textContent = h.toString().padStart(2, '0');
        tMinEl.textContent = m.toString().padStart(2, '0');
        tSecEl.textContent = s.toString().padStart(2, '0');
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        
        timerDisplay.classList.remove('blink');

        timerInterval = setInterval(() => {
            elapsedTime++;
            updateTimerDisplay();
        }, 1000);
    }

    function stopTimer() {
        if (!isRunning) return;
        clearInterval(timerInterval);
        isRunning = false;
    }

    function resetTimer() {
        stopTimer();
        elapsedTime = 0;
        updateTimerDisplay();
    }

    btnStart.addEventListener('click', startTimer);
    btnStop.addEventListener('click', stopTimer);
    btnReset.addEventListener('click', resetTimer);

    resetTimer();
});
