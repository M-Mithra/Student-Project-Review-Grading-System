# Student-Project-Review-Grading-System_Seven

### Team Members:
1. #### Medavarapu Atchutha Rama Murthy
3. #### Vadapalli Sreerama Adithya

---

### Project Description:
- The Student Project Review and Grading System aims to streamline and automate the process of project review and grading for all stages of an IT project.

- It facilitates collaboration between project teams (comprising multiple students/interns) and supervisors (TAs, Project Managers, Architects, Professors) by providing a platform for content creation, review, and grading.

-  This system will improve the efficiency and transparency of the project evaluation process

### Tech Stack:
- #### Frontend: 
  - ReactJS
  - HTML
  - CSS
- #### Backend:
  - NodeJS
  - ExpressJS
  - mysql
- #### Deployment:
  - Docker

### How to run the project:
- #### Prerequisites:
  - Docker (please, ensure your system has docker installed)
  - Docker-compose

- #### Steps:
  - Clone the repository
  - Open the terminal and navigate to the project directory
  - navigate to the backend directory and run the following command to install the dependencies

    ```
    npm install
    ```
  - navigate to the frontend directory and run the following command to install the dependencies

    ```
    npm install
    ```

  - Add the `.env` file to the backend directory
    - PORT=4000
    - JWT_SECRET
    - EMAIL
    - EMAIL_PASSWORD
    - GITHUB_CLIENT_ID
    - GITHUB_CLIENT_SECRET

  - Add the `.env` file to the frontend directory
    - REACT_APP_GOOGLE_CLIENT_ID
    - REACT_APP_GITHUB_CLIENT_ID

  - Run the following command to build the docker image

    ```
    sudo docker-compose build
    ```
  - Run the following command to start the docker container

    ```
    sudo docker-compose up
    ```
- #### Open the browser and navigate to http://localhost:8080/ to view the application

---
