document.addEventListener('DOMContentLoaded', function() {
    // إمساك عناصر شاشات العرض والأزرار
    const liveClock = document.getElementById('live-clock');
    const timerDisplay = document.getElementById('timer-display');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');

    // 1. الماتور الأول: تحديث الساعة الرقمية الحية كل ثانية واحدة تلقائياً
    setInterval(function() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const ampm = hours >= 12 ? 'م' : 'ص';
        
        hours = hours % 12;
        hours = hours ? hours : 12; // تحويل الساعة 0 إلى 12
        const hoursStr = String(hours).padStart(2, '0');

        if (liveClock) {
            liveClock.innerHTML = `${hoursStr}:${minutes}:${seconds} ${ampm}`;
        }
    }, 1000);

    // 2. الماتور الثاني: العداد التنازلي لمؤقت التركيز (25 دقيقة)
    let countdownInterval = null;
    let totalSecondsLeft = 25 * 60; // تحويل الدقائق لثوانٍ

    if (startBtn && stopBtn && timerDisplay) {
        startBtn.addEventListener('click', function() {
            // منع تسريع العداد في حال تم الضغط على زر ابدأ عدة مرات متتالية
            if (countdownInterval !== null) return;

            countdownInterval = setInterval(function() {
                if (totalSecondsLeft <= 0) {
                    clearInterval(countdownInterval);
                    countdownInterval = null;
                    timerDisplay.innerHTML = "تم الإنجاز! 🎉";
                    return;
                }

                totalSecondsLeft--;
                const mins = String(Math.floor(totalSecondsLeft / 60)).padStart(2, '0');
                const secs = String(totalSecondsLeft % 60).padStart(2, '0');
                timerDisplay.innerHTML = `${mins}:${secs}`;
            }, 1000);
        });

        // زر الإيقاف المؤقت للعداد
        stopBtn.addEventListener('click', function() {
            if (countdownInterval !== null) {
                clearInterval(countdownInterval);
                countdownInterval = null;
            }
        });
    }
});
