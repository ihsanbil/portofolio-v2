import type { STEMPlatform } from "@/lib/types";

export const stemPlatforms: STEMPlatform[] = [
  {
    id: "scratch",
    name: "Scratch",
    description:
      "Block-based visual programming for beginners. I use it to teach logic, sequences, and creative problem-solving without syntax barriers.",
    learningGoals: [
      "Events and control flow",
      "Variables and simple data",
      "Sprites and animation",
      "Collaboration and remixing",
    ],
    projectTypes: ["Games", "Stories", "Animations", "Interactive art"],
    icon: "extension",
  },
  {
    id: "roblox",
    name: "Roblox Studio",
    description:
      "Game creation and Lua scripting in a 3D environment. Students learn level design, scripting basics, and publishing real games.",
    learningGoals: [
      "3D level design",
      "Lua scripting fundamentals",
      "Game loops and UX",
      "Publishing and iteration",
    ],
    projectTypes: ["Obby games", "Simulators", "Adventure maps", "Multiplayer prototypes"],
    icon: "sports_esports",
  },
  {
    id: "web",
    name: "Web Scripting",
    description:
      "HTML, CSS, and JavaScript for the browser. From static pages to interactive apps—building toward real-world web development.",
    learningGoals: [
      "Structure (HTML) and style (CSS)",
      "DOM and interactivity (JS)",
      "Responsive layout",
      "Simple APIs and forms",
    ],
    projectTypes: ["Portfolios", "Landing pages", "Small web apps", "Browser games"],
    icon: "code",
  },
  {
    id: "pictoblox",
    name: "PictoBlox",
    description:
      "Block and Python coding for AI, IoT, and robotics. Connects software to hardware and introduces ML in an accessible way.",
    learningGoals: [
      "Block-to-Python transition",
      "Sensors and actuators",
      "Basic AI/ML concepts",
      "STEM project integration",
    ],
    projectTypes: ["IoT dashboards", "Robot control", "AI experiments", "STEM kits"],
    icon: "smart_toy",
  },
];
