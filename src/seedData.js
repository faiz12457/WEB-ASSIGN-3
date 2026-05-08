import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase/firebase";

const fakeItems = [
  {
    title: "React Fundamentals",
    description:
      "Introduction to React components, props, state, and hooks.",
    category: "Programming",
    author: "John Smith",
  },
  {
    title: "Database Management",
    description:
      "Understanding relational databases and SQL operations.",
    category: "Database",
    author: "Sarah Johnson",
  },
  {
    title: "Operating Systems",
    description:
      "Study of processes, threads, memory management, and scheduling.",
    category: "Computer Science",
    author: "Michael Brown",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Basics of AI including machine learning and neural networks.",
    category: "AI",
    author: "Emma Wilson",
  },
  {
    title: "Web Development",
    description:
      "Frontend and backend development using modern technologies.",
    category: "Development",
    author: "David Lee",
  },
  {
    title: "Cyber Security",
    description:
      "Learn about ethical hacking and network security principles.",
    category: "Security",
    author: "Sophia Martinez",
  },
];

const seedData = async () => {
  try {
    const collectionRef = collection(db, "items");

    for (const item of fakeItems) {
      await addDoc(collectionRef, item);
    }

    console.log("Fake data added successfully");
  } catch (error) {
    console.error("Error seeding data:", error);
  }
};

seedData();