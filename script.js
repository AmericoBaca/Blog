/**
 * Portafolio profesional — Piero Valera Flores
 * Lógica de interfaz construida con Alpine.js
 * ------------------------------------------------
 * Estructura:
 *  - Datos del contenido (experiencia, especialidades, certificaciones)
 *  - Estado de interfaz (navegación activa, scroll, modales)
 *  - Validación y envío de formulario de contacto
 */

function portfolioApp() {
    return {
        // ---------- ESTADO GENERAL ----------
        currentYear: new Date().getFullYear(),
        scrolled: false,
        scrollProgress: 0,
        activeSection: 'sobre-mi',
        activeModal: null,        // 'experience' | 'cv' | null
        selectedJob: null,
        selectedSkill: null,
        skillFilter: 'todas',

        navItems: [
            { id: 'sobre-mi',        label: 'Sobre Mí' },
            { id: 'formacion',       label: 'Formación' },
            { id: 'experiencia',     label: 'Experiencia' },
            { id: 'especialidades',  label: 'Especialidades' },
            { id: 'certificaciones', label: 'Certificaciones' },
            { id: 'contacto',        label: 'Contacto' }
        ],

        // ---------- CONTENIDO: EXPERIENCIA ----------
        experience: [
            {
                title: 'Clínica San Gabriel',
                role: 'Fisioterapeuta Asistencial',
                period: '2023 - Actualidad',
                tasks: [
                    'Evaluación física de pacientes.',
                    'Programas de rehabilitación personalizada.',
                    'Seguimiento clínico y terapéutico.',
                    'Coordinación con el equipo médico para planes de tratamiento integrales.',
                    'Educación al paciente sobre ejercicios de mantenimiento en casa.'
                ]
            },
            {
                title: 'Centro Médico Integral Vida Salud',
                role: 'Practicante Profesional',
                period: '2022 - 2023',
                tasks: [
                    'Apoyo en terapias físicas.',
                    'Atención a pacientes ambulatorios.',
                    'Control de evolución clínica.',
                    'Asistencia en sesiones de electroterapia y masoterapia.'
                ]
            }
        ],

        // ---------- CONTENIDO: ESPECIALIDADES ----------
        skills: [
            { name: 'Rehabilitación Física', icon: '🦴', category: 'Clínica', description: 'Recuperación de movilidad y función tras lesiones, cirugías o condiciones crónicas, mediante programas individualizados.' },
            { name: 'Terapia Deportiva', icon: '🏃', category: 'Deportiva', description: 'Prevención y tratamiento de lesiones en deportistas, optimizando el rendimiento físico y el retorno seguro a la actividad.' },
            { name: 'Terapia Manual', icon: '🤲', category: 'Clínica', description: 'Técnicas prácticas de movilización articular y de tejidos blandos para aliviar dolor y mejorar la función.' },
            { name: 'Postoperatorios', icon: '🏥', category: 'Clínica', description: 'Acompañamiento en la fase de recuperación posterior a procedimientos quirúrgicos, con protocolos progresivos y seguros.' },
            { name: 'Electroterapia', icon: '⚡', category: 'Técnica', description: 'Uso de corrientes terapéuticas para reducir el dolor, la inflamación y favorecer la regeneración tisular.' },
            { name: 'Masoterapia', icon: '💆', category: 'Técnica', description: 'Manipulación manual de tejidos blandos para relajación muscular, mejora circulatoria y reducción de tensión.' }
        ],

        // ---------- CONTENIDO: CERTIFICACIONES ----------
        certifications: [
            'Diplomado en Rehabilitación Deportiva',
            'Curso de Terapia Manual Ortopédica',
            'Certificación en Electroterapia Avanzada'
        ],

        // ---------- FORMULARIO ----------
        form: {
            name: '',
            email: '',
            reason: '',
            message: ''
        },
        errors: {
            name: '',
            email: '',
            message: ''
        },
        submitting: false,
        formSubmitted: false,

        // ---------- INICIALIZACIÓN ----------
        init() {
            this.handleScroll();
            window.addEventListener('scroll', () => this.handleScroll());
            this.observeSections();
        },

        // ---------- SCROLL: barra de progreso + sombra de nav ----------
        handleScroll() {
            const doc = document.documentElement;
            const scrollTop = window.scrollY || doc.scrollTop;
            const scrollHeight = doc.scrollHeight - doc.clientHeight;

            this.scrolled = scrollTop > 40;
            this.scrollProgress = scrollHeight > 0
                ? Math.min(100, (scrollTop / scrollHeight) * 100)
                : 0;
        },

        scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        setActiveSection(id) {
            this.activeSection = id;
        },

        // Resalta automáticamente la sección visible en el nav mientras se hace scroll
        observeSections() {
            const sections = document.querySelectorAll('[data-section]');
            if (!sections.length || !('IntersectionObserver' in window)) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        this.activeSection = entry.target.id;
                    }
                });
            }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

            sections.forEach((section) => observer.observe(section));
        },

        // ---------- ESPECIALIDADES: filtro ----------
        get skillCategories() {
            return [...new Set(this.skills.map((s) => s.category))];
        },

        get filteredSkills() {
            if (this.skillFilter === 'todas') return this.skills;
            return this.skills.filter((s) => s.category === this.skillFilter);
        },

        // ---------- MODALES ----------
        openExperience(job) {
            this.selectedJob = job;
            this.activeModal = 'experience';
        },

        closeModal() {
            this.activeModal = null;
            this.selectedJob = null;
        },

        // Cierre con tecla Escape (cualquier modal abierto)
        handleEscape(event) {
            if (event.key === 'Escape') {
                this.closeModal();
                this.selectedSkill = null;
            }
        },

        // ---------- FORMULARIO: validación ----------
        validateField(field) {
            if (field === 'name') {
                this.errors.name = this.form.name.trim().length < 2
                    ? 'Ingresa tu nombre completo.'
                    : '';
            }

            if (field === 'email') {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                this.errors.email = !emailPattern.test(this.form.email)
                    ? 'Ingresa un correo electrónico válido.'
                    : '';
            }

            if (field === 'message') {
                const len = this.form.message.trim().length;
                this.errors.message = len < 10
                    ? 'Cuéntame un poco más (mínimo 10 caracteres).'
                    : len > 300
                        ? 'El mensaje no puede superar los 300 caracteres.'
                        : '';
            }
        },

        validateAll() {
            this.validateField('name');
            this.validateField('email');
            this.validateField('message');
            return !this.errors.name && !this.errors.email && !this.errors.message;
        },

        // ---------- FORMULARIO: envío ----------
        submitForm() {
            this.formSubmitted = false;

            if (!this.validateAll()) return;

            this.submitting = true;

            // Simula procesamiento y abre un mailto: prellenado como entrega final,
            // ya que este es un sitio estático sin backend propio.
            const subject = encodeURIComponent(`Contacto desde portafolio — ${this.form.reason || 'Consulta general'}`);
            const body = encodeURIComponent(
                `Nombre: ${this.form.name}\nCorreo: ${this.form.email}\nMotivo: ${this.form.reason || 'No especificado'}\n\nMensaje:\n${this.form.message}`
            );

            setTimeout(() => {
                window.location.href = `mailto:pierovalera@email.com?subject=${subject}&body=${body}`;
                this.submitting = false;
                this.formSubmitted = true;

                // Limpia el formulario tras un envío exitoso
                this.form = { name: '', email: '', reason: '', message: '' };
                this.errors = { name: '', email: '', message: '' };
            }, 600);
        }
    };
}

// Cierre global de modales con tecla Escape
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const root = document.querySelector('[x-data]');
    if (root && root.__x) {
        root.__x.$data.activeModal = null;
        root.__x.$data.selectedJob = null;
        root.__x.$data.selectedSkill = null;
    }
});
