using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ReservasCanchas.Data;
using ReservasCanchas.Models;
using ReservasCanchas.Dtos;

namespace ReservasCanchas.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CanchasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CanchasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Canchas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CanchaDto>>> GetCanchas()
        {
            return await _context.Canchas
                .Include(c => c.Deporte) // Jalar la relación del deporte
                .Select(c => new CanchaDto {
                    Id = c.Id,
                    Nombre = c.Nombre,
                    Descripcion = c.Descripcion,
                    PrecioPorHora = c.PrecioPorHora,
                    Capacidad = c.Capacidad,
                    ImagenUrl = c.ImagenUrl,
                    DeporteId = c.DeporteId,
                    DeporteNombre = c.Deporte != null ? c.Deporte.Nombre : "Sin Deporte"
                }).ToListAsync();
        }

        // POST: api/Canchas
        [HttpPost]
        public async Task<ActionResult<CanchaDto>> PostCancha(CanchaCreateDto dto)
        {
            // Validar que el deporte asignado exista de verdad
            var deporteExiste = await _context.Deportes.AnyAsync(d => d.Id == dto.DeporteId);
            if (!deporteExiste) return BadRequest("El DeporteId especificado no existe.");

            var cancha = new Cancha {
                Nombre = dto.Nombre,
                Descripcion = dto.Descripcion,
                PrecioPorHora = dto.PrecioPorHora,
                Capacidad = dto.Capacidad,
                ImagenUrl = dto.ImagenUrl,
                DeporteId = dto.DeporteId
            };

            _context.Canchas.Add(cancha);
            await _context.SaveChangesAsync();

            return Ok(new CanchaDto {
                Id = cancha.Id,
                Nombre = cancha.Nombre,
                Descripcion = cancha.Descripcion,
                PrecioPorHora = cancha.PrecioPorHora,
                Capacidad = cancha.Capacidad,
                ImagenUrl = cancha.ImagenUrl,
                DeporteId = cancha.DeporteId
            });
        }
    }
}
