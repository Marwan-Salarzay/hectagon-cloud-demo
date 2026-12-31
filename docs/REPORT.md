# Technical report: Hectagon Cloud Demo

## Links
- GitHub repository: https://github.com/Marwan-Salarzay/hectagon-cloud-demo
- Docker Hub image: https://hub.docker.com/r/chocotocco/hectagon-demo
- Azure application: https://hectagon-demo-marwan-cuash7hqfua4d7cs.westus3-01.azurewebsites.net

## Application
A three-page Node.js and Express site (Home, Services, Contact) with a small REST API. It has three modules: service catalogue, contact form and health/release information.

## System architecture
```mermaid
flowchart LR
  Dev[Developer] -->|git push| GH[GitHub]
  GH -->|push event| GA[GitHub Actions]
  GH -->|polled every minute| JK[Jenkins in Docker]
  GA -->|push image| DH[Docker Hub]
  JK -->|push image| DH
  GA -->|webhook| AZ[Azure App Service]
  JK -->|webhook| AZ
  DH -->|pull image| AZ
  User[Visitor] -->|HTTPS| AZ
```

## Jenkins pipeline
```mermaid
flowchart LR
  A[Checkout] --> B[Install] --> C[Build] --> D[Test] --> E[Docker build] --> F[Publish] --> G[Deploy] --> H[Verify]
```

## GitHub Actions pipeline
```mermaid
flowchart LR
  A[Push to main] --> B[CI: install, build, test, docker build] --> C[Publish to Docker Hub] --> D[Deploy webhook] --> E[Verify /health]
```

## Jenkins compared with GitHub Actions
| | Jenkins | GitHub Actions |
|---|---|---|
| Hosting | Self-hosted (our Docker container) | Hosted by GitHub |
| Configuration | `Jenkinsfile` (Groovy) | YAML in `.github/workflows` |
| Trigger here | Polls GitHub | Push and pull request events |
| Workers | Controller and agents (we build on the controller) | GitHub-hosted runners |
| Secrets | Jenkins credentials store | Repository secrets |
| Maintenance | We update Jenkins and plugins | GitHub maintains it |

A **Freestyle** project is configured by clicking through the web interface. A **Pipeline** project is defined as code in a Jenkinsfile, so it is versioned with the application.

## Containers compared with virtual machines
A virtual machine runs a full guest operating system on a hypervisor. A container shares the host's kernel and packages only the application and its dependencies, so it is smaller and starts faster. Docker's client sends commands to the Docker daemon, which builds images and runs containers; registries such as Docker Hub store images.

## Security and limitations
- Credentials are kept in GitHub secrets and Jenkins credentials, never in the code.
- The container runs as a non-root user.
- Azure is triggered by a secret webhook URL. OpenID Connect would be the stronger choice for production.
- Jenkins has access to the host's Docker daemon, acceptable only for a local demo.
- Contact messages are held only as a counter and are lost on restart.

## Testing and recovery
Five automated tests cover the health check, service list, contact validation and home page. A failing test stops the pipeline before an image is published. Recovery means pointing Azure back to an earlier image tag.

## Team contributions
| Member | Tasks | Pull requests |
|---|---|---|
| _name_ | _add_ | _add_ |
