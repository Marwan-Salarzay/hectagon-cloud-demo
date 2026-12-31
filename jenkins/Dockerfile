# Jenkins with the Docker CLI, Node.js and the plugins the pipeline needs.
FROM jenkins/jenkins:lts-jdk21
USER root
COPY --from=docker:cli /usr/local/bin/docker /usr/local/bin/docker
COPY --from=node:24-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:24-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm
RUN jenkins-plugin-cli --plugins workflow-aggregator git credentials-binding pipeline-stage-view
# Stays root so it can use the host's Docker socket. Fine for a local demo, not for production.
