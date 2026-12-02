pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // O Jenkins já baixa o código automaticamente no Multibranch
                echo "Construindo a branch: ${env.BRANCH_NAME}"
            }
        }

        stage('Build & Test') {
            steps {
                // Compila e roda testes em todas as branches
                sh 'mvn clean test'
            }
        }

        stage('Gerar Artefato') {
            // Exemplo de controle por branch: só gera o .jar na main ou develop
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                }
            }
            steps {
                sh 'mvn package -DskipTests'
                // Salva o .jar gerado dentro do próprio Jenkins para download
                archiveArtifacts artifacts: 'target/*.jar', fingerprint: true
            }
        }
    }
}