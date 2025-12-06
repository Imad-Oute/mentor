<div align="center">

<img src="./public/readmebannerimage.png" alt="MyMentor Banner" width="100%" />

<h1>MyMentor</h1>

<p align="center">
  <strong>Your AI Co-Pilot for Strategic Execution</strong>
</p>

<p align="center">
  The Brain that thinks. The Hands that execute.
</p>

<p align="center">
  <a href="#-about"><strong>About</strong></a> ·
  <a href="#-features"><strong>Features</strong></a> ·
  <a href="#️-architecture"><strong>Architecture</strong></a> ·
  <a href="#-tech-stack"><strong>Tech Stack</strong></a> ·
  <a href="#-contact"><strong>Contact</strong></a>
</p>

<p align="center">
  <a href="https://github.com/Imad-Oute/mentor/stargazers">
    <img src="https://img.shields.io/github/stars/Imad-Oute/mentor?style=for-the-badge&logo=github&color=yellow" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/Imad-Oute/mentor/network/members">
    <img src="https://img.shields.io/github/forks/Imad-Oute/mentor?style=for-the-badge&logo=github&color=blue" alt="GitHub Forks" />
  </a>
  <a href="#-license">
    <img src="https://img.shields.io/badge/License-Portfolio-red?style=for-the-badge" alt="License" />
  </a>
  <a href="https://github.com/Imad-Oute/mentor/issues">
    <img src="https://img.shields.io/github/issues/Imad-Oute/mentor?style=for-the-badge&logo=github" alt="Issues" />
  </a>
</p>

<p align="center">
  <a href="https://react.dev">
    <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  </a>
  <a href="https://www.typescriptlang.org">
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  </a>
  <a href="https://supabase.com">
    <img src="https://img.shields.io/badge/Supabase-Backend-3ECF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  </a>
  <a href="https://n8n.io">
    <img src="https://img.shields.io/badge/n8n-Automation-FF6D5A?style=flat-square&logo=n8n&logoColor=white" alt="n8n" />
  </a>
  <a href="https://gsap.com">
    <img src="https://img.shields.io/badge/GSAP-Animations-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP" />
  </a>
  <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen?style=flat-square" alt="PRs Welcome" />
</p>

</div>

---

<p align="center">
  <strong>A portfolio project showcasing an AI-first entrepreneurial operating system</strong><br/>
  Built to demonstrate advanced full-stack development, AI integration, and modern web technologies.
</p>

## 📚 Table of Contents

- [💡 About](#-about)
- [🎯 Why MyMentor?](#-why-mymentor)
- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [⚡ Tech Stack](#-tech-stack)
- [📄 License](#-license)
- [📧 Contact](#-contact)

---

## 💡 About

**MyMentor** is a full-stack AI-powered platform demonstrating modern web development practices and advanced AI integration. This portfolio project addresses two critical entrepreneurial challenges through a dual-system architecture:

**🧠 The AI Mentor (The Brain)** - A 24/7 strategic advisor with contextual memory that applies business frameworks, tracks goals, and provides personalized insights.

**⚡ The AI Executor (The Hands)** - An automation engine that handles repetitive tasks, integrates with productivity tools, and orchestrates complex workflows.

### Key Capabilities
- AI-powered mentorship with GPT-4 and contextual memory
- Workflow automation via n8n integration
- Premium UI/UX with GSAP animations and glassmorphism design
- Enterprise security with Supabase Row-Level Security
- Real-time data synchronization and PostgreSQL backend

---

## 🎯 Why MyMentor?

<table>
<tr>
<td width="50%">

### 🚀 **For Entrepreneurs**

**The Problem**: Building a startup means wearing every hat—strategist, executor, marketer, developer. Most founders burn out not from lack of ideas, but from drowning in execution.

**The Solution**: MyMentor gives you two AI systems working in tandem:
- A strategic advisor that thinks like a seasoned mentor
- An automation engine that executes like a full team

</td>
<td width="50%">

### 💎 **For Developers**

**The Showcase**: This isn't just another CRUD app. MyMentor demonstrates:
- Advanced AI integration patterns
- Real-time data synchronization
- Professional-grade animations
- Enterprise security practices
- Scalable architecture design

</td>
</tr>
</table>

### ✨ What Makes It Different?

| Traditional Tools | MyMentor |
|------------------|----------|
| Generic AI chatbots | Contextual memory across sessions |
| Separate automation platforms | Unified AI mentor + executor |
| Basic UI frameworks | Premium glassmorphism + GSAP animations |
| Simple auth | Enterprise Row-Level Security |
| Static responses | Strategic frameworks (SWOT, OKRs, ICE) |

> [!IMPORTANT]
> MyMentor isn't trying to replace human mentors—it's designed to democratize access to strategic guidance and free up your time for high-value work.

---

## ✨ Features

- **🤖 AI Mentorship** - GPT-4 integration with contextual memory and strategic frameworks (SWOT, OKRs, ICE)
- **⚙️ Automation** - n8n workflow orchestration with Notion, CRM, and calendar integrations
- **🎨 Premium UI/UX** - Glassmorphism design, GSAP animations, Framer Motion, and Lenis smooth scrolling
- **🔐 Security** - Supabase Row-Level Security, JWT authentication, and encrypted storage
- **📊 Data** - PostgreSQL with real-time subscriptions and optimized query patterns

---

## 🏗️ Architecture

MyMentor implements a modern, scalable architecture with clear separation of concerns:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#0066FF','primaryTextColor':'#F5F7FA','primaryBorderColor':'#0066FF','lineColor':'#0066FF','secondaryColor':'#1E2730','tertiaryColor':'#DDE1E6','background':'#1E2730','mainBkg':'#1E2730','secondBkg':'#0066FF','tertiaryBkg':'#DDE1E6','textColor':'#F5F7FA','fontSize':'16px'}}}%%

graph TB
    A[👤 USER INPUT<br/>Goals • Questions • Tasks] --> B
    
    B[🧠 AI MENTOR<br/>Strategy Engine]
    B --> B1[Contextual Memory]
    B --> B2[Strategic Frameworks]
    B --> B3[Performance Analysis]
    B --> B4[Goal Tracking]
    
    B --> C[⚡ AI EXECUTOR<br/>Workflow Engine]
    
    C --> C1[n8n Automation]
    C --> C2[Task Orchestration]
    C --> C3[Research & Drafting]
    C --> C4[Workflow Management]
    
    C --> D[🔌 TOOLS & INTEGRATIONS]
    
    D --> D1[Notion]
    D --> D2[CRM]
    D --> D3[Calendar]
    D --> D4[Email]
    D --> D5[APIs & Webhooks]
    
    D --> E[🔄 FEEDBACK LOOP<br/>Results → Analysis → Refinement]
    
    E --> B
    
    style A fill:#0066FF,stroke:#0066FF,stroke-width:3px,color:#F5F7FA
    style B fill:#0066FF,stroke:#0066FF,stroke-width:3px,color:#F5F7FA
    style C fill:#0066FF,stroke:#0066FF,stroke-width:3px,color:#F5F7FA
    style D fill:#1E2730,stroke:#0066FF,stroke-width:2px,color:#F5F7FA
    style E fill:#0066FF,stroke:#0066FF,stroke-width:3px,color:#F5F7FA
    
    style B1 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style B2 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style B3 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style B4 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    
    style C1 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style C2 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style C3 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style C4 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    
    style D1 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style D2 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style D3 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style D4 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
    style D5 fill:#1E2730,stroke:#DDE1E6,stroke-width:1px,color:#F5F7FA
```

### Technical Approach

**Frontend** - React 18 with TypeScript, custom hooks, Tailwind CSS, and centralized animation configuration.

**Backend** - Supabase BaaS with PostgreSQL, Row-Level Security, real-time subscriptions, and edge functions.

**AI Layer** - Modular service architecture with webhook-based n8n communication and contextual memory management.

---

## ⚡ Tech Stack

**Frontend** - React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, GSAP, Lenis, Radix UI, shadcn/ui

**Backend** - Supabase, PostgreSQL, Row-Level Security, Real-time Subscriptions, Edge Functions

**AI & Automation** - OpenAI GPT-4, n8n, Webhooks, Vector Embeddings

**DevOps** - Git, GitHub, Vercel, ESLint

---



---

---

## � License

This project is a **personal portfolio piece** and is not licensed for commercial use or redistribution.

**© 2025 Imad Oute. All rights reserved.**

For inquiries about the project or potential collaborations, please contact me directly.

---

## � Contact

<div align="center">

**Imad Oute**

Portfolio Project Developer

[![GitHub](https://img.shields.io/badge/GitHub-Imad--Oute-181717?style=for-the-badge&logo=github)](https://github.com/Imad-Oute)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/imad-outemgount/)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:imad.outemgount@arkx.academy)

</div>

---

<!-- <div align="center">

**Built to showcase modern full-stack development with AI integration**

*A demonstration of technical excellence, clean architecture, and premium user experience*

</div> -->



<div align="center">

### ⭐ If you find this project valuable, consider giving it a star!

**Built for the founders who have no safety net — but infinite potential.**

</div>
