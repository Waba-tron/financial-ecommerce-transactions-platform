using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Carts.Commands.RemoveCartItem;

public record RemoveCartItemCommand(int UserId, int ProductId) : IRequest<CartDto?>;
