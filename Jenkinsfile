pipeline {
  agent any

  // Checks GitHub about every 2 minutes and builds when there is a new commit.
  triggers { pollSCM('H/2 * * * *') }
  options { disableConcurrentBuilds() }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Install dependencies') {
      steps { sh 'npm ci' }
    }
    stage('Build') {
      steps { sh 'npm run build' }
    }
    stage('Test') {
      steps { sh 'npm test' }
    }
    stage('Docker build') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
          sh '''
            docker build \
              --build-arg APP_VERSION="$GIT_COMMIT" \
              --build-arg DEPLOYED_BY=Jenkins \
              -t "$DH_USER/hectagon-demo:latest" \
              -t "$DH_USER/hectagon-demo:jenkins-$BUILD_NUMBER" .
          '''
        }
      }
    }
    stage('Publish image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
          sh '''
            echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin
            docker push "$DH_USER/hectagon-demo:jenkins-$BUILD_NUMBER"
            docker push "$DH_USER/hectagon-demo:latest"
          '''
        }
      }
    }
    stage('Deploy to Azure') {
      steps {
        withCredentials([string(credentialsId: 'azure-webhook', variable: 'HOOK')]) {
          sh 'curl -fsS -X POST -d "" "$HOOK"'
        }
      }
    }
    stage('Verify') {
      steps {
        withCredentials([string(credentialsId: 'app-url', variable: 'APP_URL')]) {
          sh '''
            for i in $(seq 1 30); do
              if curl -fsS "$APP_URL/health" | grep -q "$GIT_COMMIT"; then
                echo "New version is live"
                exit 0
              fi
              echo "Waiting for Azure ($i/30)..."
              sleep 10
            done
            echo "The new version did not appear"
            exit 1
          '''
        }
      }
    }
  }

  post {
    always { sh 'docker logout || true' }
  }
}
