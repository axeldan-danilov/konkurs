// Выбираем все точки кубика
        const dots = document.querySelectorAll('#dice .dot');
        const dots1 = document.querySelectorAll('#dice1 .dot');

        // Карта точек для отображения на каждой стороне кубика
        // Числа соответствуют индексам точек (dot1=0, dot2=1, ... dot9=8)
        const dicePatterns = {
            1: [4],               // только центральная точка
            2: [0,8],             // верхний левый и нижний правый углы
            3: [0,4,8],           // как 2 плюс центр
            4: [0,2,6,8],         // четыре угла
            5: [0,2,4,6,8],       // четыре угла плюс центр
            6: [0,2,3,5,6,8]      // две колонки по три точки
        };

        /**
         * Функция для обновления отображения кубика
         * @param {number} face - число от 1 до 6
         */
        function updateDiceFaceKOSTI(face,face1) {
            // Скрываем все точки
            dots.forEach(dot => dot.style.opacity = '0');
            // Показываем только точки, соответствующие стороне
            dicePatterns[face].forEach(index => {
                dots[index].style.opacity = '1';
            });
            dots1.forEach(dot => dot.style.opacity = '0');
            // Показываем только точки, соответствующие стороне
            dicePatterns[face1].forEach(index => {
                dots1[index].style.opacity = '1';
            });
        }

        function updateColorKOSTI(color){
            dice.style.backgroundColor = color;
            dice1.style.backgroundColor = color;
        }