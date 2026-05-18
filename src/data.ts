export const PORTFOLIO_DATA = {
  hero: {
    title: "EMBEDDED SYSTEMS & AI HARDWARE ENGINEER",
    subtitle: "PANKAJ KUSHWAHA",
    description: "Designing intelligent firmware, robotics, industrial automation systems, IoT devices, and next-generation hardware solutions.",
    cta: "Explore Systems",
    secondaryCta: "Download Resume",
    resumeUrl: "/resume.pdf", // PLACEHOLDER: Place your resume.pdf in the public folder
  },
  about: {
    title: "The Engineering Vision",
    description: "I specialize in bridging the gap between digital intelligence and physical reality. My mission is dual-faceted: delivering high-reliability industrial-grade solutions and pioneering research-driven academic innovations. From life-saving medical devices to autonomous robotics, I build systems that are robust, intelligent, and scalable.",
    stats: [
      { label: "Industrial Projects", value: "8+" },
      { label: "Research Prototypes", value: "15+" },
      { label: "Hardware Deployments", value: "100+" },
      { label: "Innovation Awards", value: "5+" },
    ],
  },
  skills: [
    {
      category: "Firmware & OS",
      items: ["Embedded C", "C++", "RTOS", "FreeRTOS", "STM32", "ESP32", "MicroPython", "Embedded Linux"],
    },
    {
      category: "Hardware Design",
      items: ["PCB Layout", "Altium Designer", "KiCad", "Circuit Simulation", "Power Electronics", "FPGA", "Verilog"],
    },
    {
      category: "AI & Software",
      items: ["TensorFlow Lite", "Edge Impulse", "Python", "Computer Vision", "ROS2", "MQTT", "Industrial IoT"],
    },
    {
      category: "Robotics & Control",
      items: ["Motion Control", "PID Tuning", "Kinematics", "Servo Control", "Sensors Fusion", "Lidar Integration"],
    },
  ],
  projects: [
    // --- INDUSTRIAL PROJECTS ---
    {
      id: "electrolyte-analyzer",
      title: "Electrolyte Analyzer",
      category: "Medical Industrial",
      group: "industrial",
      description: "Precision-engineered diagnostic platform for clinical blood analysis with high-fidelity sensing.",
      longDescription: "A sophisticated medical diagnostic system designed for rapid and accurate blood electrolyte measurement. Utilizing Ion-Selective Electrode (ISE) technology, this platform delivers hospital-grade precision for Na+, K+, and Cl- analysis. The system integrates high-impedance signal conditioning, an intuitive touch interface, and rigorous data logging protocols for reliable clinical operation.",
      image: "https://images.unsplash.com/photo-1579154273821-0a6723b8193a?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["STM32", "Medical Grade", "ISE Sensors", "GUI"],
      specs: {
        processor: "STM32H7 Performance",
        sensors: "High-Impedance Buffers",
        interface: "7\" TFT Touchscreen",
        accuracy: "Clinical Standard (Class II)"
      }
    },
    {
      id: "glucometer-pro",
      title: "Smart Glucometer",
      category: "Medical IoT",
      group: "industrial",
      description: "Ultra-low power portable glucose monitoring system with seamless BLE health-sync.",
      longDescription: "A next-generation portable diagnostic device engineered for extreme battery longevity and precision analysis. Leveraging advanced amperometric sensing and Nordic's nRF52 series SoC, it provides sub-second blood analysis and secure Bluetooth communication for seamless synchronization with mobile health ecosystems.",
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=2071&auto=format&fit=crop",
      link: "#",
      tags: ["BLE", "Bio-Sensors", "Nano-Power", "Medical"],
      specs: {
        mcu: "Nordic nRF52832",
        analysis: "Amperometric Method",
        battery: "18+ Months (CR2032)",
        sync: "Encrypted BLE"
      }
    },
    {
      id: "automation-nexus",
      title: "Smart Automation Ecosystem",
      category: "Automation & IoT",
      group: "industrial",
      description: "Scaleable automation suite for infrastructure with AI-driven energy optimization.",
      longDescription: "A comprehensive hardware-to-cloud automation ecosystem designed for high-density environments like hotels and smart offices. Built on a Zigbee mesh backbone and managed by an ESP32-S3 gateway, the system orchestrates 100+ nodes to optimize climate, lighting, and occupancy-based efficiency.",
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["IoT", "ESP32", "Zigbee", "Automation"],
      specs: {
        gateway: "ESP32-S3 (Dual Core)",
        protocol: "Zigbee 3.0 + MQTT",
        topology: "Self-Healing Mesh",
        analytics: "AI Energy Profiling"
      }
    },
    {
      id: "mppt-street-light",
      title: "MPPT Solar Street Light",
      category: "Power Electronics",
      group: "industrial",
      description: "Autonomous renewable energy lighting with high-efficiency power tracking.",
      longDescription: "An industrial-grade solar lighting controller implementing high-efficiency Maximum Power Point Tracking (MPPT). This system maximizes energy harvest in low-light conditions and utilizes intelligent adaptive dimming based on occupancy and battery voltage to ensure 365-day operation.",
      image: "https://images.unsplash.com/photo-1548142372-da3075276e06?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["MPPT", "Smart Lighting", "Outdoor", "Power"],
      specs: {
        efficiency: "98.5% Conversion",
        logic: "Perturb & Observe (P&O)",
        dimming: "PIR-Adaptive PWM",
        rating: "IP67 Industrial"
      }
    },
    {
      id: "fuel-dispenser",
      title: "Fuel Dispenser Controller",
      category: "Industrial Control",
      group: "industrial",
      description: "High-reliability flow management system with cryptographic security interlocks.",
      longDescription: "A robust industrial control system for high-volume liquid dispensing. Featuring precision pulse-counter integration and hardwired security interlocks, this controller ensures absolute accuracy in fuel delivery while managing high-voltage solenoid operations with industrial-grade electromagnetic immunity.",
      image: "https://images.unsplash.com/photo-1626036070054-d8906660162f?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["Control", "Flow-Sensing", "Industrial", "Safety"],
      specs: {
        sampling: "High-Freq Pulse Sync",
        isolation: "2500V Opto-Isolation",
        integrity: "Failsafe Cut-off Logic",
        ui: "Industrial I2C LCD"
      }
    },
    {
      id: "ota-gateway",
      title: "Industrial OTA Gateway",
      category: "IIoT Middleware",
      group: "industrial",
      description: "Secure firmware lifecycle hub for massive IoT deployments and fleet safety.",
      longDescription: "The backbone of modern industrial fleet management. This secure OTA (Over-The-Air) gateway provides encrypted firmware delivery, dual-bank A/B partition verification, and real-time health telemetry to maintain the integrity of distributed IoT nodes across complex network topologies.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["OTA", "Security", "Middleware", "DevOps"],
      specs: {
        cryptography: "AES-GCM 256-bit",
        protocol: "HTTPS + MQTT TLS",
        redundancy: "Dual-Bank Rollback",
        storage: "EMMC Buffer Storage"
      }
    },
    {
      id: "weighing-scale",
      title: "High-Precision Weighing System",
      category: "Instrumentation",
      group: "industrial",
      description: "Industrial measurement platform with 24-bit sensing and vibration filtering.",
      longDescription: "A high-resolution weight measurement system engineered for industrial packaging and laboratory standards. Utilizing 24-bit Delta-Sigma ADC technology and custom digital filtering algorithms, it eliminates mechanical vibration noise to provide instantaneous, stable readings with sub-gram precision.",
      image: "https://images.unsplash.com/photo-1549413243-7f282436d407?q=80&w=2073&auto=format&fit=crop",
      link: "#",
      tags: ["ADC", "Signal Processing", "Load Cell"],
      specs: {
        resolution: "24-bit Σ-Δ ADC",
        processor: "Low-Noise ARM Cortex",
        filter: "Adaptive Kalman Filter",
        calibration: "In-Firmware Auto-Tare"
      }
    },
    {
      id: "dot-matrix-modernizer",
      title: "Modern Printer Controller",
      category: "Hardware Retrofit",
      group: "industrial",
      description: "High-performance logic retrofit revitalizing legacy precision with modern speed.",
      longDescription: "Modernizing industrial-standard impact printers through full logic-board redesign. This retrofit replaces legacy parallel communication with high-speed USB and Ethernet interfaces while maximizing print-head performance through precise timing control and high-current solenoid driving.",
      image: "https://images.unsplash.com/photo-1563604922099-0a6ea1d2b770?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["Retrofit", "High-Speed", "Hardware"],
      specs: {
        mcu: "Cortex-M4 168MHz",
        connectivity: "Ethernet + USB 2.0",
        drivers: "DMOS FET Array",
        compatibility: "Legacy ESC/P Support"
      }
    },

    // --- COLLEGE / RESEARCH PROJECTS ---
    {
      id: "health-monitor-research",
      title: "Student Health Monitor",
      category: "Research / MedTech",
      group: "college",
      description: "Advanced biophysical research platform for real-time vital sign tracking.",
      longDescription: "A student-focused research prototype designed to monitor multiple biophysical parameters including SpO2, heart rate, and temperature. This project demonstrates end-to-end IoT architecture from local sensor fusion to real-time cloud data visualization for longitudinal health research.",
      image: "https://images.unsplash.com/photo-1576091160550-217359f41f32?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["Sensing", "ESP32", "Firebase", "Health"],
      specs: {
        telemetry: "Real-time Firebase",
        sensors: "Bio-Optical Fusion",
        dashboard: "Interactive Web UI",
        scope: "Academic Research"
      }
    },
    {
      id: "quadpod-robot",
      title: "Quadpod Spider-Robot",
      category: "Robotics",
      group: "college",
      description: "Bio-inspired robotic platform with complex 8-DOF inverse kinematics.",
      longDescription: "A sophisticated quadruped walker demonstrating advanced motion control. The robot utilizes an analytical inverse kinematics model to orchestrate 8 independent servos, allowing for fluid, omnidirectional movement and terrain-adaptive stability in real-time.",
      image: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?q=80&w=2073&auto=format&fit=crop",
      link: "#",
      tags: ["IK", "Servos", "Mechanics", "Robot"],
      specs: {
        degrees: "8-DOF Motion",
        algorithm: "Inverse Kinematics",
        mcu: "High-Freq PWM Control",
        feedback: "IMU Stabilized"
      }
    },
    {
      id: "woman-safety",
      title: "Women Safety Wearable",
      category: "Social Innovation",
      group: "college",
      description: "Rapid-response personal security device with instant GPS/GSM alerting.",
      longDescription: "A critical social innovation project focused on personal security. This compact wearable integrates GPS tracking and GSM cellular communication, triggered by a discreet hardware interrupt to send real-time coordinates and emergency alerts to pre-defined responders.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=2070&auto=format&fit=crop",
      link: "#",
      tags: ["GPS", "GSM", "Safety", "Embedded"],
      specs: {
        tracking: "Global GPS Sync",
        alerting: "Instant Multi-channel",
        form: "Compact Ergonomic",
        trigger: "Tactile Panic Hub"
      }
    },
    {
        id: "fault-detector",
        title: "3-Phase Fault Detector",
        category: "Power Systems",
        group: "college",
        description: "Intelligent grid protection prototype for autonomous fault identification.",
        longDescription: "An electrical engineering model designed for power grid reliability. The system autonomously identifies Open Circuit, Bridge, and Short Circuit faults in simulated 3-phase lines, executing sub-second isolation via relay banks to protect downstream infrastructure.",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop",
        link: "#",
        tags: ["Power", "Grid", "Relays", "Protection"],
        specs: {
          monitoring: "Phase-Differential",
          faults: "LL, LG, LLL Analysis",
          isolation: "Mechanical Relay Hub",
          alerts: "Remote SMS Telemetry"
        }
      },
      {
        id: "blind-stick",
        title: "Smart Blind Stick",
        category: "Assistive Tech",
        group: "college",
        description: "Haptic-feedback navigational aid providing spatial awareness for the visually impaired.",
        longDescription: "An assistive technology project enhancing spatial awareness through sensor fusion. Utilizing ultrasonic proximity sensing and water detection, it provides haptic and audible feedback to the user, ensuring safer navigation in complex environments.",
        image: "https://images.unsplash.com/photo-1544256718-3bcf237f3974?q=80&w=2071&auto=format&fit=crop",
        link: "#",
        tags: ["Ultrasonic", "Haptics", "Assistive"],
        specs: {
          perception: "360-Degree Sensing",
          feedback: "Variable Pulse Haptics",
          safety: "Ground Water Detect",
          battery: "8hr Active Runtime"
        }
      },
      {
        id: "solar-tracker",
        title: "Dual-Axis Solar Tracker",
        category: "Renewable Energy",
        group: "college",
        description: "Active sun-tracking algorithm to maximize photovoltaic efficiency.",
        longDescription: "A high-performance renewable energy system that maximizes solar yield through dual-axis orientation. Using dynamic LDR-based differential sensing and precision actuator control, it ensures panels remain optimally aligned with the sun throughout the day.",
        image: "https://images.unsplash.com/photo-1574345152220-410068a7350f?q=80&w=2069&auto=format&fit=crop",
        link: "#",
        tags: ["Solar", "Renewable", "Tracking"],
        specs: {
          tracking: "Dual-Axis PID",
          gain: "40%+ Efficiency Up",
          driving: "Dual High-Torque",
          sensing: "Quad-Quadrant LDR"
        }
      }
  ],
  services: [
    {
      title: "Firmware Engineering",
      description: "Writing high-performance, low-latency code for microcontrollers and embedded processors.",
      icon: "Terminal",
    },
    {
      title: "PCB Design & Layering",
      description: "Multi-layer PCB design focused on signal integrity, power distribution, and EMC compliance.",
      icon: "Cpu",
    },
    {
      title: "IoT Ecosystems",
      description: "Architecting end-to-end IoT solutions from edge nodes to secure cloud communication.",
      icon: "Wifi",
    },
    {
      title: "Robotics Architecture",
      description: "Developing complex motion control systems and autonomous navigation stacks.",
      icon: "Compass",
    },
  ],
  experience: [
    {
      role: "Lead Hardware Architect",
      company: "AeroDynamics Systems",
      period: "2024 - Present",
      description: "Directing the design of high-reliability control systems for autonomous aerial vehicles.",
    },
    {
      role: "Embedded Firmware Engineer",
      company: "Robotix Solutions",
      period: "2022 - 2024",
      description: "Developed edge-based computer vision algorithms for industrial picking robots.",
    },
    {
      role: "IoT Systems Developer",
      company: "SmartGrid Tech",
      period: "2020 - 2022",
      description: "Designed and deployed a fleet of 500+ smart meters with sub-metering capabilities.",
    },
  ],
  testimonials: [
    {
      name: "Gorantla Jyothiks",
      company: "Medical College",
      text: "We were on a very tight deadline with just 5 days left for our final year project, and that’s when we approached him. Honestly, it turned out to be one of the best decisions we made. He helped us complete everything from the coding to the website within a very short time, and made sure everything was working properly before submission. What really stood out was his responsiveness and willingness to guide us even under pressure. On top of that, his pricing was very reasonable and affordable compared to the quality of work he delivered. The project was delivered on time, and his support during those crucial last days made a huge difference for us. If you are looking for someone reliable who can handle work efficiently, even in urgent situations, I would definitely recommend him.",
    },
    {
      name: "Manan Tailor",
      company: "",
      text: "Excellent experience, doing high transmission line project and stuck with lot of issues and than meet to Pankaj bhai one by one solve all the issues and complete the coding and hardware issues all thanks to him , Great job",
    },
    {
      name: "Anjali Maurya",
      company: "",
      text: "Very satisfied with the work. Pankaj delivered our embedded IoT project successfully. He was responsive, professional, and supportive throughout the development process. Highly recommended.",
    },
    {
      name: "Ansh Varang",
      company: "BioMed Systems",
      text: "The project demonstrates a strong understanding of practical engineering concepts and problem-solving skills. The implementation is well-structured and focuses on addressing real-world challenges effectively. The design is innovative and shows a good balance between hardware and software integration.",
    },
    {
      name: "David Smith",
      company: "SmartCity Labs",
      text: "The implementation of the Zigbee mesh networking for our smart office was flawless. Scaled to 300+ nodes without any packet loss. Their expertise in low-power wireless protocols and edge gateway design is second to none. We particularly appreciated the OTA update mechanism which has made maintenance a breeze.",
    },
  ],
};
