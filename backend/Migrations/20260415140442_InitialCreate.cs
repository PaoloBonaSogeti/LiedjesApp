using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace MyTestApp.Api.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Genres",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Value = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Label = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Genres", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Liedjes",
                columns: table => new
                {
                    TechnicalId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    LiedjesId = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Title = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    GenreId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Liedjes", x => x.TechnicalId);
                    table.ForeignKey(
                        name: "FK_Liedjes_Genres_GenreId",
                        column: x => x.GenreId,
                        principalTable: "Genres",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.InsertData(
                table: "Genres",
                columns: new[] { "Id", "Label", "Value" },
                values: new object[,]
                {
                    { new Guid("00000000-0000-0000-0000-000000000001"), "Standaard", "standaard" },
                    { new Guid("00000000-0000-0000-0000-000000000002"), "Kerst", "kerst" },
                    { new Guid("00000000-0000-0000-0000-000000000003"), "Carnaval", "carnaval" },
                    { new Guid("00000000-0000-0000-0000-000000000004"), "Koningsdag", "koningsdag" },
                    { new Guid("00000000-0000-0000-0000-000000000005"), "Anders", "anders" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Liedjes_GenreId",
                table: "Liedjes",
                column: "GenreId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Liedjes");

            migrationBuilder.DropTable(
                name: "Genres");
        }
    }
}
