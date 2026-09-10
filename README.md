# KVM Home Lift Website

A modern, responsive, and premium full-stack business website developed for a home lift and elevator company. The platform is designed to showcase home lift solutions, highlight safety and quality, build customer trust, and generate customer enquiries.

## 🛗 Home Lift & Elevator Website

KVM Home Lift is a professional business website focused on presenting the company's products, services, projects, safety information, and company details through a clean and user-friendly interface.

The website also includes an admin dashboard that allows administrators to manage website data and customer enquiries.

## ✨ Features

### 🌐 Customer Website

- 🏠 Premium modern landing page
- 🛗 Home lift product showcase
- 🛡️ Safety and quality information
- 🏢 Company information
- 🖼️ Projects and installation gallery
- ⭐ Customer testimonials
- ❓ Frequently Asked Questions (FAQ)
- 📋 Customer enquiry / quotation form
- 📞 Direct call integration
- 💬 WhatsApp integration
- 📱 Fully responsive design
- ⚡ Smooth animations and interactions
- 🔍 SEO-friendly structure

### 📊 Admin Dashboard

- 🔐 Secure admin authentication
- 📩 Customer enquiry management
- 🔎 Search enquiries
- 🏷️ Filter enquiries by status
- 🔄 Update enquiry status
- 🗑️ Delete enquiries
- 📦 Product management
- 🏗️ Project management
- ⚙️ Admin settings
- 📊 Dashboard overview

## 🛠️ Tech Stack

### Frontend

- Next.js
- React.js
- TypeScript
- HTML5
- CSS / Tailwind CSS

### Backend

- Next.js API Routes
- REST APIs
- Prisma ORM
- PostgreSQL

### Deployment

- Vercel

## 🔄 Application Flow

```text
                         ┌─────────────────────┐
                         │   KVM Home Lift     │
                         │      Website        │
                         └──────────┬──────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
                    ▼                               ▼
             Customer Website                 Admin Dashboard
                    │                               │
        ┌───────────┼───────────┐          ┌────────┼─────────┐
        │           │           │          │        │         │
        ▼           ▼           ▼          ▼        ▼         ▼
    Products    Projects     Enquiry    Products Projects  Enquiries
                                │                           │
                                ▼                           ▼
                           REST API                    CRUD Operations
                                │                           │
                                └──────────┬────────────────┘
                                           │
                                           ▼
                                      Prisma ORM
                                           │
                                           ▼
                                      PostgreSQL
                                           │
                                           ▼
                                   Production Server
                                           │
                                           ▼
                                         Vercel
