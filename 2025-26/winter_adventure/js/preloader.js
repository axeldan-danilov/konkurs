/**
 * Универсальный предзагрузчик для веб-игр
 * Использование: GamePreloader.init(onGameStart);
 */
const GamePreloader = (function() {
    // Список URL для принудительной загрузки (можно пополнять)
    let assetsToLoad = [];
    let loadedCount = 0;
    let totalCount = 0;

    // 1. Создание экрана загрузки (вставляется в DOM автоматически)
    function createLoaderUI() {
        const loader = document.createElement('div');
        loader.id = 'game-preloader';
        loader.innerHTML = `
            <style>
                #game-preloader {
                    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                    background: #1a1a2e; color: #fff; display: flex; flex-direction: column;
                    justify-content: center; align-items: center; z-index: 9999;
                    font-family: Arial, sans-serif; transition: opacity 0.5s ease;
                }
                .loader-spinner {
                    width: 50px; height: 50px; border: 5px solid #f3f3f3;
                    border-top: 5px solid #4ecca3; border-radius: 50%;
                    animation: spin 1s linear infinite; margin-bottom: 20px;
                }
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                .loader-text { font-size: 18px; font-weight: bold; }
                .loader-progress { font-size: 14px; color: #aaa; margin-top: 10px; }
            </style>
            <div class="loader-spinner"></div>
            <div class="loader-text">Загрузка ресурсов игры...</div>
            <div class="loader-progress" id="preloader-progress">0%</div>
        `;
        document.body.appendChild(loader);
        return loader;
    }

    // 2. Добавление URL в список загрузки
    function addUrls(urls) {
        if (Array.isArray(urls)) {
            assetsToLoad = assetsToLoad.concat(urls.filter(url => !assetsToLoad.includes(url)));
        }
    }

    // 3. Автоматический поиск всех <img> на странице
    function scanDomForImages() {
        const images = document.querySelectorAll('img');
        const urls = [];
        images.forEach(img => {
            if (img.src) urls.push(img.src);
        });
        addUrls(urls);
    }

    // 4. Процесс загрузки
    function loadAssets(callback) {
        totalCount = assetsToLoad.length;
        if (totalCount === 0) {
            finishLoading(callback);
            return;
        }

        const progressText = document.getElementById('preloader-progress');

        assetsToLoad.forEach(url => {
            const img = new Image();
            // Важно: обрабатываем и onload, и onerror, чтобы предзагрузчик не "завис" при битой ссылке
            const onAssetLoaded = () => {
                loadedCount++;
                const percent = Math.round((loadedCount / totalCount) * 100);
                if (progressText) progressText.textContent = percent + '%';
                
                if (loadedCount === totalCount) {
                    finishLoading(callback);
                }
            };
            
            img.onload = onAssetLoaded;
            img.onerror = onAssetLoaded; // Игнорируем ошибки и идем дальше, чтобы игра не сломалась
            img.src = url; // Эта строка инициирует загрузку в кэш браузера
        });
    }

    // 5. Завершение и запуск игры
    function finishLoading(callback) {
        const loader = document.getElementById('game-preloader');
        if (loader) {
            loader.style.opacity = '0'; // Плавное исчезновение
            setTimeout(() => {
                loader.style.display = 'none';
                if (typeof callback === 'function') {
                    callback(); // Запускаем игру!
                }
            }, 500);
        } else if (typeof callback === 'function') {
            callback();
        }
    }

    // Публичный метод инициализации
    return {
        init: function(gameStartCallback, extraUrls = []) {
            // Ждем, пока DOM будет готов
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => start(extraUrls, gameStartCallback));
            } else {
                start(extraUrls, gameStartCallback);
            }
        }
    };

    function start(extraUrls, callback) {
        createLoaderUI();
        scanDomForImages();       // Находим все <img> в HTML
        addUrls(extraUrls);       // Добавляем те, что создаются через JS
        loadAssets(callback);     // Загружаем и показываем прогресс
    }
})();