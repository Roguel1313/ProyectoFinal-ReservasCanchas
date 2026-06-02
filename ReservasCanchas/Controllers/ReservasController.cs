using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ReservasCanchas.Data;
using ReservasCanchas.Models;
using ReservasCanchas.Dtos;

namespace ReservasCanchas.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReservasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReservasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Reservas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ReservaDto>>> GetReservas()
        {
            return await _context.Reservas
                .Include(r => r.Cancha)
                .Include(r => r.Usuario)
                .Select(r => new ReservaDto {
                    Id = r.Id,
                    CanchaId = r.CanchaId,
                    CanchaNombre = r.Cancha != null ? r.Cancha.Nombre : "Desconocida",
                    UsuarioId = r.UsuarioId,
                    UsuarioNombre = r.Usuario != null ? $"{r.Usuario.Nombre} {r.Usuario.Apellido}" : "Desconocido",
                    FechaReserva = r.FechaReserva,
                    HoraInicio = r.HoraInicio,
                    HoraFin = r.HoraFin,
                    Estado = r.Estado,
                    Total = r.Total
                }).ToListAsync();
        }

        // POST: api/Reservas
        [HttpPost]
        public async Task<ActionResult<ReservaDto>> PostReserva(ReservaCreateDto dto)
        {
            // 1. Validar que la cancha y el usuario existan
            var cancha = await _context.Canchas.FindAsync(dto.CanchaId);
            if (cancha == null) return BadRequest("La cancha especificada no existe.");

            var usuarioExiste = await _context.Usuarios.AnyAsync(u => u.Id == dto.UsuarioId);
            if (!usuarioExiste) return BadRequest("El usuario especificado no existe.");

            // 2. Validar que la hora de fin sea mayor a la de inicio
            if (dto.HoraFin <= dto.HoraInicio) return BadRequest("La hora de finalización debe ser mayor a la hora de inicio.");

            // 3. CONTROL DE TRASLAPES: Validar que la cancha no esté ocupada en ese horario
            var canchaOcupada = await _context.Reservas
                .AnyAsync(r => r.CanchaId == dto.CanchaId &&
                               r.FechaReserva.Date == dto.FechaReserva.Date &&
                               r.Estado == "Activa" &&
                               ((dto.HoraInicio >= r.HoraInicio && dto.HoraInicio < r.HoraFin) || 
                                (dto.HoraFin > r.HoraInicio && dto.HoraFin <= r.HoraFin) || 
                                (dto.HoraInicio <= r.HoraInicio && dto.HoraFin >= r.HoraFin)));

            if (canchaOcupada) return BadRequest("La cancha ya se encuentra reservada en el horario solicitado.");

            // 4. CALCULAR EL TOTAL DE LA RENTA AUTOMÁTICAMENTE
            TimeSpan duracion = dto.HoraFin - dto.HoraInicio;
            decimal horasTotales = (decimal)duracion.TotalHours;
            decimal totalCalculado = horasTotales * cancha.PrecioPorHora;

            // 5. Mapear y guardar la entidad
            var reserva = new Reserva {
                CanchaId = dto.CanchaId,
                UsuarioId = dto.UsuarioId,
                FechaReserva = dto.FechaReserva,
                HoraInicio = dto.HoraInicio,
                HoraFin = dto.HoraFin,
                Estado = "Activa",
                Total = totalCalculado,
                FechaCreacion = DateTime.Now
            };

            _context.Reservas.Add(reserva);
            await _context.SaveChangesAsync();

            return Ok(new ReservaDto {
                Id = reserva.Id,
                CanchaId = reserva.CanchaId,
                CanchaNombre = cancha.Nombre,
                UsuarioId = reserva.UsuarioId,
                UsuarioNombre = "Registrado", 
                FechaReserva = reserva.FechaReserva,
                HoraInicio = reserva.HoraInicio,
                HoraFin = reserva.HoraFin,
                Estado = reserva.Estado,
                Total = reserva.Total
            });
        }

        // DELETE: api/Reservas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteReserva(int id)
        {
            var reserva = await _context.Reservas.FindAsync(id);
            if (reserva == null)
            {
                return NotFound("La reserva que intenta eliminar no existe.");
            }

            _context.Reservas.Remove(reserva);
            await _context.SaveChangesAsync();

            return Ok("Reserva eliminada con éxito del sistema.");
        }
    }
}