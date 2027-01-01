# FinanceEcom

A financial products e-commerce platform: a .NET 10 Web API backend and a Next.js 16
storefront with an admin area.

- `financial-ecommerce-transactions-platform-backend` — ASP.NET Core API, SQLite, JWT auth
- `financial-ecommerce-transactions-platform-frontend` — Next.js (App Router), MUI, Auth.js

## Prerequisites

| Tool | Version |
| --- | --- |
| .NET SDK | 10.0 or later |


## 1. Start the backend

```bash
cd financial-ecommerce-transactions-platform-backend/FinancialEcommerceTransactionsPlatform.API
dotnet run --launch-profile http
```

The API listens on **http://localhost:5041**, with Swagger at
**http://localhost:5041/swagger**.

Use `--launch-profile https` instead if you want TLS; that adds
**https://localhost:7288** and may prompt you to trust the dev certificate
(`dotnet dev-certs https --trust`).

No database setup is needed. The API creates a SQLite file (`EcomBackend.db`) next to
the project on startup and seeds it.

> **The database is wiped on every start.** `Program.cs` calls
> `EnsureDeleted()` before `EnsureCreated()`, so any products you add, carts, and orders
> are gone the next time you run the API. Seed data comes back; your own data does not.

## 2. Start the frontend

In a second terminal:

```bash
cd financial-ecommerce-transactions-platform-frontend
npm install
```

Create `.env.local` in that folder. **Auth.js will not start without a secret** — sign-in
fails with `MissingSecret` and the app only renders its public page.

```bash
# generates the file for you
npx auth secret
```

Or write it by hand:

```ini
AUTH_SECRET=<any random 32+ character string>
# Optional. Defaults to http://localhost:5041
ECOM_API_URL=http://localhost:5041
```

Then:

```bash
npm run dev
```

Open **http://localhost:3000**.

`.env.local` is gitignored, so each clone needs its own.

## 3. Sign in

Two users are seeded:

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@com` | `Admin1234` |
| Customer | `customer@com` | `PasswordPassword123` |

Sign in as the admin to reach `/admin`, where you can add, edit and delete products.
The customer account can browse, add to cart and place orders.

These are development credentials that live in source control. Change them before
deploying anywhere real.

## What you get out of the box

The seed creates 6 product types (Loan, Credit Card, Insurance, Mutual Fund, Savings,
Fixed Deposit) and a catalogue of products, so `/shop` has content immediately.

## Routes

| Path | Access |
| --- | --- |
| `/` | Public — sign in / register |
| `/shop`, `/checkout`, `/orders` | Signed-in users |
| `/admin` | Admin role only |

Unauthenticated requests to a protected path redirect to `/`. These rules live in
`proxy.ts`.

## Stripe checkout

Payment uses Stripe and needs keys the repo does not ship. Without them the rest of the
app works, but completing a checkout fails. To enable it, add a `Stripe` section to the
API's configuration — user secrets keep it out of git:

```bash
cd financial-ecommerce-transactions-platform-backend/FinancialEcommerceTransactionsPlatform.API
dotnet user-secrets set "Stripe:SecretKey" "sk_test_..."
dotnet user-secrets set "Stripe:PublishableKey" "pk_test_..."
dotnet user-secrets set "Stripe:WebhookSecret" "whsec_..."
```


**Your data disappeared** — expected. See the database note above.

## Ports

| Service | URL |
| --- | --- |
| Frontend | http://localhost:3000 |
| API (http) | http://localhost:5041/swagger
