# Raju Azure Training Hub (.NET)

A responsive ASP.NET Core Razor Pages starter website for the Raju Azure Training Hub.

## Pages included
- Home
- About
- Services / Training programs
- Student Login (demo UI only; no authentication configured)
- Payment information (no payment gateway configured)
- Documents / Class notes (placeholder resource list)
- Videos (placeholder lesson cards)
- Testimonials (placeholder section)
- Health endpoint: `/health`

## Requirements
- .NET 10 SDK

## Run locally
```bash
dotnet restore
dotnet run
```
Open the local URL printed by `dotnet run`. Test the health endpoint at `/health`.

## Azure DevOps
The included `azure-pipelines.yml` has Build and Deploy stages. Before running it:
1. Create an Azure Resource Manager service connection in Azure DevOps.
2. Replace `YOUR-AZURE-SERVICE-CONNECTION` with its exact name.
3. Replace `YOUR-APP-SERVICE-NAME` with your Linux App Service name.
4. Ensure the App Service runtime supports .NET 10.
5. Commit the project and YAML file to the `main` branch.

The pipeline publishes `RajuAzureTrainingHub.zip` as a pipeline artifact, then downloads and deploys it to Azure App Service.

## Important production notes
This is a starter application. Login is a demo form and does not authenticate users. Payment is informational only. Documents and videos are placeholders. Before production use, add authentication/authorization, secure file storage (such as private Azure Blob Storage), a real video hosting solution, and a payment provider with server-side payment verification. Do not store card details or passwords in plain text.

## Build verification
The source targets `net10.0`. Build it locally or in Azure DevOps with the .NET 10 SDK. The packaging environment used to create this ZIP does not have the .NET SDK installed, so a local compile was not run here.
