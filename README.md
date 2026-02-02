# Workasana

Workasana is a full-stack Task, Project, and Team Management application designed to help users track work, visualize progress, and manage productivity. Built using React, Bootstrap, Node.js, Express, and MongoDB, it includes dashboards, reports, CRUD operations, authentication, and real-time updates.

---
## Demo Link

[Live Demo](https://workasana-r13c.vercel.app/)

---
## Quick Start

```
git clone https://github.com/Riya-srv/Workasana.git
cd <your-repo>
npm install
npm run dev
```

---

## Technologies
- React JS
- React Router
- Node JS
- Express
- MongoDB

## Demo Video
Watch a walkthrough (5-7 minutes) of all the major features of this app: [Video](https://drive.google.com/drive/folders/1ucekIxONltDqPEvc4eLEpDvsyUHeNLw5?usp=sharing)

---
## Features
**Authentication**
- User signup & login
- JWT-based authentication

**Dashboard** 
- Create, filter and view projects.
- Create, filter and view Tasks associated with projects.
- Search Projects and Tasks feature is added.
- Task cards re-directs to Task Details page.


**Projects Page**
- All the Projects are listed with Tasks associate to them.
- Filter by Tag and User is applicable.

**Team Page**
- Team cards are displayed with Team name and member initials.
- Clicking on each card re-directs to Team Details.
- Team Details page allow to add new members to the team.


**Reports Page**
- Number of Task Closed Last week
- Number of hours pending
- Number of Tasks Closed by the teams

**Settings Page** 
- Deletion of Projects
- Deletion of Tasks
- Deletion of Teams



---
## API Reference

**Auth**
| Method | Route | Description |
| :------- | :------: | -------: |
| POST | /signup | Register user |
| POST | /login |	Login user |
| GET | /auth/me |	Get logged-in user |
| GET | /users |	Get all logged-in users |

**Projects**
| Method | Route | Description |
| :------- | :------: | -------: |
| GET | /projects | Get all projects |
| POST | /projects | Create project |
| DELETE | /projects/:id | Delete Project |

**Teams**
| Method | Route | Description |
| :------- | :------: | -------: |
| GET | /teams | Get all teams |
| POST | /teams | Create Team |
| GET | /teams/:id | Get Team by ID|
| PUT | /teams/:id | Get Team by ID and Update|
| DELETE | /teams/:id | Delete Team |

**Tags**
| Method | Route | Description |
| :------- | :------: | -------: |
| GET | /tags |	Get all Tags |
| POST | /tags | Create tags |

**Tasks**
| Method | Route | Description |
| :------- | :------: | -------: |
| POST | /tasks | Create Task |
| PATCH | /tasks/:id | Get Task by ID and Update |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get task by ID |
| DELETE | /tasks/:id | Delete Task |


## Contact
For bugs or feature request, please reach out to riyasrv2211@gmail.com