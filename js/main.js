document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const syncThemeToggle = () => {
            const isDark = document.documentElement.dataset.theme === 'dark';
            const nextThemeLabel = isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro';
            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.title = nextThemeLabel;
        };

        themeToggle.addEventListener('click', () => {
            const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            document.documentElement.dataset.theme = nextTheme;
            syncThemeToggle();
            try {
                localStorage.setItem('brubis-theme', nextTheme);
            } catch (error) {
                console.warn('Nao foi possivel salvar a preferencia de tema.', error);
            }
        });

        syncThemeToggle();
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        const closeMobileMenu = () => {
            mobileMenu.classList.add('d-none');
            mobileMenu.classList.remove('d-flex');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.setAttribute('aria-label', 'Abrir menu');
        };

        mobileMenuBtn.setAttribute('aria-controls', 'mobile-menu');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');

        mobileMenuBtn.addEventListener('click', () => {
            const willOpen = mobileMenu.classList.contains('d-none');
            mobileMenu.classList.toggle('d-none');
            mobileMenu.classList.toggle('d-flex', willOpen);
            mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
            mobileMenuBtn.setAttribute('aria-label', willOpen ? 'Fechar menu' : 'Abrir menu');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeMobileMenu();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                closeMobileMenu();
            }
        });
    }

    const reveals = document.querySelectorAll('.reveal');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
        reveals.forEach(element => element.classList.add('active'));
    } else {
        const revealOnScroll = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealOnScroll.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

        reveals.forEach(element => revealOnScroll.observe(element));
    }

    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    let feedbackTimer;

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', event => {
            event.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const telefoneCliente = document.getElementById('whatsapp').value.trim();
            const mensagemCliente = document.getElementById('mensagem').value.trim();
            const telefoneDestino = "5518997720934";

            const mensagem = [
                "Olá! Vim pelo site da Brubis Decor.",
                "",
                `Nome: ${nome}`,
                `WhatsApp: ${telefoneCliente}`,
                `Mensagem: ${mensagemCliente}`
            ].join("\n");

            const whatsappUrl = `https://wa.me/${telefoneDestino}?text=${encodeURIComponent(mensagem)}`;

            formFeedback.classList.remove('d-none');
            formFeedback.textContent = "Abrindo o WhatsApp para enviar sua mensagem...";
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
            contactForm.reset();

            window.clearTimeout(feedbackTimer);
            feedbackTimer = window.setTimeout(() => {
                formFeedback.classList.add('d-none');
            }, 6000);
        });
    }

    const albumTrack = document.getElementById('album-track');
    const albumDialog = document.getElementById('album-dialog');

    if (albumTrack && albumDialog) {
        const albums = [
            { title: 'Fazendinha', photos: ['fazendinha1.jpeg', 'fazendinha2.jpeg', 'fazendinha3.jpeg', 'fazendinhahall1.jpeg', 'fazendinhahall2.jpeg'] },
            { title: 'Jardim Encantado', photos: ['jardim1.jpeg', 'jardim2.jpeg', 'jardim3.jpeg', 'jardim4.jpeg', 'jardim5.jpeg', 'jardim6.jpeg'] },
            { title: 'Dino Baby', photos: ['dinobaby1.jpeg', 'dinobaby2.jpeg', 'dinobaby3.jpeg'] },
            { title: 'Batizado de Menino', photos: ['batizadomenino.jpeg', 'batizadomenino1.jpeg', 'batizadomenino2.jpeg', 'batizado3.jpeg', 'batizado4.jpeg', 'batizado5.jpeg'] },
            { title: 'Festa das Flores', photos: [
                'flores1.jpeg',
                'flores2.jpeg',
                'flores3.jpeg',
                'WhatsApp Image 2026-12-15 at 16.53.35.jpeg',
                'WhatsApp Image 2026-12-15 at 16.53.36.jpeg',
                'WhatsApp Image 2026-12-15 at 16.53.36 (1).jpeg',
                'WhatsApp Image 2026-12-15 at 16.53.36 (2).jpeg',
                'WhatsApp Image 2026-12-15 at 16.54.04.jpeg',
                'WhatsApp Image 2026-12-15 at 16.54.04 (1).jpeg',
                'WhatsApp Image 2026-12-15 at 16.54.05.jpeg',
                'WhatsApp Image 2026-12-15 at 16.54.05 (1).jpeg',
                'WhatsApp Image 2026-12-15 at 16.54.05 (2).jpeg'
            ] },
            { title: 'Festa de Menino', photos: ['menino1.jpeg', 'menino2.jpeg', 'menino3.jpeg'] },
            { title: 'Minnie', photos: ['minnie1.jpeg', 'minnie2.jpeg', 'minnie3.jpeg', 'minnie4.jpeg', 'minnie5.jpeg', 'minniehall1.jpeg', 'minniehall2.jpeg', 'minniehall3.jpeg'] },
            { title: 'Batizado Menina', photos: ['nsasra1.jpeg', 'nsasra2.jpeg', 'nsasra3.jpeg', 'nsasra4.jpeg', 'nsasra5.jpeg', 'jardimminimalista1.jpeg'] },
            { title: 'Ursinho', photos: ['ursinho1.jpeg', 'ursinho2.jpeg', 'ursinho3.jpeg', 'ursinho4.jpeg', 'ursinho5.jpeg', 'ursinho6.jpeg', 'ursinho7.jpeg', 'ursinhohall1.jpeg', 'ursinhohall2.jpeg', 'ursinhohall3.jpeg'] }
        ];
        const dialogTitle = document.getElementById('album-dialog-title');
        const photoGrid = document.getElementById('album-photo-grid');
        const imageViewer = document.getElementById('album-image-viewer');
        const fullImage = document.getElementById('album-image-full');
        const imagePosition = document.getElementById('album-image-position');
        const previousPhotoButton = document.getElementById('album-image-previous');
        const nextPhotoButton = document.getElementById('album-image-next');
        const previousButton = document.getElementById('album-previous');
        const nextButton = document.getElementById('album-next');
        const closeButton = albumDialog.querySelector('[data-close-album]');
        const returnToAlbumButton = albumDialog.querySelector('[data-return-album]');
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let activeAlbum;
        let activePhotoIndex = 0;
        let activePhotoTrigger;

        const imagePath = filename => `imgs/${encodeURIComponent(filename)}`;

        const showPhoto = (index, focusBackButton = false) => {
            if (!activeAlbum || index < 0 || index >= activeAlbum.photos.length) {
                return;
            }

            activePhotoIndex = index;
            fullImage.src = imagePath(activeAlbum.photos[index]);
            fullImage.alt = `${activeAlbum.title}, foto ${index + 1}`;
            imagePosition.textContent = `${index + 1} / ${activeAlbum.photos.length}`;
            previousPhotoButton.disabled = index === 0;
            nextPhotoButton.disabled = index === activeAlbum.photos.length - 1;
            photoGrid.hidden = true;
            imageViewer.hidden = false;
            if (focusBackButton) {
                returnToAlbumButton.focus();
            }
        };

        const returnToAlbum = () => {
            imageViewer.hidden = true;
            photoGrid.hidden = false;
            if (activePhotoTrigger) {
                activePhotoTrigger.focus();
            }
        };

        const updateCarouselControls = () => {
            const maxScroll = albumTrack.scrollWidth - albumTrack.clientWidth;
            previousButton.disabled = albumTrack.scrollLeft <= 1;
            nextButton.disabled = albumTrack.scrollLeft >= maxScroll - 1;
        };

        const openAlbum = album => {
            activeAlbum = album;
            activePhotoTrigger = null;
            dialogTitle.textContent = album.title;
            photoGrid.replaceChildren();
            photoGrid.hidden = false;
            imageViewer.hidden = true;

            album.photos.forEach((filename, index) => {
                const figure = document.createElement('figure');
                const imageButton = document.createElement('button');
                const image = document.createElement('img');
                const caption = document.createElement('figcaption');

                figure.className = 'album-photo';
                imageButton.className = 'album-photo-open';
                imageButton.type = 'button';
                imageButton.setAttribute('aria-label', `Visualizar ${album.title}, foto ${index + 1}`);
                image.src = imagePath(filename);
                image.alt = `${album.title}, foto ${index + 1}`;
                image.loading = 'lazy';
                image.decoding = 'async';
                caption.textContent = `${index + 1} / ${album.photos.length}`;
                imageButton.append(image);
                imageButton.addEventListener('click', () => {
                    activePhotoTrigger = imageButton;
                    showPhoto(index, true);
                });
                figure.append(imageButton, caption);
                photoGrid.append(figure);
            });

            albumDialog.showModal();
        };

        albums.forEach((album, index) => {
            const card = document.createElement('button');
            const cover = document.createElement('span');
            const image = document.createElement('img');
            const details = document.createElement('span');
            const title = document.createElement('span');
            const footer = document.createElement('span');
            const count = document.createElement('span');
            const action = document.createElement('span');

            card.type = 'button';
            card.className = 'album-card';
            card.setAttribute('aria-haspopup', 'dialog');
            card.setAttribute('aria-controls', 'album-dialog');
            card.setAttribute('aria-label', `Abrir álbum ${album.title}, ${album.photos.length} fotos`);
            cover.className = 'album-card-cover';
            image.src = imagePath(album.photos[0]);
            image.alt = '';
            image.loading = index < 3 ? 'eager' : 'lazy';
            image.decoding = 'async';
            details.className = 'album-card-details';
            title.className = 'album-card-title font-serif-elegant';
            title.textContent = album.title;
            footer.className = 'album-card-footer';
            count.className = 'album-photo-count';
            count.textContent = `${album.photos.length} ${album.photos.length === 1 ? 'foto' : 'fotos'}`;
            action.className = 'album-card-action';
            action.textContent = 'Abrir álbum';

            cover.append(image);
            footer.append(count, action);
            details.append(title, footer);
            card.append(cover, details);
            card.addEventListener('click', () => openAlbum(album));
            albumTrack.append(card);
        });

        previousButton.addEventListener('click', () => {
            const card = albumTrack.querySelector('.album-card');
            const gap = parseFloat(getComputedStyle(albumTrack).columnGap) || 0;
            const distance = card.getBoundingClientRect().width + gap;
            albumTrack.scrollBy({ left: -distance, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });

        nextButton.addEventListener('click', () => {
            const card = albumTrack.querySelector('.album-card');
            const gap = parseFloat(getComputedStyle(albumTrack).columnGap) || 0;
            const distance = card.getBoundingClientRect().width + gap;
            albumTrack.scrollBy({ left: distance, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });

        albumTrack.addEventListener('scroll', updateCarouselControls, { passive: true });
        window.addEventListener('resize', updateCarouselControls);
        closeButton.addEventListener('click', () => albumDialog.close());
        albumDialog.addEventListener('click', event => {
            if (event.target === albumDialog) {
                albumDialog.close();
            }
        });
        albumDialog.addEventListener('cancel', event => {
            if (!imageViewer.hidden) {
                event.preventDefault();
                returnToAlbum();
            }
        });
        albumDialog.addEventListener('keydown', event => {
            if (imageViewer.hidden) {
                return;
            }

            if (event.key === 'Escape') {
                event.preventDefault();
                returnToAlbum();
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                showPhoto(activePhotoIndex - 1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                showPhoto(activePhotoIndex + 1);
            }
        });
        previousPhotoButton.addEventListener('click', () => showPhoto(activePhotoIndex - 1));
        nextPhotoButton.addEventListener('click', () => showPhoto(activePhotoIndex + 1));
        returnToAlbumButton.addEventListener('click', returnToAlbum);
        updateCarouselControls();
    }
});
document.addEventListener("DOMContentLoaded", function() {
    // CONFIGURAÇÃO: Coloque seu número com código do país (55) + DDD + Número (apenas números)
    const telefone = "5518997720934";
    
    document.querySelectorAll("[data-whatsapp-link]").forEach(link => {
        const mensagem = link.dataset.whatsappMessage || "Olá! Vim pelo site e gostaria de mais informações.";
        const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
        link.setAttribute("href", url);
    });
  });
