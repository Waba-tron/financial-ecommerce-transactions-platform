using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Products.Commands.DeleteProduct;

public record DeleteProductCommand(int Id) : IRequest<bool>;
