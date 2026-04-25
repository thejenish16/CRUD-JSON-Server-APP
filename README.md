# CRUD JSON Server App

A full-stack CRUD application built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **JSON Server**.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- JSON Server (REST API)
- React Router v7
- React Toastify

## Getting Started

### Install dependencies

```bash
npm install
```

### Run JSON Server (port 3000)

```bash
npm run server
```

### Run Dev Server

```bash
npm run dev
```

> Run both commands in separate terminals.

## Features

- View all cars
- Add new car
- Edit car details
- Delete car
- View car detail page
- 404 Not Found page

## App Screenshots

### Home Page
![Screenshot 35](src/img/Screenshot%20(35).png)

![Screenshot 36](src/img/Screenshot%20(36).png)

### Add Car
![Screenshot 37](src/img/Screenshot%20(37).png)

![Screenshot 38](src/img/Screenshot%20(38).png)

### Edit Car
![Screenshot 39](src/img/Screenshot%20(39).png)

![Screenshot 40](src/img/Screenshot%20(40).png)

### View Car Detail
![Screenshot 41](src/img/Screenshot%20(41).png)

![Screenshot 42](src/img/Screenshot%20(42).png)

### Delete / Toast Notifications
![Screenshot 43](src/img/Screenshot%20(43).png)

![Screenshot 44](src/img/Screenshot%20(44).png)

### Not Found Page
![Screenshot 45](src/img/Screenshot%20(45).png)

## Project Structure

```
src/
├── components/     # Reusable components (Header)
├── img/            # App screenshots
├── JSON/           # db.json (JSON Server database)
├── page/           # All pages (Home, Add, Edit, View, Detail, NotFound)
├── router/         # Route definitions
├── Services/       # API service (CarService)
└── utils/          # Global utilities
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run server` | Start JSON Server on port 3000 |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |
