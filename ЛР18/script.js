document.getElementById('feedbackForm').addEventListener('submit', function(event) {
    // Отменяем стандартную отправку формы
    event.preventDefault();
    
    // Выполняем все валидации перед отправкой
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone(document.getElementById('phone').value);
    const isMessageValid = validateMessage();
    
    // Валидация даты рождения (только проверка на заполнение, так как type="date" уже ограничивает ввод календарем)
    const birthDateInput = document.getElementById('birthDate');
    const birthDateError = document.getElementById('birthDateError');
    let isBirthDateValid = true;
    if (!birthDateInput.value) {
        birthDateError.textContent = 'Поле "Дата рождения" обязательно для заполнения.';
        isBirthDateValid = false;
    } else {
        birthDateError.textContent = '';
    }

    // Если все поля валидны
    if (isFullNameValid && isEmailValid && isPhoneValid && isBirthDateValid && isMessageValid) {
        alert('Форма успешно отправлена (имитация).');
        // Здесь можно добавить код для реальной отправки данных (например, через Fetch API)
        // this.submit(); // Или this.reset();
    } else {
        alert('Пожалуйста, исправьте ошибки в форме.');
    }
});

// 1. Валидация "Имя Фамилия"
function validateFullName() {
    const input = document.getElementById('fullName');
    const value = input.value;
    const error = document.getElementById('fullNameError');
    
    // Регулярное выражение: ^[A-Z]{3,30}\s[A-Z]{3,30}$
    // ^[A-Z]{3,30} - первое слово из латинских заглавных букв, 3-30 символов
    // \s - один пробел
    // [A-Z]{3,30}$ - второе слово из латинских заглавных букв, 3-30 символов, до конца строки
    const pattern = /^[A-Z]{3,30}\s[A-Z]{3,30}$/;

    if (!value) {
        error.textContent = 'Поле обязательно для заполнения.';
        return false;
    }
    
    if (!pattern.test(value)) {
        error.textContent = 'Введите Имя и Фамилию латинскими буквами. Только 2 слова, разделенных одним пробелом. Длина каждого слова от 3 до 30 символов. Символы приведены к верхнему регистру.';
        return false;
    }
    
    error.textContent = '';
    return true;
}

// 2. Валидация E-mail
function validateEmail() {
    const input = document.getElementById('email');
    const value = input.value;
    const error = document.getElementById('emailError');

    // Регулярное выражение для корректного email (пример)
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!value) {
        error.textContent = 'Поле обязательно для заполнения.';
        return false;
    }

    if (!emailPattern.test(value)) {
        error.textContent = 'Пожалуйста, введите корректный E-mail (например, user@example.com).';
        return false;
    }
    
    error.textContent = '';
    return true;
}

// 3. Валидация и маска "Номер телефона" (Белорусский номер)
function applyPhoneMask(input) {
    let value = input.value.replace(/\D/g, ''); // Удаляем все нецифровые символы

    // Маска: +375 (XX) XXX-XX-XX
    let formattedValue = '';
    if (value.length > 0) {
        formattedValue += '+';
    }
    if (value.length > 0) {
        formattedValue += value.substring(0, 3); // +375
    }
    if (value.length > 3) {
        formattedValue += ' (' + value.substring(3, 5); // +375 (XX
    }
    if (value.length > 5) {
        formattedValue += ') ' + value.substring(5, 8); // +375 (XX) XXX
    }
    if (value.length > 8) {
        formattedValue += '-' + value.substring(8, 10); // +375 (XX) XXX-XX
    }
    if (value.length > 10) {
        formattedValue += '-' + value.substring(10, 12); // +375 (XX) XXX-XX-XX
    }

    input.value = formattedValue;
    // Ограничиваем ввод 12 цифрами (для +375XXXXXXXXX)
    if (value.length > 12) {
        input.value = input.value.substring(0, input.value.length - 1);
    }
    
    validatePhone(input.value); // Вызываем валидацию при вводе
}

function validatePhone(value) {
    const error = document.getElementById('phoneError');

    // Регулярное выражение для белорусского номера (формат: +375 (XX) XXX-XX-XX)
    // ^\+375\s\(\d{2}\)\s\d{3}-\d{2}-\d{2}$
    const phonePattern = /^\+375 \(\d{2}\) \d{3}-\d{2}-\d{2}$/;
    
    // Проверяем, что номер соответствует формату (после применения маски)
    if (!value) {
        error.textContent = 'Поле обязательно для заполнения.';
        return false;
    }
    
    if (!phonePattern.test(value)) {
        error.textContent = 'Номер телефона должен соответствовать формату: +375 (XX) XXX-XX-XX.';
        return false;
    }
    
    error.textContent = '';
    return true;
}

// 5. Валидация "Сообщение"
function validateMessage() {
    const input = document.getElementById('message');
    const value = input.value;
    const error = document.getElementById('messageError');
    const minLength = 10;
    const maxLength = 300;
    
    if (!value) {
        error.textContent = 'Поле обязательно для заполнения.';
        return false;
    }
    
    if (value.length < minLength) {
        error.textContent = `Сообщение должно содержать не менее ${minLength} символов. (Текущая длина: ${value.length})`;
        return false;
    }
    
    if (value.length > maxLength) {
        error.textContent = `Сообщение должно содержать не более ${maxLength} символов. (Текущая длина: ${value.length})`;
        return false;
    }
    
    error.textContent = '';
    return true;
}

// Применяем маску при загрузке страницы, если в поле уже есть данные (например, после ошибки сервера)
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    if (phoneInput.value) {
        applyPhoneMask(phoneInput);
    }
});