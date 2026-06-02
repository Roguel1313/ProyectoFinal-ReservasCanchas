import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
    const [stats, setStats] = useState({ canchas: 0, deportes: 0, reservas: 0 });

    const dataGrafica = [
        { name: 'Lunes', ingresos: 750 },
        { name: 'Martes', ingresos: 1250 },
        { name: 'Miércoles', ingresos: 900 },
        { name: 'Jueves', ingresos: 1800 },
        { name: 'Viernes', ingresos: 2200 },
        { name: 'Sábado', ingresos: 3100 },
        { name: 'Domingo', ingresos: 2500 },
    ];

    useEffect(() => {
        async function cargarContadores() {
            try {
                const [resCanchas, resDeportes, resReservas] = await Promise.all([
                    api.get('/canchas'),
                    api.get('/deportes'),
                    api.get('/reservas')
                ]);
                setStats({
                    canchas: resCanchas.data.length,
                    deportes: resDeportes.data.length,
                    reservas: resReservas.data.length
                });
            } catch (error) {
                console.error("Error al cargar estadísticas", error);
            }
        }
        cargarContadores();
    }, []);

    const cardStyle = (bg) => ({
        flex: 1,
        padding: '24px',
        background: '#FFFFFF',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
        borderLeft: `6px solid ${bg}`
    });

    return (
        <div style={{ fontFamily: 'Arial, sans-serif' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.75rem', color: '#0F172A', margin: '0 0 4px 0', fontWeight: '700' }}>Panel de Control</h1>
                <p style={{ color: '#64748B', margin: 0, fontSize: '0.95rem' }}>Indicadores clave de rendimiento y ocupación actual.</p>
            </div>
            
            <div style={{ display: 'flex', gap: '24px', marginBottom: '40px' }}>
                <div style={cardStyle('#3B82F6')}>
                    <h3 style={{ margin: '0 0 8px 0', color: '#64748B', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Disciplinas</h3>
                    <p style={{ fontSize: '2.25rem', margin: 0, fontWeight: '700', color: '#1E293B' }}>{stats.deportes}</p>
                </div>
                <div style={cardStyle('#10B981')}>
                    <h3 style={{ margin: '0 0 8px 0', color: '#64748B', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Canchas Registradas</h3>
                    <p style={{ fontSize: '2.25rem', margin: 0, fontWeight: '700', color: '#1E293B' }}>{stats.canchas}</p>
                </div>
                <div style={cardStyle('#6366F1')}>
                    <h3 style={{ margin: '0 0 8px 0', color: '#64748B', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total de Reservas</h3>
                    <p style={{ fontSize: '2.25rem', margin: 0, fontWeight: '700', color: '#1E293B' }}>{stats.reservas}</p>
                </div>
            </div>

            <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <h3 style={{ margin: '0 0 24px 0', color: '#1E293B', fontSize: '1.1rem', fontWeight: '600' }}>Proyección de Ingresos Semanales ($ MXN)</h3>
                <div style={{ width: '100%', height: 320 }}>
                    <ResponsiveContainer>
                        <BarChart data={dataGrafica}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                            <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                            <YAxis stroke="#94A3B8" fontSize={12} />
                            <Tooltip cursor={{ fill: '#F8FAFC' }} />
                            <Bar dataKey="ingresos" fill="#3B82F6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}