document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('search-btn');
    const cityInput = document.getElementById('city-input');
    const cityDisplay = document.getElementById('city-display');
    const tempDisplay = document.getElementById('temp-display');
    const descDisplay = document.getElementById('desc-display');

    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const cityName = cityInput.value.trim();
            if (cityName === "") return;

            const apiKey = '4ff2792aaa725317027272e5352ca901';
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric&lang=ar`;

            descDisplay.innerHTML = "جاري جلب البيانات... 🔄";

            fetch(url)
                .then(response => response.json())
                .then(data => {
                    if (data.cod === 200) {
                        cityDisplay.innerHTML = data.name;
                        tempDisplay.innerHTML = Math.round(data.main.temp) + "°م";
                        descDisplay.innerHTML = data.weather[0].description + " 🌤️";
                    } else {
                        descDisplay.innerHTML = "عذراً، لم نجد هذه المدينة! ❌";
                    }
                })
                .catch(error => {
                    descDisplay.innerHTML = "حدث خطأ في الاتصال بالسيرفر! ⚠️";
                });
        });
    }
});
