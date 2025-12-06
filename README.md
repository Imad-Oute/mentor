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
  <a href="#-quick-start"><strong>Quick Start</strong></a> ·
  <a href="#-features"><strong>Features</strong></a> ·
  <a href="#-architecture"><strong>Architecture</strong></a> ·
  <a href="#-roadmap"><strong>Roadmap</strong></a> ·
  <a href="https://mymentor.ai"><strong>Website</strong></a>
</p>

<p align="center">
  <a href="https://github.com/yourusername/mymentor/stargazers">
    <img src="https://img.shields.io/github/stars/yourusername/mymentor?style=for-the-badge&logo=github&color=0066FF" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/yourusername/mymentor/network/members">
    <img src="https://img.shields.io/github/forks/yourusername/mymentor?style=for-the-badge&logo=github&color=0066FF" alt="GitHub Forks" />
  </a>
  <a href="https://github.com/yourusername/mymentor/blob/main/LICENSE">
    <img src="https://img.shields.io/github/license/yourusername/mymentor?style=for-the-badge&color=0066FF" alt="License" />
  </a>
  <a href="https://github.com/yourusername/mymentor/issues">
    <img src="https://img.shields.io/github/issues/yourusername/mymentor?style=for-the-badge&color=0066FF" alt="Issues" />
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
</p>

</div>

---

<p align="center">
  <strong>An AI-first entrepreneurial operating system that eliminates the two bottlenecks killing 99% of founders:</strong><br/>
  Mentorship Scarcity and Execution Scarcity.
</p>

## 📚 Table of Contents

- [💡 About MyMentor](#-about-mymentor)
- [🏗️ Architecture](#️-architecture)
- [⚡ Tech Stack](#-tech-stack)
- [✨ Features](#-features)
- [🎯 Product Philosophy](#-product-philosophy)
- [🚀 Quick Start](#-quick-start)
- [🗺️ Roadmap](#️-roadmap)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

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

---

## 🗺️ Roadmap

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

---

## 🤝 Contributing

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

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

<div align="center">

**Built for the founders who have no safety net — but infinite potential.**

[Website](https://mymentor.ai) • [Documentation](https://docs.mymentor.ai) • [Discord](https://discord.gg/mymentor)

</div>
