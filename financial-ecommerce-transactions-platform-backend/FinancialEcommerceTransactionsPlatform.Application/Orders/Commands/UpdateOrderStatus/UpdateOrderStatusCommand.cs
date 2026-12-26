using FinancialEcommerceTransactionsPlatform.Domain.Entities;
using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Orders.Commands.UpdateOrderStatus;

public record UpdateOrderStatusCommand(int OrderId, OrderStatus NewStatus) : IRequest<OrderDto>;
