pipeline {

    agent any

    options {
        timestamps()
        ansiColor('xterm')
        buildDiscarder(logRotator(numToKeepStr: '20'))
        disableConcurrentBuilds()
    }

    parameters {

        choice(
            name: 'ENVIRONMENT',
            choices: ['qa', 'uat', 'prod'],
            description: 'Execution Environment'
        )

        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit'],
            description: 'Browser'
        )

        choice(
            name: 'SUITE',
            choices: ['smoke', 'sanity', 'regression'],
            description: 'Test Suite'
        )

        booleanParam(
            name: 'HEADLESS',
            defaultValue: true,
            description: 'Run in Headless Mode'
        )

    }

    environment {

        TEST_ENV = "${params.ENVIRONMENT}"
        HEADLESS = "${params.HEADLESS}"

    }

    stages {

        stage('Checkout') {

            steps {
                checkout scm
            }

        }

        stage('Node Version') {

            steps {
                sh 'node --version'
                sh 'npm --version'
            }

        }

        stage('Install Dependencies') {

            steps {
                sh 'npm ci'
            }

        }

        stage('Install Playwright Browsers') {

            steps {
                sh 'npx playwright install --with-deps'
            }

        }

        stage('Execute Tests') {

            steps {

                sh """
                TEST_ENV=${TEST_ENV} \
                HEADLESS=${HEADLESS} \
                npx playwright test \
                --project=${params.BROWSER} \
                --grep="@${params.SUITE}"
                """

            }

        }

    }

    post {

        always {

            archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true

            archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true

            junit 'reports/results.xml'

            publishHTML([
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report'
            ])

        }

        success {
            echo "Execution Successful"
        }

        failure {
            echo "Execution Failed"
        }

    }

}