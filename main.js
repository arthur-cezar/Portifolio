function dark(){
    var whitemode = document.body
    whitemode.classList.toggle("whitemode")
}


document.addEventListener('DOMContentLoaded', () => {
    // 1. Obter o checkbox e o elemento body
    const checkbox = document.getElementById('checkbox');
    const body = document.getElementById('body'); // Certifique-se que o body tem id="body"

    // 2. Função para aplicar o tema e salvar no LocalStorage
    function applyTheme(isDarkMode) {
        if (isDarkMode) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    }

    // 3. Checar o LocalStorage ao carregar a página
    const savedTheme = localStorage.getItem('theme');
    
    // Se não houver tema salvo, verificar a preferência do sistema
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (savedTheme === null && prefersDark)) {
        // Aplica o modo escuro
        applyTheme(true);
        checkbox.checked = true; // Marca o checkbox
    } else {
        // Aplica o modo claro (padrão)
        applyTheme(false);
        checkbox.checked = false; // Desmarca o checkbox
    }

    // 4. Adicionar o Listener para a mudança do checkbox
    checkbox.addEventListener('change', function() {
        applyTheme(this.checked);
    });
});




const skillsData = {
    react: {
        name: "HTML",
        description: "HTML (HyperText Markup Language) é a linguagem usada para estruturar páginas da web, definindo elementos como textos, imagens e links. Embora não seja uma linguagem de programação, é fundamental para criar sites e serve como base para o uso de CSS e JavaScript."

    },
    nextjs: {
        name: "Style.css",
        description: "O **CSS (Cascading Style Sheets)** é a linguagem usada para definir o estilo e a aparência das páginas da web criadas com HTML. Com ela, é possível controlar cores, fontes, tamanhos, margens, espaçamentos e o layout geral do site. O CSS permite deixar as páginas mais bonitas e organizadas, separando o conteúdo (HTML) do design, o que facilita a manutenção e personalização do visual de um site."
    },
    javascript: {
        name: "JavaScript",
        description: "O **JavaScript** é uma linguagem de programação usada para tornar as páginas da web interativas e dinâmicas. Com ela, é possível criar animações, validar formulários, exibir mensagens, atualizar conteúdos sem recarregar a página e muito mais. Junto com o HTML e o CSS, o JavaScript é uma das principais tecnologias da web, sendo essencial para desenvolver sites modernos e aplicações interativas."
    },
    typescript: {
        name: "MySQL",
        description: "O **MySQL** é um sistema de gerenciamento de banco de dados relacional muito utilizado para armazenar, organizar e acessar informações de forma eficiente. Ele utiliza a linguagem **SQL (Structured Query Language)** para criar, consultar e manipular dados. Por ser rápido, seguro e de código aberto, o MySQL é amplamente usado em sites, sistemas e aplicações que precisam lidar com grandes volumes de informações, funcionando em conjunto com linguagens como PHP, Java e Python."
    }
};

// Get DOM elements
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalClose = document.getElementById('modalClose');
const skillCards = document.querySelectorAll('.skill-card');

// Open modal function
function openModal(skillKey) {
    const skill = skillsData[skillKey];
    if (skill) {
        modalTitle.textContent = skill.name;
        modalDescription.textContent = skill.description;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close modal function
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Add click event to skill cards
skillCards.forEach(card => {
    card.addEventListener('click', () => {
        const skillKey = card.getAttribute('data-skill');
        openModal(skillKey);
    });

    // Add keyboard support
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const skillKey = card.getAttribute('data-skill');
            openModal(skillKey);
        }
    });
});

// Close modal on close button click
modalClose.addEventListener('click', closeModal);

// Close modal on overlay click
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});







        // Configuração do carrossel
        const carousel = document.getElementById('carousel');
        const totalCards = 4;
        const radius = 450; // Distância dos cards do centro
        let rotationAngle = 0;
        const rotationSpeed = 0.3; // Velocidade de rotação

        // Posicionar os cards inicialmente
        const cards = document.querySelectorAll('.carousel-card');
        cards.forEach((card, index) => {
            const angle = (360 / totalCards) * index;
            card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
        });

        // Função de animação
        function animate() {
            rotationAngle += rotationSpeed;
            carousel.style.transform = `translateZ(-${radius}px) rotateY(${rotationAngle}deg)`;
            requestAnimationFrame(animate);
        }

        // Iniciar animação
        animate();

        // Opcional: Pausar ao passar o mouse
        let isPaused = false;
        let pausedAngle = rotationAngle;

        carousel.addEventListener('mouseenter', () => {
            isPaused = true;
            pausedAngle = rotationAngle;
        });

        carousel.addEventListener('mouseleave', () => {
            isPaused = false;
        });

        // Atualizar a função de animação para considerar a pausa
        function animate() {
            if (!isPaused) {
                rotationAngle += rotationSpeed;
            }
            carousel.style.transform = `translateZ(-${radius}px) rotateY(${rotationAngle}deg)`;
            requestAnimationFrame(animate);
        }

        // Iniciar animação
        animate();
   