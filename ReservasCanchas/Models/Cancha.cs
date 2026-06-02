using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservasCanchas.Models
{
    public class Cancha
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [Required]
        public string Descripcion { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal PrecioPorHora { get; set; }

        [Required]
        public int Capacidad { get; set; }

        public string ImagenUrl { get; set; } = string.Empty;

        // FK hacia Deporte
        [Required]
        public int DeporteId { get; set; }
        
        [ForeignKey("DeporteId")]
        public Deporte? Deporte { get; set; }

        // Relación: Una cancha tiene muchas reservas
        public ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();
    }
}