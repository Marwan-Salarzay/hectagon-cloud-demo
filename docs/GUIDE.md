# Setup guide (do these in order)

Save screenshots in `docs/screenshots/` using the names shown as [SHOT name].

## 1. GitHub
1. On github.com create an empty **public** repository `hectagon-cloud-demo` (no README).
2. In the project folder:
   ```
   git init -b main
   git add .
   git commit -m "Add Hectagon demo app with pipelines"
   git remote add origin https://github.com/YOUR-USER/hectagon-cloud-demo.git
   git push -u origin main
   ```
   The first Deploy run will fail because the secrets are not set yet. That is expected.
3. Settings > Collaborators: add your team. [SHOT collaborators]

## 2. Docker Hub
1. Create an account and a **public** repository `hectagon-demo`.
2. Account settings > Personal access tokens: create a Read & Write token.
3. Push the first image:
   ```
   docker login -u YOUR-DOCKERHUB-USER
   docker build -t YOUR-DOCKERHUB-USER/hectagon-demo:latest .
   docker push YOUR-DOCKERHUB-USER/hectagon-demo:latest
   ```
   [SHOT dockerhub]
4. "Another environment": on a teammate's computer run
   `docker run -d -p 8090:3000 YOUR-DOCKERHUB-USER/hectagon-demo:latest`. [SHOT other-machine]

## 3. Azure
1. portal.azure.com > Resource groups > Create: `hectagon-rg`.
2. Create > Web App: publish **Container**, OS **Linux**, plan **Free F1** (if it is not offered, B1, which uses credit).
3. Container tab: Docker Hub, public, image `YOUR-DOCKERHUB-USER/hectagon-demo:latest`.
4. After it is created: Settings > Environment variables: add `WEBSITES_PORT` = `3000`.
5. Settings > Configuration > General settings: turn **SCM Basic Auth Publishing Credentials** on.
6. Deployment Center: turn **Continuous deployment** on, save, then copy the **Webhook URL**. Treat it as a password and keep it out of screenshots.
7. Open the site's URL. [SHOT azure-overview] [SHOT azure-site]

## 4. GitHub Actions
Repository > Settings > Secrets and variables > Actions:

| Type | Name | Value |
|---|---|---|
| Secret | `DOCKERHUB_USERNAME` | your Docker Hub user |
| Secret | `DOCKERHUB_TOKEN` | the token |
| Secret | `AZURE_WEBHOOK_URL` | the webhook URL |
| Variable | `APP_URL` | `https://your-app.azurewebsites.net` (no slash at the end) |

Actions > Deploy to Azure > Run workflow. [SHOT actions-success]

## 5. Jenkins (http://localhost:8080)
1. Unlock it: `docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword`
2. Choose **Install suggested plugins**, then create your admin user. [SHOT jenkins-dashboard]
3. Manage Jenkins > Credentials > System > Global > Add:

| Kind | ID | Value |
|---|---|---|
| Username with password | `dockerhub` | Docker Hub user and token |
| Secret text | `azure-webhook` | the webhook URL |
| Secret text | `app-url` | `https://your-app.azurewebsites.net` |

4. New item > `hectagon-demo` > **Pipeline**. Definition: *Pipeline script from SCM*, Git, your repository URL, branch `*/main`, script path `Jenkinsfile`.
5. Click **Build Now** once. This also switches on the automatic polling. [SHOT jenkins-success]

## 6. Issues, branches, pull requests
1. Create 3 Issues, assign them to members, add them to a GitHub Project board. [SHOT issues] [SHOT project-board]
2. Each member:
   ```
   git clone https://github.com/YOUR-USER/hectagon-cloud-demo.git
   git switch -c feature/add-service
   git status
   git add .
   git commit -m "Add a new service"
   git push -u origin feature/add-service
   ```
3. Open a Pull Request, have a teammate review it, merge. [SHOT pull-request]
4. Also show: `git branch`, `git fetch`, `git pull`, `git checkout main`, `git log --oneline --graph --all`. [SHOT git-commands]

## 7. Merge conflict
```
git switch main && git pull
git switch -c conflict-demo
# change the heading in public/index.html
git commit -am "Change heading on branch"
git switch main
# change the SAME line differently
git commit -am "Change heading on main"
git merge conflict-demo      # reports a conflict  [SHOT merge-conflict]
# edit the file, keep one version, remove the <<<<<<< ======= >>>>>>> markers
git add public/index.html
git commit -m "Resolve heading conflict"
git push
```

## 8. Deployment scenarios
- **A, successful change:** edit text, push, watch both pipelines, refresh the Azure site.
- **B, failed test:** in `test/app.test.js` change `body.length, 3` to `body.length, 4`, push. Both pipelines stop at Test and nothing is deployed. [SHOT actions-failed] [SHOT jenkins-failed] Change it back and push.
- **C, new feature:** add a fourth service in `app.js` **and** change the test to 4, via a pull request. [SHOT new-feature]
- **D, recovery:** Azure > Deployment Center: change the image tag from `latest` to an earlier one such as `gha-2` or `jenkins-1`, save, restart, check `/health`. Set it back to `latest` afterwards. [SHOT recovery]

Both pipelines deploy the same app, so the footer shows whichever finished last. To show one pipeline on its own, disable the other (Jenkins: Disable Project; GitHub: Actions > Deploy to Azure > Disable workflow).

## 9. Monitoring
- App Service > Log stream. [SHOT log-stream]
- App Service > Metrics: Requests and HTTP errors. [SHOT metrics]
- Create an Application Insights resource, then Availability > add a standard test on `/health`. It may use credit. [SHOT availability]

When the project is marked, delete `hectagon-rg` so nothing keeps charging.
