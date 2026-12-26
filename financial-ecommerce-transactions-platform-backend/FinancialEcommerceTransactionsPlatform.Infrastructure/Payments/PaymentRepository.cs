using FinancialEcommerceTransactionsPlatform.Application.Payments;
using FinancialEcommerceTransactionsPlatform.Domain.Payments;
using FinancialEcommerceTransactionsPlatform.Infrastructure.Data;
                               
namespace FinancialEcommerceTransactionsPlatform.Infrastructure.Payments;

public class PaymentRepository : IPaymentRepository
{
    private readonly ApplicationDbContext _context;

    public PaymentRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task AddAsync(Payment payment, CancellationToken cancellationToken = default)
    {
        await _context.Payments.AddAsync(payment, cancellationToken);
        await _context.SaveChangesAsync(cancellationToken);
    }
}
