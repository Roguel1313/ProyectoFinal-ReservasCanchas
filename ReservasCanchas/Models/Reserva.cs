using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ReservasCanchas.Models
{
    public class Reserva
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int CanchaId { get; set; }
        
        [ForeignKey("CanchaId")]
        public Cancha? Cancha { get; set; }

        [Required]
        public int UsuarioId { get; set; }
        
        [ForeignKey("UsuarioId")]
        public Usuario? Usuario { get; set; }

        [Required]
        public DateTime FechaReserva { get; set; }

        [Required]
        public TimeSpan HoraInicio { get; set; }

        [Required]
        public TimeSpan HoraFin { get; set; }

        [Required]
        public string Estado { get; set; } = "Activa"; // Activa o Cancelada

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal Total { get; set; }

        public DateTime FechaCreacion { get; set; } = DateTime.Now;
    }
}