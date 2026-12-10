import { github } from "./profile";

export const frontendRepo = `${github}/my-portfolio`;
export const backendRepo = `${github}/my-portfolio-backend`;

export const projects = {
  interest: {
    title: "Interest Calculator", path: "/projects/utilities/interest-calculator",
    description: "Estimate interest and compare the cost of borrowing with a suite of financial calculators.",
    features: ["Simple and compound interest", "Monthly loan payments (EMI)", "Discount calculations"],
    tech: ["React", "Flask", "Python"], art: "interest", repo: backendRepo,
  },
  converter: {
    title: "Unit Converter", path: "/projects/utilities/unit-converter",
    description: "Convert measurements across categories such as length, temperature, speed, and weight.",
    features: ["Browse and search conversion categories", "Choose source and destination units", "Convert with the Flask API"],
    tech: ["React", "Flask", "Python"], art: "converter", repo: backendRepo,
  },
  weather: {
    title: "Weather App", path: "/projects/utilities/weather",
    description: "Look up current conditions by city, including temperature, humidity, and wind speed.",
    features: ["City search", "Current weather conditions", "Humidity and wind speed"],
    tech: ["React", "Open-Meteo"], art: "weather", repo: frontendRepo,
  },
  tic: {
    title: "Tic-Tac-Toe", path: "/projects/games/tic-tac-toe",
    description: "Play a two-player game with editable player names and a Flask-powered board.",
    features: ["Editable player names", "Turn indicator", "Win and draw detection"],
    tech: ["React", "Flask", "Python"], art: "tic", repo: backendRepo, game: true,
  },
  housie: {
    title: "Housie Game", path: "/projects/games/housie",
    description: "Host a round of Housie with a 90-number board and an automatic number caller.",
    features: ["Manual and automatic draws", "Adjustable call speed and spoken numbers", "Called-number history"],
    tech: ["React", "Flask", "Python"], art: "housie", repo: backendRepo, game: true,
  },
  todo: {
    title: "To-Do Application", path: "/projects/todo",
    description: "Organize everyday work into checklists and track progress as you complete each task.",
    features: ["Create, edit, preview, and delete lists", "Tick off individual items", "Mark an entire list complete"],
    tech: ["React", "Flask", "REST API"], art: "todo", repo: backendRepo,
  },
};

export const collections = {
  utilities: {
    title: "Everyday Utilities", path: "/projects/utilities", art: "utilities",
    description: "Three practical tools for calculating interest, converting units, and checking the weather.",
    tech: ["React", "Flask", "REST APIs"], items: [projects.interest, projects.converter, projects.weather],
  },
  games: {
    title: "Games Collection", path: "/projects/games", art: "games",
    description: "Two browser games with interactive boards and game state managed by a Flask API.",
    tech: ["React", "Flask", "Python"], items: [projects.tic, projects.housie],
  },
};

export const upcomingProjects = [
  { art: "upcoming-one", title: "Upcoming Project" },
  { art: "upcoming-two", title: "Upcoming Project" },
];
