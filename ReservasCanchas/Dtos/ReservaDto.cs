using System;

namespace ReservasCanchas.Dtos
{
    public class ReservaDto
    {
        public int Id { get; set; }
        public int CanchaId { get; set; }
        public string CanchaNombre { get; set; } = string.Empty;
        public int UsuarioId { get; set; }
        public string UsuarioNombre { get; set; } = string.Empty;
        public DateTime FechaReserva { get; set; }
        public TimeSpan HoraInicio { get; set; }
        public TimeSpan HoraFin { get; set; }
        public string Estado { get; set; } = "Activa";
        public decimal Total { get; set; }
    }

    public class ReservaCreateDto
    {
        public int CanchaId { get; set; }
        public int UsuarioId { get; set; }
        public DateTime FechaReserva { get; set; }
        public TimeSpan HoraInicio { get; set; }
        public TimeSpan HoraFin { get; set; }
    }
}