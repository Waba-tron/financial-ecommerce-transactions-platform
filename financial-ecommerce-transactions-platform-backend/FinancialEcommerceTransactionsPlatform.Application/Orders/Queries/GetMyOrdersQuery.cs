using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Orders.Queries;

public record GetMyOrdersQuery(int UserId) : IRequest<List<OrderDto>>;

