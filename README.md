# InventoryHub

InventoryHub is a small full-stack inventory application built as a Coursera test and student practice project. It demonstrates a Blazor WebAssembly client communicating with an ASP.NET Core API.

## Features

- View products with their name, price, stock count, and nested category.
- Add a product with a name, price, stock count, and category.
- Modify or delete products in the current session.
- Validate product input: names and categories must not be blank, price must be between `0.01` and `999999.99`, and stock cannot be negative.
- Keep product additions, modifications, and deletions in the current server session.
- Share product and category models between the client and server.

## Project structure

| Project | Purpose |
| --- | --- |
| `Client` | Blazor WebAssembly user interface. Product list is at `/products`, add form at `/products/add`, modify page at `/products/modify`, and delete page at `/products/delete`. |
| `Server` | ASP.NET Core API and server-side session storage. |
| `Shared` | Product, category, and product-creation request models used by both projects. |

## Requirements

- .NET 10 SDK

## Run locally

Start the API in one terminal:

```sh
dotnet run --project Server/Server.csproj --launch-profile http
```

The API listens at `http://localhost:5220`. In a second terminal, start the Blazor client:

```sh
dotnet run --project Client/Client.csproj --launch-profile http
```

Open `http://localhost:5136`. Use **Product List**, **Add Product**, **Modify Products**, and **Delete Products** to manage inventory. The client API URL is configured in `Client/wwwroot/appsettings.json`; development CORS origins are configured in `Server/appsettings.Development.json`.

## Product API

The API returns product data in this shape:

```json
{
  "id": 1,
  "name": "Wireless Mouse",
  "price": 29.99,
  "stock": 42,
  "category": {
    "id": 1,
    "name": "Accessories"
  }
}
```

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/products` | List the default products and products added in the current session. |
| `GET` | `/api/products/{id}` | Get a product by ID; returns `404` when it is not found. |
| `POST` | `/api/products` | Add a product to the current session; returns `201 Created`. Invalid input returns `400 Bad Request`. |
| `PUT` | `/api/products/{id}` | Modify a product in the current session; returns `404` when it is not found. Invalid input returns `400 Bad Request`. |
| `DELETE` | `/api/products/{id}` | Delete a product from the current session; returns `404` when it is not found. |

Example create request:

```json
{
  "name": "Desk Lamp",
  "price": 34.95,
  "stock": 12,
  "categoryName": "Lighting"
}
```

Request examples are also available in `Server/Products.http`. In development, the API OpenAPI document is available at `/openapi/v1.json`.

## Storage and deployment notes

Product additions, modifications, and deletions are stored in ASP.NET Core's in-memory distributed cache and associated with the browser's server-session cookie. They are not saved to a database: session changes are lost when the server restarts or the session expires, and are not shared between sessions.

## Deploy to Render

The root `render.yaml` Blueprint creates two Docker web services: an Nginx-hosted Blazor WebAssembly client and the ASP.NET Core API. In Render, create a new Blueprint from this repository and apply the configuration.

The client API URL defaults to `https://inventoryhub-api.onrender.com/` in `render.yaml`. If Render assigns the API a different hostname, update `API_BASE_URL` there and redeploy the client. The API's allowed CORS origin is read from the client service's Render hostname.

The GitHub Actions workflow at `.github/workflows/deploy-render.yml` builds the solution on pushes to `main`, then triggers a Render deployment for both services. After creating the Blueprint, create a deploy hook for each Render service and add their URLs as the GitHub repository Actions secrets `RENDER_API_DEPLOY_HOOK` and `RENDER_CLIENT_DEPLOY_HOOK`. The Blueprint disables Render's automatic deploys so deployments run through this workflow.

The app uses in-memory session storage rather than a database, so product changes are temporary and can be lost when the API restarts or the session expires. Render's free web services may also spin down when idle. Use persistent database and session storage before relying on this for durable inventory.

## GitHub Copilot assistance

GitHub Copilot assisted with development by helping implement and refine the shared product models, API controller and service, Blazor product list and add-product form, input validation, session handling, and navigation. It also helped troubleshoot build and browser-test issues and review deployment considerations. The project was built and tested locally; Copilot assistance does not imply that the application has been independently audited or deployed.

## Student project notice

© 2026 Coursera test project. For student purposes only.
