# Project Submission Portal

This repository contains the portal frontend and the legacy .NET backend/client.

## Frontend

Requirements: Node.js and npm.

```powershell
cd portal_front_end
npm ci
npm run dev
```

Run `npm run build` for a production build and `npm run lint` for lint checks.

## Backend

Open `portal_back_end/Reusable_project.sln` in Visual Studio on Windows. The projects target .NET Framework 4.7.2; the ASP.NET Web Forms build requires Visual Studio's WebApplication build tools.

The WinForms client needs a SQL Server connection string in the `PORTAL_DB_CONNECTION_STRING` environment variable. For the current PowerShell session, set it before launching Visual Studio:

```powershell
$env:PORTAL_DB_CONNECTION_STRING = "<your SQL Server connection string>"
```

Do not commit real credentials. The password previously embedded in the legacy client source must be rotated before publishing or using that account.

## Repository contents

- `portal_front_end/`: React, TypeScript, and Vite application.
- `portal_back_end/`: ASP.NET ASMX services and .NET Framework WinForms client.
