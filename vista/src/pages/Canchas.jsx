import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

export default function Canchas() {
    const [canchas, setCanchas] = useState([]);

    useEffect(() => {
        async function obtenerCanchas() {
            try {
                const response = await api.get('/canchas');
                setCanchas(response.data);
            } catch (error) {
                console.error("Error al traer las canchas:", error);
            }
        }
        obtenerCanchas();
    }, []);

    // Función para renombrar institucionalmente las instalaciones
    const mapearNombreITH = (id, nombreOriginal) => {
        if (id === 1) return "Cancha Fútbol ITH";
        if (id === 2) return "Básquetbol Sala ITH";
        if (id === 3) return "Tenis ITH";
        return nombreOriginal;
    };

    const limpiarTexto = (texto) => texto ? texto.replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '') : '';

    return (
        <div style={{ fontFamily: 'Arial, sans-serif' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.75rem', color: '#0F172A', margin: '0 0 4px 0', fontWeight: '700' }}>Catálogo de Canchas</h1>
                <p style={{ color: '#64748B', margin: 0, fontSize: '0.95rem' }}>Instalaciones disponibles para asignación de eventos y rentas.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                {canchas.map(cancha => {
                    const precioAjustado = cancha.precioPorHora - 200;
                    const nombreInstitucional = mapearNombreITH(cancha.id, cancha.nombre);
                    
                    return (
                        <div key={cancha.id} style={{ background: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '24px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                    <span style={{ background: '#EFF6FF', color: '#2563EB', padding: '6px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        {limpiarTexto(cancha.deporteNombre) || "Instalación"}
                                    </span>
                                    <span style={{ fontSize: '0.85rem', color: '#64748B', fontWeight: '500' }}>Capacidad: {cancha.capacidad} máx.</span>
                                </div>
                                <h3 style={{ margin: '0 0 8px 0', color: '#1E293B', fontSize: '1.2rem', fontWeight: '600' }}>{nombreInstitucional}</h3>
                                <p style={{ color: '#64748B', fontSize: '0.9rem', lineHeight: '1.5', margin: '0 0 20px 0' }}>{cancha.descripcion}</p>
                            </div>
                            <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.85rem', color: '#94A3B8', textTransform: 'uppercase', fontWeight: '600' }}>Cuota por Hora</span>
                                <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10B981' }}>${precioAjustado > 0 ? precioAjustado : cancha.precioPorHora} MXN</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}