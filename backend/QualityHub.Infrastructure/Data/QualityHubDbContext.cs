using Microsoft.EntityFrameworkCore;
using QualityHub.Domain.Entities;
using QualityHub.Domain.Enums;

namespace QualityHub.Infrastructure.Data;

public class QualityHubDbContext : DbContext
{
    public QualityHubDbContext(
        DbContextOptions<QualityHubDbContext> options
    ) : base(options)
    {
    }

    public DbSet<Defect> Defects => Set<Defect>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Defect>(entity =>
        {
            entity.HasKey(d => d.Id);

            entity.Property(d => d.Title)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(d => d.Description)
                .IsRequired()
                .HasMaxLength(2000);

            entity.Property(d => d.AssignedTo)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(d => d.Severity)
                .IsRequired();

            entity.Property(d => d.Status)
                .IsRequired();

            entity.Property(d => d.CreatedAt)
                .IsRequired();

            entity.HasIndex(d => d.Status);

            entity.HasIndex(d => d.Severity);
        });

        modelBuilder.Entity<Defect>().HasData(
        new Defect
        {
            Id = 1,
            Title = "Login fails with valid credentials",
            Description = "Users cannot log in using valid credentials.",
            Severity = DefectSeverity.Critical,
            Status = DefectStatus.Open,
            AssignedTo = "Alex Morgan",
            CreatedAt = new DateTime(
                2026, 11, 20, 0, 0, 0, DateTimeKind.Utc
            )
        },
        new Defect
        {
            Id = 2,
            Title = "Dashboard loading slowly",
            Description = "Dashboard takes more than 10 seconds to load.",
            Severity = DefectSeverity.High,
            Status = DefectStatus.InProgress,
            AssignedTo = "Sarah Wilson",
            CreatedAt = new DateTime(
                2026, 11, 21, 0, 0, 0, DateTimeKind.Utc
            )
        },
        new Defect
        {
            Id = 3,
            Title = "Incorrect validation message",
            Description = "Incorrect error message appears on the registration form.",
            Severity = DefectSeverity.Medium,
            Status = DefectStatus.Open,
            AssignedTo = "James Taylor",
            CreatedAt = new DateTime(
                2026, 11, 22, 0, 0, 0, DateTimeKind.Utc
            )
        },
        new Defect
        {
            Id = 4,
            Title = "Navigation menu alignment",
            Description = "Navigation menu is misaligned on mobile devices.",
            Severity = DefectSeverity.Low,
            Status = DefectStatus.Resolved,
            AssignedTo = "Emily Brown",
            CreatedAt = new DateTime(
                2026, 11, 23, 0, 0, 0, DateTimeKind.Utc
            )
        },
        new Defect
        {
            Id = 5,
            Title = "Export report button not working",
            Description = "Clicking the export button does not generate a report.",
            Severity = DefectSeverity.High,
            Status = DefectStatus.Open,
            AssignedTo = "Daniel Smith",
            CreatedAt = new DateTime(
                2026, 11, 24, 0, 0, 0, DateTimeKind.Utc
            )
        }
    );
    }
}