# BrandBoard

BrandBoard is a full-stack web application that instantly generates complete brand identities. Input your company name, industry, and desired brand personality, and BrandBoard produces a professional brand guide including a color palette, typography system, brand voice guidelines, and social media previews. Export your brand guide as a polished PDF.

## Features

- Instant brand guide generation based on company name, industry, and style
- Harmonized color palettes (primary, secondary, accent colors)
- Typography pairings with a full type hierarchy
- Brand voice and tone guidelines with do's and don'ts
- Social media preview mockups (Instagram and LinkedIn)
- Logo upload and processing
- One-click PDF export of the complete brand guide
- Smooth animations and a clean pastel UI

## Tech Stack

**Frontend**
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion
- Zustand (state management)
- Axios

**Backend**
- FastAPI (Python)
- Pillow (image processing)
- ReportLab (PDF generation)
- Uvicorn (ASGI server)

## Folder Structure

```
BrandBoard/
├── web/                 Next.js frontend
│   ├── src/
│   │   ├── app/         App Router pages and layouts
│   │   ├── components/  React components
│   │   ├── store/       Zustand state store
│   │   └── lib/         API utilities
│   └── public/
├── backend/             FastAPI application
│   ├── main.py          API routes and business logic
│   ├── requirements.txt Python dependencies
│   └── uploads/         Uploaded files and generated PDFs
├── shared/
│   ├── utils/           Shared utility helpers
│   └── constants/       Shared constants
├── README.md
├── LICENSE
└── .gitignore
```

## Setup

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.

### Frontend

```bash
cd web
npm install
cp .env.example .env.local
npm run dev
```

The app will be available at `http://localhost:3000`.

## API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive API documentation.

### Endpoints

**POST /generate-brand** - Generates a complete brand guide.

Request body: `{ "company_name": "Acme", "industry": "Technology", "style": "modern" }`

**POST /upload-logo** - Uploads a logo image (multipart/form-data).

**POST /export-pdf** - Generates and returns a PDF brand guide.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Backend API base URL |

## Brand Styles

| Style | Description |
|---|---|
| `modern` | Clean, professional, forward-thinking |
| `luxury` | Refined, exclusive, aspirational |
| `playful` | Fun, energetic, approachable |
| `minimal` | Calm, purposeful, honest |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes
4. Push to the branch and open a pull request

## License

MIT License. See [LICENSE](LICENSE) for details.
