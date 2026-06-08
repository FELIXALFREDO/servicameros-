document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // MOCK DATA: CRM - Alertas Domóticas
    // ==========================================
    const alerts = [
        {
            id: 'ALT-992',
            type: 'water',
            icon: 'fas fa-tint icon-water',
            title: 'Posible Fuga de Agua Detectada',
            location: 'Casa 42, Ortigosa de Cameros (Familia Martínez)',
            time: 'Hace 5 min',
            status: 'Crítico',
            badgeClass: 'badge-critical'
        },
        {
            id: 'ALT-991',
            type: 'security',
            icon: 'fas fa-shield-alt icon-security',
            title: 'Caída de Tensión / Corte Eléctrico',
            location: 'Chalet 5, Pradillo (Segunda Residencia)',
            time: 'Hace 22 min',
            status: 'Revisar',
            badgeClass: 'badge-warning'
        },
        {
            id: 'ALT-990',
            type: 'temp',
            icon: 'fas fa-snowflake',
            style: 'background: rgba(59, 130, 246, 0.1); color: #60a5fa;',
            title: 'Alerta Helada: Temperatura Interior < 4ºC',
            location: 'Casa 12, Torrecilla en Cameros',
            time: 'Hace 1 hora',
            status: 'Controlado',
            badgeClass: 'badge-success'
        }
    ];

    const alertsContainer = document.getElementById('alerts-list');
    
    alerts.forEach(alert => {
        const iconStyle = alert.style ? `style="${alert.style}"` : '';
        const html = `
            <div class="list-item">
                <div class="item-info">
                    <div class="item-icon" ${iconStyle}>
                        <i class="${alert.icon}"></i>
                    </div>
                    <div class="item-details">
                        <h4>${alert.title}</h4>
                        <p><i class="fas fa-map-marker-alt" style="margin-right:4px;"></i> ${alert.location} • ${alert.time}</p>
                    </div>
                </div>
                <div class="item-actions">
                    <span class="badge ${alert.badgeClass}">${alert.status}</span>
                </div>
            </div>
        `;
        alertsContainer.innerHTML += html;
    });

    // ==========================================
    // MOCK DATA: PRM - Gestión de Gremios (Tickets)
    // ==========================================
    const tickets = [
        {
            partner: 'Fontanería Ruiz (Socio #001)',
            job: 'Reparación de tubería (Alerta ALT-985)',
            status: 'En Progreso',
            progress: 60,
            color: 'var(--brand-primary)'
        },
        {
            partner: 'Electricidad Gómez (Socio #004)',
            job: 'Revisión cuadro eléctrico por chispas',
            status: 'Asignado (En ruta)',
            progress: 10,
            color: 'var(--status-warning)'
        },
        {
            partner: 'ServiLimpiezas (Staff Propio)',
            job: 'Limpieza fin de obra - Casa 8',
            status: 'Completado',
            progress: 100,
            color: 'var(--status-success)'
        }
    ];

    const ticketsContainer = document.getElementById('tickets-list');

    tickets.forEach(ticket => {
        const html = `
            <div class="list-item" style="flex-direction: column; align-items: stretch; gap: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div class="item-info">
                        <div class="item-icon icon-partner">
                            <i class="fas fa-hard-hat"></i>
                        </div>
                        <div class="item-details">
                            <h4>${ticket.partner}</h4>
                            <p>${ticket.job}</p>
                        </div>
                    </div>
                    <span style="font-size: 0.8rem; color: var(--text-secondary);">${ticket.status}</span>
                </div>
                <div class="progress-bar-bg" style="height: 6px; background-color: var(--bg-main);">
                    <div class="progress-bar-fill" style="width: ${ticket.progress}%; background-color: ${ticket.color}"></div>
                </div>
            </div>
        `;
        ticketsContainer.innerHTML += html;
    });

    // ==========================================
    // MOCK DATA: CRM - Últimas Suscripciones
    // ==========================================
    const subs = [
        { client: 'J. Carlos Pérez', location: 'Villanueva de Cameros', plan: 'Premium (149€)', kit: '<span style="color:var(--status-success)"><i class="fas fa-check-circle"></i> Instalado</span>' },
        { client: 'Marta Fernández', location: 'Ortigosa de Cameros', plan: 'Medio (89€)', kit: '<span style="color:var(--status-warning)"><i class="fas fa-clock"></i> Pendiente (Mañana)</span>' },
        { client: 'Familia López', location: 'Nieva de Cameros', plan: 'Simple (49€)', kit: '<span style="color:var(--text-secondary)">No aplica</span>' }
    ];

    const subsContainer = document.getElementById('subs-list');

    subs.forEach(sub => {
        const html = `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                <td style="padding: 12px 0;">
                    <div style="font-weight: 500;">${sub.client}</div>
                    <div style="font-size: 0.75rem; color: var(--text-secondary);">${sub.location}</div>
                </td>
                <td style="padding: 12px 0; font-size: 0.9rem;">
                    <span style="background: rgba(136, 201, 161, 0.1); color: var(--brand-primary); padding: 3px 8px; border-radius: 4px;">${sub.plan}</span>
                </td>
                <td style="padding: 12px 0; font-size: 0.85rem;">
                    ${sub.kit}
                </td>
            </tr>
        `;
        subsContainer.innerHTML += html;
    });

});
