namespace ReservasCanchas.Dtos
{
    public class CanchaDto
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Descripcion { get; set; } = string.Empty;
        public decimal PrecioPorHora { get; set; }
        public int Capacidad { get; set; }
        public string ImagenUrl { get; set; } = string.Empty;
        public int DeporteId { get; set; }
        public string DeporteNombre { get; set; } = string.Empty; // Para que el Front no adivine el ID
    }

    public class CanchaCreateDto
    {
        public string Nombre { get; set; } = string.Empty;
        public string Descripcion { get; set; } = string.Empty;
        public decimal PrecioPorHora { get; set; }
        public int Capacidad { get; set; }
        public string ImagenUrl { get; set; } = string.Empty;
        public int DeporteId { get; set; }
    }
}