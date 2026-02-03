document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // 1. ОТПРАВКА ФОРМЫ (Для GitHub Pages)
    // ==========================================
    const form = document.getElementById('appForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); 

            let currentForm = this;
            let btn = currentForm.querySelector('.submit-btn');
            let originalText = btn.innerText;
            let formData = new FormData(currentForm);

            // Визуал загрузки
            btn.innerText = "Отправка...";
            btn.style.opacity = "0.7";
            btn.disabled = true;

            // ВАЖНО: Используем FormSubmit, чтобы работало на GitHub
            fetch("https://formsubmit.co/ajax/ArtHouse193669618@yandex.by", {
                method: "POST",
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success === "true" || data.success === true) {
                    btn.innerText = "✅ Отправлено!";
                    btn.style.backgroundColor = "#4CAF50"; 
                    btn.style.color = "white";
                    currentForm.reset();

                    setTimeout(() => {
                        btn.innerText = originalText;
                        btn.style.backgroundColor = ""; 
                        btn.style.color = "";
                        btn.style.opacity = "1";
                        btn.disabled = false;
                    }, 3000);
                } else {
                    alert('Ошибка отправки. Позвоните нам.');
                    btn.innerText = originalText;
                    btn.disabled = false;
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Ошибка соединения.');
                btn.innerText = originalText;
                btn.disabled = false;
            });
        });
    }

    // ==========================================
    // 2. КАЛЬКУЛЯТОР ЗАРАБОТКА
    // ==========================================
    const hoursSelect = document.getElementById('calc-hours');
    const daysSelect = document.getElementById('calc-days');
    const totalDisplay = document.getElementById('total-income');

    if (hoursSelect && daysSelect && totalDisplay) {
        function animateValue(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const current = Math.floor(progress * (end - start) + start);
                obj.innerText = current.toLocaleString('ru-RU');
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }

        function calculateIncome() {
            const dailyIncome = parseInt(hoursSelect.value);
            const daysPerMonth = parseInt(daysSelect.value);
            const targetIncome = dailyIncome * daysPerMonth;
            const currentIncome = parseInt(totalDisplay.innerText.replace(/\s/g, '')) || 0;
            animateValue(totalDisplay, currentIncome, targetIncome, 500);
        }

        hoursSelect.addEventListener('change', calculateIncome);
        daysSelect.addEventListener('change', calculateIncome);
        calculateIncome(); // Первый запуск
    }

    // ==========================================
    // 3. СЛАЙДЕР (SWIPER)
    // ==========================================
    if (document.querySelector('.mySwiper')) {
        const swiper = new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            navigation: {
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom",
            },
            breakpoints: {
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
            },
        });
    }

    // ==========================================
    // 4. МАСКА ДЛЯ ТЕЛЕФОНА (+375)
    // ==========================================
    const phoneInputs = document.querySelectorAll('input[name="phone"]');

    phoneInputs.forEach(input => {
        input.addEventListener('input', onPhoneInput);
        input.addEventListener('keydown', onPhoneKeyDown);
        input.addEventListener('paste', onPhonePaste);
    });

    function getInputNumbersValue(input) {
        return input.value.replace(/\D/g, '');
    }

    function onPhonePaste(e) {
        let input = e.target,
            inputNumbersValue = getInputNumbersValue(input);
        let pasted = e.clipboardData || window.clipboardData;
        if (pasted) {
            let pastedText = pasted.getData('Text');
            if (/\D/g.test(pastedText)) {
                input.value = inputNumbersValue;
                return;
            }
        }
    }

    function onPhoneInput(e) {
        let input = e.target,
            inputNumbersValue = getInputNumbersValue(input),
            selectionStart = input.selectionStart,
            formattedInputValue = "";

        if (!inputNumbersValue) {
            return input.value = "";
        }

        if (input.value.length != selectionStart) {
            if (e.data && /\D/g.test(e.data)) {
                input.value = inputNumbersValue;
            }
            return;
        }

        formattedInputValue = input.value = "+375";
        
        if (inputNumbersValue.length > 3) {
            formattedInputValue += " (" + inputNumbersValue.substring(3, 5);
        }
        if (inputNumbersValue.length > 5) {
            formattedInputValue += ") " + inputNumbersValue.substring(5, 8);
        }
        if (inputNumbersValue.length > 8) {
            formattedInputValue += "-" + inputNumbersValue.substring(8, 10);
        }
        if (inputNumbersValue.length > 10) {
            formattedInputValue += "-" + inputNumbersValue.substring(10, 12);
        }
        
        input.value = formattedInputValue;
    }

    function onPhoneKeyDown(e) {
        let inputValue = e.target.value.replace(/\D/g, '');
        if (e.keyCode == 8 && inputValue.length <= 3) {
            e.target.value = "";
        }
    }

});