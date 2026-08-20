# XYZ AI — Human-Like AI School Assistant

## Full-Stack AI-Powered School ERP Platform

XYZ AI is a full-stack School Enterprise Resource Planning (ERP) platform designed to modernize school management through artificial intelligence, automation, role-based access, and centralized academic data.

The platform provides dedicated portals for Students, Parents, Teachers, and Principals while integrating a human-like AI assistant capable of answering both school-specific and general academic questions.

The system combines school management workflows including attendance, examinations, results, question papers, fees, payments, support requests, and analytics with Google Gemini-powered conversational AI.

---

## Table of Contents

* [Project Overview](#project-overview)
* [Problem Statement](#problem-statement)
* [Solution](#solution)
* [Key Features](#key-features)
* [User Roles](#user-roles)
* [AI Assistant](#ai-assistant)
* [AI Architecture](#ai-architecture)
* [System Architecture](#system-architecture)
* [Technology Stack](#technology-stack)
* [Frontend Structure](#frontend-structure)
* [Backend Architecture](#backend-architecture)
* [Authentication and Security](#authentication-and-security)
* [Database Design](#database-design)
* [Attendance Management](#attendance-management)
* [Question Paper Management](#question-paper-management)
* [Examination and Results](#examination-and-results)
* [Fees and Payments](#fees-and-payments)
* [AI Chat Features](#ai-chat-features)
* [Project Structure](#project-structure)
* [Environment Variables](#environment-variables)
* [Installation](#installation)
* [Running the Project](#running-the-project)
* [Available Commands](#available-commands)
* [Testing and Validation](#testing-and-validation)
* [Deployment](#deployment)
* [Security Guidelines](#security-guidelines)
* [Current Project Status](#current-project-status)
* [Known Issues](#known-issues)
* [Future Roadmap](#future-roadmap)
* [Technical Documentation](#technical-documentation)
* [Contributing](#contributing)
* [License](#license)

---

# Project Overview

XYZ AI — Human-Like AI School Assistant is a complete full-stack school ERP prototype developed for a hackathon.

The system combines:

* React and Vite frontend
* Express and TypeScript backend
* Node.js runtime
* Persistent JSON relational-style data storage
* Google Gemini conversational AI
* JWT authentication
* bcrypt password hashing
* Role-based authorization
* Multer file uploads
* Razorpay payment integration
* Vercel-compatible serverless deployment

The platform supports four primary user roles:

* Student
* Parent
* Teacher
* Principal

Each role receives a dedicated dashboard and permissions based on their responsibilities.

The system architecture and technology stack are documented in the project's technical documentation.

---

# Problem Statement

Traditional school management systems often separate important activities such as:

* Attendance
* Student records
* Examinations
* Results
* Question papers
* Fees
* Payments
* Teacher communication
* Parent communication
* Student support

Users may need to navigate multiple systems to obtain information.

In addition, conventional ERP systems generally do not provide a conversational interface that allows users to interact with school data using natural language.

---

# Solution

XYZ AI provides a centralized school management platform where users can access academic and administrative information through role-specific dashboards.

The platform additionally introduces an AI assistant capable of understanding natural-language questions and determining whether a question requires:

1. Live school data
2. General academic knowledge
3. System or utility information

For school-specific questions, the AI uses authorized backend data-access tools.

For general academic questions, the request can be routed to Google Gemini.

This creates a conversational interface on top of the school's existing management workflows.

---

# Key Features

## Student Management

Students can access:

* Personal attendance
* Class timetable
* Assignments
* Examinations
* Results
* Question papers
* Evaluated answer scripts
* Fee information
* AI academic assistance

## Parent Management

Parents can access:

* Linked child information
* Child attendance
* Examination results
* Teacher remarks
* Fee information
* Payment workflow
* Support requests
* AI parent assistance

## Teacher Management

Teachers can:

* View assigned classes
* View students
* Mark attendance
* Schedule examinations
* Enter marks
* Add teacher remarks
* Upload answer scripts
* Publish question papers
* Use the AI teaching assistant

## Principal Management

Principals can manage:

* School-wide student registry
* Faculty directory
* Class allocations
* Attendance analytics
* Registration approvals
* Fee structures
* School analytics
* Security and audit logs
* AI management assistance

The documented role permissions are defined across the Student, Parent, Teacher, and Principal portals.

---

# User Roles

## Student

The Student portal provides access to:

* Own attendance
* Class timetable
* Assignments
* Examinations
* Results
* Question papers
* Evaluated answer scripts
* Fees
* AI academic assistant

## Parent

The Parent portal provides:

* Linked child information
* Child attendance
* Child results
* Teacher remarks
* Fee details
* Payment workflow
* Support call requests
* AI parent assistant

## Teacher

The Teacher portal provides:

* Assigned classes
* Student intake
* Attendance register
* Attendance marking
* Exam scheduling
* Marks entry
* Teacher remarks
* Answer-script uploads
* Question-paper publishing
* AI teaching assistant

## Principal

The Principal portal provides:

* School-wide student registry
* Faculty directory
* Class allocations
* Attendance analytics
* Registration approvals
* Fee structures
* Security and audit logs
* School analytics
* AI management assistant

---

# AI Assistant

The AI assistant is one of the primary components of XYZ AI.

The chatbot interface is implemented through `ChatPage.tsx`, while the AI orchestration logic is handled through `orchestrator.ts` and authorized school-data access is provided through `tools.ts`.

## AI Capabilities

The assistant supports:

* Attendance questions
* Low-attendance lookups
* Student information
* School statistics
* Class statistics
* Section statistics
* Teacher statistics
* Timetable queries
* Examination schedules
* Results
* Question papers
* Answer scripts
* Fee status
* Payment status
* Teacher remarks
* Support calls
* General academic questions
* Mathematics explanations
* Science explanations
* Current time
* Multiple Indian languages

---

# AI Query Routing

XYZ AI does not send every question directly to Gemini.

The system first determines the type of request.

## School Data Query

Example:

```text
What is my attendance?
```

The system identifies this as a school-data query.

```text
User
  |
  v
ChatPage.tsx
  |
  v
POST /api/ai/chat
  |
  v
orchestrator.ts
  |
  v
Authorized tools
  |
  v
School database
  |
  v
Natural-language response
```

## General Academic Query

Example:

```text
What is photosynthesis?
```

This can be routed to Gemini as a general academic question.

```text
User
  |
  v
ChatPage.tsx
  |
  v
POST /api/ai/chat
  |
  v
orchestrator.ts
  |
  v
Gemini
  |
  v
Natural-language response
```

The documented system uses grounded database queries for school-specific information and Gemini for general or academic knowledge.

---

# Example AI Questions

## Attendance

```text
What is my attendance?
```

```text
Which students have low attendance?
```

## Student Information

```text
How many students are enrolled?
```

## Question Papers

```text
Show my Mathematics question paper.
```

## Academic Questions

```text
What is the formula of speed?
```

```text
What is photosynthesis?
```

## Utility

```text
What is the time now?
```

These query categories are explicitly documented in the AI subsystem.

---

# AI Architecture

```text
                         User
                           |
                           v
                     ChatPage.tsx
                           |
                           v
                  sendChatMessage()
                           |
                           v
                    POST /api/ai/chat
                           |
                           v
                    orchestrator.ts
                           |
              +------------+------------+
              |                         |
              v                         v
       Grounded Query            General Query
              |                         |
              v                         v
          tools.ts                 Gemini LLM
              |                         |
              v                         |
          School DB                     |
              |                         |
              +------------+------------+
                           |
                           v
                 Natural Language Response
                           |
                           v
                          User
```

The orchestrator determines whether the request is a grounded school-data question or a general/academic question and routes it accordingly.

---

# System Architecture

XYZ AI follows a layered client-server architecture.

```text
+--------------------------+
|       React Frontend     |
|   React Router + UI      |
+------------+-------------+
             |
             v
+--------------------------+
|       api.ts             |
|    Frontend API Client   |
+------------+-------------+
             |
             v
+--------------------------+
|      Express API         |
|   server.ts / Node.js    |
+------------+-------------+
             |
       +-----+------+
       |            |
       v            v
+-------------+ +-------------+
| JWT Auth +  | |  Database   |
| Role Access | | database.ts |
+-------------+ | school_erp  |
                |    .json    |
                +-------------+
```

The documented request lifecycle is Browser to React Router, then role-specific dashboard, `api.ts`, Express API, authentication and authorization, and finally the persistent database.

---

# Technology Stack

| Layer             | Technology                             | Purpose                                  |
| ----------------- | -------------------------------------- | ---------------------------------------- |
| Frontend          | React 19                               | Component-based user interface           |
| Language          | TypeScript                             | Type-safe development                    |
| Build Tool        | Vite                                   | Development server and production build  |
| Styling           | Tailwind CSS                           | Utility-first styling                    |
| Backend           | Express                                | REST API and business logic              |
| Runtime           | Node.js                                | Backend execution                        |
| Authentication    | JWT                                    | Stateless authentication                 |
| Password Security | bcrypt                                 | Password hashing                         |
| Database          | Persistent JSON relational-style store | School data persistence                  |
| AI                | Google Gemini                          | Conversational AI                        |
| AI SDK            | `@google/genai`                        | Gemini integration                       |
| File Uploads      | Multer                                 | Question paper and answer-script uploads |
| Payments          | Razorpay                               | Fee payment processing                   |
| Icons             | Lucide React                           | User interface icons                     |
| Deployment        | Vercel-compatible serverless API       | Production deployment                    |

The project's official technical documentation lists this stack and its intended purpose.

---

# Frontend Structure

The frontend is organized around reusable components and role-specific dashboards.

```text
Frontend
|
+-- App Entry
|   +-- main.tsx
|   +-- App.tsx
|   +-- index.css
|
+-- Authentication
|   +-- AuthContext.tsx
|
+-- Dashboards
|   +-- StudentDashboard.tsx
|   +-- ParentDashboard.tsx
|   +-- TeacherDashboard.tsx
|   +-- PrincipalDashboard.tsx
|
+-- Pages
|   +-- AttendancePage.tsx
|   +-- AnalyticsPage.tsx
|   +-- ChatPage.tsx
|   +-- LoginPage.tsx
|   +-- RegisterPage.tsx
|   +-- RequestsPage.tsx
|   +-- SecurityCenterPage.tsx
|   +-- ProfilePage.tsx
|   +-- SettingsPage.tsx
|
+-- Shared Components
    +-- Navbar
    +-- Sidebar
    +-- AI Avatar
    +-- Voice Assistant
    +-- AI Action Cards
    +-- Fee Tables
    +-- Payment Modal
    +-- 3D Background/Card Components
```

The documentation notes that the dashboards share common components while displaying role-specific data retrieved through `api.ts`.

---

# Backend Architecture

The primary backend entry point is:

```text
server.ts
```

The Vercel serverless entry point is:

```text
index.ts
```

The backend provides APIs for:

* Authentication
* Registration
* Approval workflows
* Attendance
* Examinations
* Results
* Question papers
* Answer scripts
* Fees
* Razorpay payments
* Notifications
* Support requests
* AI chat
* Audit logs
* Security testing

These backend capabilities are defined in the project's technical documentation.

---

# Authentication and Security

XYZ AI uses JWT-based authentication combined with bcrypt password hashing.

## Authentication Flow

```text
Login Request
     |
     v
Email + Password
     |
     v
bcrypt Password Verification
     |
     v
JWT Generation
     |
     v
Signed Access Token
     |
     v
authenticateJWT
     |
     v
Token Identity Verification
     |
     v
authorizeRoles
     |
     v
Role and Ownership Verification
     |
     v
Protected Route
```

The authentication pipeline and authorization checks are documented in the security architecture.

## Protected Endpoint Checks

Every protected request can verify:

* User identity
* School ID
* User role
* Ownership of the requested resource

## AI Security Controls

The project documents the following AI-specific controls:

* Prompt-injection protection
* Role impersonation protection
* Student privacy checks
* Teacher attendance confirmation
* Restricted parent access to evaluated answer scripts
* API keys and passwords not exposed to the frontend

---

# Database Design

The active database implementation uses:

```text
database.ts
```

with the schema defined in:

```text
schema.ts
```

and persistent data stored in:

```text
school_erp.json
```

The documentation identifies `db.ts` as an older legacy in-memory/demo structure that is no longer used by the active application.

## Main Data Domains

```text
Schools & Users
Students & Parents
Teachers & Classes
Sections & Subjects
Timetables & Homework
Attendance
Examinations
Question Papers
Answer Scripts & Results
Fees & Payments
Conversations
Audit Logs
```

The database design centralizes these relational-style entities within the persistent school data store.

---

# Attendance Management

The attendance system contains generated attendance data for the seeded student registry.

## Demo Data

| Metric                                 |            Value |
| -------------------------------------- | ---------------: |
| Students                               |            1,440 |
| Classes                                |               12 |
| Sections                               |               36 |
| Average Students per Section           | Approximately 40 |
| Weekday Attendance Records per Student |               60 |

## Attendance Formula

```text
Attendance Percentage =
(Present + Late) / Total Records * 100
```

The system includes deterministic attendance repair logic so missing attendance records are generated only once and persisted afterward.

The Principal dashboard, Teacher dashboard, Student dashboard, Parent dashboard, Attendance page, analytics, and AI chatbot use the same underlying attendance source.

---

# Question Paper Management

Teachers can upload question papers for their assigned classes and sections.

## Supported File Types

```text
PDF
PNG
JPG
JPEG
```

## Maximum File Size

```text
15 MB
```

## Storage

```text
data/uploads/
```

## Upload Pipeline

```text
Teacher Selects
Subject + Class + Section + File
            |
            v
POST /question-papers/upload
            |
            v
Multer Validation
            |
            v
Teacher Assignment Verification
            |
            v
Class and Section Resolution
            |
            v
Database Record Creation
            |
            v
Visible to Eligible Students
```

## Validation

The system rejects:

* Missing files
* Invalid file extensions
* Missing subjects
* Invalid classes
* Invalid sections

Invalid requests return a JSON `400` response.

## Access Control

Students outside the target class or section cannot download restricted question papers and receive a `403 Forbidden` response.

These workflows and access-control rules are documented and independently tested.

---

# Examination and Results

The ERP supports examination-related workflows including:

* Examination scheduling
* Marks entry
* Results
* Question papers
* Answer scripts
* Teacher remarks
* Student result access
* Parent result access

Teachers manage examination data while students and parents receive access according to their respective roles.

---

# Fees and Payments

The fee system supports:

* Semester fees
* Hostel fees
* Transport fees
* Fines
* Consolidated dues
* Payment history
* Payment receipts

Razorpay is used for payment order creation and signature verification.

Relevant implementation areas include:

```text
server.ts
RazorpayPaymentModal.tsx
FeeTablesView.tsx
```

The Razorpay configuration uses server-side credentials.

---

# AI Chat Features

The chatbot provides several user-experience features.

## Conversation

* Conversation history
* Clear chat
* Regenerate response
* Copy response
* Export transcript

## Interaction

* Voice input
* Text-to-speech
* Loading indicators
* Error states
* Retry functionality

## Multi-language Support

The documented AI subsystem supports multiple Indian languages.

The chat system also includes a fix for a development-time refresh issue caused by the runtime database file being watched by Vite. The solution included updating `vite.config.ts`, adding `preventDefault()`, and handling form submission explicitly.

---

# Project Structure

A simplified project structure is shown below:

```text
XYZ-AI/
|
+-- src/
|   |
|   +-- components/
|   |
|   +-- pages/
|   |
|   +-- contexts/
|   |
|   +-- App.tsx
|   +-- main.tsx
|   +-- index.css
|
+-- server/
|   |
|   +-- server.ts
|   +-- index.ts
|   +-- auth.ts
|   +-- database.ts
|   +-- schema.ts
|   +-- orchestrator.ts
|   +-- tools.ts
|
+-- data/
|   +-- school_erp.json
|
+-- data/
|   +-- uploads/
|
+-- vite.config.ts
+-- vercel.json
+-- .env.example
+-- package.json
+-- README.md
```

The exact implementation may contain additional files and components.

---

# Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key_here

RAZORPAY_KEY_ID=your_razorpay_key_id

RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

The Gemini API key is loaded server-side through:

```text
process.env.GEMINI_API_KEY
```

and is configured through the backend rather than the React frontend.

Do not commit `.env` files or real credentials to GitHub.

---

# Installation

## Prerequisites

Make sure the following are installed:

* Node.js
* npm
* Git

## Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

Move into the project directory:

```bash
cd YOUR-REPOSITORY
```

## Install Dependencies

```bash
npm install
```

## Configure Environment Variables

Create:

```text
.env
```

and configure the required credentials.

---

# Running the Project

## Development Mode

Run:

```bash
npm run dev
```

This starts the development environment.

## Production Build

Run:

```bash
npm run build
```

## Production Start

Run:

```bash
npm run start
```

## Lint and Type Checking

Run:

```bash
npm run lint
```

## Seed Demo Data

Run:

```bash
npm run seed
```

The project documentation defines these commands and their purposes.

---

# Available Commands

| Command         | Purpose                  |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm run start` | Start production server  |
| `npm run lint`  | Run lint/type checking   |
| `npm run seed`  | Seed demo data           |

---

# Testing and Validation

The project documentation reports that:

```text
npm run lint
```

is passing.

```text
npm run build
```

is also passing.

The question-paper upload and download workflow was independently tested end-to-end.

## Validation Results

| Test Case                   | Result         |
| --------------------------- | -------------- |
| Valid PDF upload            | 201 Created    |
| Missing file                | 400 JSON Error |
| Invalid extension           | 400 JSON Error |
| File storage                | Successful     |
| Database record creation    | Successful     |
| Eligible student download   | 200 OK         |
| Ineligible student download | 403 Forbidden  |

The documented validation results show that the question-paper workflow correctly handles successful requests, invalid inputs, storage, database creation, and access control.

---

# Deployment

XYZ AI is designed for Vercel-compatible serverless deployment.

Deployment configuration is provided through:

```text
vercel.json
index.ts
```

The serverless entry point is:

```text
index.ts
```

while the primary Express application entry point is:

```text
server.ts
```

The technical documentation identifies Vercel-compatible serverless deployment as the production hosting approach.

---

# Complete Application Flow

```text
                         XYZ AI
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
       Student          Parent           Teacher
          |                |                |
          +----------------+----------------+
                           |
                           v
                       Principal
                           |
                           v
                   Authentication
                           |
                           v
                 Role Authorization
                           |
              +------------+------------+
              |                         |
              v                         v
        School ERP                  AI Assistant
              |                         |
              |               +---------+---------+
              |               |                   |
              v               v                   v
        School Data       Grounded Query      Gemini
              |               |                   |
              |               +---------+---------+
              |                         |
              +-------------+-----------+
                            |
                            v
                   Natural Language
                       Response
```

---

# Core Application Modules

## Authentication Module

Handles:

* Login
* Registration
* JWT authentication
* Password hashing
* Role authorization
* Ownership checks

## Student Module

Handles:

* Student records
* Attendance
* Timetable
* Assignments
* Examinations
* Results
* Question papers
* Fees

## Parent Module

Handles:

* Child information
* Attendance
* Results
* Teacher remarks
* Fees
* Payments
* Support requests

## Teacher Module

Handles:

* Assigned classes
* Students
* Attendance
* Exams
* Marks
* Remarks
* Question papers
* Answer scripts

## Principal Module

Handles:

* Student registry
* Faculty directory
* Class allocations
* Attendance analytics
* Registration approvals
* Fee structures
* School analytics
* Audit logs

## AI Module

Handles:

* Natural-language questions
* School-data queries
* Academic Q&A
* Attendance analysis
* Timetable queries
* Exam queries
* Fee queries
* Question-paper queries
* Multi-language interactions
* Voice features

## Payment Module

Handles:

* Fee records
* Payment orders
* Razorpay integration
* Signature verification
* Payment history
* Receipts

---

# Security Guidelines

Never commit sensitive credentials to GitHub.

Do not expose:

```text
GEMINI_API_KEY
RAZORPAY_KEY_SECRET
JWT secrets
Database credentials
User passwords
Private tokens
```

The Gemini API key should remain on the backend.

If an API key is accidentally exposed:

1. Revoke the exposed key.
2. Generate a new key.
3. Update the server environment variable.
4. Remove the secret from the repository history if necessary.
5. Verify that the new key is not exposed to frontend code.

The technical documentation specifically states that Gemini credentials are server-side and should not be exposed in browser code.

---

# Current Project Status

## Status: Hackathon Demo Ready

The documented implementation currently includes:

* Full-stack React and Express architecture
* TypeScript backend
* Four role-based portals
* Persistent school data
* Attendance management
* Examination workflows
* Results management
* Question-paper management
* Answer-script workflows
* Fees and payments
* Razorpay integration
* JWT authentication
* bcrypt password hashing
* Role-based authorization
* Gemini AI integration
* School-data-grounded AI
* General academic AI
* Multi-language support
* Voice input
* Text-to-speech
* Conversation history
* Support requests
* Audit logs
* Security controls
* Vercel-compatible deployment
* Passing lint
* Passing production build
* End-to-end question-paper validation

The technical documentation describes the project as a complete school ERP prototype with persistent data, authenticated portals, real workflows, secure file handling, and a role-aware AI assistant.

---

# Known Issues

The current documentation identifies the following non-blocking build warnings:

## Large JavaScript Bundle

The application currently has a relatively large JavaScript bundle.

This is an optimization concern rather than a build failure.

## api.ts Import Pattern

`api.ts` is both dynamically and statically imported.

This is also identified as a non-blocking optimization warning.

The documented status is that these warnings do not prevent the application from building or running.

---

# Future Roadmap

Potential future improvements include:

## Performance

* Reduce JavaScript bundle size
* Optimize frontend loading
* Improve API response performance
* Optimize dynamic imports

## Database

* Move from the current persistent JSON store to a production-grade relational database
* Improve database indexing
* Add advanced data analytics

## Artificial Intelligence

* Expand school-data grounding
* Improve AI intent classification
* Add more role-specific AI actions
* Expand multilingual capabilities
* Improve conversational memory
* Add additional AI-powered school automation

## Analytics

* Advanced attendance prediction
* Student performance analytics
* Teacher analytics
* School-wide performance dashboards
* Predictive academic insights

## Platform

* Mobile application
* Push notifications
* Additional school integrations
* Advanced reporting
* Expanded administrative workflows

---

# Technical Architecture Summary

```text
Frontend
React 19
TypeScript
Vite
Tailwind CSS
       |
       v
API Client
api.ts
       |
       v
Backend
Express
TypeScript
Node.js
       |
       +---------------------+
       |                     |
       v                     v
Authentication          Database
JWT + bcrypt            database.ts
                           |
                           v
                     school_erp.json
       |
       v
AI Orchestration
orchestrator.ts
       |
       +---------------------+
       |                     |
       v                     v
Authorized Tools         Gemini
tools.ts                 LLM
       |                     |
       +----------+----------+
                  |
                  v
          Natural Language
              Response
```

---

# Why XYZ AI?

XYZ AI combines the functionality of a traditional school ERP with a conversational AI interface.

Instead of requiring users to navigate through multiple pages to find information, the AI assistant provides a natural-language interface to supported school data.

For example:

```text
Traditional:
Dashboard
  -> Attendance
      -> Student
          -> Attendance Report

XYZ AI:
"What is my attendance?"
```

The system then determines whether the request can be answered from authorized school data and returns a natural-language response.

This approach makes school management more accessible to students, parents, teachers, and administrators.

---

# Hackathon Value Proposition

XYZ AI demonstrates the combination of:

```text
Artificial Intelligence
        +
School ERP
        +
Role-Based Access
        +
Automation
        +
Secure APIs
        +
Conversational Interfaces
```

The platform is not limited to a standalone chatbot.

The AI assistant is integrated into the school's operational workflows and can interact with supported school data through the backend authorization layer.

---

# Technical Documentation

The complete technical documentation covers:

1. Executive Summary
2. Technology Stack
3. System Architecture and Runtime Flow
4. Frontend Structure
5. User Roles and Permissions
6. Backend and API Layer
7. Authentication and Security Flow
8. Database Design
9. Attendance System
10. Question Paper Workflow
11. AI Chatbot and Gemini Integration
12. Fees and Payments
13. Deployment and Commands
14. Validation and Testing Results
15. Known Issues and Roadmap

---

# Contributing

Contributions are welcome.

To contribute:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
npm install
```

Create a new branch:

```bash
git checkout -b feature/your-feature-name
```

Make your changes and test them:

```bash
npm run lint
npm run build
```

Commit your changes:

```bash
git add .
git commit -m "Add: your feature description"
```

Push the branch:

```bash
git push origin feature/your-feature-name
```

Then open a Pull Request.

---

# Development Guidelines

When modifying the project:

1. Keep frontend and backend responsibilities separated.
2. Protect all sensitive API credentials.
3. Follow the existing role-based authorization model.
4. Validate uploaded files before processing.
5. Maintain proper ownership checks.
6. Avoid exposing school-specific data to unauthorized users.
7. Test both successful and failure scenarios.
8. Run lint before committing.
9. Run the production build before deployment.
10. Do not commit `.env` files.

---

# License

This project was developed as a hackathon project.

If you plan to publish the project under a specific open-source license, add the appropriate `LICENSE` file and replace this section with the selected license terms.

---

# Project Information

**Project Name:** XYZ AI

**Project Title:** Human-Like AI School Assistant

**Project Type:** Full-Stack AI School ERP

**Application Area:** Education Technology

**Architecture:** Client-Server

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS

**Backend:** Express, TypeScript, Node.js

**AI:** Google Gemini

**Authentication:** JWT and bcrypt

**Database:** Persistent JSON relational-style store

**Payments:** Razorpay

**File Uploads:** Multer

**Deployment:** Vercel-compatible serverless API

**Current Status:** Hackathon Demo Ready

---

# Conclusion

XYZ AI is designed to demonstrate how artificial intelligence can be integrated directly into school management workflows.

The platform combines role-based school administration, persistent academic data, secure backend APIs, attendance, examinations, results, question papers, fees, payments, and conversational AI into a single system.

Its core concept is simple:

```text
School Data
     +
Secure Backend
     +
Role-Based Access
     +
Artificial Intelligence
     =
Human-Like School Assistant
```

XYZ AI aims to make school management more accessible, intelligent, and conversational while maintaining role-specific access to sensitive information.
