FROM node:24-alpine AS client
WORKDIR /client
COPY itransitiontask4.client/package*.json ./
RUN npm ci
COPY itransitiontask4.client/ ./
RUN npm run build

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS server
WORKDIR /src
COPY ItransitionTask4.Server/ ./ItransitionTask4.Server/
RUN dotnet publish ItransitionTask4.Server/ItransitionTask4.Server.csproj -c Release -o /app -p:SkipClient=true

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=server /app ./
COPY --from=client /client/dist ./wwwroot
ENV ASPNETCORE_HTTP_PORTS=10000
EXPOSE 10000
ENTRYPOINT ["dotnet", "ItransitionTask4.Server.dll"]