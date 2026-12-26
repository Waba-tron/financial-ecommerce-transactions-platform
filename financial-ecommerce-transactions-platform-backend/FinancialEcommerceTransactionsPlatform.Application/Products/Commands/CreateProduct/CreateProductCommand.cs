using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Products.Commands.CreateProduct;

public record CreateProductCommand(string Name, string Description, decimal Price, int ProductTypeId)
    : IRequest<ProductDto>;
