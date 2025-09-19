# Multi-Tenant SaaS Notes Application

A secure, multi-tenant notes application built with Next.js, SQLite, and NextAuth.js.

## Features

- Multi-tenancy with strict data isolation
- JWT-based authentication with role-based access control
- Subscription plans (Free: 3 notes, Pro: unlimited)
- CRUD operations for notes
- Admin functionality for user management and subscription upgrades

## Multi-Tenancy Approach

This application uses a **shared schema with tenant ID column** approach. All tenant data is stored in the same database tables, but each record includes a `tenant_id` column that ensures data isolation. This approach was chosen for its simplicity and efficiency for a small to medium number of tenants.

## Getting Started

1. Install dependencies:
   ```bash
   npm install# Multi-Tenant-SaaS-Notes-App-
