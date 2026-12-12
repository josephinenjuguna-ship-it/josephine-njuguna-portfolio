import agribridgeHomepage from "../assets/projects/agribridge-homepage.png";

const projects = [
  {
    id: 1,
    title: "AgriBridge",
    category: "Full-Stack Web Application",

    description:
      "A digital agricultural marketplace designed to connect farmers directly with buyers.",

    
    role: "Backend Developer",

    team: "Collaborative Team Project",

    period: "November 2026",

    duration: "3 weeks",

    contributions: [
      "Developed backend schemas for data validation and serialization, ensuring application data follows the expected structure.",
      "Implemented REST API routes to handle application requests and enable communication between the frontend and backend.",
      "Worked with JWT-based authentication to support secure user authentication and access control.",
      "Worked with password hashing and security mechanisms to help protect user credentials.",
      "Worked with PostgreSQL database models and relationships to manage application data."
    ],


    problem:
      "Farmers and buyers need a more direct and accessible way to connect and trade agricultural products.",

    objectives: [
      "Provide a digital platform for agricultural product discovery.",
      "Allow farmers to list and manage their products.",
      "Enable buyers to discover available agricultural products.",
    ],

    approach:
      "The project uses a client-server architecture with a React frontend and a Flask backend. PostgreSQL manages application data.",

    features: [
      "Farmer product management.",
      "Agricultural product browsing.",
      "User authentication and role-based access.",
      "Product search and filtering.",
    ],

  technologies: [
    "React",
    "JavaScript",
    "Python",
    "Flask",
    "SQLAlchemy",
    "PostgreSQL",
    "Marshmallow",
    "JWT",
    "Bcrypt",
  ],
    

    challenges: [
      {
        challenge: "Connecting the frontend to backend services.",
        solution:
          "Integrated the frontend with REST API endpoints.",
      },
    ],

    results:
      "Developed a marketplace foundation that supports direct connections between farmers and buyers.",

    lessonsLearned:
      "Gained practical experience working with frontend-backend integration, database management and collaborative software development.",

    images: [
      {
        src: agribridgeHomepage,
        alt: "AgriBridge application homepage",
        caption: "AgriBridge homepage — an overview of the application.",
      },
    ],

    github: "https://github.com/SDF-FTH18M6-Capstones/AGRIBRIDGE.git",
    liveDemo: "[https://web-staging-client.up.railway.app/](https://web-staging-client.up.railway.app/)",
    featured: true,
  },
];

export default projects;