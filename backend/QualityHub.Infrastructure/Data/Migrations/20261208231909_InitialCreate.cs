using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace QualityHub.Infrastructure.Data.Migrations;

/// <inheritdoc />
public partial class _20261208231909_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Defects",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Title = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                Description = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: false),
                Severity = table.Column<int>(type: "int", nullable: false),
                Status = table.Column<int>(type: "int", nullable: false),
                AssignedTo = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Defects", x => x.Id);
            });

        migrationBuilder.InsertData(
            table: "Defects",
            columns: new[] { "Id", "AssignedTo", "CreatedAt", "Description", "Severity", "Status", "Title", "UpdatedAt" },
            values: new object[,]
            {
                { 1, "Alex Morgan", new DateTime(2026, 11, 20, 0, 0, 0, 0, DateTimeKind.Utc), "Users cannot log in using valid credentials.", 4, 1, "Login fails with valid credentials", null },
                { 2, "Sarah Wilson", new DateTime(2026, 11, 21, 0, 0, 0, 0, DateTimeKind.Utc), "Dashboard takes more than 10 seconds to load.", 3, 2, "Dashboard loading slowly", null },
                { 3, "James Taylor", new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), "Incorrect error message appears on the registration form.", 2, 1, "Incorrect validation message", null },
                { 4, "Emily Brown", new DateTime(2026, 11, 23, 0, 0, 0, 0, DateTimeKind.Utc), "Navigation menu is misaligned on mobile devices.", 1, 3, "Navigation menu alignment", null },
                { 5, "Daniel Smith", new DateTime(2026, 11, 24, 0, 0, 0, 0, DateTimeKind.Utc), "Clicking the export button does not generate a report.", 3, 1, "Export report button not working", null }
            });

        migrationBuilder.CreateIndex(
            name: "IX_Defects_Severity",
            table: "Defects",
            column: "Severity");

        migrationBuilder.CreateIndex(
            name: "IX_Defects_Status",
            table: "Defects",
            column: "Status");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Defects");
    }
}
