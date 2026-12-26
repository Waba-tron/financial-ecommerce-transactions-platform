using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Orders.Commands.Checkout;

public record CheckoutCommand(int UserId) : IRequest<OrderDto>;
