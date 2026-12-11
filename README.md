# Invoice & Cashflow Tracker

A web application for freelancers, contractors, and small businesses to manage clients, issue itemized invoices, track payments and overdue balances, and monitor monthly cashflow.

## Problem & Motivation
Small businesses and independent workers often track invoices and follow-ups across spreadsheets, emails, and chat messages, making it easy to miss overdue payments or lose track of incoming cashflow. This project provides a focused, reliable workflow for billing, payment tracking, and cashflow visibility.

## Tech Stack
- **Frontend & Full-Stack:** Next.js (App Router), TypeScript, React, Tailwind CSS
- **Database:** PostgreSQL
- **Testing & CI:** Automated tests + GitHub Actions

## Progress Roadmap
- [x] Repository initialized with linting, typechecking, and CI skeleton
- [ ] Core financial calculation & invoice status logic (with unit tests)
- [ ] Authentication & client management
- [ ] Invoice creation, payments & overdue detection
- [ ] Cashflow dashboard, reminders & PDF export

## Architecture & Data Model
*Will be documented as the database schema and service modules are implemented.*

## Getting Started (Local Development)
## Local Setup
```bash
git clone [https://github.com/kngalalu/invoice-cashflow-tracker.git](https://github.com/kngalalu/invoice-cashflow-tracker.git)
cd invoice-cashflow-tracker
npm install
git check-ignore -v .env
npm run lint
npx tsc --noEmit