pipeline{
    agent any
    environment {
        IMAGE_NAME = "noder"
    }
    stages{
        stage('clone'){
            steps{
                git branch:"main", url:"https://github.com/Priyanshu-310704/practiceProj.git"
            }
        }
        stage("build docker image"){
            steps{
                sh "docker build -t noder ."
            }
        }
        stage('login'){
            steps{
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'docker_username',
                        passwordVariable: 'docker_password'
                    )
                ]){
                    sh "echo $docker_password | docker login -u $docker_username --password-stdin"
                }
            }
        }
        stage('push'){
            steps{
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'docker_username',
                        passwordVariable: 'docker_password'
                    )
                ]){
                    sh "docker tag noder $docker_username/noder:v1"
                    sh "docker push $docker_username/noder:v1"
                }
            }
        }
        stage('deploy'){
            steps{
                sh "kubectl apply -f k8s"
            }
        }
    }
}