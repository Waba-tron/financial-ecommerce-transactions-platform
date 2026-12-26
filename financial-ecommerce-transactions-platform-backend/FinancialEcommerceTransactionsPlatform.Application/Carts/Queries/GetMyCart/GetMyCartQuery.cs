using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Carts.Queries.GetMyCart;

public record GetMyCartQuery(int UserId) : IRequest<CartDto>;
