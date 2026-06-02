using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ReservasCanchas.Data;
using ReservasCanchas.Models;
using ReservasCanchas.Dtos;

namespace ReservasCanchas.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DeportesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DeportesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<DeporteDto>>> GetDeportes()
        {
            return await _context.Deportes
                .Select(d => new DeporteDto {
                    Id = d.Id,
                    Nombre = d.Nombre,
                    Descripcion = d.Descripcion,
                    IconoUrl = d.IconoUrl
                }).ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<DeporteDto>> PostDeporte(DeporteCreateDto dto)
        {
            var deporte = new Deporte {
                Nombre = dto.Nombre,
                Descripcion = dto.Descripcion,
                IconoUrl = dto.IconoUrl
            };

            _context.Deportes.Add(deporte);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetDeportes), new { id = deporte.Id }, new DeporteDto {
                Id = deporte.Id,
                Nombre = deporte.Nombre,
                Descripcion = deporte.Descripcion,
                IconoUrl = deporte.IconoUrl
            });
        }
    }
}
