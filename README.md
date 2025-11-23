# Kubernetes Learning Project

This repository contains a set of simple Node.js applications and Kubernetes manifests designed to demonstrate how to deploy microservices to a Kubernetes cluster using an Ingress controller.

## Project Overview

The project consists of two separate applications:

1.  **Hello App** (`/hello-app`)
    *   A simple static web application.
    *   Serves a "Hello World" page.
    *   Runs on port **3000**.
    *   Exposed via Ingress at path `/hello`.

2.  **Notes App** (`/notes-app`)
    *   A dynamic application with a REST API and a frontend.
    *   Allows users to create and delete notes (stored in memory).
    *   Runs on port **3001**.
    *   Exposed via Ingress at path `/notes`.

## Prerequisites

Before you begin, ensure you have the following installed:

*   **Docker**: To build the container images.
*   **Kubernetes Cluster**: You can use a local cluster like [Minikube](https://minikube.sigs.k8s.io/docs/), [Kind](https://kind.sigs.k8s.io/), or Docker Desktop's built-in Kubernetes.
*   **kubectl**: The Kubernetes command-line tool.
*   **Ingress Controller**: An Ingress controller (like NGINX) must be running in your cluster to route traffic.
    *   *Minikube*: `minikube addons enable ingress`

## Directory Structure

```text
.
├── hello-app/          # Source code for Hello App
│   ├── Dockerfile      # Docker build instructions
│   ├── server.js       # Express server (Port 3000)
│   └── public/         # Static assets
├── notes-app/          # Source code for Notes App
│   ├── Dockerfile      # Docker build instructions
│   ├── server.js       # Express server (Port 3001)
│   └── public/         # Frontend assets
├── manifests/          # Kubernetes configuration files
│   ├── hello-deploy.yaml   # Deployment for Hello App
│   ├── hello-service.yaml  # Service for Hello App
│   ├── notes-deploy.yaml   # Deployment for Notes App
│   ├── notes-service.yaml  # Service for Notes App
│   └── ingress.yaml        # Ingress routing rules
└── README.md
```

## Getting Started

### 1. Build Docker Images

You need to build the Docker images for both applications. If you are using Minikube, make sure to point your Docker client to Minikube's Docker daemon first:

```bash
# For Minikube users only
eval $(minikube docker-env)
```

Build the images:

```bash
# Build Hello App
cd hello-app
docker build -t hello-app:latest .

# Build Notes App
cd ../notes-app
docker build -t notes-app:latest .
```

### 2. Deploy to Kubernetes

Apply the manifests to your cluster. This will create the Deployments, Services, and the Ingress resource.

```bash
# Navigate to the root of the project
cd ..

# Apply all manifests
kubectl apply -f manifests/
```

### 3. Verify Deployment

Check if the pods are running:

```bash
kubectl get pods
```

Check the services:

```bash
kubectl get services
```

Check the Ingress:

```bash
kubectl get ingress
```

## Accessing the Applications

### Via Ingress (Recommended)

If your Ingress controller is set up correctly, you can access the apps via the configured host or IP.

*   **Hello App**: `http://<INGRESS_IP>/hello`
*   **Notes App**: `http://<INGRESS_IP>/notes`

*Note: If you are running locally, you might need to add the Ingress IP to your `/etc/hosts` file if you configured a specific hostname in `ingress.yaml`.*

### Via Port Forwarding (Debugging)

If you want to access a specific pod directly without going through the Ingress:

```bash
# Forward Hello App (Port 3000)
kubectl port-forward deployment/hello-app 3000:3000

# Forward Notes App (Port 3001)
kubectl port-forward deployment/notes-app 3001:3001
```
