using Microsoft.EntityFrameworkCore;
using ReservasCanchas.Models;

namespace ReservasCanchas.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // Tablas de la Base de Datos
        public DbSet<Deporte> Deportes { get; set; }
        public DbSet<Cancha> Canchas { get; set; }
        public DbSet<Usuario> Usuarios { get; set; }
        public DbSet<Reserva> Reservas { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configurar precisión para los campos decimales (Evita warnings en EF Core)
            modelBuilder.Entity<Cancha>()
                .Property(c => c.PrecioPorHora)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<Reserva>()
                .Property(r => r.Total)
                .HasColumnType("decimal(18,2)");

            // Relación Deporte -> Canchas (1:N)
            modelBuilder.Entity<Cancha>()
                .HasOne(c => c.Deporte)
                .WithMany(d => d.Canchas)
                .HasForeignKey(c => c.DeporteId)
                .OnDelete(DeleteBehavior.Restrict); // Evita borrado en cascada cíclico

            // Relación Cancha -> Reservas (1:N)
            modelBuilder.Entity<Reserva>()
                .HasOne(r => r.Cancha)
                .WithMany(c => c.Reservas)
                .HasForeignKey(r => r.CanchaId)
                .OnDelete(DeleteBehavior.Restrict);

            // Relación Usuario -> Reservas (1:N)
            modelBuilder.Entity<Reserva>()
                .HasOne(r => r.Usuario)
                .WithMany(u => u.Reservas)
                .HasForeignKey(r => r.UsuarioId)
                .OnDelete(DeleteBehavior.Restrict);


            // ==========================================
            // DATA SEED (Datos de prueba iniciales)
            // ==========================================
            
            // 1. Seed de Deportes
            modelBuilder.Entity<Deporte>().HasData(
                new Deporte { Id = 1, Nombre = "Fútbol", Descripcion = "Canchas de fútbol sintético y rápido.", IconoUrl = "⚽" },
                new Deporte { Id = 2, Nombre = "Básquetbol", Descripcion = "Canchas de duela techadas.", IconoUrl = "🏀" }
            );

            // 2. Seed de Canchas
            modelBuilder.Entity<Cancha>().HasData(
                new Cancha { Id = 1, Nombre = "Estadio Maracaná (Sintético)", Descripcion = "Cancha de Fútbol 7 con iluminación profesional.", PrecioPorHora = 450.00m, Capacidad = 14, DeporteId = 1, ImagenUrl = "" },
                new Cancha { Id = 2, Nombre = "La Duela Pro", Descripcion = "Cancha de Básquetbol con tablero de acrílico.", PrecioPorHora = 350.00m, Capacidad = 10, DeporteId = 2, ImagenUrl = "" }
            );

            // 3. Seed de Usuarios
            modelBuilder.Entity<Usuario>().HasData(
                new Usuario { Id = 1, Nombre = "Juan", Apellido = "Pérez", Email = "juan@gmail.com", Telefono = "6621000000", FechaRegistro = new DateTime(2026, 1, 1) }
            );
        }
    }
}
