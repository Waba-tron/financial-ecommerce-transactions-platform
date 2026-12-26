using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Payments.Commands.ProcessPaymentWebhook;

public record ProcessPaymentWebhookCommand(
    string Payload,
    string SignatureHeader
) : IRequest<Unit>;
