// Everything about you that isn't a project or a role lives here.
// Edit the values; the site picks them up on the next build.

export const profile = {
  name: 'Sri Sai Deep Duduka',
  shortName: 'Saideep',
  initials: 'SD',
  // Put a photo at public/images/profile.jpg and set this to '/images/profile.jpg'.
  photo: '' as string,
  headline: 'Control systems, robotics & sensor electronics',
  availability: 'Open to HiWi & research roles',
  tagline:
    'I build the control loops, electronics and embedded software that make robots behave, from underwater vehicles to cooperative car fleets.',
  location: 'Freiburg, Germany',
  status: 'MSc Embedded Systems Engineering · University of Freiburg',
  email: 'srisaideepduduka@gmail.com',
  cv: '/files/Sri_Sai_Deep_Duduka_CV.pdf',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/saideepduduka' },
    { label: 'GitHub', url: 'https://github.com/Saideep3376' },
  ],
  about: [
    "I'm an MSc student in Embedded Systems Engineering at the University of Freiburg. I graduated first in my class (gold medal) in Electronics and Computer Engineering at Mahindra University, with an exchange semester at Centrale Lille in France.",
    'My work sits where hardware meets control: designing controllers and the embedded systems that run them. As Vice Head and control lead of our AUV team, I built the control and state estimation for a vehicle that placed 6th at SAUVC 2025 and led to a peer-reviewed paper. At DRDL I built reinforcement-learning navigation for embedded robots, and at Centrale Lille I designed distributed controllers for autonomous vehicle fleets.',
    "I'm always happy to talk about robotics, control and embedded systems, or opportunities to work on them.",
  ],
  stats: [
    { value: '#1', label: 'Rank in B.Tech class of 90' },
    { value: '9.55', label: 'B.Tech GPA / 10' },
    { value: '6th', label: 'of 45+ teams, SAUVC 2025' },
    { value: '1', label: 'Peer-reviewed paper (Springer)' },
  ],
};

export const education = [
  {
    school: 'University of Freiburg',
    degree: 'MSc Embedded Systems Engineering',
    location: 'Freiburg, Germany',
    period: 'Oct 2026 – Present',
    notes: [],
    url: 'https://www.tf.uni-freiburg.de/en/study-programs/embedded-systems-engineering',
  },
  {
    school: 'Centrale Lille',
    degree: 'Exchange semester, Electrotechnics, Electronics & Control',
    location: 'Lille, France',
    period: 'Feb 2026 – Jun 2026',
    notes: [
      'GPA 3.9 / 4.0',
      'Research project graded A+',
      'Robotised production lines, sensor systems, sensors & actuators',
    ],
    url: 'https://centralelille.fr/',
  },
  {
    school: 'Mahindra University',
    degree: 'B.Tech Electronics & Computer Engineering',
    location: 'Hyderabad, India',
    period: 'Aug 2022 – Jun 2026',
    notes: [
      'GPA 9.55 / 10, Rank 1 of 90',
      'Scholar of Merit Award (Gold Medal)',
      'Signals & DSP, digital systems design, embedded hardware, ML, computer architecture',
    ],
    url: 'https://www.mahindrauniversity.edu.in/',
  },
];

export const publications = [
  {
    title: 'Comprehensive Design and High Performance Control of an Autonomous Underwater Vehicle',
    authors: ['Sri Sai Deep Duduka', 'Amit Saraf', 'Ankur Vadlamani', 'Sumanth Kandikattu', 'Gopinath G R'],
    venue:
      '6th International Conference on Robotics, Computer Vision and Intelligent Systems (RoboVis 2026), Marbella, Spain',
    note: 'Peer-reviewed short paper. To appear in Springer CCIS proceedings.',
    year: 2026,
    links: [{ label: 'Conference', url: 'https://robovis.scitevents.org' }],
  },
];

export const awards = [
  {
    title: 'Scholar of Merit Award (Gold Medal)',
    org: 'Mahindra University',
    date: 'Aug 2026',
    text: 'Rank 1 in the Electronics and Computer Engineering B.Tech programme.',
    image: '/images/scholar-of-merit-medal.jpg',
  },
  {
    title: 'SAUVC 2025 Finalist, 6th place',
    org: 'Singapore Polytechnic · IEEE OES Singapore · NUS',
    date: 'Mar 2025',
    text: 'Ranked 6th among 45+ international teams at the Singapore AUV Challenge.',
  },
  {
    title: 'Lam Research Challenge 2024 Finalist',
    org: 'IISc Bangalore · Lam Research · T-Works',
    date: 'Nov 2024',
    text: 'Top 25 of 600+ teams nationwide in a systems-engineering competition, across all three rounds.',
  },
  {
    title: 'Institute Merit Scholarship',
    org: 'Mahindra University',
    date: '2022 – 2025',
    text: 'Top 10% of the branch for three consecutive academic years.',
  },
];

export const skills = [
  { group: 'Control & Robotics', items: ['PID', 'LQR', 'LMI / Lyapunov design', 'Feedback linearisation', 'State estimation', 'EKF sensor fusion', 'Formation & consensus control'] },
  { group: 'Embedded & Hardware', items: ['RP2040 / Pico', 'Arduino', 'Raspberry Pi', 'NVIDIA Jetson', 'Microcontroller programming', 'Sensor integration', 'PLC', 'KiCAD'] },
  { group: 'Programming', items: ['C', 'C++', 'Embedded C', 'Python', 'MicroPython', 'Java', 'Perl', 'ARM / RISC-V / x86 assembly'] },
  { group: 'AI & Perception', items: ['Reinforcement learning (DQN, PPO, SAC)', 'OpenCV', 'Deep learning on edge devices'] },
  { group: 'Sensors & Simulation', items: ['Sensor design', 'COMSOL', 'Finite element analysis', 'Hardware-in-the-loop testing'] },
  { group: 'Tools', items: ['MATLAB / Simulink', 'YALMIP', 'CoppeliaSim', 'Git', 'Docker', 'AutoCAD', 'NgSpice', 'VS Code'] },
];

export const languages = [
  { name: 'English', level: 'Full professional' },
  { name: 'Telugu', level: 'Native' },
  { name: 'French', level: 'Elementary' },
  { name: 'German', level: 'Elementary' },
  { name: 'Hindi', level: 'Elementary' },
];

export const certifications = [
  'EE Summer School 2025',
  'Workshop on Recent Trends in VLSI Design & Embedded Systems (RTVDES) 2024',
  'MATLAB Onramp',
  'Simulink Onramp',
];
