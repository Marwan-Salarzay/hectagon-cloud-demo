# Hectagon Cloud Demo

A three-page web app used to demonstrate CI/CD with Jenkins and GitHub Actions, Docker and Microsoft Azure. It is separate from the production Hectagon website.

## Features
- **Services**: catalogue served by `GET /api/services`
- **Contact**: validated form posting to `POST /api/contact` (messages are not stored permanently)
- **Status**: `GET /health` returns the running version and which pipeline deployed it

## Technologies
Node.js, Express, HTML/CSS/JavaScript, Docker, Docker Hub, Jenkins, GitHub Actions, Azure App Service

## Run locally
```
npm ci
npm test
npm start        # http://localhost:3000
```

## Run with Docker
```
docker build -t hectagon-demo .
docker run -d --name hectagon-demo -p 8090:3000 hectagon-demo
docker logs hectagon-demo
docker stop hectagon-demo && docker rm hectagon-demo
```

See [docs/GUIDE.md](docs/GUIDE.md) for setup and [docs/REPORT.md](docs/REPORT.md) for the report.
