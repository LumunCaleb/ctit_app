// Central place for site copy and images. Edit text here and every page updates.
//
// IMAGES: every picture on the site is listed in this file (look for `image:`).
// To use your own photo, drop it into /public/images (e.g. /public/images/my-meter.jpg)
// and change the path here. Or simply overwrite the existing file with the same name.

export const company = {
  name: 'CT Integrated Technologies',
  short: 'CTIT',
  email: 'cttechnologiesltd@gmail.com',
  location: 'Nigeria',
  tagline: 'Where hardware meets software.',
  description:
    'An engineering company that designs custom embedded systems and connects them to the apps, web platforms and electrical infrastructure they need to work in the real world.',
};

export const vision =
  'To be a leading tech company in Africa that leverages cutting-edge technologies to deliver immediate solutions to pressing issues, while creating sustainable job opportunities for the growing global youth population.';

export const mission =
  'We are an innovative tech organization dedicated to solving emerging problems by integrating homegrown and advanced technologies, including AI, while providing a platform for job creation to empower unemployed youth.';

export const values = [
  { name: 'Accountability', text: 'Full responsibility for our decisions and results.', icon: 'target' },
  { name: 'Integrity', text: 'Honest, ethical, and transparent practices.', icon: 'shield' },
  { name: 'Collaboration', text: 'Teamwork and partnerships for impact.', icon: 'users' },
  { name: 'Humility', text: 'Openness to learning and growth.', icon: 'leaf' },
  { name: 'Transparency', text: 'Clear communication and openness in operations.', icon: 'eye' },
  { name: 'Equality', text: 'An inclusive environment with equal opportunities.', icon: 'scale' },
  { name: 'Innovation', text: 'Continuous technological advancement.', icon: 'sparkles' },
  { name: 'Excellence', text: 'Delivering top-tier results in all we do.', icon: 'award' },
];

// The "full stack" we cover, from the wall socket to the phone screen.
// domain controls the colour: hardware = orange, software = blue, power = green.
export const stack = [
  { name: 'Mobile & web apps', text: 'Interfaces people actually use', icon: 'phone', domain: 'software' },
  { name: 'Cloud & dashboards', text: 'Data, alerts and remote control', icon: 'cloud', domain: 'software' },
  { name: 'Connectivity', text: 'Wi-Fi · BLE · GSM · LoRa · MQTT', icon: 'wifi', domain: 'embedded' },
  { name: 'Firmware', text: 'C/C++ on microcontrollers', icon: 'terminal', domain: 'embedded' },
  { name: 'Electronics & sensors', text: 'Custom PCBs and measurement', icon: 'cpu', domain: 'embedded' },
  { name: 'Power & installation', text: 'Electrical, solar and wiring', icon: 'bolt', domain: 'power' },
];

// Core offering first, supporting services after.
export const services = [
  {
    slug: 'embedded',
    core: true,
    name: 'Embedded Systems & IoT',
    short: 'Embedded & IoT',
    icon: 'cpu',
    color: 'accent',
    image: '/images/photos/embedded.jpg',
    summary:
      'Our core. We design custom electronic devices end-to-end: circuit, PCB, firmware and connectivity, from first prototype to working units in the field.',
    items: [
      { title: 'Custom electronics & PCB design', text: 'Schematics, layout and assembly for purpose-built devices.' },
      { title: 'Firmware development', text: 'Reliable C/C++ firmware for ESP32, STM32, AVR and more.' },
      { title: 'Sensors & data acquisition', text: 'Measuring voltage, current, temperature, moisture and more.' },
      { title: 'IoT connectivity', text: 'Wi-Fi, Bluetooth, GSM and LoRa links to the cloud.' },
      { title: 'Smart metering & energy monitoring', text: 'Measure, meter and protect power usage.' },
      { title: 'Prototyping to production', text: 'From breadboard proof-of-concept to small-batch builds.' },
    ],
  },
  {
    slug: 'software',
    name: 'Web & Mobile Development',
    short: 'Software',
    icon: 'code',
    color: 'brand',
    image: '/images/software.svg',
    summary:
      'Apps and platforms that put devices — and businesses — in people’s hands. Built by a team that understands the hardware underneath.',
    items: [
      { title: 'Mobile apps', text: 'Android and iOS apps, including device companion apps over BLE/Wi-Fi.' },
      { title: 'Websites & web platforms', text: 'Fast, modern websites and custom web applications.' },
      { title: 'IoT dashboards', text: 'Real-time monitoring, alerts and remote control for your devices.' },
      { title: 'APIs & integrations', text: 'Connecting devices, payments and third-party services.' },
    ],
  },
  {
    slug: 'engineering',
    name: 'Electrical Engineering Projects',
    short: 'Engineering',
    icon: 'bolt',
    color: 'leaf',
    image: '/images/photos/engineering.jpg',
    summary:
      'Hands-on electrical work done to standard — the physical foundation every smart system depends on.',
    items: [
      { title: 'Electrical installations', text: 'Residential, commercial and industrial wiring.' },
      { title: 'Solar PV systems', text: 'Design, installation and maintenance of solar power.' },
      { title: 'CCTV & security systems', text: 'Camera installation, recording and remote viewing.' },
      { title: 'Networking', text: 'Structured cabling and network setup.' },
      { title: 'Maintenance & troubleshooting', text: 'Diagnostics and repair for systems and equipment.' },
    ],
  },
  {
    slug: 'training',
    name: 'Training & Mentorship',
    short: 'Training',
    icon: 'cap',
    color: 'brand',
    image: '/images/photos/training.jpg',
    summary:
      'Practical, project-based training that turns young people into engineers — and grows the talent our industry needs.',
    items: [
      { title: 'Embedded systems & microcontrollers', text: 'Electronics, C programming and real hardware.' },
      { title: 'IoT development', text: 'Sensors, connectivity and cloud dashboards.' },
      { title: 'Solar & electrical installation', text: 'Safe, standard installation practice.' },
      { title: 'Web & mobile development', text: 'Build and ship real apps.' },
    ],
  },
];

// Our real projects. Photos live in /public/images/photos/work.
// `images` (optional) makes the card cycle through several photos.
// Projects marked featured: true appear in "Featured work" on the home page.
export const projects = [
  {
    title: 'GreenTar Power Box: 500 VA solar inverter',
    featured: true,
    category: 'Embedded',
    image: '/images/photos/work/power-box-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/power-box-1.jpg', '/images/photos/work/power-box-2.jpg', '/images/photos/work/power-box-3.jpg', '/images/photos/work/power-box-4.jpg', '/images/photos/work/power-box-5.jpg'],
    text: 'A solar inverter and charger built from scratch: 12 V to 230 V AC, 400 Wh lithium pack with BMS, charging from mains, solar or a car, with thermal and short-circuit protection.',
    tags: ['Power electronics', 'BMS', 'Solar'],
  },
  {
    title: 'Automatic fluid dispenser',
    category: 'Embedded',
    image: '/images/photos/work/fluid-dispenser-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/fluid-dispenser-1.jpg', '/images/photos/work/fluid-dispenser-2.jpg', '/images/photos/work/fluid-dispenser-3.jpg', '/images/photos/work/fluid-dispenser-4.jpg'],
    text: 'Sensor-controlled dispenser on an ATmega16: ultrasonic level sensing, valve control and a compact enclosure. In daily use since it was finished.',
    tags: ['ATmega16', 'Firmware', 'Sensors'],
  },
  {
    title: 'Remote monitoring (telemetry) system',
    category: 'Embedded',
    image: '/images/photos/work/telemetry-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/telemetry-1.jpg', '/images/photos/work/telemetry-2.jpg', '/images/photos/work/telemetry-3.jpg', '/images/photos/work/telemetry-4.jpg'],
    text: 'The dispenser extended with GSM and GPS: pump and tank status sync to the cloud, with automatic alarms when limits are exceeded.',
    tags: ['GSM', 'GPS', 'Cloud'],
  },
  {
    title: 'IoT weather station',
    category: 'Embedded',
    image: '/images/photos/work/weather-station-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/weather-station-1.jpg', '/images/photos/work/weather-station-2.jpg'],
    text: 'ESP8266 station that measures environmental data, shows it on an LCD and syncs it in real time to the cloud and a mobile app. Still running today.',
    tags: ['ESP8266', 'IoT', 'Mobile app'],
  },
  {
    title: 'Motor rewinding machine controller',
    category: 'Embedded',
    image: '/images/photos/work/motor-rewinder-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/motor-rewinder-1.jpg', '/images/photos/work/motor-rewinder-2.jpg'],
    text: 'Arduino controller that winds motor coils to a set number of turns: stepper drive, IR turn counting and an LCD with push-button setup.',
    tags: ['Arduino', 'Stepper motor', 'LCD'],
  },
  {
    title: 'Calvi Dental app',
    category: 'Software',
    image: '/images/software.svg',
    text: 'Patient, dentist and clinic app for booking, visit tracking and chat, with a web admin portal and a FastAPI backend.',
    tags: ['Flutter', 'FastAPI', 'Web admin'],
  },
  {
    title: 'Solar PV & electrical installation',
    featured: true,
    category: 'Engineering',
    image: '/images/photos/work/solar-install-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/solar-install-1.jpg', '/images/photos/work/solar-install-2.jpg', '/images/photos/work/solar-install-3.jpg'],
    text: 'Solar PV systems up to 32 kWh designed, wired and commissioned, together with distribution boards and control cabinets.',
    tags: ['Solar PV', 'Cabinets', 'Commissioning'],
  },
  {
    title: 'CCTV & security installation',
    featured: true,
    category: 'Engineering',
    image: '/images/photos/work/cctv-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/cctv-1.jpg', '/images/photos/work/cctv-2.jpg', '/images/photos/work/cctv-3.jpg'],
    text: 'Cameras bench-tested before installation, then mounted, cabled and set up for recording and remote viewing.',
    tags: ['CCTV', 'Networking', 'Electrical'],
  },
  {
    title: 'Network rack & structured cabling',
    category: 'Engineering',
    image: '/images/photos/work/network-rack-1.jpg',
    // Extra photos fade in one after another on the card.
    images: ['/images/photos/work/network-rack-1.jpg', '/images/photos/work/network-rack-2.jpg', '/images/photos/work/network-rack-3.jpg'],
    text: 'Wall-mounted network rack installed and cabled, with patching, RJ45 termination and tidy cable management.',
    tags: ['Networking', 'Cabling', 'RJ45'],
  },
];

// Rotating showcase on the home page hero: the best shot from each area.
// label = the area, caption = what the picture shows. Order is the order they play in.
export const heroSlides = [
  { src: '/images/photos/work/power-box-2.jpg', label: 'Embedded', caption: 'Solar inverter designed and built from scratch', alt: 'Engineer soldering an inverter control board' },
  { src: '/images/photos/work/cctv-1.jpg', label: 'Engineering', caption: 'CCTV installation', alt: 'Technician mounting a CCTV camera on a building' },
  { src: '/images/photos/work/telemetry-2.jpg', label: 'Embedded', caption: 'GSM / GPS telemetry controller', alt: 'Open controller box with microcontroller, GSM and GPS modules' },
  { src: '/images/photos/work/solar-install-1.jpg', label: 'Engineering', caption: 'Solar inverter & distribution board commissioning', alt: 'Engineer in hard hat commissioning a solar inverter installation' },
  { src: '/images/software.svg', label: 'Software', caption: 'Web & mobile apps for devices and businesses', alt: 'Illustration of a web dashboard and mobile app' },
  { src: '/images/photos/work/weather-station-1.jpg', label: 'Embedded', caption: 'IoT weather station', alt: 'IoT weather station enclosure with LCD display' },
  { src: '/images/photos/work/network-rack-1.jpg', label: 'Engineering', caption: 'Network rack & structured cabling', alt: 'Technician cabling a wall-mounted network rack' },
];

export const industries = [
  { name: 'Energy & utilities', icon: 'bolt' },
  { name: 'Agriculture', icon: 'leaf' },
  { name: 'Homes & buildings', icon: 'home' },
  { name: 'Security', icon: 'camera' },
  { name: 'Health', icon: 'heart' },
  { name: 'Education', icon: 'cap' },
];

// Tools shown in the scrolling strip on the home page — edit to match what you use.
// domain sets the dot colour: software = blue, embedded = orange, power = green.
// They are listed mixed on purpose so the colours alternate as the strip scrolls.
export const tools = [
  { name: 'React', domain: 'software' },
  { name: 'ESP32', domain: 'embedded' },
  { name: 'Flutter', domain: 'software' },
  { name: 'STM32', domain: 'embedded' },
  { name: 'Solar PV', domain: 'power' },
  { name: 'Next.js', domain: 'software' },
  { name: 'Arduino', domain: 'embedded' },
  { name: 'Node.js', domain: 'software' },
  { name: 'KiCad', domain: 'embedded' },
  { name: 'Python', domain: 'software' },
  { name: 'C / C++', domain: 'embedded' },
  { name: 'Firebase', domain: 'software' },
  { name: 'Raspberry Pi', domain: 'embedded' },
  { name: 'MQTT', domain: 'embedded' },
  { name: 'FreeRTOS', domain: 'embedded' },
  { name: 'LoRa', domain: 'embedded' },
  { name: 'Bluetooth LE', domain: 'embedded' },
  { name: 'MicroPython', domain: 'embedded' },
];
export const training = {
  image: '/images/photos/training.jpg',
  tracks: [
    {
      title: 'Embedded Systems Foundations',
      icon: 'cpu',
      text: 'Electronics basics, microcontrollers, C programming, sensors and actuators — on real boards.',
      topics: ['Circuits & components', 'Microcontroller programming', 'Sensors & actuators', 'Final hardware project'],
    },
    {
      title: 'IoT & Connected Devices',
      icon: 'wifi',
      text: 'Take devices online: Wi-Fi, Bluetooth, MQTT, cloud dashboards and mobile control.',
      topics: ['Wi-Fi & BLE', 'MQTT & cloud', 'Dashboards', 'Device + app project'],
    },
    {
      title: 'Solar & Electrical Installation',
      icon: 'sun',
      text: 'Hands-on installation practice for solar PV and building wiring, with a strong focus on safety.',
      topics: ['Load assessment', 'PV sizing & design', 'Wiring & protection', 'Site installation'],
    },
    {
      title: 'Web & Mobile Development',
      icon: 'code',
      text: 'Build and ship modern websites and mobile apps from scratch.',
      topics: ['HTML, CSS & JavaScript', 'React / Next.js', 'Mobile apps', 'Portfolio project'],
    },
  ],
  audiences: [
    { title: 'Students', text: 'Hands-on skills and final-year project support.', icon: 'cap' },
    { title: 'Graduates & job seekers', text: 'Job-ready skills and a portfolio that proves them.', icon: 'target' },
    { title: 'Technicians', text: 'Upskill from installation into smart systems.', icon: 'wrench' },
    { title: 'Organisations', text: 'Custom training for your team.', icon: 'users' },
  ],
};
