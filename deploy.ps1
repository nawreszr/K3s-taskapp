# c:\Users\tarek\Desktop\Docker_ComposeProject\deploy.ps1

Write-Host "--- Début du déploiement ordonné Kubernetes ---" -ForegroundColor Cyan
$ns = "taskapp"

# 1. Namespace
Write-Host "[1/6] Création du Namespace..."
kubectl apply -f k8s/namespace.yml

# 2. Global (Configs & Secrets)
Write-Host "[2/6] Application des configurations globales..."
kubectl apply -f k8s/global/

# 3. Base de Données (Stockage + Déploiement)
Write-Host "[3/6] Déploiement de la Base de Données..."
kubectl apply -f k8s/database/pv.yml
kubectl apply -f k8s/database/pvc.yml
kubectl apply -f k8s/database/deployment.yml
kubectl apply -f k8s/database/service.yml

Write-Host "Attente du démarrage de la base de données..." -ForegroundColor Yellow
kubectl wait --for=condition=available deployment/database -n $ns --timeout=60s

# 4. Backend
Write-Host "[4/6] Déploiement du Backend..."
kubectl apply -f k8s/backend/deployment.yml
kubectl apply -f k8s/backend/service.yml

Write-Host "Attente du démarrage du backend..." -ForegroundColor Yellow
kubectl wait --for=condition=available deployment/backend -n $ns --timeout=60s

# 5. Frontend
Write-Host "[5/6] Déploiement du Frontend..."
kubectl apply -f k8s/front/deployment.yml
kubectl apply -f k8s/front/service.yml

Write-Host "Attente du démarrage du frontend..." -ForegroundColor Yellow
kubectl wait --for=condition=available deployment/frontend -n $ns --timeout=60s

# 6. Finalisation
Write-Host "`n--- Déploiement terminé avec succès ! ---" -ForegroundColor Green
kubectl get all -n $ns
