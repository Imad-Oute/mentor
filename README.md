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
</p>

</div>

---

<p align="center">
  <strong>A portfolio project showcasing an AI-first entrepreneurial operating system</strong><br/>
  Built to demonstrate advanced full-stack development, AI integration, and modern web technologies.
</p>

## 📚 Table of Contents

- [💡 About](#-about)
- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [⚡ Tech Stack](#-tech-stack)
- [🎯 Project Highlights](#-project-highlights)
- [📸 Screenshots](#-screenshots)
- [📄 License](#-license)
- [📧 Contact](#-contact)

---

## 💡 About

**MyMentor** is a comprehensive full-stack application that demonstrates the integration of modern AI capabilities with enterprise-grade web development practices. This portfolio project showcases:

- **AI Integration** - Dual AI system architecture with strategic advisor and execution assistant
- **Real-time Communication** - WebSocket connections and live data synchronization
- **Advanced Animations** - GSAP and Framer Motion for premium user experience
- **Workflow Automation** - n8n integration for complex task orchestration
- **Modern Architecture** - Clean code, TypeScript, and scalable design patterns

### The Concept

MyMentor addresses two critical challenges in entrepreneurship:

1. **Mentorship Scarcity** - Access to strategic guidance is limited and expensive
2. **Execution Scarcity** - Manual tasks consume time that should be spent on high-value work

The solution is a dual-system AI architecture:

#### 🧠 The AI Mentor (The Brain)
A 24/7 strategic advisor with contextual memory that:
- Applies proven business frameworks
- Tracks goals and progress
- Provides personalized insights
- Maintains conversation context

#### ⚡ The AI Executor (The Hands)
An automation engine that:
- Handles repetitive tasks
- Integrates with productivity tools
- Orchestrates complex workflows
- Frees up strategic thinking time

---

## ✨ Features

### Core Capabilities

**🤖 AI-Powered Mentorship**
- Real-time conversational AI with GPT-4 integration
- Contextual memory across sessions
- Strategic framework application (SWOT, OKRs, ICE scoring)
- Performance analysis and insights

**⚙️ Workflow Automation**
- n8n integration for task orchestration
- Webhook-based communication
- Multi-step workflow execution
- Integration with Notion, CRM, and calendars

**🎨 Premium UI/UX**
- Glassmorphism design system
- GSAP scroll-triggered animations
- Framer Motion micro-interactions
- Lenis smooth scrolling
- Responsive design with mobile optimization

**🔐 Enterprise Security**
- Row-level security (RLS) in Supabase
- JWT authentication
- Encrypted data storage
- Environment-based configuration

**📊 Data Management**
- PostgreSQL database with optimized schema
- Real-time subscriptions
- Efficient query patterns
- Data persistence and recovery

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

### Key Design Decisions

**Frontend Architecture**
- Component-based design with React 18
- Custom hooks for state management
- Centralized motion configuration
- Responsive design system with Tailwind CSS

**Backend Architecture**
- Supabase for backend-as-a-service
- PostgreSQL with Row-Level Security
- Real-time subscriptions for live updates
- Edge functions for serverless compute

**AI Integration**
- Modular AI service layer
- Webhook-based communication with n8n
- Contextual memory management
- Error handling and retry logic

**Animation System**
- GSAP for scroll-triggered animations
- Framer Motion for component transitions
- Lenis for smooth scrolling
- Performance-optimized with reduced motion support

---

## ⚡ Tech Stack

### Frontend
- **React 18** - Modern UI framework with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **GSAP** - Professional-grade animations
- **Lenis** - Smooth scrolling
- **Radix UI** - Accessible component primitives
- **shadcn/ui** - Beautiful component library

### Backend & Database
- **Supabase** - Backend-as-a-Service platform
- **PostgreSQL** - Relational database
- **Row-Level Security** - Database-level authorization
- **Real-time Subscriptions** - Live data updates
- **Edge Functions** - Serverless compute

### AI & Automation
- **OpenAI GPT-4** - Language model integration
- **n8n** - Workflow automation platform
- **Webhooks** - Event-driven architecture
- **Vector Embeddings** - Semantic search capabilities

### DevOps & Tools
- **Git** - Version control
- **GitHub** - Code hosting
- **Vercel** - Frontend deployment
- **ESLint** - Code linting
- **TypeScript** - Static type checking

---

## 🎯 Project Highlights

### Technical Achievements

**1. Advanced Animation System**
- Implemented GSAP ScrollTrigger for narrative storytelling
- Created custom Framer Motion variants
- Built reusable animation components
- Optimized for 60fps performance

**2. AI Integration**
- Designed dual-system AI architecture
- Implemented contextual memory management
- Built webhook communication layer
- Created error handling and retry mechanisms

**3. Premium UI/UX**
- Designed glassmorphism component system
- Implemented smooth scrolling with Lenis
- Created responsive design system
- Built accessible components with Radix UI

**4. Database Design**
- Normalized PostgreSQL schema
- Implemented Row-Level Security policies
- Optimized query performance
- Built real-time subscription system

**5. Developer Experience**
- TypeScript for type safety
- Modular component architecture
- Centralized configuration
- Comprehensive error handling

### Code Quality

- **Type Safety** - 100% TypeScript coverage
- **Component Reusability** - DRY principles
- **Performance** - Optimized bundle size and load times
- **Accessibility** - WCAG 2.1 AA compliance
- **Security** - Environment-based secrets management

---

## 📸 Screenshots

Explore the MyMentor platform's premium interface, featuring glassmorphism design, smooth animations, and an intuitive user experience.

````carousel
### 🏠 Hero Section & Brand Identity

The landing page showcases MyMentor's dual-system architecture with a bold hero section, featuring:
- Premium glassmorphism design with gradient accents
- Clear value proposition: "The Brain that thinks. The Hands that execute."
- Prominent call-to-action buttons for immediate engagement
- Modern typography and brand-aligned color palette (#0066FF, #1E2730, #F5F7FA)

![MyMentor Hero Section](./public/screenshots/home page - part 1.png)

<!-- slide -->

### 🧠 AI Mentor & Strategic Features

The strategic advisor section demonstrates:
- Visual representation of the AI Mentor's capabilities
- Feature cards highlighting contextual memory, strategic frameworks, and goal tracking
- Smooth scroll-triggered animations powered by GSAP
- Responsive grid layout with glassmorphic cards

![AI Mentor Features](./public/screenshots/part 2.png)

<!-- slide -->

### ⚡ AI Executor & Workflow Automation

The automation engine showcase includes:
- AI Executor capabilities and workflow orchestration
- Integration showcase (n8n, Notion, CRM, Calendar)
- Interactive elements with Framer Motion micro-animations
- Premium UI components from shadcn/ui and Radix UI

![AI Executor & Integrations](./public/screenshots/part 3.png)
````

> [!TIP]
> The interface features smooth scrolling powered by Lenis, GSAP scroll-triggered animations, and Framer Motion transitions for a premium user experience. All components are built with accessibility in mind using Radix UI primitives.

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

**Built for the founders who have no safety net — but infinite potential.**

[Website](https://mymentor.ai) • [Documentation](https://docs.mymentor.ai) • [Discord](https://discord.gg/mymentor)

</div>
