using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.ProductTypes.Queries.GetAllProductTypes;

public record GetAllProductTypesQuery : IRequest<List<ProductTypeDto>>;
