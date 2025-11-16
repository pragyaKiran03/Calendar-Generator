# Build stage
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Copy csproj and restore dependencies
COPY ["CalendarGenerator.csproj", "./"]
RUN dotnet restore "CalendarGenerator.csproj"

# Copy everything else and build
COPY . .
WORKDIR "/src"
RUN dotnet build "CalendarGenerator.csproj" -c Release -o /app/build

# Publish stage
FROM build AS publish
RUN dotnet publish "CalendarGenerator.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
EXPOSE 8080
EXPOSE 8081

# Copy published app
COPY --from=publish /app/publish .

ENTRYPOINT ["dotnet", "CalendarGenerator.dll"]

