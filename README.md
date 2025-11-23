# Kubernetes Learning Project

This repository contains sample applications and Kubernetes manifests for learning and experimenting with Kubernetes deployments.

## Project Structure

- **hello-app/**: A simple "Hello World" Node.js application.
- **notes-app/**: A simple Notes Node.js application with a frontend.
- **manifests/**: Kubernetes manifests for deploying the applications (Deployments, Services, Ingress).

## Getting Started

1. **Build Docker Images**:
   Navigate to each app directory and build the Docker image.
   ```bash
   cd hello-app
   docker build -t hello-app .
   
   cd ../notes-app
   docker build -t notes-app .
   ```

2. **Deploy to Kubernetes**:
   Apply the manifests in the `manifests` directory.
   ```bash
   kubectl apply -f manifests/
   ```
