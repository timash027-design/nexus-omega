#!/bin/bash
set -e
echo "NEXUS OMEGA INIT"
terraform -chdir=terraform/environments/prod init
terraform -chdir=terraform/environments/prod apply -auto-approve
kubectl apply -f argocd/
echo "Waiting for GitOps..."
sleep 30
argocd app sync nexus-omega
echo "DEPLOYMENT COMPLETE"
