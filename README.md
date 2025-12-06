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

> *Coming soon - Screenshots of the application interface, animations, and key features*

---

## � License

This project is a **personal portfolio piece** and is not licensed for commercial use or redistribution.

**© 2024 Imad Oute. All rights reserved.**

For inquiries about the project or potential collaborations, please contact me directly.

---

## � Contact

<div align="center">

**Imad Oute**

Portfolio Project Developer

[![GitHub](https://img.shields.io/badge/GitHub-Imad--Oute-181717?style=for-the-badge&logo=github)](https://github.com/Imad-Oute)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/imad-oute)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:your.email@example.com)

</div>

---

<div align="center">

**Built to showcase modern full-stack development with AI integration**

*A demonstration of technical excellence, clean architecture, and premium user experience*

</div>

---

## 💡 About MyMentor

Most founders fail not from lack of knowledge, but from lack of **strategic guidance** and **execution infrastructure**.

You've consumed the content. Read the books. Watched the courses. But knowing what to do and actually doing it are two different games.

**The problem is structural:**

- **Mentorship Scarcity** — Elite advisors cost $500-5000/hour. Limited availability. Generic advice that doesn't scale. No 24/7 support when you need it most.

- **Execution Scarcity** — Hiring skilled team members is expensive. Time wasted on repetitive tasks. Manual processes that don't scale. Bottlenecks in every workflow.

**MyMentor solves both.**

### The Dual-System Solution

MyMentor is built on two specialized AI systems working in perfect harmony:

#### 🧠 The AI Mentor (The Brain)
Your 24/7 strategic advisor with contextual memory. It doesn't just answer questions—it understands your business, tracks your progress, applies proven frameworks, and holds you accountable. Think of it as having a board of advisors in your pocket.

**Core Capabilities:**
- Strategic planning and framework application
- Contextual memory across all conversations
- Performance analysis and pattern recognition
- Curated knowledge base ingestion
- Goal tracking and accountability

#### ⚡ The AI Executor (The Hands)
Your execution engine that automates low-ROI tasks. It handles scheduling, drafting, research, data entry, and workflow orchestration—freeing you to focus on high-leverage strategic work.

**Core Capabilities:**
- Workflow automation via n8n
- Integration with Notion, CRMs, calendars
- Research and content generation
- Task management and reminders
- Data processing and analysis

### The Compounding Advantage

MyMentor creates a continuous improvement flywheel:

```
Data Collection → Analysis → Execution → Feedback → Refinement → [Loop]
```

Every interaction makes the system smarter. Every task automated compounds your time. Every strategic insight builds on the last.

This is the same compounding advantage that elite operators use—now accessible to every founder.

---

## 🏗️ Architecture

MyMentor operates as a unified entrepreneurial OS with two specialized engines:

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

### Data Flow

1. **Input** — User provides goals, asks questions, or assigns tasks
2. **Strategic Analysis** — AI Mentor processes context, applies frameworks, generates insights
3. **Execution Planning** — AI Executor breaks down tasks into automated workflows
4. **Integration Layer** — Connects to tools (Notion, CRM, n8n) to execute
5. **Feedback Collection** — Results feed back into the Mentor for continuous learning
6. **Refinement** — System adapts strategy based on outcomes

---

## ⚡ Tech Stack

### Frontend
- **React 18** — Modern UI framework
- **TypeScript** — Type-safe development
- **Vite** — Lightning-fast build tool
- **Tailwind CSS** — Utility-first styling
- **Framer Motion** — Premium animations
- **GSAP** — Advanced motion design
- **Lenis** — Smooth scrolling
- **Radix UI** — Accessible components
- **shadcn/ui** — Component library

### Backend
- **Supabase** — Backend-as-a-Service
- **PostgreSQL** — Relational database
- **Row-Level Security** — Data isolation
- **Real-time subscriptions** — Live updates
- **Edge Functions** — Serverless compute

### AI & Automation
- **OpenAI GPT-4** — Language model (configurable)
- **n8n** — Workflow automation platform
- **Webhook integrations** — Real-time triggers
- **Vector embeddings** — Semantic search
- **Contextual memory** — Conversation persistence

### Infrastructure
- **Vercel** — Frontend deployment
- **Supabase Cloud** — Managed backend
- **n8n Cloud/Self-hosted** — Automation runtime
- **GitHub Actions** — CI/CD pipeline

### Developer Experience
- **ESLint** — Code linting
- **TypeScript** — Type checking
- **Hot Module Replacement** — Instant feedback
- **Environment variables** — Configuration management

---

## ✨ Features

### 🧠 AI Mentor Capabilities

**Strategic Guidance**
- Apply proven business frameworks (SWOT, OKRs, ICE scoring)
- Generate strategic plans with actionable steps
- Identify blind spots and risks
- Provide decision-making support

**Contextual Intelligence**
- Remember all previous conversations
- Track goals and progress over time
- Understand your business context
- Adapt advice to your specific situation

**Performance Analysis**
- Analyze patterns in your work
- Identify productivity bottlenecks
- Suggest optimization opportunities
- Track KPIs and metrics

**Knowledge Management**
- Ingest curated datasets
- Reference best practices
- Apply domain-specific expertise
- Continuous learning from interactions

### ⚡ AI Executor Capabilities

**Workflow Automation**
- Schedule meetings and send reminders
- Draft emails and documents
- Process and organize data
- Manage task lists and priorities

**Research & Content**
- Conduct market research
- Generate content outlines
- Summarize documents
- Extract key insights

**Integration Hub**
- Notion database management
- CRM data entry and updates
- Calendar synchronization
- Email automation

**Task Orchestration**
- Multi-step workflow execution
- Conditional logic and branching
- Error handling and retries
- Status tracking and reporting

### 🔄 OS-Level Flywheel

**Continuous Improvement Loop**
- Every interaction improves the model
- Automated tasks free up strategic time
- Strategic insights inform better automation
- Compounding returns on time investment

**Data → Analysis → Execution → Feedback → Refinement**

### 🔌 Integrations

- **Notion** — Knowledge base and project management
- **Google Calendar** — Scheduling and time blocking
- **Gmail** — Email automation
- **CRM Systems** — Contact and pipeline management
- **Webhooks** — Custom integrations
- **APIs** — Extensible architecture

### 🔒 Security & Privacy

- **Row-Level Security** — Database-level isolation
- **Encrypted storage** — Data at rest encryption
- **Secure authentication** — Supabase Auth
- **HTTPS everywhere** — Transport layer security
- **Environment isolation** — Separate dev/prod
- **Audit logging** — Activity tracking

---

## 🎯 Product Philosophy

### Velocity Equals Survival

In the early stages, speed is everything. The faster you iterate, the faster you learn. The faster you learn, the faster you adapt. The faster you adapt, the more likely you survive.

But velocity isn't just about moving fast—it's about moving fast in the right direction.

### Friction Kills Founders

Every manual task is friction. Every decision without data is friction. Every hour spent on low-leverage work is friction that slows your momentum.

Most founders don't fail from bad ideas. They fail from death by a thousand cuts—small inefficiencies that compound into insurmountable obstacles.

### Elite-Style Leverage

Successful founders have three advantages:

1. **Strategic Clarity** — They know what to do and why
2. **Execution Infrastructure** — They have systems to get it done
3. **Compounding Returns** — Every action builds on the last

MyMentor democratizes these advantages.

It gives you the strategic guidance of a $5000/hour advisor and the execution capacity of a full team—without the cost, without the overhead, without the friction.

**This is entrepreneurial leverage at scale.**

---
<!-- 
## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- n8n instance (cloud or self-hosted)
- OpenAI API key (or alternative LLM)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mymentor.git
   cd mymentor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your credentials:
   ```env
   # Supabase
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

   # n8n Webhooks
   VITE_N8N_WEBHOOK_URL=your_n8n_webhook_url

   # OpenAI (or alternative)
   VITE_OPENAI_API_KEY=your_openai_key
   ```

4. **Set up Supabase**
   
   Run the database migrations:
   ```bash
   # Navigate to database folder
   cd database
   
   # Apply schema
   psql -h your-db-host -U postgres -d postgres -f schema.sql
   ```

   Or use the Supabase dashboard to run the SQL files in order:
   - `schema.sql` — Core tables and types
   - `rls.sql` — Row-level security policies
   - `functions.sql` — Database functions

5. **Configure n8n workflows**
   
   Import the workflow templates from `n8n-workflows/`:
   - `mentor-webhook.json` — AI Mentor endpoint
   - `executor-automation.json` — Task automation flows

   Update webhook URLs in your `.env` file.

6. **Start development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:8080](http://localhost:8080)

### Production Build

```bash
npm run build
npm run preview
```

### Deployment

**Frontend (Vercel)**
```bash
vercel --prod
```

**Backend (Supabase)**
- Already deployed via Supabase Cloud
- Configure production environment variables

**Automation (n8n)**
- Deploy to n8n Cloud or self-host
- Update webhook URLs in production `.env`

--- -->

<!-- ## 🗺️ Roadmap

### Q1 2025 — Mentor Intelligence Upgrade

- [ ] Multi-model support (GPT-4, Claude, Gemini)
- [ ] Advanced memory architecture with vector search
- [ ] Custom framework builder
- [ ] Voice interaction mode
- [ ] Mobile app (iOS/Android)

### Q2 2025 — Executor Expansion

- [ ] 50+ pre-built automation templates
- [ ] Visual workflow builder
- [ ] Integration marketplace
- [ ] Zapier/Make.com compatibility
- [ ] Custom API endpoints

### Q3 2025 — Multi-Agent Team

- [ ] Specialized agents (Finance, Marketing, Sales)
- [ ] Agent collaboration protocols
- [ ] Delegation and task routing
- [ ] Team performance dashboard
- [ ] Agent marketplace

### Q4 2025 — Entrepreneurial OS v2.0

- [ ] Predictive analytics engine
- [ ] Automated A/B testing
- [ ] Real-time market intelligence
- [ ] Collaborative workspaces
- [ ] Enterprise features

### Long-Term Vision

Transform MyMentor into the **operating system for entrepreneurship**—where every founder has access to elite-level strategic guidance and execution infrastructure, regardless of resources or network.

--- -->

<!-- ## 🤝 Contributing

We welcome contributions from the community. Please read our [Contributing Guidelines](CONTRIBUTING.md) before submitting pull requests.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards

- TypeScript for all new code
- ESLint configuration must pass
- Component documentation required
- Test coverage for critical paths

--- -->

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built for the founders who have no safety net — but infinite potential.**

[Website](https://mymentor.ai) • [Documentation](https://docs.mymentor.ai) • [Discord](https://discord.gg/mymentor)

</div>
