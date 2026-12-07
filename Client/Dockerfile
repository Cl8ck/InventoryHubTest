FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY Shared/Shared.csproj Shared/
COPY Client/Client.csproj Client/
RUN dotnet restore Client/Client.csproj

COPY Shared/ Shared/
COPY Client/ Client/

ARG API_BASE_URL
RUN test -n "$API_BASE_URL" \
    && dotnet publish Client/Client.csproj \
        --configuration Release \
        --output /app/publish \
        --no-restore \
    && sed -i "s|\"ApiBaseUrl\": *\"[^\"]*\"|\"ApiBaseUrl\": \"${API_BASE_URL}\"|" /app/publish/wwwroot/appsettings.json

FROM nginx:stable-alpine AS runtime
COPY Client/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/publish/wwwroot/ /usr/share/nginx/html/

EXPOSE 10000
