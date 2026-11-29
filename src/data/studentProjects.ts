export const courses = {
  BCA152: "BCA152 Microcontrollers",
  BCA153: "BCA153 Computer Applications in the Industry",
};

type StudentProject = {
  title: string;
  url: string;
  course?: keyof typeof courses;
  students?: string[];
};

export const studentProjectGroups: { reportingYear: number; projects: StudentProject[] }[] = [
  {
    reportingYear: 2026,
    projects: [
      {
        title: "Real-Time Multisensor Room Monitoring System",
        url: "https://github.com/Kelixtine/bca152-freertos-multisensor",
      },
      {
        title: "RT-Spark STM32 Human Response Timer - Pitch-Controlled Buzzer",
        url: "https://www.hackster.io/550517/rt-spark-stm32-human-response-timer-pitch-controlled-buzzer-bf6dc5",
      },
      {
        title: "Real-Time Full-Stack AI Wearable Activity Tracker",
        url: "https://www.hackster.io/542587/real-time-full-stack-ai-wearable-activity-tracker-3043ad",
        course: "BCA152",
        students: ["Princess April E. Castillo"],
      },
    ],
  },
  {
    reportingYear: 2025,
    projects: [
      {
        title: "Board Brawl (A Checkers Game)",
        url: "https://www.hackster.io/checkers-game/board-brawl-a-checkers-game-c815e5",
        course: "BCA153",
        students: ["Renato G. Beroy","Amer Patrick L. Lauma"],
      },
      {
        title: "RENESAS RA6M3 Grid Game",
        url: "https://www.hackster.io/poison/renesas-ra6m3-grid-game-294fbb",
        course: "BCA153",
        students: ["John Wiel F. Jayme","Karl Vincent C. Remo"],
      },
      {
        title: "RT-Thread HMI Drying Oven Simulated Control Dashboard",
        url: "https://www.hackster.io/voxtek/rt-thread-hmi-drying-oven-simulated-control-dashboard-86429e",
        course: "BCA153",
        students: ["Sherie Grace L. Lupoz","Mary Grace V. Soronio"],
      },
      {
        title: "Digital Campus Guide: MSU-IIT CCS Edition",
        url: "https://www.hackster.io/joshuarocamora/digital-campus-guide-msu-iit-ccs-edition-f9ba1c",
        course: "BCA153",
        students: ["Joshua I. Rocamora","Shaqkobe Dos P. Tejada"],
      },
      {
        title: "BrainBoard - Test your wits and score some bits!",
        url: "https://www.hackster.io/ps/brainboard-test-your-wits-and-score-some-bits-d3301f",
        course: "BCA153",
        students: ["Phoebien D. Cañete","Shanice Reih H. Tanque"],
      },
      {
        title: "Interactive HMI Traffic Control System",
        url: "https://www.hackster.io/benthings/interactive-hmi-traffic-control-system-5c4fa8",
        course: "BCA153",
        students: ["Binyusoph P. Sansarona","Ken Jhim C. Villanueva"],
      },
      {
        title: "SNAKE OS - Interactive HMI Game on RT-Thread",
        url: "https://www.hackster.io/josephalanvergara/snake-os-interactive-hmi-game-on-rt-thread-f8b988",
        course: "BCA153",
        students: ["John Paul O. Maluya","Joseph Alan B. Vergara"],
      },
      {
        title: "Embedded HMI Tic-Tac-Toe",
        url: "https://www.hackster.io/541041/embedded-hmi-tic-tac-toe-22f67f",
        course: "BCA153",
        students: ["Dja-Ver Q. Hassan","Tristan E. Listanco"],
      },
      {
        title: "Lucky 3: Interactive HMI Game on RT-Thread",
        url: "https://www.hackster.io/moklors/lucky-3-interactive-hmi-game-on-rt-thread-360244",
        course: "BCA153",
        students: ["Ali Tabrani D. Ismael","Mahatir D. Manding"],
      },
      {
        title: "Building a Wordle Game on the Renesas HMI Board",
        url: "https://www.hackster.io/dream-team/building-a-wordle-game-on-the-renesas-hmi-board-1a9806",
        course: "BCA153",
        students: ["Sean Marie G. Rabago","Kevin Christian B. Villareal"],
      },
      {
        title: "HMI Minesweeper: Tap & Clear",
        url: "https://www.hackster.io/541163/hmi-minesweeper-tap-clear-b33304",
        course: "BCA153",
        students: ["Kent Louie O. Casuga","Carl Hovan B. Chan"],
      },
      {
        title: "Real-Time Clock with DS3231 on STM32",
        url: "https://www.hackster.io/elizabethgiganto/real-time-clock-with-ds3231-on-stm32-f7fb61",
        course: "BCA152",
        students: ["Ralph Heaven P. Cabol","Elizabeth T. Giganto"],
      },
      {
        title: "AHT21 Temperature & Humidity System using STM32",
        url: "https://www.hackster.io/540980/aht21-temperature-humidity-system-using-stm32-2c052e",
        course: "BCA152",
        students: ["Princess April E. Castillo"],
      },
      {
        title: "Second Counter Timer",
        url: "https://www.hackster.io/juniejebreelbotawan/second-counter-timer-dfd38b",
        course: "BCA152",
        students: ["Jarmaine Mesbahoddin M. Abdul","Junie Jebreel M. Botawan"],
      },
      {
        title: "STM32 Calculator: Keypad and I2C LCD Interface",
        url: "https://www.hackster.io/caltech/stm32-calculator-keypad-and-i2c-lcd-interface-a666f5",
        course: "BCA152",
        students: ["Heart S. Lahoylahoy","Princess T. Lauron"],
      },
      {
        title: "Interactive STM32 Quiz with LED & Audio Feedback",
        url: "https://www.hackster.io/neoquiz/interactive-stm32-quiz-with-led-audio-feedback-e55ce6",
        course: "BCA152",
        students: ["Michelle Ann D. Artiaga","Khara Myka T. Concepcion"],
      },
      {
        title: "I2C LCD Integration with RT-Spark: Real-Time Display Control",
        url: "https://www.hackster.io/541042/i2c-lcd-integration-with-rt-spark-real-time-display-control-e23e5f",
        course: "BCA152",
        students: ["John Benedict D. Bernal","Arianne G. Mecarsos"],
      },
      {
        title: "Quad-Button LED Logic Controller",
        url: "https://www.hackster.io/541089/quad-button-led-logic-controller-254445",
        course: "BCA152",
        students: ["Mercy S. Duman-ag","Natalie Maris E. Valle"],
      },
      {
        title: "Perfect Timing Game on STM32 RT-Spark Development Board",
        url: "https://www.hackster.io/jelvyjadeabelidas/perfect-timing-game-on-stm32-rt-spark-development-board-afcfa4",
        course: "BCA152",
        students: ["Jelvy Jade G. Abelidas","Jenny Lyn M. Dacut"],
      },
      {
        title: "Embedded Weather Station Design Using STM32F407 and DHT11",
        url: "https://www.hackster.io/cathlynramo/embedded-weather-station-design-using-stm32f407-and-dht11-d8a527",
        course: "BCA152",
        students: ["Cathlyn A. Ramo","Angeli Mae V. Udto"],
      },
    ],
  },
];
