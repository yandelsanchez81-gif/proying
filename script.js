// Sistema de traducción
const translations = {
    es: {
        // Header
        site_name: "RentaPanamá",
        site_subtitle: "Alquiler de autos para turistas",
        language: "Idioma",
        currency: "Moneda",
        login: "Iniciar Sesión",
        register_user: "Registrarse",
        
        // Estados de usuario
        user_welcome: "Bienvenido",
        logout: "Cerrar Sesión",
        
        // Ayuda
        help_title: "¿Necesitas ayuda?",
        help_chat: "Chat en Vivo",
        help_phone: "Por teléfono",
        help_email: "E-mail",
        help_chat_desc: "La forma más rápida de contactar con un experto.",
        help_phone_desc: "Nuestros agentes pueden ayudarte a reservar o responder a tus preguntas.",
        help_email_desc: "Si quedan menos de 48 horas para la hora de recogida, será más rápido y fácil que nos contactes por el chat o por teléfono.",
        open_chat: "Abrir chat",
        send_email: "Enviar email",
        
        // Empresas
        popular_companies: "Empresas populares de alquiler de coches",
        companies_description: "Compara precios y los mejores puntos de alquiler de coches en Panamá",
        tocumen_airport: "Aeropuerto internacional de Tocumen",
        enrique_malek_airport: "Aeropuerto internacional Enrique Malek",
        
        // Búsqueda
        find_perfect_car: "Encuentra el auto perfecto para tu viaje",
        search_description: "Compara precios entre múltiples compañías de renta en Panamá",
        pickup_location: "Lugar de recogida",
        pickup_date: "Fecha de recogida",
        return_date: "Fecha de devolución",
        car_type: "Tipo de auto",
        all_types: "Todos los tipos",
        family: "Familiar",
        travel: "Para Viajes",
        luxury: "Lujo",
        search_cars: "Buscar Autos Disponibles",
        
        // Resultados
        search_results: "Resultados de búsqueda",
        sort_by: "Ordenar por:",
        relevance: "Relevancia",
        price_low_high: "Precio (menor a mayor)",
        price_high_low: "Precio (mayor a menor)",
        rating: "Calificación",
        filters: "Filtros",
        company: "Compañía",
        all: "Todas",
        transmission: "Transmisión",
        apply_filters: "Aplicar Filtros",
        clear_filters: "Limpiar Filtros",
        no_results: "No se encontraron resultados",
        adjust_filters: "Intenta ajustar tus filtros o criterios de búsqueda",
        
        // Pie de página
        footer_description: "Marketplace líder para alquiler de autos en Panamá. Conectamos turistas internacionales con las mejores compañías locales.",
        quick_links: "Enlaces Rápidos",
        search_cars: "Buscar Autos",
        help: "Ayuda",
        terms: "Términos",
        contact: "Contacto",
        business_hours: "Horario de Atención",
        support_hours: "Soporte 24/7",
        system_name: "Sistema de Reservas de Autos para Extranjeros",
        all_rights_reserved: "Todos los derechos reservados."
    }
};

// Datos reales de autos
const familyCarsData = {
    hertz: {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Hertz_logo.svg/320px-Hertz_logo.svg.png",
        cars: [
            {
                id: 1,
                name: "Nissan Versa 2024",
                image: "https://images.unsplash.com/photo-1601832215775-4f3a35ae5e28?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                description: "Económico y espacioso para la familia",
                seats: 5,
                luggage: "1 grande + 1 pequeña",
                transmission: "Automático",
                mileage: "Kilometraje limitado: 200 km/día",
                features: ["Aire acondicionado", "Bluetooth", "Cámara de reversa"],
                price: 45,
                rating: 4.5,
                airport: ["tocumen", "enrique_malek"]
            }
        ]
    },
    avis: {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Avis_logo_2016.svg/320px-Avis_logo_2016.svg.png",
        cars: [
            {
                id: 2,
                name: "Chevrolet Spark 2023",
                image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                description: "Compacto y económico para ciudad",
                seats: 4,
                luggage: "1 grande",
                transmission: "Manual",
                mileage: "Kilometraje limitado: 150 km/día",
                features: ["Aire acondicionado", "Radio Bluetooth"],
                price: 35,
                rating: 4.2,
                airport: ["tocumen"]
            }
        ]
    },
    budget: {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Budget_Rent_a_Car_logo.svg/320px-Budget_Rent_a_Car_logo.svg.png",
        cars: [
            {
                id: 3,
                name: "Kia Rio 2024",
                image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                description: "Eficiente y cómodo para la familia",
                seats: 5,
                luggage: "2 grandes",
                transmission: "Automático",
                mileage: "Kilometraje limitado: 200 km/día",
                features: ["Aire acondicionado", "Pantalla táctil", "Control crucero"],
                price: 42,
                rating: 4.4,
                airport: ["tocumen", "enrique_malek"]
            }
        ]
    }
};

const travelCarsData = {
    hertz: {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Hertz_logo.svg/320px-Hertz_logo.svg.png",
        cars: [
            {
                id: 4,
                name: "Toyota RAV4 2024",
                image: "https://images.unsplash.com/photo-1566470469039-6d61c6c8d0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                description: "SUV confiable para largos viajes",
                seats: 5,
                luggage: "3 grandes + 2 pequeñas",
                transmission: "Automático",
                mileage: "Kilometraje ilimitado",
                features: ["AWD", "Cámara 360°", "Control crucero adaptativo"],
                price: 75,
                rating: 4.8,
                airport: ["tocumen"]
            }
        ]
    },
    avis: {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Avis_logo_2016.svg/320px-Avis_logo_2016.svg.png",
        cars: [
            {
                id: 5,
                name: "Mazda CX-5 2023",
                image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                description: "Confort y elegancia en carretera",
                seats: 5,
                luggage: "2 grandes + 3 pequeñas",
                transmission: "Automático",
                mileage: "Kilometraje ilimitado",
                features: ["Pantalla táctil", "Asientos de cuero", "Sistema de sonido premium"],
                price: 70,
                rating: 4.7,
                airport: ["tocumen", "enrique_malek"]
            }
        ]
    },
    enterprise: {
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Enterprise_Rent-A-Car_logo.svg/320px-Enterprise_Rent-A-Car_logo.svg.png",
        cars: [
            {
                id: 6,
                name: "Honda CR-V 2024",
                image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                description: "Espacio y eficiencia para viajes",
                seats: 5,
                luggage: "3 grandes + 1 pequeña",
                transmission: "Automático",
                mileage: "Kilometraje ilimitado",
                features: ["Sistema Honda Sensing", "Apple CarPlay", "Android Auto"],
                price: 68,
                rating: 4.6,
                airport: ["tocumen"]
            }
        ]
    }
};

// Variables globales
let currentLanguage = 'es';
let currentUser = null;
let filteredCars = [];
let userRole = null;

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    console.log("Inicializando sistema...");
    
    // Configurar event listeners
    setupEventListeners();
    
    // Configurar fechas por defecto
    setupDefaultDates();
    
    // Cargar resultados iniciales
    loadInitialCars();
    
    // Verificar si hay usuario en localStorage
    checkSavedUser();
    
    // Asegurar que el CSS esté cargado
    document.body.style.visibility = 'visible';
});

// Configurar event listeners
function setupEventListeners() {
    console.log("Configurando event listeners...");
    
    // Botón de ayuda flotante
    const helpBtn = document.getElementById('helpBtn');
    if (helpBtn) {
        helpBtn.addEventListener('click', toggleHelpPanel);
    }
    
    // Cerrar panel de ayuda
    const closeHelpBtn = document.querySelector('.close-help');
    if (closeHelpBtn) {
        closeHelpBtn.addEventListener('click', toggleHelpPanel);
    }
    
    // Chat
    const openChatBtn = document.getElementById('openChatBtn');
    if (openChatBtn) {
        openChatBtn.addEventListener('click', function() {
            openHelpOption('chat');
        });
    }
    
    const phoneHelpBtn = document.getElementById('phoneHelpBtn');
    if (phoneHelpBtn) {
        phoneHelpBtn.addEventListener('click', function() {
            openHelpOption('phone');
        });
    }
    
    const emailHelpBtn = document.getElementById('emailHelpBtn');
    if (emailHelpBtn) {
        emailHelpBtn.addEventListener('click', function() {
            openHelpOption('email');
        });
    }
    
    const loginForChatBtn = document.getElementById('loginForChat');
    if (loginForChatBtn) {
        loginForChatBtn.addEventListener('click', openLoginForChat);
    }
    
    const sendMessageBtn = document.getElementById('sendMessage');
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendChatMessage);
    }
    
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendChatMessage();
        });
    }
    
    // Menú de usuario
    const userMenuBtn = document.querySelector('.user-menu .nav-action-btn');
    if (userMenuBtn) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const dropdown = document.getElementById('userDropdown');
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        });
    }
    
    // Botones de login específicos
    const clientLoginBtn = document.getElementById('clientLogin');
    if (clientLoginBtn) {
        clientLoginBtn.addEventListener('click', () => openLoginModal('client'));
    }
    
    const adminLoginBtn = document.getElementById('adminLogin');
    if (adminLoginBtn) {
        adminLoginBtn.addEventListener('click', () => openLoginModal('admin'));
    }
    
    const providerLoginBtn = document.getElementById('providerLogin');
    if (providerLoginBtn) {
        providerLoginBtn.addEventListener('click', () => openLoginModal('provider'));
    }
    
    // Botones de login/registro
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', openRegisterModal);
    }
    
    // Modales - cerrar
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });
    
    // Tabs de login
    document.querySelectorAll('.login-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.login-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            updateLoginTitle(this.dataset.role);
        });
    });
    
    // Tabs de registro
    document.querySelectorAll('.register-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.register-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Formularios
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const goToRegisterBtn = document.getElementById('goToRegister');
    if (goToRegisterBtn) {
        goToRegisterBtn.addEventListener('click', function() {
            closeAllModals();
            openRegisterModal();
        });
    }
    
    // Búsqueda
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);
    }
    
    // Filtros
    const applyFiltersBtn = document.getElementById('applyFilters');
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', applyFilters);
    }
    
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
    
    const sortBySelect = document.getElementById('sortBy');
    if (sortBySelect) {
        sortBySelect.addEventListener('change', sortCars);
    }
    
    // Expandir secciones
    document.querySelectorAll('.expand-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.dataset.section;
            const content = document.getElementById(section + 'CarsContent');
            const icon = this.querySelector('i');
            
            if (content.style.display === 'none') {
                content.style.display = 'block';
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
                this.querySelector('span').textContent = 'Ocultar autos';
                loadSectionCars(section);
            } else {
                content.style.display = 'none';
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
                this.querySelector('span').textContent = `Ver ${section === 'family' ? '3' : '3'} autos disponibles`;
            }
        });
    });
    
    // Menú móvil
    const menuToggle = document.getElementById('menuToggle');
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Cerrar modales al hacer clic fuera
    window.addEventListener('click', function(event) {
        // Cerrar modales
        if (event.target.classList.contains('modal')) {
            closeAllModals();
        }
        
        // Cerrar dropdowns
        const dropdown = document.getElementById('userDropdown');
        if (dropdown && !event.target.closest('.user-menu')) {
            dropdown.style.display = 'none';
        }
        
        // Cerrar menú móvil
        const navLinks = document.querySelector('.nav-links');
        const menuToggle = document.getElementById('menuToggle');
        if (navLinks && menuToggle && 
            !event.target.closest('.nav-links') && 
            !event.target.closest('#menuToggle') &&
            window.innerWidth <= 768) {
            navLinks.classList.remove('active');
        }
    });
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', handleLogout);
    }
    
    const providerLogoutBtn = document.getElementById('providerLogoutBtn');
    if (providerLogoutBtn) {
        providerLogoutBtn.addEventListener('click', handleLogout);
    }
    
    // Moneda e idioma
    const currencyBtn = document.getElementById('currencyBtn');
    if (currencyBtn) {
        currencyBtn.addEventListener('click', () => {
            document.getElementById('currencyModal').classList.add('active');
        });
    }
    
    const languageBtn = document.getElementById('languageBtn');
    if (languageBtn) {
        languageBtn.addEventListener('click', () => {
            document.getElementById('languageModal').classList.add('active');
        });
    }
    
    // Selección de moneda
    document.addEventListener('click', function(e) {
        if (e.target.closest('.currency-option[data-currency]')) {
            const option = e.target.closest('.currency-option[data-currency]');
            document.querySelectorAll('.currency-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            option.classList.add('selected');
            showNotification(`Moneda cambiada a ${option.dataset.currency}`, 'success');
        }
        
        if (e.target.closest('.currency-option[data-lang]')) {
            const option = e.target.closest('.currency-option[data-lang]');
            document.querySelectorAll('.currency-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            option.classList.add('selected');
            showNotification(`Idioma cambiado`, 'success');
        }
    });
    
    console.log("Event listeners configurados correctamente");
}

// Configurar fechas por defecto
function setupDefaultDates() {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    
    const pickupDateInput = document.getElementById('pickupDate');
    const returnDateInput = document.getElementById('returnDate');
    
    if (pickupDateInput) pickupDateInput.value = formatDate(today);
    if (returnDateInput) returnDateInput.value = formatDate(nextWeek);
}

// Verificar usuario guardado
function checkSavedUser() {
    const savedUser = localStorage.getItem('rentaPanamaUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            userRole = currentUser.role;
            updateUserUI();
        } catch (e) {
            console.error("Error parsing saved user:", e);
            localStorage.removeItem('rentaPanamaUser');
        }
    }
}

// Actualizar interfaz de usuario según el estado del usuario
function updateUserUI() {
    const userStatus = document.getElementById('userStatus');
    const userMenu = document.querySelector('.user-menu');
    
    if (currentUser && userStatus) {
        userStatus.innerHTML = `<i class="fas fa-user-circle"></i> ${currentUser.name.split(' ')[0]}`;
        if (userMenu) userMenu.classList.add('logged-in');
        
        // Actualizar menú dropdown según rol
        updateUserDropdown();
    } else if (userStatus) {
        userStatus.textContent = translations[currentLanguage].login;
        if (userMenu) userMenu.classList.remove('logged-in');
    }
}

// Actualizar dropdown del usuario
function updateUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    if (!dropdown) return;
    
    dropdown.innerHTML = '';
    
    let items = [];
    
    if (userRole === 'client') {
        items = [
            { icon: 'fa-user-circle', text: 'Mi Cuenta', action: () => openClientDashboard() },
            { icon: 'fa-calendar-check', text: 'Mis Reservas', action: () => openClientDashboard() },
            { icon: 'fa-heart', text: 'Favoritos', action: () => openClientDashboard() },
            { icon: 'fa-sign-out-alt', text: 'Cerrar Sesión', action: handleLogout }
        ];
    } else if (userRole === 'admin') {
        items = [
            { icon: 'fa-cogs', text: 'Panel Admin', action: () => openAdminDashboard() },
            { icon: 'fa-chart-bar', text: 'Reportes', action: () => openAdminDashboard() },
            { icon: 'fa-sign-out-alt', text: 'Cerrar Sesión', action: handleLogout }
        ];
    } else if (userRole === 'provider') {
        items = [
            { icon: 'fa-building', text: 'Panel Proveedor', action: () => openProviderDashboard() },
            { icon: 'fa-car', text: 'Mi Flota', action: () => openProviderDashboard() },
            { icon: 'fa-sign-out-alt', text: 'Cerrar Sesión', action: handleLogout }
        ];
    }
    
    const dropdownContent = document.createElement('div');
    dropdownContent.className = 'dropdown-content';
    
    items.forEach(item => {
        const button = document.createElement('button');
        button.className = 'dropdown-item';
        button.innerHTML = `<i class="fas ${item.icon}"></i> ${item.text}`;
        button.addEventListener('click', item.action);
        dropdownContent.appendChild(button);
    });
    
    dropdown.appendChild(dropdownContent);
}

// Panel de ayuda
function toggleHelpPanel() {
    const helpPanel = document.getElementById('helpPanel');
    if (helpPanel) {
        helpPanel.classList.toggle('active');
    }
}

function openHelpOption(option) {
    if (!currentUser) {
        showNotification('Por favor inicia sesión para acceder a esta opción', 'warning');
        openLoginModal('client');
        return;
    }
    
    switch(option) {
        case 'chat':
            openChat();
            break;
        case 'phone':
            // Simular llamada
            showNotification('Llamando al soporte técnico: +507 800-1234', 'info');
            break;
        case 'email':
            // Simular email
            showNotification('Redirigiendo a cliente de correo...', 'info');
            break;
    }
}

// Chat
function openChat() {
    const chatContainer = document.getElementById('chatContainer');
    const chatLoginPrompt = document.getElementById('chatLoginPrompt');
    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessage');
    
    if (chatContainer) chatContainer.classList.add('active');
    if (chatLoginPrompt) chatLoginPrompt.style.display = 'none';
    if (chatInput) {
        chatInput.disabled = false;
        chatInput.focus();
    }
    if (sendMessageBtn) sendMessageBtn.disabled = false;
}

function openLoginForChat() {
    toggleHelpPanel();
    openLoginModal('client');
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input ? input.value.trim() : '';
    
    if (!message || !currentUser) return;
    
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    // Agregar mensaje del usuario
    const userMessage = document.createElement('div');
    userMessage.className = 'message user';
    userMessage.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
            <span class="message-time">${timeString}</span>
        </div>
    `;
    chatMessages.appendChild(userMessage);
    
    // Limpiar input
    if (input) input.value = '';
    
    // Desplazar hacia abajo
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simular respuesta automática
    setTimeout(() => {
        const responses = [
            "Entiendo tu consulta, déjame verificar esa información para ti.",
            "Nuestro equipo está revisando tu solicitud y te responderá pronto.",
            "Para procesar tu reserva, necesito algunos datos adicionales."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        const responseTime = new Date();
        const responseTimeString = `${responseTime.getHours().toString().padStart(2, '0')}:${responseTime.getMinutes().toString().padStart(2, '0')}`;
        
        const agentMessage = document.createElement('div');
        agentMessage.className = 'message agent';
        agentMessage.innerHTML = `
            <div class="message-content">
                <p>${randomResponse}</p>
                <span class="message-time">${responseTimeString}</span>
            </div>
        `;
        chatMessages.appendChild(agentMessage);
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
}

// Modales de login/registro
function openLoginModal(role = 'client') {
    closeAllModals();
    
    const modal = document.getElementById('loginModal');
    if (!modal) return;
    
    modal.classList.add('active');
    
    document.querySelectorAll('.login-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.role === role);
    });
    
    updateLoginTitle(role);
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.reset();
}

function updateLoginTitle(role) {
    const title = document.getElementById('loginTitle');
    if (!title) return;
    
    const titles = {
        'client': 'Iniciar Sesión como Cliente',
        'admin': 'Acceso Administrador',
        'provider': 'Acceso Proveedor'
    };
    title.textContent = titles[role] || 'Iniciar Sesión';
}

function openRegisterModal() {
    closeAllModals();
    
    const modal = document.getElementById('registerModal');
    if (!modal) return;
    
    modal.classList.add('active');
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) registerForm.reset();
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) dropdown.style.display = 'none';
}

// Manejo de login
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail')?.value || '';
    const password = document.getElementById('loginPassword')?.value || '';
    const role = document.querySelector('.login-tab.active')?.dataset.role || 'client';
    
    if (!email || !password) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Simular login exitoso (sin validación real de contraseña)
    currentUser = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email,
        role: role
    };
    
    userRole = role;
    
    localStorage.setItem('rentaPanamaUser', JSON.stringify(currentUser));
    
    updateUserUI();
    closeAllModals();
    
    let welcomeMessage = `¡Bienvenido ${currentUser.name}!`;
    if (role === 'admin') {
        welcomeMessage += ' Has iniciado sesión como Administrador.';
        setTimeout(() => openAdminDashboard(), 500);
    } else if (role === 'provider') {
        welcomeMessage += ' Has iniciado sesión como Proveedor.';
        setTimeout(() => openProviderDashboard(), 500);
    } else {
        welcomeMessage += ' Has iniciado sesión como Cliente.';
    }
    
    showNotification(welcomeMessage, 'success');
    
    const chatLoginPrompt = document.getElementById('chatLoginPrompt');
    if (chatLoginPrompt && chatLoginPrompt.style.display === 'block') {
        openChat();
    }
}

// Manejo de registro
function handleRegister(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('regFirstName')?.value || '';
    const lastName = document.getElementById('regLastName')?.value || '';
    const email = document.getElementById('regEmail')?.value || '';
    const phone = document.getElementById('regPhone')?.value || '';
    const country = document.getElementById('regCountry')?.value || '';
    const password = document.getElementById('regPassword')?.value || '';
    const confirmPassword = document.getElementById('regConfirmPassword')?.value || '';
    const type = document.querySelector('.register-tab.active')?.dataset.type || 'client';
    
    if (!firstName || !lastName || !email || !phone || !country || !password) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (!document.getElementById('regTerms')?.checked) {
        showNotification('Debes aceptar los términos y condiciones', 'error');
        return;
    }
    
    currentUser = {
        id: Date.now(),
        name: `${firstName} ${lastName}`,
        email: email,
        phone: phone,
        country: country,
        role: type === 'provider' ? 'provider' : 'client'
    };
    
    userRole = currentUser.role;
    
    localStorage.setItem('rentaPanamaUser', JSON.stringify(currentUser));
    
    updateUserUI();
    closeAllModals();
    
    showNotification(`¡Cuenta creada exitosamente! Bienvenido ${currentUser.name}.`, 'success');
}

// Manejo de logout
function handleLogout() {
    currentUser = null;
    userRole = null;
    localStorage.removeItem('rentaPanamaUser');
    updateUserUI();
    showNotification('Sesión cerrada exitosamente', 'success');
    closeAllModals();
}

// Dashboard del cliente
function openClientDashboard(tab = 'bookings') {
    const dashboard = document.getElementById('clientDashboard');
    if (dashboard) {
        dashboard.classList.add('active');
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === tab + 'Tab');
        });
    }
}

// Dashboard del admin
function openAdminDashboard(tab = 'dashboard') {
    const dashboard = document.getElementById('adminDashboard');
    if (dashboard) {
        dashboard.classList.add('active');
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === tab + 'Tab');
        });
        
        showNotification('Panel de administración activo', 'info');
    }
}

// Dashboard del proveedor
function openProviderDashboard(tab = 'mycars') {
    const dashboard = document.getElementById('providerDashboard');
    if (dashboard) {
        dashboard.classList.add('active');
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });
        
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.toggle('active', content.id === tab + 'Tab');
        });
        
        showNotification('Panel de proveedor activo', 'info');
    }
}

// Búsqueda
function handleSearch(e) {
    e.preventDefault();
    
    const pickupLocation = document.getElementById('pickupLocation')?.value || '';
    const pickupDate = document.getElementById('pickupDate')?.value || '';
    const returnDate = document.getElementById('returnDate')?.value || '';
    
    applyFilters();
    
    showNotification(`Búsqueda realizada para: ${pickupLocation}`, 'info');
}

// Cargar autos iniciales
function loadInitialCars() {
    // Combinar todos los autos para resultados generales
    const allCars = [];
    
    Object.keys(familyCarsData).forEach(company => {
        familyCarsData[company].cars.forEach(car => {
            allCars.push({...car, company: company, type: 'family'});
        });
    });
    
    Object.keys(travelCarsData).forEach(company => {
        travelCarsData[company].cars.forEach(car => {
            allCars.push({...car, company: company, type: 'travel'});
        });
    });
    
    filteredCars = [...allCars];
    renderCars();
}

// Cargar autos por sección
function loadSectionCars(section) {
    const contentId = section + 'CarsContent';
    const content = document.getElementById(contentId);
    if (!content) return;
    
    const data = section === 'family' ? familyCarsData : travelCarsData;
    const sectionTitle = section === 'family' ? 'Autos Familiares' : 'Autos para Viajes';
    
    let html = `
        <div class="section-filters">
            <div class="filter-section">
                <div class="form-group">
                    <label><i class="fas fa-filter"></i> Filtrar por tipo:</label>
                    <select class="filter-select" data-section="${section}" data-filter="type">
                        <option value="all">Todos</option>
                        <option value="economy">Económico</option>
                        <option value="compact">Compacto</option>
                        <option value="suv">SUV</option>
                    </select>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-cog"></i> Transmisión:</label>
                    <select class="filter-select" data-section="${section}" data-filter="transmission">
                        <option value="all">Todas</option>
                        <option value="automatic">Automático</option>
                        <option value="manual">Manual</option>
                    </select>
                </div>
                <div class="form-group">
                    <label><i class="fas fa-plane"></i> Aeropuerto:</label>
                    <select class="filter-select" data-section="${section}" data-filter="airport">
                        <option value="all">Todos</option>
                        <option value="tocumen">Tocumen</option>
                        <option value="enrique_malek">Enrique Malek</option>
                    </select>
                </div>
            </div>
            
            <div class="companies-summary">
    `;
    
    // Resumen de empresas
    Object.keys(data).forEach(company => {
        const count = data[company].cars.length;
        html += `
            <div class="company-summary" data-company="${company}">
                <div class="company-logo-small">
                    <img src="${data[company].logo}" alt="${company} logo">
                </div>
                <div class="company-info">
                    <h4>${company.charAt(0).toUpperCase() + company.slice(1)}</h4>
                    <p>${count} auto${count > 1 ? 's' : ''} disponible${count > 1 ? 's' : ''}</p>
                </div>
                <span class="cars-count">${count}</span>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
        
        <div class="companies-cars-list">
    `;
    
    // Lista de autos por empresa
    Object.keys(data).forEach(company => {
        html += `<div class="company-cars" data-company="${company}">`;
        
        data[company].cars.forEach(car => {
            html += `
                <div class="car-item" data-id="${car.id}" data-type="${section}" data-transmission="${car.transmission.toLowerCase()}" data-airport="${car.airport.join(' ')}">
                    <div class="car-image-container">
                        <img src="${car.image}" alt="${car.name}">
                    </div>
                    <div class="car-details">
                        <div class="car-title-row">
                            <div>
                                <h4>${car.name}</h4>
                                <p>${car.description}</p>
                            </div>
                            <div class="car-rating">
                                <i class="fas fa-star" style="color: var(--accent-color)"></i> 
                                ${car.rating} <small>(${Math.floor(Math.random() * 50) + 50} opiniones)</small>
                            </div>
                        </div>
                        
                        <div class="car-specs">
                            <div class="spec-item">
                                <i class="fas fa-user-friends"></i>
                                <span>${car.seats} plazas</span>
                            </div>
                            <div class="spec-item">
                                <i class="fas fa-suitcase"></i>
                                <span>${car.luggage}</span>
                            </div>
                            <div class="spec-item">
                                <i class="fas fa-cog"></i>
                                <span>${car.transmission}</span>
                            </div>
                            <div class="spec-item">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>${car.mileage}</span>
                            </div>
                        </div>
                        
                        <div class="car-price-section">
                            <div class="price-info">
                                <div class="price">$${car.price}<span>/día</span></div>
                                <small>Incluye seguro básico e IVA</small>
                            </div>
                            <button class="btn btn-primary view-offer-btn" data-id="${car.id}" data-section="${section}">
                                <i class="fas fa-eye"></i> Ver Oferta
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += `</div>`;
    });
    
    html += `</div>`;
    content.innerHTML = html;
    
    // Event listeners para filtros
    content.querySelectorAll('.filter-select').forEach(select => {
        select.addEventListener('change', function() {
            filterSectionCars(section);
        });
    });
    
    // Event listeners para ver oferta
    content.querySelectorAll('.view-offer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!currentUser) {
                showNotification('Debes iniciar sesión para ver la oferta completa', 'warning');
                openLoginModal('client');
                return;
            }
            
            const carId = parseInt(this.dataset.id);
            const section = this.dataset.section;
            const data = section === 'family' ? familyCarsData : travelCarsData;
            
            let selectedCar = null;
            Object.keys(data).forEach(company => {
                const car = data[company].cars.find(c => c.id === carId);
                if (car) selectedCar = {...car, company: company};
            });
            
            if (selectedCar) {
                showNotification(`Mostrando oferta para: ${selectedCar.name} (${selectedCar.company})`, 'info');
            }
        });
    });
}

// Filtrar autos en la sección
function filterSectionCars(section) {
    const content = document.getElementById(section + 'CarsContent');
    if (!content) return;
    
    const typeFilter = content.querySelector('[data-filter="type"]')?.value || 'all';
    const transmissionFilter = content.querySelector('[data-filter="transmission"]')?.value || 'all';
    const airportFilter = content.querySelector('[data-filter="airport"]')?.value || 'all';
    
    let totalVisible = 0;
    
    content.querySelectorAll('.company-cars').forEach(companyDiv => {
        const company = companyDiv.dataset.company;
        let companyVisible = 0;
        
        companyDiv.querySelectorAll('.car-item').forEach(item => {
            let show = true;
            
            // Filtrar por transmisión
            if (transmissionFilter !== 'all') {
                const transmission = item.dataset.transmission;
                if (!transmission.includes(transmissionFilter)) {
                    show = false;
                }
            }
            
            // Filtrar por aeropuerto
            if (airportFilter !== 'all') {
                const airports = item.dataset.airport.split(' ');
                if (!airports.includes(airportFilter)) {
                    show = false;
                }
            }
            
            // Filtrar por tipo
            if (typeFilter !== 'all') {
                const carName = item.querySelector('h4')?.textContent.toLowerCase() || '';
                if (typeFilter === 'suv' && !carName.includes('suv') && !carName.includes('rav4') && !carName.includes('cx-5') && !carName.includes('cr-v')) {
                    show = false;
                } else if (typeFilter === 'economy' && (carName.includes('suv') || carName.includes('rav4') || carName.includes('cx-5') || carName.includes('cr-v'))) {
                    show = false;
                } else if (typeFilter === 'compact' && (carName.includes('suv') || carName.includes('rav4') || carName.includes('cx-5') || carName.includes('cr-v'))) {
                    show = false;
                }
            }
            
            item.style.display = show ? 'flex' : 'none';
            if (show) {
                companyVisible++;
                totalVisible++;
            }
        });
        
        // Actualizar conteo en el resumen
        const summary = content.querySelector(`.company-summary[data-company="${company}"]`);
        if (summary) {
            const countSpan = summary.querySelector('.cars-count');
            const countText = summary.querySelector('p');
            if (countSpan) countSpan.textContent = companyVisible;
            if (countText) countText.textContent = `${companyVisible} auto${companyVisible !== 1 ? 's' : ''} disponible${companyVisible !== 1 ? 's' : ''}`;
        }
        
        // Mostrar/ocultar empresa si no tiene autos visibles
        companyDiv.style.display = companyVisible > 0 ? 'block' : 'none';
    });
    
    // Actualizar botón expandir
    const expandBtn = document.querySelector(`.expand-btn[data-section="${section}"]`);
    if (expandBtn) {
        expandBtn.querySelector('span').textContent = `Ver ${totalVisible} autos disponibles`;
    }
}

// Aplicar filtros generales
function applyFilters() {
    const carType = document.getElementById('carType')?.value || '';
    const sortBy = document.getElementById('sortBy')?.value || 'relevance';
    
    // Obtener filtros de compañía
    const companyCheckboxes = document.querySelectorAll('input[name="company"]:checked');
    const selectedCompanies = Array.from(companyCheckboxes).map(cb => cb.value);
    
    // Obtener filtros de transmisión
    const transmissionCheckboxes = document.querySelectorAll('input[name="transmission"]:checked');
    const selectedTransmissions = Array.from(transmissionCheckboxes).map(cb => cb.value);
    
    // Obtener filtros de aeropuerto
    const airportCheckboxes = document.querySelectorAll('input[name="airport"]:checked');
    const selectedAirports = Array.from(airportCheckboxes).map(cb => cb.value);
    
    // Combinar todos los autos
    const allCars = [];
    Object.keys(familyCarsData).forEach(company => {
        familyCarsData[company].cars.forEach(car => {
            allCars.push({...car, company: company, type: 'family'});
        });
    });
    Object.keys(travelCarsData).forEach(company => {
        travelCarsData[company].cars.forEach(car => {
            allCars.push({...car, company: company, type: 'travel'});
        });
    });
    
    // Aplicar filtros
    filteredCars = allCars.filter(car => {
        // Filtrar por tipo
        if (carType && car.type !== carType) return false;
        
        // Filtrar por compañía (si no es "todas")
        if (!selectedCompanies.includes('all')) {
            if (!selectedCompanies.includes(car.company.toLowerCase())) return false;
        }
        
        // Filtrar por transmisión (si no es "todas")
        if (!selectedTransmissions.includes('all')) {
            const carTransmission = car.transmission.toLowerCase();
            let matches = false;
            selectedTransmissions.forEach(selected => {
                if (carTransmission.includes(selected)) matches = true;
            });
            if (!matches) return false;
        }
        
        // Filtrar por aeropuerto (si no es "todos")
        if (!selectedAirports.includes('all')) {
            let matches = false;
            selectedAirports.forEach(airport => {
                if (car.airport && car.airport.includes(airport)) matches = true;
            });
            if (!matches) return false;
        }
        
        return true;
    });
    
    // Ordenar
    sortCars(sortBy);
}

// Ordenar coches
function sortCars(sortBy = null) {
    if (!sortBy) {
        sortBy = document.getElementById('sortBy')?.value || 'relevance';
    }
    
    filteredCars.sort((a, b) => {
        switch(sortBy) {
            case 'price_low':
                return a.price - b.price;
            case 'price_high':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return b.rating - a.rating;
        }
    });
    
    renderCars();
}

// Limpiar filtros
function clearFilters() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        if (cb.value === 'all') {
            cb.checked = true;
        } else {
            cb.checked = false;
        }
    });
    
    const carTypeSelect = document.getElementById('carType');
    const sortBySelect = document.getElementById('sortBy');
    
    if (carTypeSelect) carTypeSelect.value = '';
    if (sortBySelect) sortBySelect.value = 'relevance';
    
    loadInitialCars();
    
    showNotification('Filtros limpiados', 'info');
}

// Renderizar coches generales
function renderCars() {
    const resultsList = document.getElementById('resultsList');
    const noResults = document.getElementById('noResults');
    
    if (!resultsList || !noResults) return;
    
    resultsList.innerHTML = '';
    
    if (filteredCars.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    filteredCars.forEach(car => {
        const carCard = document.createElement('div');
        carCard.className = 'result-card';
        carCard.dataset.id = car.id;
        
        let badgeText = car.type === 'family' ? 'Familiar' : 'Viaje';
        
        const featuresHTML = car.features.slice(0, 3).map(feature => 
            `<span class="car-feature"><i class="fas fa-check-circle"></i> ${feature}</span>`
        ).join('');
        
        carCard.innerHTML = `
            <div class="car-image" style="background-image: url('${car.image}')">
                <span class="car-badge">${badgeText}</span>
                <button class="favorite-btn">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="car-info">
                <h3 class="car-title">${car.name}</h3>
                <p class="car-company">${car.company} • ${car.transmission === 'Automático' ? 'Automático' : 'Manual'}</p>
                <div class="car-features">
                    ${featuresHTML}
                </div>
                <div class="car-rating">
                    <i class="fas fa-star" style="color: var(--accent-color)"></i> 
                    ${car.rating} 
                    <small>(${Math.floor(Math.random() * 50) + 50} opiniones)</small>
                </div>
                <div class="car-price">
                    <div>
                        <div class="price">$${car.price}<span>/día</span></div>
                    </div>
                    <button class="btn btn-primary book-btn" data-id="${car.id}">
                        Reservar Ahora
                    </button>
                </div>
            </div>
        `;
        
        resultsList.appendChild(carCard);
    });
    
    // Event listeners para botones
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!currentUser) {
                showNotification('Debes iniciar sesión para agregar a favoritos', 'warning');
                openLoginModal('client');
                return;
            }
            
            const heartIcon = this.querySelector('i');
            if (heartIcon.classList.contains('far')) {
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
                showNotification('Agregado a favoritos', 'success');
            } else {
                heartIcon.classList.remove('fas');
                heartIcon.classList.add('far');
                showNotification('Eliminado de favoritos', 'info');
            }
        });
    });
    
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!currentUser) {
                showNotification('Debes iniciar sesión para reservar', 'warning');
                openLoginModal('client');
                return;
            }
            
            const carId = parseInt(this.dataset.id);
            showNotification(`Iniciando reserva...`, 'success');
        });
    });
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Menú móvil
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}