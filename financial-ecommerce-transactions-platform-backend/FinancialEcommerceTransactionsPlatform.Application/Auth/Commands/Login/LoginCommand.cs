using MediatR;

namespace FinancialEcommerceTransactionsPlatform.Application.Auth.Commands.Login;

public record LoginCommand(string Email, string Password) : IRequest<AuthResponse>;
