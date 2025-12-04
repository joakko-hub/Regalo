let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const slidesContainer = document.getElementById('slides');
        const dotsContainer = document.getElementById('dots');

        // Crear los puntos indicadores
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.onclick = () => goToSlide(index);
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        slides.forEach((slide, index) => {
            slide.addEventListener('click', () => {
                openLightbox(index);
            });
        });

        function updateSlider() {
            slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }

        function moveSlide(direction) {
            currentSlide += direction;
            
            if (currentSlide < 0) {
                currentSlide = slides.length - 1;
            } else if (currentSlide >= slides.length) {
                currentSlide = 0;
            }
            
            updateSlider();
        }

        function goToSlide(index) {
            currentSlide = index;
            updateSlider();
        }

        // Auto-avanzar cada 5 segundos
        setInterval(() => {
            moveSlide(1);
        }, 5000);

        // Soporte para deslizar con el mouse
        let startX = 0;
        let isDragging = false;

        slidesContainer.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isDragging = true;
        });

        slidesContainer.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });

        slidesContainer.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            const endX = e.clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                moveSlide(diff > 0 ? 1 : -1);
            }
            
            isDragging = false;
        });

        // Soporte táctil para móviles
        slidesContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        slidesContainer.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            
            if (Math.abs(diff) > 50) {
                moveSlide(diff > 0 ? 1 : -1);
            }
        });
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        let lightboxIndex = 0;

        function openLightbox(index) {
            lightboxIndex = index;
            const imgSrc = slides[index].querySelector('img').src;
            lightboxImg.src = imgSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function lightboxNav(direction) {
            lightboxIndex += direction;
            
            if (lightboxIndex < 0) {
                lightboxIndex = slides.length - 1;
            } else if (lightboxIndex >= slides.length) {
                lightboxIndex = 0;
            }
            
            const imgSrc = slides[lightboxIndex].querySelector('img').src;
            lightboxImg.src = imgSrc;
        }

        // Cerrar lightbox con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        // Cerrar lightbox al hacer click en el fondo oscuro
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        const letterModal = document.getElementById('letterModal');

        function openLetter() {
            letterModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLetter() {
            letterModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Cerrar carta con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && letterModal.classList.contains('active')) {
                closeLetter();
            }
        });

        // Cerrar carta al hacer click fuera del papel
        letterModal.addEventListener('click', (e) => {
            if (e.target === letterModal) {
                closeLetter();
            }
        });

        const musicModal = document.getElementById('musicModal');
        const audioPlayer = document.getElementById('audioPlayer');
        const vinyl = document.getElementById('vinyl');
        const playPauseIcon = document.getElementById('playPauseIcon');
        let isPlaying = false;

        function openMusic() {
            musicModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            // Intentar reproducir automáticamente
            audioPlayer.play().then(() => {
                vinyl.classList.add('spinning');
                playPauseIcon.textContent = '⏸';
                isPlaying = true;
            }).catch((error) => {
                console.log('No se pudo reproducir automáticamente:', error);
                // El usuario tendrá que dar click en play manualmente
            });
        }

        function closeMusic() {
            musicModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            audioPlayer.pause();
            vinyl.classList.remove('spinning');
            isPlaying = false;
            playPauseIcon.textContent = '▶';
        }

        function togglePlay() {
            if (isPlaying) {
                audioPlayer.pause();
                vinyl.classList.remove('spinning');
                playPauseIcon.textContent = '▶';
            } else {
                audioPlayer.play();
                vinyl.classList.add('spinning');
                playPauseIcon.textContent = '⏸';
            }
            isPlaying = !isPlaying;
        }

        // Cerrar reproductor con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && musicModal.classList.contains('active')) {
                closeMusic();
            }
        });

        // Cerrar al hacer click fuera
        musicModal.addEventListener('click', (e) => {
            if (e.target === musicModal) {
                closeMusic();
            }
        });