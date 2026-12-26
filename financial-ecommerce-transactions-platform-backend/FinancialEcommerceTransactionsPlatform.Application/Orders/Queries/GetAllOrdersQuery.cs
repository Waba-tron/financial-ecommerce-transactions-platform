using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Orders.Queries;

public record GetAllOrdersQuery : IRequest<List<OrderDto>>;
