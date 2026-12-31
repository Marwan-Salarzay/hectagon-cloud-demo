#!/bin/sh
# Run from the project folder. Jenkins is then at http://localhost:8080
docker build -t hectagon-jenkins ./jenkins
MSYS_NO_PATHCONV=1 docker run -d --name jenkins -p 127.0.0.1:8080:8080 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  hectagon-jenkins
# First-time unlock password: docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
