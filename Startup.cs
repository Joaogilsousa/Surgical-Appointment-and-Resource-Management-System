using System.Transactions;
using DDDSample1.Infrastructure.Shared;
using Domain.Shared;
using Hangfire;
using Hangfire.MemoryStorage;
using Hangfire.MySql;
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
using lapr5_2024_25_g5.Services.Operation;
using lapr5_2024_25_g5.Services.OperationType;
using lapr5_2024_25_g5.Services.Specialization;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace lapr5_2024_25_g5;

public class Startup
{
    public Startup(IConfiguration configuration)
    {
        Configuration = configuration;
    }

    public IConfiguration Configuration { get; }

    public void ConfigureServices(IServiceCollection services)
    {
        // Add CORS configuration to allow any origin without credentials
        services.AddCors(options =>
        {
            options.AddPolicy("AllowAnyOrigin", builder =>
            {
                builder.AllowAnyOrigin()    // Equivalent to setting Access-Control-Allow-Origin: *
                    .AllowAnyMethod()    // Allows any HTTP method (GET, POST, etc.)
                    .AllowAnyHeader();  // Allows any headers
            });
        });

        ConfigureMyServices(services);

        services.AddDbContext<HospitalContext>(opt =>
            opt.UseInMemoryDatabase("DDDSample1DB")
                .ReplaceService<IValueConverterSelector, StronglyEntityIdValueConverterSelector>());

        services.AddControllers().AddNewtonsoftJson();
        services.AddSwaggerGen();
    }

    public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
    {
        if (env.IsDevelopment())
        {
            app.UseDeveloperExceptionPage();
        }
        else
        {
            app.UseHsts();
        }

        // Apply CORS policy before routing
        app.UseCors("AllowAnyOrigin");

        app.UseHttpsRedirection();
        app.UseHangfireDashboard();
        app.UseHangfireServer();

        app.UseRouting();
        app.UseAuthorization();

        app.UseEndpoints(endpoints => { endpoints.MapControllers(); });
    }

    public void ConfigureMyServices(IServiceCollection services)
    {
        services.AddHangfire(config =>
        {
            config.UseStorage(new MySqlStorage(
                "Server=vsgate-s1.dei.isep.ipp.pt;Port=11365;Database=gil;Uid=root;Pwd=Dyz7i19fOCRv;Allow User Variables=true;"
                ,
                new MySqlStorageOptions
                {
                    TransactionIsolationLevel = (IsolationLevel?)System.Data.IsolationLevel.ReadCommitted,
                    QueuePollInterval = TimeSpan.FromSeconds(15), // Adjust as needed
                    JobExpirationCheckInterval = TimeSpan.FromHours(1), // Cleanup interval
                    DashboardJobListLimit = 5000, // Jobs to display in the dashboard
                    TablesPrefix = "Hangfire_" // Prefix for the Hangfire tables
                }));
        });        services.AddHangfireServer();
        services.AddTransient<IPatientService, PatientService>();
        services.AddTransient<IStaffService, StaffService>();
        services.AddTransient<IUnitOfWork, UnitOfWork>();
        services.AddTransient<IPatientRepository, PatientRepository>();
        services.AddTransient<IStaffRepository, StaffRepository>();
        services.AddTransient<IUserService, UserService>();
        services.AddTransient<IUserRepository, UserRepository>();
        services.AddTransient<IOperationTypeService, OperationTypeService>();
        services.AddTransient<IOperationTypeRepository, OperationTypeRepository>();
        services.AddTransient<ISpecializationService, SpecializationService>();
        services.AddTransient<ISpecializationRepository, SpecializationRepository>();
        services.AddTransient<IOperationService, OperationService>();
        services.AddTransient<IOperationRepository, OperationRepository>();
        services.AddTransient<IRoomService, RoomService>();
        services.AddTransient<IRoomRepository, RoomRepository>(); // Register IRoomRepository
        services.AddScoped<IAppointmentService, AppointmentService>();
        services.AddScoped<IAppointmentRepository, AppointmentRepository>();

    }
}
