FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY InventoryHubTest.slnx .
COPY Shared/Shared.csproj Shared/
COPY Client/Client.csproj Client/
COPY Server/Server.csproj Server/
RUN dotnet restore InventoryHubTest.slnx

COPY Shared/ Shared/
COPY Client/ Client/
COPY Server/ Server/
RUN dotnet publish Client/Client.csproj \
        --configuration Release \
        --output /app/client \
        --no-restore \
    && dotnet publish Server/Server.csproj \
        --configuration Release \
        --output /app/server \
        --no-restore \
    && sed -i 's#"ApiBaseUrl":[[:space:]]*"[^"]*"#"ApiBaseUrl": "/"#' /app/client/wwwroot/appsettings.json \
    && mkdir -p /app/server/wwwroot \
    && cp -a /app/client/wwwroot/. /app/server/wwwroot/

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/server .

ENV ASPNETCORE_URLS=http://0.0.0.0:10000
EXPOSE 10000

ENTRYPOINT ["dotnet", "Server.dll"]
