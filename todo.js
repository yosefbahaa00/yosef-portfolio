document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // 1. استدعاء المهام المحفوظة من ذاكرة المتصفح فور فتح الصفحة، أو إبقاء القائمة فارغة
    let savedTasksArray = JSON.parse(localStorage.getItem('tasks')) || [];

    // دالة سحرية تقوم برسم المهام على الشاشة وحفظ التعديلات في الذاكرة
    function drawAllStoredTasks() {
        if (!taskList) return;
        taskList.innerHTML = ""; // تنظيف الشاشة بالكامل قبل إعادة الرسم
        
        savedTasksArray.forEach(function(taskTextString, taskIndex) {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${taskTextString}</span>
                <button class="delete-btn" data-index="${taskIndex}">❌ حذف</button>
            `;
            taskList.appendChild(li);
        });

        // حفظ التحديث الجديد في ذاكرة الجهاز الفعلية
        localStorage.setItem('tasks', JSON.stringify(savedTasksArray));
    }

    // تشغيل دالة الرسم فوراً أول ما الصفحة تفتح لقراءة البيانات القديمة
    drawAllStoredTasks();

    if (addTaskBtn && taskInput) {
        // 2. مراقبة زر الإضافة لإدخال المهمة الجديدة في المصفوفة والذاكرة
        addTaskBtn.addEventListener('click', function() {
            const taskValue = taskInput.value.trim();
            if (taskValue === "") return;

            savedTasksArray.push(taskValue); // إدخال النص داخل المصفوفة
            taskInput.value = ""; // تفريغ صندوق الكتابة للمهمة التالية
            drawAllStoredTasks(); // إعادة تحديث ورسم الشاشة بالبيانات الجديدة
        });
    }

    if (taskList) {
        // 3. مراقبة زر الحذف ومسح المهمة من الذاكرة والشاشة نهائياً عند الضغط عليه
        taskList.addEventListener('click', function(event) {
            if (event.target.classList.contains('delete-btn')) {
                const targetedIndex = event.target.getAttribute('data-index');
                savedTasksArray.splice(targetedIndex, 1); // مسح العنصر المحدد من المصفوفة
                drawAllStoredTasks(); // إعادة رسم الشاشة بعد الحذف
            }
        });
    }
});
