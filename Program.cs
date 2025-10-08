using System.Security.Claims;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Transactions;
using Domain.Shared;
using Hangfire;
using Hangfire.Logging.LogProviders;
using Hangfire.MemoryStorage;
using Hangfire.MySql;
using lapr5_2024_25_g5.Domain;
using lapr5_2024_25_g5.Infrastructure;
using lapr5_2024_25_g5.Infrastructure.Appointment;
using lapr5_2024_25_g5.Infrastructure.Operation;
using lapr5_2024_25_g5.Infrastructure.OperationType;
using lapr5_2024_25_g5.Infrastructure.Patient;
using lapr5_2024_25_g5.Infrastructure.Room;
using lapr5_2024_25_g5.Infrastructure.Specialization;
using lapr5_2024_25_g5.Infrastructure.Staff;
using lapr5_2024_25_g5.Services;
using lapr5_2024_25_g5.Services.Appointment;
using lapr5_2024_25_g5.Services.Notification;
using lapr5_2024_25_g5.Services.Operation;
using lapr5_2024_25_g5.Services.OperationType;
using lapr5_2024_25_g5.Services.Specialization;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using EmailService = lapr5_2024_25_g5.Services.Notification.EmailService;

var builder = WebApplication.CreateBuilder(args);

// Add CORS configuration to allow any origin
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAnyOrigin", builder =>
    {
        builder.WithOrigins("http://localhost:4200", "https://10.9.10.5:4200", "http://localhost:4400")
               .AllowAnyMethod()
               .AllowAnyHeader()
               .AllowCredentials();
    });
});

// Add services to the container.
builder.Services.Configure<IdentityOptions>(options =>
{
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
    options.Lockout.MaxFailedAccessAttempts = 3;
    options.Lockout.AllowedForNewUsers = true;
});
var connectionString = "Server=vsgate-s1.dei.isep.ipp.pt;Port=11365;Database=gil;Uid=root;Pwd=Dyz7i19fOCRv;Allow User Variables=true;Pooling=true;";

builder.Services.AddHangfire(config =>
{
    GlobalConfiguration.Configuration.UseLogProvider(new ColouredConsoleLogProvider());

    config.UseStorage(new MySqlStorage(
        connectionString,
        new MySqlStorageOptions
        {
            TransactionIsolationLevel = (IsolationLevel?)System.Data.IsolationLevel.ReadCommitted,
            QueuePollInterval = TimeSpan.FromSeconds(15), // Adjust as needed
            JobExpirationCheckInterval = TimeSpan.FromHours(1), // Cleanup interval
            DashboardJobListLimit = 5000, // Jobs to display in the dashboard
            TablesPrefix = "Hangfire_" // Prefix for the Hangfire tables
        }));
});builder.Services.AddHangfireServer();
builder.Services.AddTransient<IEmailService, EmailService>();
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddTransient<IPatientService, PatientService>();
builder.Services.AddTransient<IStaffService, StaffService>();
builder.Services.AddTransient<IUnitOfWork, UnitOfWork>();
builder.Services.AddTransient<IUserService, UserService>();
builder.Services.AddTransient<IUserRepository, UserRepository>();
builder.Services.AddTransient<IPatientRepository, PatientRepository>();
builder.Services.AddTransient<IStaffRepository, StaffRepository>();
builder.Services.AddTransient<IOperationTypeRepository, OperationTypeRepository>();
builder.Services.AddTransient<IOperationTypeService, OperationTypeService>();
builder.Services.AddTransient<ISpecializationService, SpecializationService>();
builder.Services.AddTransient<ISpecializationRepository, SpecializationRepository>();
builder.Services.AddTransient<IOperationRepository, OperationRepository>();
builder.Services.AddTransient<IOperationService, OperationService>();
builder.Services.AddTransient<IRoomService, RoomService>();
builder.Services.AddTransient<IRoomRepository, RoomRepository>(); 
builder.Services.AddTransient<IAppointmentService, AppointmentService>();
builder.Services.AddTransient<IAppointmentRepository, AppointmentRepository>();
builder.Services.AddDbContext<HospitalContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString))
        .LogTo(Console.WriteLine, LogLevel.Information)
        .EnableSensitiveDataLogging()
        .EnableDetailedErrors());


builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("STAFF",
        policy => policy.RequireRole("DOCTOR", "NURSE", "ADMIN", "TECHNICIAN"));
    options.AddPolicy("PATIENT",
        policy => policy.RequireRole("PATIENT"));
});

builder.Services.AddAuthentication(options =>
    {
        options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    })
    .AddCookie(CookieAuthenticationDefaults.AuthenticationScheme, options =>
    {
        options.LoginPath = "/login/login";
        options.AccessDeniedPath = "/login/logout";
        options.ExpireTimeSpan = TimeSpan.FromMinutes(30);
        options.SlidingExpiration = true;
    })
    .AddGoogle(options =>
    {
        options.ClientId = builder.Configuration["Google:ClientId"];
        options.ClientSecret = builder.Configuration["Google:ClientSecret"];
        options.SaveTokens = true;

        options.Events.OnCreatingTicket = async context =>
        {
            var claimsIdentity = (ClaimsIdentity)context.Principal.Identity;
            var claims = context.Principal.Identities.FirstOrDefault().Claims;
            var email = claims.FirstOrDefault(x => x.Type == ClaimTypes.Email)?.Value;

            var repo = context.HttpContext.RequestServices.GetRequiredService<IUserRepository>();
            var user = repo.GetByEmailAsync(email);
            if (user.Result == null)
            {
                claimsIdentity.AddClaim(new Claim(ClaimTypes.Role, "PATIENT"));
            }
            else
            {
                claimsIdentity.AddClaim(new Claim(ClaimTypes.Role, user.Result.Role.ToString()));
            }
        };

        options.Events.OnAccessDenied = async context =>
        {
            var emailService = context.HttpContext.RequestServices.GetRequiredService<IEmailService>();
            var userManager = context.HttpContext.RequestServices.GetRequiredService<UserManager<User>>();

            var email = context.HttpContext.User.Claims
                .FirstOrDefault(c => c.Type == ClaimTypes.Email)?.Value;

            if (email != null)
            {
                var user = await userManager.FindByEmailAsync(email);
        
                if (user != null && await userManager.IsLockedOutAsync(user))
                {
                    var adminEmail = "goncalomeridaos@gmail.com";
                    var subject = "User Account Locked";
                    var body =
                        $"The user account with email {user.Email} has been locked out due to multiple failed login attempts.";

                    var result = await emailService.SendEmailAsync(adminEmail, body, subject);
                    Console.WriteLine(result);
                }
            }

            context.Response.Redirect(context.Options.AccessDeniedPath);
        };
    });

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter(JsonNamingPolicy.CamelCase,
            allowIntegerValues: false));
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });

var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
app.UseHangfireDashboard("/hangfire");
app.UseHttpsRedirection();

// Apply the CORS policy globally
app.UseCors("AllowAnyOrigin");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
