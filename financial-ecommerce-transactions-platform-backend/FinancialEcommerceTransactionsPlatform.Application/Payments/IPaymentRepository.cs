using FinancialEcommerceTransactionsPlatform.Domain.Payments;

namespace FinancialEcommerceTransactionsPlatform.Application.Payments;

public interface IPaymentRepository
{
    Task AddAsync(Payment payment, CancellationToken cancellationToken = default);
}
