# wpfreezone - Free WordPress Resources Platform

A full-stack application providing curated free WordPress plugins, themes, and blog resources.

## Project Structure

```
wpfreezone/
├── frontend/                  # React + Vite application
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   │   └── cards/        # Card components (Plugin, Theme, Blog)
│   │   ├── pages/            # Page components
│   │   ├── services/         # API and data services
│   │   ├── hooks/            # Custom React hooks
│   │   ├── context/          # React Context for state management
│   │   ├── styles/           # CSS and UI styles
│   │   ├── routes/           # Routing configuration
│   │   ├── App.jsx           # Main App component
│   │   └── main.jsx          # Entry point
│   ├── package.json
│   └── vite.config.js
├── backend/                   # FastAPI Python application
│   ├── app/
│   │   ├── main.py           # FastAPI app setup
│   │   ├── config.py         # Configuration settings
│   │   ├── api/              # API route handlers
│   │   ├── database/         # Database setup
│   │   ├── schemas/          # Pydantic schemas
│   │   ├── services/         # Business logic
│   │   └── utils/            # Utility functions
│   ├── run.py                # Application entry point
│   └── requirements.txt      # Python dependencies
├── docker/
│   ├── Dockerfile.backend    # Backend Docker image
│   └── Dockerfile.frontend   # Frontend Docker image
├── docker-compose.yml        # Docker Compose configuration
├── .env                      # Environment variables
└── README.md                 # This file
```

## Features

### Frontend
- **Components**: Header, Footer, Sidebar, Cards, Pagination, PageHero
- **Pages**: Home, Plugins, Themes, Blog, Detail, About, Contact
- **Services**: API integration, data fetching hooks

### Backend
- **API Endpoints**: Plugins, Themes, Blog Posts, Contact
- **Database**: SQLAlchemy ORM with SQLite/PostgreSQL
- **CORS**: Configured for frontend communication

## Quick Start

### Local Development

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python run.py
```

### Docker
```bash
docker-compose up -d
```

## API Endpoints

- **Plugins**: `GET /api/plugins`, `POST /api/plugins/{id}`
- **Themes**: `GET /api/themes`, `POST /api/themes/{id}`
- **Blog**: `GET /api/blog/posts`, `POST /api/blog/contact`

View full docs at: http://localhost:8000/docs

## Technologies

- **Frontend**: React 19, Vite, CSS3
- **Backend**: FastAPI, SQLAlchemy, Python 3.11
- **DevOps**: Docker, Docker Compose

## Contributing

Create a feature branch, commit changes, and submit a pull request.
