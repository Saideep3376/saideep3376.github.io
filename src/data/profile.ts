// Everything about you that is not a project lives here.

export const profile = {
  name: 'Sri Sai Deep Duduka',
  shortName: 'Saideep Duduka',
  headline: 'Control, robotics and embedded systems',
  intro: 'I design controllers, and I build the electronics and embedded software they run on.',
  status:
    'MSc student in Embedded Systems Engineering at the University of Freiburg. Open to HiWi and research positions.',
  email: 'srisaideepduduka@gmail.com',
  cv: '/files/Sri_Sai_Deep_Duduka_CV.pdf',
  linkedin: 'https://www.linkedin.com/in/saideepduduka',
  github: 'https://github.com/Saideep3376',
  // Put a photo at public/images/profile.jpg and write '/images/profile.jpg' here.
  photo: '',
};

export const results = [
  { value: '1st of 90', label: 'B.Tech class rank, gold medal' },
  { value: '6th of\u00a045+', label: 'Singapore AUV Challenge 2025' },
  { value: 'RoboVis', label: 'Peer-reviewed paper, 2026' },
  { value: 'A+', label: 'Research project, Centrale Lille' },
];

export const paper = {
  title: 'Comprehensive Design and High Performance Control of an Autonomous Underwater Vehicle',
  authors: ['Sri Sai Deep Duduka', 'Amit Saraf', 'Ankur Vadlamani', 'Sumanth Kandikattu', 'Gopinath G\u00a0R'],
  venue:
    '6th International Conference on Robotics, Computer Vision and Intelligent Systems (RoboVis 2026), Marbella, Spain',
  note: 'Peer-reviewed short paper, presented in March 2026. To appear in Springer CCIS.',
  url: 'https://www.insticc.org/node/TechnicalProgram/robovis/2026/presentationDetails/144085',
};

export interface Entry {
  when: string;
  what: string;
  where: string;
  text?: string;
}

export const background: { heading: string; entries: Entry[] }[] = [
  {
    heading: 'Education',
    entries: [
      { when: 'Oct 2026 to now', what: 'MSc Embedded Systems Engineering', where: 'University of Freiburg, Germany' },
      {
        when: 'Feb to Jun 2026',
        what: 'Exchange semester, GPA 3.9 of 4.0',
        where: 'Centrale Lille, France',
        text: 'Robotised production lines, sensors and actuators, electronic systems for sensors.',
      },
      {
        when: '2022 to 2026',
        what: 'B.Tech Electronics and Computer Engineering, GPA 9.55 of 10',
        where: 'Mahindra University, Hyderabad, India',
        text: 'Signals and systems, digital signal processing, digital system design, machine learning, computer architecture.',
      },
    ],
  },
  {
    heading: 'Research',
    entries: [
      {
        when: 'Summer 2025',
        what: 'Research internship',
        where: 'Defence Research and Development Laboratory (DRDL), Hyderabad, India',
        text: 'Reinforcement learning for robot navigation, carried out as part of my degree.',
      },
    ],
  },
  {
    heading: 'Industry',
    entries: [
      {
        when: 'Summer 2023',
        what: 'Software intern',
        where: 'Keolis Hyderabad Mass Rapid Transit System, India',
        text: 'Studied communication-based train control with Python and MATLAB, looking for timing and coordination gaps between trains and trackside signalling.',
      },
    ],
  },
  {
    heading: 'Leadership',
    entries: [
      {
        when: 'Jan to May 2025',
        what: 'Co-founder and VLSI head, Lincoln Labs',
        where: 'Mahindra University',
        text: "Started the university's first electronics club and mentored students in digital and analog circuit design.",
      },
    ],
  },
  {
    heading: 'Awards',
    entries: [
      { when: 'Aug 2026', what: 'Scholar of Merit Award, gold medal', where: 'Mahindra University, rank 1 in the programme' },
      { when: 'Mar 2025', what: 'Singapore AUV Challenge finalist', where: '6th of 45+ international teams' },
      { when: 'Nov 2024', what: 'Lam Research Challenge finalist', where: 'Top 25 of 600+ teams across India' },
      { when: '2022 to 2025', what: 'Merit scholarship', where: 'Mahindra University, top 10% of the branch, three years running' },
    ],
  },
];

export const skills = [
  { group: 'Control', items: 'PID, LQR, LMI and Lyapunov design, feedback linearisation, Kalman filtering, formation control' },
  { group: 'Embedded', items: 'RP2040, Arduino, Raspberry Pi, NVIDIA Jetson, PLC, KiCAD, sensor integration' },
  { group: 'Code', items: 'C, C++, Embedded C, Python, MicroPython, Java, Perl, ARM, RISC-V and x86 assembly' },
  { group: 'Tools', items: 'MATLAB and Simulink, OpenCV, COMSOL, CoppeliaSim, Docker, Git, AutoCAD, NgSpice' },
  { group: 'Languages', items: 'English (full professional), Telugu (native), German, French and Hindi (elementary)' },
];
