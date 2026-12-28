# ComputeHub

[![Demo](https://img.shields.io/badge/Demo-Live-success?style=for-the-badge&logo=vercel)](https://computehub.pardpro.ca)
[![CI](https://github.com/roc-chiang/computehub/actions/workflows/ci.yml/badge.svg)](https://github.com/roc-chiang/computehub/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)
[![PRO](https://img.shields.io/badge/PRO-$49_Lifetime-gold?style=for-the-badge)](https://computehub.pardpro.ca/pricing)

> **GPU Cloud Management Platform** - Unified control for Vast.ai, RunPod, and more

[🚀 Live Demo](https://computehub.pardpro.ca) | [📖 Documentation](./DOCS_INDEX.md) | [💎 Get Pro License](https://gumroad.com/l/computehub-pro)

---

## 🎯 What is ComputeHub?

ComputeHub is an **open-source, self-hosted platform** that helps you manage GPU deployments across multiple cloud providers from a single dashboard.

### Key Features

- 🔍 **Multi-Provider Support** - Deploy GPUs on RunPod, Vast.ai, and Local (mock) via pluggable adapters
- 💰 **GPU Pricing Index & Price Comparison** - Compare real-time GPU pricing across providers
- 🎛️ **Unified Dashboard** - Manage instances, templates, organizations, and projects in one place
- 💻 **Built-in WebSSH Terminal** - Connect directly to running GPU instances from your browser
- 🤖 **Automation Engine** (Pro) - IF-THEN rules, auto-restart on failure, cost limit auto-shutdown, and scheduled actions
- 🔔 **Multi-Channel Notifications** - Email, Telegram bot, and SSRF-hardened Webhook alerts
- 📊 **Real-time Monitoring** - GPU metrics, container logs, cost tracking, and performance charts
- 🔑 **Independent License Server** - Dedicated FastAPI service for Pro license verification and revocation
- 🔐 **Self-Hosted** - Your keys and data stay on your own infrastructure

---

## 💡 Why ComputeHub?

### The Problem
Managing GPU deployments across multiple cloud providers is complex:
- Fragmented dashboards for each provider
- Manual cost tracking and forgotten instances
- No automation for failures or cost overruns
- Vendor lock-in

### The Solution
ComputeHub provides:
- ✅ **One dashboard** for all your GPU instances
- ✅ **Open-source** - No vendor lock-in, modify as needed
- ✅ **Self-hosted** - Full control over your data
- ✅ **Optional Pro features** - Advanced automation for $49 lifetime

---

## 🚀 Quick Start

### 1-Command Self-Hosted Quick Start (No Clerk Required)

Run ComputeHub locally with built-in local admin authentication (`AUTH_MODE=local`) and safe dry-run mode — no external auth provider or cloud keys required:

```bash
git clone https://github.com/roc-chiang/computehub.git
cd computehub
docker compose -f docker-compose.local.yaml up --build
```

Then open **http://localhost:3000/login** and sign in with the default local admin credentials:
- **Email**: `admin@computehub.local`
- **Password**: `computehub-dev-password`

> **Production note:** Before deploying with `ENVIRONMENT=production`, set a strong `SECRET_KEY` and `LOCAL_ADMIN_PASSWORD` (and `DRY_RUN=false`), or switch to Clerk by setting `AUTH_MODE=clerk` and `NEXT_PUBLIC_AUTH_MODE=clerk` along with your Clerk keys.

### Manual Development Setup

#### Prerequisites
- Docker & Docker Compose
- Node.js 20+
- Python 3.11+

#### Installation

1. **Clone the repository**
```bash
git clone https://github.com/roc-chiang/computehub.git
cd computehub
```

2. **Start the backend**
```bash
cd services/control-plane
pip install -r requirements.txt
uvicorn app.main:app --reload
```

3. **Start the frontend**
```bash
cd web
npm install
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 📦 What's Included

### Free (Open Source)
- Multi-provider GPU management
- Deployment dashboard
- Price comparison across providers
- Organization & project management
- Basic deployment templates
- SSH access to instances
- Cost tracking
- Community support

### Pro ($49 Lifetime)
Unlock advanced automation features:
- 🤖 Automation engine with IF-THEN rules
- 🔄 Auto-restart on failure
- 💰 Cost limit auto-shutdown
- 📧 Email notifications
- 📱 Telegram notifications
- 🔗 Webhook integration
- 📊 Advanced monitoring
- ⚡ Batch operations
- 🎨 Advanced templates (ComfyUI, SD WebUI, Llama)
- ✉️ Email support

[**Buy Pro License →**](https://gumroad.com/l/computehub-pro)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│   Next.js 16 + React 19 Frontend        │
│   (TypeScript, shadcn/ui, WebSSH/xterm) │
└────────────────────┬────────────────────┘
                     │
┌────────────────────▼────────────────────┐
│   FastAPI Control Plane (Python 3.11)   │
│   ├─ Deployments & GPU Pricing Index    │
│   ├─ Automation & Rule Engine           │
│   ├─ Notifications (Email/TG/Webhook)   │
│   └─ WebSSH Proxy & Cost Monitoring     │
└────────────────────┬────────────────────┘
                     │
       ┌─────────────┴─────────────┐
       │                           │
┌──────▼──────────────────┐  ┌─────▼──────────────┐
│  Provider Adapters      │  │  License Server    │
│  ├─ RunPod (GraphQL)    │  │  (FastAPI)         │
│  ├─ Vast.ai (REST)      │  │  /api/verify       │
│  └─ Local (Mock)        │  │  /api/revoke       │
└─────────────────────────┘  └────────────────────┘
```

**License Server**: Independent FastAPI service (`services/license-server`) for Pro License verification, activation, and revocation.

---

## 🎨 Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Terminal**: xterm.js (WebSSH)
- **Auth**: Clerk
- **Charts**: Recharts

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11
- **ORM**: SQLModel (SQLAlchemy)
- **Database**: PostgreSQL (SQLite for dev)
- **Scheduler**: APScheduler
- **SSH**: AsyncSSH
- **Auth**: Clerk JWT validation

---

## 📖 Documentation

- **[PRD.md](./PRD.md)** - Product requirements and roadmap
- **[Help.md](./Help.md)** - Developer guide
- **[LICENSE_GUIDE.md](./LICENSE_GUIDE.md)** - Pro License management guide
- **[DOCS_INDEX.md](./DOCS_INDEX.md)** - Complete documentation index

---

## 🤝 Contributing

We welcome contributions! ComputeHub is open-source under the MIT License.

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Write tests for new features
- Update documentation as needed
- Keep commits atomic and well-described

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### Pro License
The Pro License is an optional add-on that unlocks advanced automation features. It is:
- **One-time payment** ($49)
- **Lifetime access** to all Pro features
- **All future updates** included
- **Non-transferable**

Pro features are implemented in the open-source codebase but require a valid license key to activate.

---

## 🌟 Roadmap

### ✅ Completed (v0.9.0)
- Multi-provider deployment (RunPod, Vast.ai, Local)
- GPU Pricing Index & real-time price comparison
- Built-in WebSSH terminal & real-time logs/metrics
- Organization & project support
- Automation engine, rules & multi-channel notifications (Email, Telegram, Webhook)
- Independent License Server & Pro feature activation

### 📅 Planned (v1.0)
- Additional GPU provider adapters (Lambda Labs, TensorDock, etc.)
- Enhanced monitoring dashboards & team collaboration
- Production Kubernetes / Helm chart support

---

## 👨‍💻 Author

Created by **roc-chiang** - A technology enthusiast with experience across gaming, smart hardware, blockchain, and 3D digital humans.

> "An idealistic thinker and a pragmatic doer — holding the line in compromise, staying flexible in persistence."

- **GitHub**: [@roc-chiang](https://github.com/roc-chiang)
- **X/Twitter**: [@rocchiang1](https://x.com/rocchiang1)
- **LinkedIn**: [pengjiang8](https://www.linkedin.com/in/pengjiang8/)

---

## 💬 Community & Support

- **GitHub Issues**: [Report bugs or request features](https://github.com/roc-chiang/computehub/issues)
- **Discussions**: [Join the community](https://github.com/roc-chiang/computehub/discussions)
- **Pro Support**: Email support for Pro license holders

---

## ⭐ Star History

If you find ComputeHub useful, please consider giving it a star on GitHub!

[![Star History Chart](https://api.star-history.com/svg?repos=roc-chiang/computehub&type=Date)](https://star-history.com/#roc-chiang/computehub&Date)

---

**Current Version**: v0.9.0  
**License**: MIT  
**Pro License**: $49 Lifetime

[**Get Started**](https://github.com/roc-chiang/computehub) • [**Buy Pro**](https://gumroad.com/l/computehub-pro) • [**Documentation**](./DOCS_INDEX.md)
