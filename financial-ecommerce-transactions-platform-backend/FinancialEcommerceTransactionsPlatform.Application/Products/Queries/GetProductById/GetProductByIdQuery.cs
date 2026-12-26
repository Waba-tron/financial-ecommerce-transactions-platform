using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Products.Queries.GetProductById;

public record GetProductByIdQuery(int Id) : IRequest<ProductDto?>;
