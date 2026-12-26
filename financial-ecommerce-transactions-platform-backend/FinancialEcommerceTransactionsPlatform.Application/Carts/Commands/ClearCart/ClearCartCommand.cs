using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Carts.Commands.ClearCart;

public record ClearCartCommand(int UserId) : IRequest;
