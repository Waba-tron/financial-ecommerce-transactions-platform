using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.ProductTypes.Commands.CreateProductType;

public record CreateProductTypeCommand(string Name, string? Description) : IRequest<ProductTypeDto>;
