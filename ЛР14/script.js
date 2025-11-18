document.addEventListener('DOMContentLoaded', () => {
    // === 1. ЛОГИКА ЛАБОРАТОРНОЙ РАБОТЫ (DOM-манипуляции) ===

    // 1. Получение главного контейнера по ID
    const ctaContainer = document.getElementById('cta-container');

    // 2. Получение исходного заголовка для последующей замены
    const mainTitle = document.querySelector('h1');

    // 3. Создание нового элемента H3 для замены заголовка
    const newTitleElement = document.createElement('h3');
    newTitleElement.textContent = 'ВЫБЕРИ СВОЙ ПЛАН!';
    newTitleElement.id = 'title-replacement';
    
    // Замена главного заголовка H1 на H3
    if (mainTitle) {
        mainTitle.replaceWith(newTitleElement);
    }
    
    // 4. Изменение содержимого подзаголовка
    const subtitle = document.getElementById('subtitle');
    if (subtitle) {
        subtitle.textContent = 'Исследуем DOM-манипуляции и стилизацию в JavaScript!';
    }
    
    // 5. Создание и добавление нового элемента (для демонстрации createElement/prepend)
    const newInfoBlock = document.createElement('div');
    newInfoBlock.id = 'extra-info';
    newInfoBlock.textContent = 'Новый блок, добавленный динамически перед основным контентом.';
    ctaContainer.prepend(newInfoBlock);
    
    // 6. Получение всех кнопок по классу
    const allButtons = document.querySelectorAll('.cta-button');

    // === 2. ДИЗАЙН И СТИЛИЗАЦИЯ (Используя element.style) ===

    function applyStyles() {
        // A. Общие стили для BODY и контейнера
        document.body.style.fontFamily = 'Montserrat, Arial, sans-serif';
        document.body.style.backgroundColor = '#f4f4f4';
        document.body.style.margin = '0';
        document.body.style.padding = '50px 0';
        document.body.style.display = 'flex';
        document.body.style.justifyContent = 'center';
        document.body.style.minHeight = '100vh';

        // Стили для h3 (замененный заголовок)
        newTitleElement.style.color = '#333';
        newTitleElement.style.fontSize = '3em';
        newTitleElement.style.marginBottom = '15px';

        // Стили для подзаголовка
        if (subtitle) {
            subtitle.style.color = '#777';
            subtitle.style.fontSize = '1.1em';
            subtitle.style.marginBottom = '50px';
        }
        
        // Стили для нового информационного блока
        newInfoBlock.style.color = 'red';
        newInfoBlock.style.marginBottom = '20px';
        newInfoBlock.style.fontSize = '0.9em';

        // B. Стили для обертки опций (Flexbox для карточек)
        const optionsWrapper = document.getElementById('options-wrapper');
        optionsWrapper.style.display = 'flex';
        optionsWrapper.style.gap = '25px';
        optionsWrapper.style.marginTop = '40px';
        optionsWrapper.style.width = '900px'; // Фиксированная ширина для центрирования
        optionsWrapper.style.margin = '0 auto';

        // C. Стили для карточек
        const optionCards = document.querySelectorAll('.option-card');
        optionCards.forEach((card) => {
            card.style.flex = '1';
            card.style.padding = '50px 30px';
            card.style.borderRadius = '10px';
            card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            card.style.textAlign = 'center';
            card.style.transition = 'transform 0.3s ease';
            card.style.cursor = 'pointer';

            // Имитация hover эффекта с помощью JS-событий
            card.addEventListener('mouseover', () => {
                card.style.transform = 'translateY(-5px)';
            });
            card.addEventListener('mouseout', () => {
                card.style.transform = 'translateY(0)';
            });

            // Стили для белой карточки (Freelancer)
            if (card.id === 'freelancer-option') {
                card.style.backgroundColor = '#fff';
                card.querySelector('.option-main-text').style.color = '#5A5A5A';
            }

            // Стили для выделенной карточки (Studio) - фиолетовый фон из PNG-образца
            if (card.id === 'studio-option') {
                card.style.backgroundColor = '#6A1B9A'; // Фиолетовый
                card.style.color = '#fff';
                card.style.boxShadow = '0 10px 30px rgba(106, 27, 154, 0.4)'; // Более яркая тень

                // Стили для текста внутри фиолетовой карточки
                card.querySelectorAll('.option-title, .option-main-text, .option-description').forEach(el => {
                    el.style.color = 'white';
                });
            }
            
            // Внутренние стили текста карточки
            card.querySelector('.option-title').style.textTransform = 'uppercase';
            card.querySelector('.option-title').style.letterSpacing = '2px';
            card.querySelector('.option-title').style.fontSize = '0.9em';
            card.querySelector('.option-title').style.opacity = '0.8';

            card.querySelector('.option-main-text').style.fontSize = '2.8em';
            card.querySelector('.option-main-text').style.margin = '15px 0 25px 0';
        });

        // D. Стили для кнопок
        allButtons.forEach(button => {
            button.style.backgroundColor = '#FFC107'; // Желтый цвет
            button.style.color = '#333';
            button.style.border = 'none';
            button.style.padding = '15px 40px';
            button.style.fontSize = '1em';
            button.style.fontWeight = 'bold';
            button.style.textTransform = 'uppercase';
            button.style.borderRadius = '30px';
            button.style.cursor = 'pointer';
            button.style.letterSpacing = '1px';
            button.style.transition = 'background-color 0.3s ease';

            // Имитация hover эффекта с помощью JS-событий
            button.addEventListener('mouseover', () => {
                button.style.backgroundColor = '#FF9800'; // Темнее при наведении
            });
            button.addEventListener('mouseout', () => {
                button.style.backgroundColor = '#FFC107'; // Возврат
            });
        });
    }

    // Вызываем функцию стилизации после всех DOM-манипуляций
    applyStyles();

});