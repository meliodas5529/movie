document.addEventListener('DOMContentLoaded', function() {
            const searchBtn = document.getElementById('search-btn');
            const categories = document.querySelectorAll('.category');
            const detailBtns = document.querySelectorAll('.btn-details');
            const favoriteBtns = document.querySelectorAll('.btn-favorite');
            const notification = document.getElementById('notification');
            
            searchBtn.addEventListener('click', function() {
                const searchInput = document.querySelector('.search-box input');
                const query = searchInput.value.trim();
                
                if (query) {
                    showNotification(`Поиск фильма: "${query}"`);
                    console.log(`Выполняется поиск: ${query}`);
                } else {
                    showNotification('Введите название фильма для поиска');
                }
            });
            });
//модалка//
document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('search-btn');
    const categories = document.querySelectorAll('.category');
    const detailBtns = document.querySelectorAll('.btn-details');
    const favoriteBtns = document.querySelectorAll('.btn-favorite');
    const modal = document.getElementById('movie-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeModalBtn2 = document.querySelector('.btn-close-modal');
    
    // Элементы модального окна
    const modalPoster = document.getElementById('modal-poster');
    const modalTitle = document.getElementById('modal-title');
    const modalYear = document.getElementById('modal-year');
    const modalRating = document.getElementById('modal-rating');
    const modalDescription = document.getElementById('modal-description');
    
    // Поиск
    searchBtn.addEventListener('click', function() {
        const searchInput = document.querySelector('.search-box input');
        const query = searchInput.value.trim();
        
        if (query) {
            showNotification(`Поиск фильма: "${query}"`);
            console.log(`Выполняется поиск: ${query}`);
        } else {
            showNotification('Введите название фильма для поиска');
        }
    });
    
    // Категории
    categories.forEach(category => {
        category.addEventListener('click', function() {
            categories.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            showNotification(`Выбрана категория: "${this.textContent}"`);
        });
    });
    
    // Открытие модального окна
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const movieCard = this.closest('.movie-card');
            const poster = movieCard.querySelector('.movie-poster').src;
            const title = movieCard.querySelector('.movie-title').textContent;
            const year = movieCard.querySelector('.movie-year').textContent;
            const rating = movieCard.querySelector('.movie-rating').textContent;
            const description = movieCard.querySelector('.movie-description').textContent;
            
            // Заполняем модальное окно
            modalPoster.src = poster;
            modalTitle.textContent = title;
            modalYear.textContent = year;
            modalRating.textContent = rating;
            modalDescription.textContent = description;
            
            // Показываем модальное окно
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Блокируем прокрутку фона
        });
    });
    
    // Закрытие модального окна
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Возвращаем прокрутку
    }
    
    closeModalBtn.addEventListener('click', closeModal);
    closeModalBtn2.addEventListener('click', closeModal);
    
    // Закрытие по клику вне модального окна
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
    
    // Избранное
    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            const movie = this.getAttribute('data-movie');
            const isActive = this.classList.contains('active');
            
            if (isActive) {
                showNotification(`"${movie}" добавлен в избранное ❤️`);
            } else {
                showNotification(`"${movie}" удален из избранного`);
            }
        });
    });
    
    // Уведомления
    function showNotification(message) {
        let notification = document.getElementById('notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'notification';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(233, 150, 122, 0.95);
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                z-index: 1001;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 300px;
                box-shadow: 0 5px 15px rgba(139, 105, 85, 0.3);
            `;
            document.body.appendChild(notification);
        }
        
        notification.textContent = message;
        notification.style.transform = 'translateX(0)';
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
        }, 3000);
    }
});