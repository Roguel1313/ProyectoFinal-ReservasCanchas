using System.ComponentModel.DataAnnotations;

namespace ReservasCanchas.Models
{
    public class Deporte
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [Required]
        public string Descripcion { get; set; } = string.Empty;

        public string IconoUrl { get; set; } = string.Empty;

        // Relación: Un deporte tiene muchas canchas
        public ICollection<Cancha> Canchas { get; set; } = new List<Cancha>();
    }
}