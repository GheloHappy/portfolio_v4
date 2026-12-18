import { img } from "../lib/constants";

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string | null;
  images: string[];
  link: string;
  apk?: string;
}

const allProjects: Project[] = [
  {
    title: "Happy Snippet",
    description:
      "A full-stack web application for developers to store, manage, and search code snippets. Features syntax highlighting, categorization, and a clean searchable interface.",
    tags: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "TypeScript",
      "NestJs",
    ],
    image: img("/projects/happy-snippets/images/1.png"),
    images: [
      img("/projects/happy-snippets/images/1.png"),
      img("/projects/happy-snippets/images/2.png"),
      img("/projects/happy-snippets/images/3.png"),
    ],
    link: "https://snippet.ghelonico.fyi",
  },
  {
    title: "TYEW (Track Your Empty Wallet)",
    description:
      "TYEW (Track Your Empty Wallet) is an offline-first finance tracker that helps users manage income, expenses, and rental payments without an internet connection. It leverages AI-powered insights to analyze spending habits and provide smarter financial recommendations for better money management.",
    tags: ["React Native", "TypeScript", "Express.js", "SQLite", "PostgreSQL"],
    image: img("/projects/tyew/images/1.jpg"),
    images: [
      img("/projects/tyew/images/1.jpg"),
      img("/projects/tyew/images/2.jpg"),
      img("/projects/tyew/images/3.jpg"),
      img("/projects/tyew/images/4.jpg"),
      img("/projects/tyew/images/5.jpg"),
    ],
    link: "https://tyew.ghelonico.fyi",
    apk: "/api/download-apk/tyew",
  },
  {
      title: "SFA and Visit app for CMDI-Pharma",
      description:
        "A sales force automation (SFA) and visit-tagging app for CMDI Pharma's field sales team. Salespersons tag their customer branch visits, and managers follow the team on a live dashboard: daily visits, branches covered and active salespersons. The app also maps each day's visit routes, tracks sales month to date against monthly and yearly targets by principal and salesperson, and compares them with last year. An admin panel handles user and role management and imports yearly sales targets from Excel.",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Leaflet", "PWA"],
      image: img("/projects/cmdi-pharma-sfa/images/1.jpg"),
      images: [
        img("/projects/cmdi-pharma-sfa/images/01.jpg"),
        img("/projects/cmdi-pharma-sfa/images/02.jpg"),
        img("/projects/cmdi-pharma-sfa/images/03.jpg"),
        img("/projects/cmdi-pharma-sfa/images/04.jpg"),
        img("/projects/cmdi-pharma-sfa/images/05.jpg"),
        img("/projects/cmdi-pharma-sfa/images/06.jpg"),
        img("/projects/cmdi-pharma-sfa/images/07.jpg"),
        img("/projects/cmdi-pharma-sfa/images/08.jpg"),
        img("/projects/cmdi-pharma-sfa/images/09.jpg"),
        img("/projects/cmdi-pharma-sfa/images/10.jpg"),
        img("/projects/cmdi-pharma-sfa/images/11.jpg"),
        img("/projects/cmdi-pharma-sfa/images/12.jpg"),
        img("/projects/cmdi-pharma-sfa/images/13.jpg"),
        img("/projects/cmdi-pharma-sfa/images/14.jpg"),
        img("/projects/cmdi-pharma-sfa/images/15.jpg"),
        img("/projects/cmdi-pharma-sfa/images/16.jpg"),
        img("/projects/cmdi-pharma-sfa/images/17.jpg"),
        img("/projects/cmdi-pharma-sfa/images/18.jpg"),
        img("/projects/cmdi-pharma-sfa/images/19.jpg"),
        img("/projects/cmdi-pharma-sfa/images/20.jpg"),
        img("/projects/cmdi-pharma-sfa/images/21.jpg"),
      ],
      link: "https://cmdiph-visit.monheim.app",
    },
    {
        title: "Collection & Remittance Monitoring System for Maryland-Rheinland",
        description:
          "MR-SRMS is a sales and remittance monitoring system for Maryland-Rheinland's field collection team. Collectors record AR and CWO/COD collections with proof photos and GPS location, and log follow-up visits with promised payment dates. Supervisors track the team on a dashboard covering money still to collect, collections and visits per collector, and a visit map with daily routes. The app also includes an AR aging report by age group, collector and invoice, with Excel export; a daily AR follow-up checklist for reviewing MORs and flagging priority accounts; and collection notes threads for each transaction.",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Leaflet"],
        image: img("/projects/mr-srms/images/1.jpg"),
        images: [
          img("/projects/mr-srms/images/01.jpg"),
          img("/projects/mr-srms/images/02.jpg"),
          img("/projects/mr-srms/images/03.jpg"),
          img("/projects/mr-srms/images/04.jpg"),
          img("/projects/mr-srms/images/05.jpg"),
          img("/projects/mr-srms/images/06.jpg"),
          img("/projects/mr-srms/images/07.jpg"),
          img("/projects/mr-srms/images/08.jpg"),
          img("/projects/mr-srms/images/09.jpg"),
          img("/projects/mr-srms/images/10.jpg"),
          img("/projects/mr-srms/images/11.jpg"),
          img("/projects/mr-srms/images/12.jpg"),
          img("/projects/mr-srms/images/13.jpg"),
          img("/projects/mr-srms/images/14.jpg"),
          img("/projects/mr-srms/images/15.jpg"),
          img("/projects/mr-srms/images/16.jpg"),
          img("/projects/mr-srms/images/17.jpg"),
          img("/projects/mr-srms/images/18.jpg"),
          img("/projects/mr-srms/images/19.jpg"),
          img("/projects/mr-srms/images/20.jpg"),
          img("/projects/mr-srms/images/21.jpg"),
          img("/projects/mr-srms/images/22.jpg"),
          img("/projects/mr-srms/images/23.jpg"),
          img("/projects/mr-srms/images/24.jpg"),
          img("/projects/mr-srms/images/25.jpg"),
          img("/projects/mr-srms/images/26.jpg"),
          img("/projects/mr-srms/images/27.jpg"),
          img("/projects/mr-srms/images/28.jpg"),
          img("/projects/mr-srms/images/29.jpg"),
          img("/projects/mr-srms/images/30.jpg"),
          img("/projects/mr-srms/images/31.jpg"),
        ],
        link: "https://mr-srms.monheim.app",
      },
  {
    title: "Barcode System V3",
    description:
      "A cross-platform inventory monitoring system with offline sync capabilities. Uses barcode scanners via Wi-Fi and local networks, with API integration for remote warehouse support.",
    tags: ["React Native", "TypeScript", "Express.js", "SQL Server", "SQLite"],
    image: img("/projects/barcode-system/images/1.jpg"),
    images: [
      img("/projects/barcode-system/images/1.jpg"),
      img("/projects/barcode-system/images/2.jpg"),
      img("/projects/barcode-system/images/3.jpg"),
      img("/projects/barcode-system/images/4.jpg"),
      img("/projects/barcode-system/images/5.jpg"),
    ],
    link: "",
  },
  {
    title: "Online Timekeeping Monitoring",
    description:
      "A web-based time tracking solution that enables employees to monitor attendance records, view time logs, and manage leave requests in real-time.",
    tags: ["React", "Node.js", "SQL Server", "TypeScript"],
    image: img("/projects/timekeeping/images/1.png"),
    images: [
      img("/projects/timekeeping/images/1.png"),
      img("/projects/timekeeping/images/2.png"),
      img("/projects/timekeeping/images/3.png"),
    ],
    link: "https://timekeeping.monheim.app",
  },
  {
    title: "CMDI Ordering System",
    description:
      "A React Native mobile app that streamlines the ordering process between sales agents and invoicers. Features offline-first functionality, order synchronization, customer visit tagging, and image capture.",
    tags: ["React Native", "TypeScript", "Node.js", "SQLite", "SQL Server"],
    image: img("/projects/cmdi-ordering/images/1.jpg"),
    images: [
      img("/projects/cmdi-ordering/images/1.jpg"),
      img("/projects/cmdi-ordering/images/2.jpg"),
      img("/projects/cmdi-ordering/images/3.jpg"),
      img("/projects/cmdi-ordering/images/4.jpg"),
    ],
    link: "",
  },
  {
    title: "SARIKart",
    description:
      "An ecommerce web application for customer orders with features like product browsing, shopping cart, and secure checkout.",
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: img("/projects/sarikart/images/1.png"),
    images: [
      img("/projects/sarikart/images/1.png"),
      img("/projects/sarikart/images/2.png"),
      img("/projects/sarikart/images/3.png"),
      img("/projects/sarikart/images/4.png"),
    ],
    link: "https://sarikart.monheim.app",
  },
  {
    title: "Van Sales",
    description:
      "A Sales Force Automation (SFA) app developed to facilitate paperless sales transactions conducted from delivery vans, using tablets paired with Bluetooth printers.",
    tags: ["Java", "SQL Server", "SQLite"],
    image: img("/projects/van-sales/images/1.jpg"),
    images: [
      img("/projects/van-sales/images/1.jpg"),
      img("/projects/van-sales/images/2.jpg"),
      img("/projects/van-sales/images/3.jpg"),
      img("/projects/van-sales/images/4.jpg"),
      img("/projects/van-sales/images/4.jpg"),
    ],
    link: "",
  },
  {
    title: "MLDI Ordering System",
    description:
      "An enterprise-level ordering system featuring real-time inventory tracking, automated order processing, and a React Native mobile app with offline capabilities.",
    tags: ["React", "Node.js", "SQL Server"],
    image: img("/projects/mldi-order/images/1.png"),
    images: [
      img("/projects/mldi-order/images/1.png"),
      img("/projects/mldi-order/images/2.png"),
      img("/projects/mldi-order/images/3.png"),
    ],
    link: "",
  },
  {
    title: "Timekeeping",
    description:
      "A desktop application that efficiently tracks employee attendance, offering barcode ID or biometric verification for clocking in and out.",
    tags: ["C#", ".NET", "SQL Server"],
    image: img("/projects/timekeeping-desktop/images/1.png"),
    images: [
      img("/projects/timekeeping-desktop/images/1.png"),
      img("/projects/timekeeping-desktop/images/2.png"),
      img("/projects/timekeeping-desktop/images/3.png"),
    ],
    link: "",
  },
  {
    title: "Warehouse Delivery Schedule",
    description:
      "A desktop application designed to streamline invoice management, automating the assignment of delivery trucks and optimizing routing for efficient deliveries.",
    tags: ["C#", ".NET", "SQL Server"],
    image: null,
    images: [],
    link: "",
  },
  {
    title: "B2B Converter",
    description:
      "A desktop tool that converts .csv and .xml files from client portals or Iconnect for direct processing of purchase orders.",
    tags: ["C#", ".NET", "XML"],
    image: img("/projects/b2b/images/1.png"),
    images: [
      img("/projects/b2b/images/1.png"),
      img("/projects/b2b/images/2.png"),
    ],
    link: "",
  },
];

export const featuredProjects = allProjects.slice(0, 4);
export default allProjects;
