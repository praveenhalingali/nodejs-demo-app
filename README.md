\# Node.js CI/CD Pipeline Using GitHub Actions and Docker



\## Project Overview

This project demonstrates an automated CI/CD pipeline for a Node.js application using GitHub Actions and Docker.



Whenever code is pushed to the `main` branch, GitHub Actions automatically installs dependencies, runs tests, builds a Docker image, and pushes the image to Docker Hub.



\## Technologies Used

\- Node.js

\- Express.js

\- Git and GitHub

\- GitHub Actions

\- Docker

\- Docker Hub



\## CI/CD Pipeline Workflow



1\. Developer pushes code to GitHub.

2\. GitHub Actions triggers automatically.

3\. Source code is checked out.

4\. Node.js environment is configured.

5\. Dependencies are installed using `npm ci`.

6\. Automated tests are executed using `npm test`.

7\. Docker image is built.

8\. GitHub Actions logs in to Docker Hub using GitHub Secrets.

9\. Docker image is pushed to Docker Hub.



\## Application Features

\- Home page

\- About page

\- Register user API

\- View all users API



\## Docker Hub Image



\*\*Repository:\*\* `praveen4040/nodejs-demo-app`



\*\*Tag:\*\* `latest`



Pull the image:



```bash

docker pull praveen4040/nodejs-demo-app:latest

```



Run the application:



```bash

docker run -d -p 3000:3000 praveen4040/nodejs-demo-app:latest

```



Open: http://localhost:3000



\## Run the Application Locally



Install dependencies:



```bash

npm install

```



Run tests:



```bash

npm test

```



Start the application:



```bash

npm start

```



\## GitHub Actions Secrets



The following repository secrets are configured:



\- `DOCKERHUB\_USERNAME`

\- `DOCKERHUB\_TOKEN`



These secrets securely authenticate GitHub Actions with Docker Hub.



\## Project Repository



https://github.com/praveenhalingali/nodejs-demo-app



\## Outcome



Successfully implemented and tested an automated CI/CD pipeline using GitHub Actions and Docker. The pipeline automatically tests the application, builds a Docker image, and publishes it to Docker Hub.



