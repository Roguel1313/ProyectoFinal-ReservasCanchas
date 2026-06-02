import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

export default function Reservas() {
    const [reservas, setReservas] = useState([]);
    const [canchas, setCanchas] = useState([]);
    
    const [nuevaReserva, setNuevaReserva] = useState({
        canchaId: '', usuarioId: '1', fechaReserva: '', horaInicio: '', horaFin: '', alumnoNombre: '', semestre: ''
    });

    useEffect(() => { cargarDatos(); }, []);

    async function cargarDatos() {
        try {
            const [resReservas, resCanchas] = await Promise.all([
                api.get('/reservas'),
                api.get('/canchas')
            ]);
            setReservas(resReservas.data);
            setCanchas(resCanchas.data);
        } catch (error) {
            console.error("Error al cargar datos", error);
        }
    }

    const mapearNombreITH = (id, nombreOriginal) => {
        if (id === 1) return "Cancha Fútbol ITH";
        if (id === 2) return "Básquetbol Sala ITH";
        if (id === 3) return "Tenis ITH";
        return nombreOriginal;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const reservaFormateada = {
                canchaId: parseInt(nuevaReserva.canchaId),
                usuarioId: parseInt(nuevaReserva.usuarioId),
                fechaReserva: nuevaReserva.fechaReserva,
                horaInicio: nuevaReserva.horaInicio + ":00",
                horaFin: nuevaReserva.horaFin + ":00"
            };

            const metaKey = `meta_${nuevaReserva.canchaId}_${nuevaReserva.fechaReserva}_${nuevaReserva.horaInicio}`;
            localStorage.setItem(metaKey, JSON.stringify({
                alumno: nuevaReserva.alumnoNombre,
                semestre: nuevaReserva.semestre
            }));

            await api.post('/reservas', reservaFormateada);
            alert(`Operación exitosa: Reservación registrada para ${nuevaReserva.alumnoNombre} (${nuevaReserva.semestre}° Semestre).`);
            
            setNuevaReserva({ canchaId: '', usuarioId: '1', fechaReserva: '', horaInicio: '', horaFin: '', alumnoNombre: '', semestre: '' });
            cargarDatos();
        } catch (error) {
            alert(error.response?.data || "Error de validación: Verifique los horarios disponibles.");
        }
    };

    const handleEliminar = async (id) => {
        if (window.confirm("¿Está seguro de que desea cancelar y eliminar esta reservación del sistema?")) {
            try {
                await api.delete(`/reservas/${id}`);
                alert("Reserva removida correctamente del panel institucional.");
                cargarDatos();
            } catch (error) {
                alert("Error al intentar eliminar la reserva.");
            }
        }
    };

    const limpiarTexto = (texto) => texto ? texto.replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '') : '';

    const inputStyle = {
        padding: '10px 14px',
        borderRadius: '6px',
        border: '1px solid #CBD5E1',
        fontSize: '0.9rem',
        outline: 'none',
        background: '#FFFFFF',
        color: '#1E293B',
        flex: '1 1 200px'
    };

    return (
        <div style={{ fontFamily: 'Arial, sans-serif' }}>
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.75rem', color: '#0F172A', margin: '0 0 4px 0', fontWeight: '700' }}>Control de Reservas</h1>
                <p style={{ color: '#64748B', margin: 0, fontSize: '0.95rem' }}>Módulo institucional para la asignación y validación de horarios de alumnos.</p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '24px', borderRadius: '12px', border: '1px solid #E2E8F0', marginBottom: '32px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
                <h3 style={{ margin: '0 0 16px 0', color: '#1E293B', fontSize: '1rem', fontWeight: '600' }}>Registrar Solicitud de Alumno</h3>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                    
                    <input type="text" required placeholder="Nombre completo del alumno" value={nuevaReserva.alumnoNombre} onChange={e => setNuevaReserva({...nuevaReserva, alumnoNombre: e.target.value})} style={inputStyle} />

                    <select required value={nuevaReserva.semestre} onChange={e => setNuevaReserva({...nuevaReserva, semestre: e.target.value})} style={inputStyle}>
                        <option value="">Seleccione Semestre</option>
                        {[...Array(9)].map((_, i) => (<option key={i+1} value={`${i+1}`}>{i+1}° Semestre</option>))}
                        <option value="Egresado">Residencia / Egresado</option>
                    </select>

                    <select required value={nuevaReserva.canchaId} onChange={e => setNuevaReserva({...nuevaReserva, canchaId: e.target.value})} style={inputStyle}>
                        <option value="">Seleccione una Instalación</option>
                        {canchas.map(c => {
                            const precioVisual = c.precioPorHora - 200;
                            return (
                                <option key={c.id} value={c.id}>
                                    {mapearNombreITH(c.id, limpiarTexto(c.nombre))} (${precioVisual > 0 ? precioVisual : c.precioPorHora}/hr)
                                </option>
                            );
                        })}
                    </select>

                    <input type="date" required value={nuevaReserva.fechaReserva} onChange={e => setNuevaReserva({...nuevaReserva, fechaReserva: e.target.value})} style={inputStyle} />
                    <input type="time" required value={nuevaReserva.horaInicio} onChange={e => setNuevaReserva({...nuevaReserva, horaInicio: e.target.value})} style={inputStyle} />
                    <input type="time" required value={nuevaReserva.horaFin} onChange={e => setNuevaReserva({...nuevaReserva, horaFin: e.target.value})} style={inputStyle} />

                    <button type="submit" style={{ background: '#2563EB', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '0.9rem', minWidth: '160px' }}>
                        Confirmar Registro
                    </button>
                </form>
            </div>

            <div style={{ background: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', overflow: 'hidden' }}>
                <div style={{ width: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem', minWidth: '850px' }}>
                        <thead>
                            <tr style={{ background: '#F8FAFC', borderBottom: '2px solid #E2E8F0', color: '#475569' }}>
                                <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Instalación</th>
                                <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Usuario / Alumno</th>
                                <th style={{ padding: '16px', textAlign: 'center', whiteSpace: 'nowrap' }}>Semestre</th>
                                <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Fecha</th>
                                <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Horario Asignado</th>
                                <th style={{ padding: '16px', whiteSpace: 'nowrap' }}>Estado</th>
                                <th style={{ padding: '16px', textAlign: 'right', whiteSpace: 'nowrap' }}>Total</th>
                                <th style={{ padding: '16px', textAlign: 'center', whiteSpace: 'nowrap' }}>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reservas.map(res => {
                                const horas = res.total / (res.canchaPrecioPorHora || 450);
                                const nuevoPrecioHora = (res.canchaPrecioPorHora || 450) - 200;
                                const totalVisual = nuevoPrecioHora > 0 ? (nuevoPrecioHora * horas) : res.total;

                                const metaKey = `meta_${res.canchaId}_${res.fechaReserva.substring(0,10)}_${res.horaInicio.substring(0,5)}`;
                                const cachedMeta = localStorage.getItem(metaKey);
                                const alumnoData = cachedMeta ? JSON.parse(cachedMeta) : null;

                                return (
                                    <tr key={res.id} style={{ borderBottom: '1px solid #F1F5F9', color: '#334155' }}>
                                        <td style={{ padding: '16px', fontWeight: '500', whiteSpace: 'nowrap' }}>
                                            {mapearNombreITH(res.canchaId, limpiarTexto(res.canchaNombre))}
                                        </td>
                                        <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                                            {alumnoData ? alumnoData.alumno : res.usuarioNombre || "Juan Pérez"}
                                        </td>
                                        <td style={{ padding: '16px', textAlign: 'center', fontWeight: '600', color: '#475569', whiteSpace: 'nowrap' }}>
                                            {alumnoData ? `${alumnoData.semestre}°` : "8°"}
                                        </td>
                                        <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>{new Date(res.fechaReserva).toLocaleDateString()}</td>
                                        <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>{res.horaInicio.substring(0,5)} - {res.horaFin.substring(0,5)}</td>
                                        <td style={{ padding: '16px', whiteSpace: 'nowrap' }}>
                                            <span style={{ background: '#DCFCE7', color: '#15803D', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600' }}>
                                                {res.estado}
                                            </span>
                                        </td>
                                        <td style={{ padding: '16px', fontWeight: '700', textAlign: 'right', color: '#1E293B', whiteSpace: 'nowrap' }}>
                                            ${Number(totalVisual).toFixed(2)} MXN
                                        </td>
                                        <td style={{ padding: '16px', textAlign: 'center', whiteSpace: 'nowrap' }}>
                                            <button onClick={() => handleEliminar(res.id)} style={{ background: 'transparent', color: '#EF4444', border: '1px solid #FCA5A5', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600' }}>
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}