pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    environment {
        IMAGE_NAME = 'campusride-frontend'
        IMAGE_TAG = "${env.BUILD_NUMBER}"
        DEPLOYMENT_NAME = 'campusride-frontend'
        CONTAINER_NAME = 'campusride-frontend'
        NEXT_TELEMETRY_DISABLED = '1'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'master', url: 'https://github.com/Kirithi-Saravanan/Campus-Ride.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'call npm ci'
            }
        }

        stage('TypeScript Validation') {
            steps {
                bat '''
                    call npx next typegen
                    call npx tsc --noEmit
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME%:%IMAGE_TAG% .'
            }
        }

        stage('Load Image into Minikube') {
            steps {
                bat 'minikube image load %IMAGE_NAME%:%IMAGE_TAG%'
            }
        }

        stage('Apply Kubernetes Manifests') {
            steps {
                bat 'kubectl apply -f k8s/'
            }
        }

        stage('Update Deployment Image') {
            steps {
                bat 'kubectl set image deployment/%DEPLOYMENT_NAME% %CONTAINER_NAME%=%IMAGE_NAME%:%IMAGE_TAG%'
            }
        }

        stage('Verify Rollout') {
            steps {
                bat '''
                    kubectl rollout status deployment/%DEPLOYMENT_NAME% --timeout=180s
                    kubectl get pods,svc -l app=%DEPLOYMENT_NAME% -o wide
                '''
            }
        }
    }

    post {
        success {
            echo "CampusRide build #${env.BUILD_NUMBER} (${env.IMAGE_NAME}:${env.IMAGE_TAG}) deployed to Minikube successfully."
        }
        failure {
            echo "CampusRide build #${env.BUILD_NUMBER} failed. Inspect the failing stage logs above."
        }
    }
}
