document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('calc-display');
    const buttons = document.querySelectorAll('button');
    let currentInputString = "";

    if (display && buttons.length > 0) {
        // تشغيل مراقب الضغط على جميع الأزرار تلقائياً في نفس اللحظة
        buttons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                const buttonValue = btn.value;

                if (buttonValue === "C") {
                    // تفريغ شاشة الحساب ومسح المدخلات بالكامل
                    currentInputString = "";
                    display.value = "";
                } 
                else if (buttonValue === "=") {
                    // تنفيذ العملية الحسابية بأمان تام عند الضغط على يساوي
                    try {
                        if (currentInputString !== "") {
                            // استخدام دالة آمنة ومغلقة لحساب نص المعادلة الحسابية رياضياً
                            const mathResult = Function('"use strict";return (' + currentInputString + ')')();
                            currentInputString = String(mathResult);
                            display.value = currentInputString;
                        }
                    } catch (error) {
                        display.value = "خطأ ⚠️";
                        currentInputString = "";
                    }
                } 
                else {
                    // تجميع الأرقام والرموز وضغطها خلف بعضها في نص واحد متصل
                    currentInputString += buttonValue;
                    display.value = currentInputString;
                }
            });
        });
    }
});
