import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: number;
  marks: number;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  questions: Question[];
  duration: number;
  keywords: string[];
  createdBy: string;
  createdAt: number;
}

export interface QuizAttempt {
  quizId: string;
  answers: { [questionId: string]: number };
  startTime: number;
  endTime?: number;
  score?: number;
  percentage?: number;
  passed?: boolean;
}

export interface LoginActivity {
  timestamp: number;
  type: 'login' | 'logout';
}

export interface UserProfile {
  email: string;
  role: 'admin' | 'user';
  loginHistory: LoginActivity[];
  quizzesPublished: string[];
  quizzesAttempted: string[];
}

interface QuizContextType {
  quizzes: Quiz[];
  addQuiz: (quiz: Quiz) => void;
  getQuiz: (id: string) => Quiz | undefined;
  currentUser: string;
  currentUserProfile: UserProfile | null;
  setCurrentUser: (user: string, role: 'admin' | 'user') => void;
  logout: () => void;
  attempts: { [userId: string]: { [quizId: string]: QuizAttempt } };
  saveAttempt: (attempt: QuizAttempt) => void;
  users: { [email: string]: UserProfile };
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: 'QUIZ001',
      title: 'Introduction to JavaScript',
      subject: 'Programming',
      duration: 15,
      keywords: ['javascript', 'programming', 'web'],
      createdBy: 'admin@example.com',
      createdAt: Date.now() - 86400000 * 5,
      questions: [
        {
          id: 'q1',
          questionText: 'What is the correct syntax to print a message in JavaScript?',
          options: ['print("Hello")', 'console.log("Hello")', 'echo("Hello")', 'printf("Hello")'],
          correctAnswer: 1,
          marks: 5,
        },
        {
          id: 'q2',
          questionText: 'Which keyword is used to declare a constant in JavaScript?',
          options: ['var', 'let', 'const', 'define'],
          correctAnswer: 2,
          marks: 5,
        },
        {
          id: 'q3',
          questionText: 'What does DOM stand for?',
          options: ['Document Object Model', 'Data Object Model', 'Display Object Management', 'Document Oriented Markup'],
          correctAnswer: 0,
          marks: 5,
        },
      ],
    },
    {
      id: 'QUIZ002',
      title: 'React Fundamentals',
      subject: 'Web Development',
      duration: 20,
      keywords: ['react', 'frontend', 'javascript'],
      createdBy: 'admin@example.com',
      createdAt: Date.now() - 86400000 * 3,
      questions: [
        {
          id: 'q1',
          questionText: 'What is React?',
          options: ['A database', 'A JavaScript library', 'A CSS framework', 'A web server'],
          correctAnswer: 1,
          marks: 5,
        },
        {
          id: 'q2',
          questionText: 'Which hook is used for side effects in React?',
          options: ['useState', 'useEffect', 'useContext', 'useReducer'],
          correctAnswer: 1,
          marks: 5,
        },
      ],
    },
    {
      id: 'QUIZ_COMP_MIXED',
      title: 'Computer Fundamentals MCQs (2015–2022)',
      subject: 'Computer Science',
      duration: 60,
      keywords: ['computer', 'networking', 'hardware', 'software', 'internet'],
      createdBy: 'admin@example.com',
      createdAt: Date.now(),
      questions: [
        {
          id: '1',
          questionText: 'A Network Topology that always uses central server is?',
          options: ['Bus', 'Star', 'Ring', 'Hybrid'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '2',
          questionText: 'FM stands for?',
          options: [
            'Frequent Modulation',
            'Frequency Modification',
            'Functional Module',
            'Frequency Modulation',
          ],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '3',
          questionText: 'Daisy wheel is a type of?',
          options: ['Tape', 'Printer', 'Scanner', 'Disk'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '4',
          questionText: '1 Giga Byte (GB) is equivalent to?',
          options: ['1024 Bytes', '1024 KB', '1024 MB', '1024 TB'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '5',
          questionText: 'The full form of SIMM is?',
          options: [
            'Single Interfacing Memory Module',
            'Simple Inline Memory Module',
            'Single Inline Memory Module',
            'Simple Inline Memory Mode',
          ],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '6',
          questionText: 'The set of rules to send and receive data is called?',
          options: ['Ethernet', 'Register', 'Protocol', 'Bus'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '7',
          questionText:
            'The electrical path that carries data from one place to another place is called?',
          options: ['Bus', 'Modem', 'SIMM', 'DIMM'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '8',
          questionText: 'Co-axial cable and fibre optics are the examples of?',
          options: ['Router', 'Modem', 'Communication Media', 'Communication Mode'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '9',
          questionText:
            'The process of converting analog signal into digital signal is called?',
          options: ['Modulation', 'Telecommunication', 'Demodulation', 'Compilation'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '10',
          questionText:
            'A mode of communication that allows two way communication but not simultaneously is called?',
          options: ['Full duplex', 'Half duplex', 'Half simplex', 'Simplex'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '11',
          questionText: 'Extension of Microsoft Excel file is?',
          options: ['.doc', '.xls', '.bmp', '.ppt'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '12',
          questionText: 'This is an antivirus program?',
          options: ['Internet Explorer', 'Torjan', 'Worm', 'McAfee'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '13',
          questionText: 'This part of CPU performs all arithmetic and logic operations?',
          options: ['CU', 'MU', 'ALU', 'ROM'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '14',
          questionText:
            'A software that enables user to interact with computer hardware is called?',
          options: ['Operating system', 'Database', 'Application software', 'Firmware'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '15',
          questionText:
            'This MS-Excel formula adds the contents of given cells A1:A5?',
          options: ['Count(A1:A5)', 'SUM(A1:A5)', 'AVG(A1:A25)', 'A1+A5'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '31',
          questionText: 'A Compiler is a/an?',
          options: [
            'Language translator program',
            'Part of a computer',
            'Source program',
            'Object program',
          ],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '32',
          questionText: 'Data transmission in both directions simultaneously is?',
          options: ['Simplex', 'Half duplex', 'Full duplex', 'Synchronous'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '33',
          questionText:
            'This term is used to describe the data handling capacity of a given media?',
          options: ['Buffer', 'Routing', 'Bandwidth', 'Cache'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '34',
          questionText: 'Bar code reader is an example of?',
          options: ['Processing device', 'Input device', 'Output device', 'Storage device'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '35',
          questionText:
            'A software which enables users and applications to interact with the computer hardware is called?',
          options: [
            'Browser',
            'Operating system',
            'Application software',
            'Database management system',
          ],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '36',
          questionText:
            'This MS-Excel function computes the average of given cells A1:A4?',
          options: ['SUM(A1:A4)', 'MIN(A1:A4)', 'AVERAGE(A1:A4)', 'COUNT(A1:A4)'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '37',
          questionText:
            'In a fiber optic cable the core is surrounded by a second layer of glass called?',
          options: ['Yoke', 'Cladding', 'Cap', 'Outer pipe'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '38',
          questionText: 'This register holds the instruction awaiting execution?',
          options: ['MBR', 'MAR', 'AC Register', 'Program Counter'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '39',
          questionText:
            'The intersection of a row and a column in an Excel spreadsheet is called?',
          options: ['Formula', 'Cell', 'Macro', 'Function'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '40',
          questionText: 'The special software needed to view a webpage is called?',
          options: ['Newsgroup', 'Web browser', 'Firewall', 'Antivirus'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '41',
          questionText: 'Daisy wheel is a type of?',
          options: ['Scanner', 'Printer', 'Plotter', 'Tape'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '42',
          questionText: 'The shortcut key in MS-Word for saving a document is?',
          options: ['Ctrl+S', 'Ctrl+C', 'Ctrl+P', 'Ctrl+B'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '43',
          questionText: 'Illegal copy of copyright software is called?',
          options: ['Hacking', 'Theft of services', 'Software piracy', 'Theft of hardware'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '44',
          questionText:
            'Memory which stays unaffected when the computer system is powered off is?',
          options: ['RAM', 'DOS', 'Cache', 'ROM'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '45',
          questionText: 'This is not an operating system?',
          options: ['Unix', 'Compiler', 'Register', 'Windows'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '61',
          questionText: 'Sound/Voice is a kind of?',
          options: ['Hard Copy', 'Soft Copy', 'Light Copy', 'Photo Copy'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '62',
          questionText: 'Bit is the short form of?',
          options: ['Binary Density', 'Binary Digit', 'Binary Decimal'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '63',
          questionText: 'This transmission mode allows only one way communication?',
          options: ['Simplex', 'Half Simplex', 'Full Duplex', 'Half Duplex'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '64',
          questionText: 'BIOS stands for?',
          options: [
            'Basic Instructions Out System',
            'Booting In Operating System',
            'Basic Input Output System',
            'Booting In Output System',
          ],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '65',
          questionText: 'It is a kind of System Software?',
          options: ['Operating System', 'MS Excel', 'MS Word', 'Database'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '66',
          questionText: 'Computer Virus is a/an?',
          options: ['Program', 'Hardware', 'Silicon Chip', 'Amoeba'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '67',
          questionText: 'This is wireless communication media?',
          options: ['Twisted Pair', 'Microwave', 'Coaxial', 'Fiber Optic'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '68',
          questionText: 'This is the fastest communication medium?',
          options: [
            'Coaxial Cable',
            'Shielded Twisted Pair',
            'Un-shielded Twisted Pair',
            'Fiber Optic',
          ],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '69',
          questionText: 'This is a scanning device?',
          options: ['Bar Code Reader', 'Plotter', 'Mouse', 'LCD'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '70',
          questionText: 'This is an internet protocol?',
          options: ['WWW', 'TCP/IP', 'ASCII', 'ISO'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '71',
          questionText: 'Bus star and ring are types of?',
          options: ['Network topologies', 'Operating Systems', 'Protocols', 'Viruses'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '72',
          questionText:
            'CPU is linked to every hardware device in the computer system by?',
          options: ['Bus', 'ROM', 'Printer', 'Operating System'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '73',
          questionText:
            'A software program that enables you to display web pages is?',
          options: ['MS Excel', 'Browser', 'Windows', 'MS Word'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '74',
          questionText: 'This type of printer produces highest quality print?',
          options: ['Laser Printer', 'Drum Printer', 'Inkjet Printer', 'Dot Matrix Printer'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '75',
          questionText:
            'The device used to convert digital signals into analog signals and vice versa is?',
          options: ['Modem', 'Gateway', 'Router', 'Bridge'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '103',
          questionText: 'This is the sequence of instructions?',
          options: ['Stack', 'Process', 'Program', 'Flowchart'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '104',
          questionText: 'The network of networks is called?',
          options: ['Intranet', 'Internet', 'Extranet', 'Instanct'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '105',
          questionText: "In the word e-mall the letter 'e' stands for?",
          options: ['Extra', 'External', 'Electronic', 'Easy'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '106',
          questionText: 'This technology is used in compact disks?',
          options: ['Mechanical', 'Electrical', 'Electro Magnetic'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '107',
          questionText: 'The transport layer in OSI model is?',
          options: ['Layer 3', 'Layer 4', 'Layer 5', 'Layer 6'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '108',
          questionText:
            'The register that holds the instruction waiting for execution is?',
          options: ['MBR', 'MAR', 'AC Register', 'Program Counter'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '109',
          questionText:
            'This data transmission transmits data only in one direction?',
          options: ['Full Duplex', 'Half Duplex', 'Simplex', 'Synchronous'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '110',
          questionText: 'Coaxial cable and Fiber optic cable are examples of?',
          options: ['Communication Mode', 'Topology', 'Communication Media', 'Storage Device'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '111',
          questionText:
            'CPU is linked to every hardware device in the computer system with?',
          options: ['ROM', 'Bus', 'Printer', 'Operating System'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '112',
          questionText: 'Ribbon is used in?',
          options: ['Plotter', 'Laser Printer', 'Ink-jet Printer', 'Dot Matrix Printer'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '113',
          questionText: 'During the normal PC boot process this activates first?',
          options: ['RAM BIOS', 'CMOS', 'ROM BIOS', 'Hard Disk Information'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '114',
          questionText: 'Sequence control register is also known as?',
          options: ['Program Counter', 'Instruction Counter', 'Sequence Register', 'Controlling Register'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '115',
          questionText: 'Two dissimilar networks are connected with?',
          options: ['Server', 'Bridge', 'Router', 'Gateway'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '116',
          questionText:
            'Computer data is transmitted block by block in this transmission?',
          options: ['Full Duplex', 'Asynchronous', 'Parallel', 'Synchronous'],
          correctAnswer: 3,
          marks: 1,
        },
        {
          id: '117',
          questionText:
            'The network topology that always uses central server is?',
          options: ['Ring', 'Hybrid', 'Star', 'Bus'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '145',
          questionText: 'One Gigabyte (GB) is equivalent to?',
          options: ['1024KB', '1024MB', '1024TB', '1024ZB'],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '146',
          questionText: 'EBCDIC is the abbreviation of?',
          options: [
            'Extended Bit Code Decimal Interchange Code',
            'Extended Binary Coded Decimal Interchange Code',
            'Extended Bit Case Decimal Interchange Code',
            'Extended Binary Code Decimal Interchange Code',
          ],
          correctAnswer: 1,
          marks: 1,
        },
        {
          id: '147',
          questionText: 'A bar-code reader is an example of a/an?',
          options: ['Processing Device', 'Storage Device', 'Input Device', 'Output Device'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '148',
          questionText:
            'This is the common language of internet to develop a webpage?',
          options: ['HTML', 'BASIC', 'WWW', 'HTTP'],
          correctAnswer: 0,
          marks: 1,
        },
        {
          id: '149',
          questionText: 'This is the fastest data communication medium?',
          options: ['Co-axial Cable', 'Twisted Pair Cable', 'Fiber Optic Cable', 'Microwave'],
          correctAnswer: 2,
          marks: 1,
        },
        {
          id: '150',
          questionText: 'In Full duplex transmission data travels in:',
          options: [
            'parallel direction',
            'two directions but simultaneously',
            'two directions but not simultaneously',
            'one direction',
          ],
          correctAnswer: 1,
          marks: 1,
        },
      ],
    },
  ]);

  const [users, setUsers] = useState<{ [email: string]: UserProfile }>({
    'admin@example.com': {
      email: 'admin@example.com',
      role: 'admin',
      loginHistory: [
        { timestamp: Date.now() - 86400000 * 7, type: 'login' },
        { timestamp: Date.now() - 86400000 * 5, type: 'login' },
        { timestamp: Date.now() - 86400000 * 3, type: 'login' },
        { timestamp: Date.now() - 86400000, type: 'login' },
      ],
      quizzesPublished: ['QUIZ001', 'QUIZ002'],
      quizzesAttempted: [],
    },
    'student@example.com': {
      email: 'student@example.com',
      role: 'user',
      loginHistory: [
        { timestamp: Date.now() - 86400000 * 6, type: 'login' },
        { timestamp: Date.now() - 86400000 * 4, type: 'login' },
        { timestamp: Date.now() - 86400000 * 2, type: 'login' },
      ],
      quizzesPublished: [],
      quizzesAttempted: ['QUIZ001', 'QUIZ002'],
    },
  });

  const [currentUser, setCurrentUserState] = useState('');
  const [currentUserProfile, setCurrentUserProfile] = useState<UserProfile | null>(null);
  const [attempts, setAttempts] = useState<{ [userId: string]: { [quizId: string]: QuizAttempt } }>({
    'student@example.com': {
      'QUIZ001': {
        quizId: 'QUIZ001',
        answers: { q1: 1, q2: 2, q3: 0 },
        startTime: Date.now() - 86400000 * 4,
        endTime: Date.now() - 86400000 * 4,
        score: 15,
        percentage: 100,
        passed: true,
      },
      'QUIZ002': {
        quizId: 'QUIZ002',
        answers: { q1: 1, q2: 0 },
        startTime: Date.now() - 86400000 * 2,
        endTime: Date.now() - 86400000 * 2,
        score: 5,
        percentage: 50,
        passed: false,
      },
    },
  });

  const setCurrentUser = (email: string, role: 'admin' | 'user') => {
    setCurrentUserState(email);
    
    let profile = users[email];
    if (!profile) {
      profile = {
        email,
        role,
        loginHistory: [],
        quizzesPublished: [],
        quizzesAttempted: [],
      };
      setUsers({ ...users, [email]: profile });
    }
    
    // Add login activity
    profile.loginHistory.push({
      timestamp: Date.now(),
      type: 'login',
    });
    
    setCurrentUserProfile(profile);
    setUsers({ ...users, [email]: profile });
  };

  const logout = () => {
    if (currentUserProfile) {
      const profile = { ...currentUserProfile };
      profile.loginHistory.push({
        timestamp: Date.now(),
        type: 'logout',
      });
      setUsers({ ...users, [profile.email]: profile });
    }
    setCurrentUserState('');
    setCurrentUserProfile(null);
  };

  const addQuiz = (quiz: Quiz) => {
    setQuizzes([...quizzes, quiz]);
    
    // Add to user's published quizzes
    if (currentUserProfile) {
      const profile = { ...currentUserProfile };
      profile.quizzesPublished.push(quiz.id);
      setCurrentUserProfile(profile);
      setUsers({ ...users, [profile.email]: profile });
    }
  };

  const getQuiz = (id: string) => {
    return quizzes.find(quiz => quiz.id === id);
  };

  const saveAttempt = (attempt: QuizAttempt) => {
    const userAttempts = attempts[currentUser] || {};
    userAttempts[attempt.quizId] = attempt;
    setAttempts({ ...attempts, [currentUser]: userAttempts });
    
    // Add to user's attempted quizzes
    if (currentUserProfile && !currentUserProfile.quizzesAttempted.includes(attempt.quizId)) {
      const profile = { ...currentUserProfile };
      profile.quizzesAttempted.push(attempt.quizId);
      setCurrentUserProfile(profile);
      setUsers({ ...users, [profile.email]: profile });
    }
  };

  return (
    <QuizContext.Provider value={{ 
      quizzes, 
      addQuiz, 
      getQuiz, 
      currentUser, 
      currentUserProfile,
      setCurrentUser,
      logout,
      attempts, 
      saveAttempt,
      users,
    }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
}