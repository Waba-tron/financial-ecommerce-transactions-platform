using FinancialEcommerceTransactionsPlatform.Application.Common.Interfaces;
using FinancialEcommerceTransactionsPlatform.Application.Payments;
using FinancialEcommerceTransactionsPlatform.Infrastructure.Auth;
using FinancialEcommerceTransactionsPlatform.Infrastructure.Config;
using FinancialEcommerceTransactionsPlatform.Infrastructure.Data;
using FinancialEcommerceTransactionsPlatform.Infrastructure.Payments;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace FinancialEcommerceTransactionsPlatform.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseSqlite(configuration.GetConnectionString("DefaultConnection")));

        services.AddScoped<IApplicationDbContext>(provider =>
            provider.GetRequiredService<ApplicationDbContext>());

        services.Configure<JwtOptions>(configuration.GetSection("Jwt"));
        services.AddSingleton<IJwtTokenService, JwtTokenService>();
        services.AddSingleton<IPasswordHasher, BCryptPasswordHasher>();

        services.Configure<StripeSettings>(configuration.GetSection("Stripe"));
        services.AddScoped<IPaymentGateway, StripePaymentGateway>();
        services.AddScoped<IPaymentRepository, PaymentRepository>();

        return services;
    }
}
