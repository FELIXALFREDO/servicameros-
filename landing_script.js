// ============================================================
// ServiCameros Landing Page - Full Script
// Google Sheets Integration + AI Chatbot + UI Interactions
// ============================================================

// ==========================================
// CONFIGURATION
// ==========================================
// IMPORTANT: Replace this URL with your Google Apps Script Web App URL
// Follow the instructions in google_apps_script_setup.md
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxJTkUHELwFlYNajU2i5aUU4h3mXwZ1Uf95lkY6XPeYHhIS4NypqWGs4Sgt1ceVyQwn/exec';


// ==========================================
// 1. NAVIGATION
// ==========================================
(function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Sticky navbar shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.12)';
        } else {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1)';
        }
    });

    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navLinks.style.display === 'flex';
            navLinks.style.display = isOpen ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            navLinks.style.borderRadius = '0 0 12px 12px';
            mobileToggle.innerHTML = isOpen
                ? '<i class="fas fa-bars"></i>'
                : '<i class="fas fa-times"></i>';
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const el = document.querySelector(targetId);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                if (window.innerWidth < 768) {
                    navLinks.style.display = 'none';
                    mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id], header[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
})();


// ==========================================
// 2. SCROLL ANIMATIONS (Intersection Observer)
// ==========================================
(function initScrollAnimations() {
    const animateElements = document.querySelectorAll(
        '.card-service, .pricing-card, .info-item, .section-header'
    );

    // Set initial state
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    animateElements.forEach(el => observer.observe(el));
})();


// ==========================================
// 3. GOOGLE SHEETS FORM SUBMISSION
// ==========================================
(function initFormSubmission() {
    const form = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusDiv = document.getElementById('formStatus');

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate required fields
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        if (!name || !phone) {
            showStatus('Por favor, completa los campos obligatorios.', 'error');
            return;
        }

        // Collect form data - prepend apostrophe to phone to prevent Google Sheets formula interpretation
        const formData = {
            nombre: name,
            telefono: "'" + phone,
            email: document.getElementById('email').value.trim(),
            servicio: document.getElementById('service').value,
            mensaje: document.getElementById('message').value.trim(),
            visita: document.getElementById('visitCheckbox').checked ? 'Sí' : 'No',
            fecha: new Date().toLocaleString('es-ES')
        };

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

        // Check if URL is configured
        if (GOOGLE_SHEETS_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
            // Demo mode: simulate success after 1.5 seconds
            setTimeout(() => {
                console.log('📝 [DEMO MODE] Datos del formulario:', formData);
                showStatus('✅ ¡Solicitud recibida correctamente! (Modo demo - configura Google Sheets para guardar datos reales)', 'success');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Solicitar Asesoramiento</span> <i class="fas fa-paper-plane"></i>';
            }, 1500);
            return;
        }

        try {
            const response = await fetch(GOOGLE_SHEETS_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            showStatus('✅ ¡Tu solicitud ha sido enviada! Nos pondremos en contacto contigo pronto.', 'success');
            form.reset();
        } catch (error) {
            console.error('Error submitting form:', error);
            showStatus('❌ Error al enviar el formulario. Por favor, inténtalo de nuevo o llámanos al 686 11 71 62.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Solicitar Asesoramiento</span> <i class="fas fa-paper-plane"></i>';
        }
    });

    function showStatus(message, type) {
        statusDiv.textContent = message;
        statusDiv.className = 'form-status ' + type;
        setTimeout(() => {
            statusDiv.className = 'form-status';
        }, 8000);
    }
})();


// ==========================================
// 4. AI CHATBOT ASSISTANT
// ==========================================
(function initChatbot() {
    const toggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const closeBtn = document.getElementById('chatClose');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    const chatBody = document.getElementById('chatBody');

    if (!toggle) return;

    // Toggle chat window
    toggle.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
    });

    closeBtn.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    // Send message
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';

        // Show typing indicator
        const typingId = showTyping();

        // Simulate response delay
        setTimeout(() => {
            removeTyping(typingId);
            const response = generateResponse(text);
            addMessage(response, 'bot');
        }, 800 + Math.random() * 700);
    }

    function addMessage(text, sender) {
        const msg = document.createElement('div');
        msg.className = `message ${sender}`;
        msg.innerHTML = `<p>${text}</p>`;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTyping() {
        const typing = document.createElement('div');
        typing.className = 'message bot typing-indicator';
        typing.id = 'typing-' + Date.now();
        typing.innerHTML = '<p><i class="fas fa-circle fa-beat-fade" style="font-size:0.5rem; margin-right:4px;"></i><i class="fas fa-circle fa-beat-fade" style="font-size:0.5rem; margin-right:4px; animation-delay:0.2s;"></i><i class="fas fa-circle fa-beat-fade" style="font-size:0.5rem; animation-delay:0.4s;"></i></p>';
        chatBody.appendChild(typing);
        chatBody.scrollTop = chatBody.scrollHeight;
        return typing.id;
    }

    function removeTyping(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    // Knowledge base for the AI assistant
    const knowledgeBase = {
        precios: {
            keywords: ['precio', 'precios', 'cuánto', 'cuanto', 'cuesta', 'coste', 'tarifa', 'costar', 'pagar', 'euros', '€'],
            response: '💰 <strong>Nuestros planes mensuales:</strong><br><br>🟢 <strong>Esencial:</strong> 49€/mes – Kit domótico básico, visitas mensuales y alertas.<br>⭐ <strong>Confort:</strong> 89€/mes – Kit completo, limpieza quincenal y reparaciones menores.<br>👑 <strong>Premium:</strong> 149€/mes – Todo incluido: limpieza semanal, jardinería, compras y atención 24/7.<br><br>¿Te interesa algún plan en concreto?'
        },
        servicios: {
            keywords: ['servicio', 'servicios', 'hacen', 'ofrecen', 'hacéis', 'qué hacen', 'que hacen', 'oferta'],
            response: '🏠 <strong>Nuestros servicios incluyen:</strong><br><br>🔧 <strong>Gremios:</strong> Fontanería, electricidad, carpintería y albañilería.<br>🏡 <strong>Inmobiliaria:</strong> Compra, venta y alquiler de propiedades.<br>🛡️ <strong>Domótica:</strong> Seguridad inteligente con alertas en tiempo real.<br>🧹 <strong>Concierge:</strong> Limpieza, jardinería, compras y custodia de llaves.<br><br>¿Quieres más detalles sobre alguno?'
        },
        domotica: {
            keywords: ['domótica', 'domotica', 'seguridad', 'cámara', 'camara', 'sensor', 'alarma', 'kit', 'inteligente'],
            response: '🛡️ <strong>Kit Domótico Inteligente:</strong><br><br>Nuestro sistema incluye sensores de movimiento, apertura y humedad, cámaras HD y alertas instantáneas al móvil. Puedes ver tu hogar en tiempo real desde cualquier lugar.<br><br>Incluido en todos nuestros planes. El nivel de equipamiento varía según el plan elegido.'
        },
        cobertura: {
            keywords: ['zona', 'cobertura', 'pueblo', 'pueblos', 'dónde', 'donde', 'cameros', 'torrecilla', 'ortigosa', 'villoslada'],
            response: '📍 <strong>Zona de cobertura:</strong><br><br>Servimos a toda la Comarca de Cameros, incluyendo: Torrecilla, Ortigosa, Villoslada, El Rasillo, Lumbreras, Viguera, San Román, Soto, Ajamil, Laguna, Nieva, y muchos más pueblos del Camero Nuevo y Viejo.<br><br>¡Si tu pueblo está en Cameros, llegamos!'
        },
        contacto: {
            keywords: ['contacto', 'contactar', 'llamar', 'teléfono', 'telefono', 'email', 'correo', 'hablar', 'whatsapp'],
            response: '📞 <strong>¡Estamos para ayudarte!</strong><br><br>📱 Teléfono/WhatsApp: <strong>686 11 71 62</strong><br>📧 Email: <strong>recuerowasa@gmail.com</strong><br>🕐 Horario: Lunes a Sábado, 8:00 - 20:00<br><br>También puedes rellenar el formulario de contacto en esta misma página. ¡Respondemos en menos de 24h!'
        },
        saludo: {
            keywords: ['hola', 'buenas', 'buenos', 'hey', 'hi', 'saludos', 'qué tal', 'que tal'],
            response: '¡Hola! 😊 Encantado de hablar contigo. Soy el asistente virtual de ServiCameros. Puedo ayudarte con información sobre:<br><br>• 💰 Precios y planes<br>• 🏠 Nuestros servicios<br>• 🛡️ Kit domótico<br>• 📍 Zona de cobertura<br>• 📞 Contacto<br><br>¿Qué te gustaría saber?'
        },
        gracias: {
            keywords: ['gracias', 'thanks', 'genial', 'perfecto', 'vale', 'ok', 'bien'],
            response: '¡De nada! 😊 Si tienes cualquier otra pregunta, no dudes en escribirme. También puedes llamarnos directamente al <strong>686 11 71 62</strong> para hablar con un especialista. ¡Estamos encantados de ayudarte!'
        }
    };

    function generateResponse(userText) {
        const lower = userText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

        // Search through knowledge base
        for (const [topic, data] of Object.entries(knowledgeBase)) {
            for (const keyword of data.keywords) {
                const normalizedKeyword = keyword.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
                if (lower.includes(normalizedKeyword)) {
                    return data.response;
                }
            }
        }

        // Default fallback response
        return '🤔 Entiendo tu consulta. Para darte la mejor información posible, te recomiendo:<br><br>1️⃣ Rellena el <a href="#contacto" style="color: var(--secondary); font-weight:bold;">formulario de contacto</a> y un especialista te llamará.<br>2️⃣ Llámanos al <strong>686 11 71 62</strong>.<br><br>También puedo ayudarte si preguntas por: precios, servicios, domótica, cobertura o contacto. 😊';
    }
})();
