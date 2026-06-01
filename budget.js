document.addEventListener('DOMContentLoaded', function() {
    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', function() {
            const income = Number(document.getElementById('income-input').value) || 0;
            const expense = Number(document.getElementById('expense-input').value) || 0;
            const total = income - expense;
            const resultBox = document.getElementById('balance-result');
            resultBox.innerHTML = total + " ج.م";
            resultBox.style.color = total >= 0 ? "#0f766e" : "#b91c1c";
        });
    }
});
