import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiX,
  HiDownload,
  HiCheck,
  HiTrash,
  HiSearch,
  HiPrinter,
  HiQrcode,
  HiCreditCard,
  HiSparkles,
  HiDesktopComputer,
  HiShoppingCart,
  HiArrowLeft,
  HiFilter,
  HiClock,
  HiChevronRight,
  HiUsers,
  HiCube,
} from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import './ProjectDemoModal.css';

/* ─────────────────────────────────────────────────────────────
   1. CAMPUSCORE LMS — ACADEMIC MANAGEMENT SYSTEM SIMULATOR
      (C# .NET 8 WinForms, Oracle Database 21c & ClosedXML)
   ───────────────────────────────────────────────────────────── */
const ELearningDemo = () => {
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | students | instructors | courses | materials | enrollments | reports
  const [searchQuery, setSearchQuery] = useState('');
  const [userRole, setUserRole] = useState('ADMIN'); // ADMIN | INSTRUCTOR | STUDENT
  const [userName, setUserName] = useState('System Administrator');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const { playClick, playSuccess, playHover, playPop } = useSound();

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  // 1. Initial Students Roster (Accurately from application screenshot)
  const [students, setStudents] = useState([
    {
      id: 'Ah Leak',
      username: 'Ah Leak',
      name: 'Ah Leak',
      email: 'leak@gmail.com',
      phone: '0118287232',
      dob: '2026-07-24',
      address: 'KomPong Thom',
      major: 'Computer Science',
      status: 'Enrolled',
    },
    {
      id: 'Ah Tmey',
      username: 'Ah Tmey',
      name: 'Ah Tmey',
      email: 'Tmey@gmail.com',
      phone: '0118287299',
      dob: '2026-07-10',
      address: 'PhnomPenh',
      major: 'Software Engineering',
      status: 'Enrolled',
    },
    {
      id: 'AhLong',
      username: 'AhLong',
      name: 'AhLong',
      email: 'Ahlong@gmail.com',
      phone: '089726220',
      dob: '2007-06-08',
      address: 'SvayReang Province',
      major: 'Information Technology',
      status: 'Enrolled',
    },
    {
      id: 'BoySvet',
      username: 'BoySvet',
      name: 'Bro Vuth',
      email: 'VuthSlPros@gmail.com',
      phone: '01828222',
      dob: '2007-06-12',
      address: 'Kompot Province',
      major: 'Computer Science',
      status: 'Completed',
    },
    {
      id: 'BoySmos',
      username: 'BoySmos',
      name: 'KIMHONG',
      email: 'Kimhong@gmail.com',
      phone: '077934356',
      dob: '2000-07-12',
      address: 'Phnom Penh',
      major: 'Software Engineering',
      status: 'Enrolled',
    },
    {
      id: 'BroBoakZeii',
      username: 'BroBoakZeii',
      name: 'SOK Chey',
      email: 'SokChey@gmail.com',
      phone: '099615232',
      dob: '2002-03-27',
      address: 'Kompong Chhang',
      major: 'Cybersecurity',
      status: 'Dropped',
    },
  ]);

  // Student Form State
  const [studentForm, setStudentForm] = useState({
    username: 'Ah Leak',
    name: 'Ah Leak',
    email: 'leak@gmail.com',
    phone: '0118287232',
    dob: '2026-07-24',
    address: 'KomPong Thom',
    password: '',
  });
  const [selectedStudentIdx, setSelectedStudentIdx] = useState(0);

  // 2. Initial Faculty Roster (Accurately from application screenshot)
  const [faculty, setFaculty] = useState([
    {
      id: 'Punler',
      username: 'Punler',
      name: 'Keo Punler',
      email: 'keoPunler@gmail.com',
      phone: '018282822',
      dept: 'Python, Data Science, ML',
      bio: 'Data scientist with 12 years in AI research.',
    },
    {
      id: 'TongHeng',
      username: 'TongHeng',
      name: 'Keo TongHeng',
      email: 'KeoTongHeng@gmail.com',
      phone: '019298223',
      dept: 'Cloud & DevOps',
      bio: 'Cloud architect certified in AWS and Azure.',
    },
    {
      id: 'Leakna',
      username: 'Leakna',
      name: 'Leap Leakna',
      email: 'LeapLeakna@gmail.com',
      phone: '019192828',
      dept: 'Cybersecurity, Pentesting',
      bio: 'Certified ethical hacker with CISSP.',
    },
    {
      id: 'Chea',
      username: 'Chea',
      name: 'Sok Chea',
      email: 'SokChea@gmail.com',
      phone: '011777278',
      dept: 'React, Vue, Java, Web Dev',
      bio: 'Frontend developer and UI/UX expert.',
    },
    {
      id: 'Makara',
      username: 'Makara',
      name: 'Sok Makara',
      email: 'SokMakara@gmail.com',
      phone: '011827872',
      dept: 'C# .NET',
      bio: 'Senior software engineer & system architect.',
    },
  ]);

  // Faculty Form State
  const [facultyForm, setFacultyForm] = useState({
    username: 'Punler',
    name: 'Keo Punler',
    email: 'keoPunler@gmail.com',
    phone: '018282822',
    dept: 'Python, Data Science, ML',
    bio: 'Data scientist with 12 years in AI research.',
    password: '',
  });
  const [selectedFacultyIdx, setSelectedFacultyIdx] = useState(0);

  // 3. Courses Catalog
  const [courses, setCourses] = useState([
    {
      code: 'CS-201',
      title: 'Oracle Database 21c Masterclass',
      instructor: 'Prof. Sok Makara',
      students: 49,
      rating: 4.9,
      dept: 'Computer Science',
      level: 'Advanced',
      schedule: 'Mon/Wed 08:00 - 11:00',
    },
    {
      code: 'SE-301',
      title: 'C# .NET 6 Desktop Engineering',
      instructor: 'Dr. Vanna',
      students: 36,
      rating: 4.8,
      dept: 'Engineering',
      level: 'Intermediate',
      schedule: 'Tue/Thu 13:30 - 16:30',
    },
    {
      code: 'WEB-102',
      title: 'Modern Web App Architecture',
      instructor: 'Prof. Sok Chea',
      students: 29,
      rating: 4.7,
      dept: 'Computer Science',
      level: 'All Levels',
      schedule: 'Fri 08:00 - 11:00',
    },
    {
      code: 'BUS-401',
      title: 'IT Project Management & Agile',
      instructor: 'Prof. Sok Chea',
      students: 22,
      rating: 4.5,
      dept: 'Business',
      level: 'Intermediate',
      schedule: 'Sat 08:00 - 11:00',
    },
    {
      code: 'DES-105',
      title: 'UI/UX Design Systems & Figma',
      instructor: 'Prof. Leap Leakna',
      students: 18,
      rating: 4.9,
      dept: 'Design',
      level: 'Beginner',
      schedule: 'Sun 13:00 - 16:00',
    },
  ]);

  // 4. Course Study Materials
  const [materials] = useState([
    {
      id: 1,
      title: 'Lecture_01_Oracle_Architecture.pdf',
      course: 'Oracle Database 21c Masterclass',
      author: 'Prof. Sok Makara',
      size: '4.2 MB',
      date: '2026-08-14',
    },
    {
      id: 2,
      title: 'Lecture_02_WinForms_Modern_UI.pdf',
      course: 'C# .NET 6 Desktop Engineering',
      author: 'Dr. Vanna',
      size: '8.5 MB',
      date: '2026-08-15',
    },
    {
      id: 3,
      title: 'Lecture_03_ClosedXML_Export_Guide.pdf',
      course: 'C# .NET 6 Desktop Engineering',
      author: 'Akara',
      size: '2.1 MB',
      date: '2026-08-16',
    },
    {
      id: 4,
      title: 'Assignment_01_Database_Schema.zip',
      course: 'Oracle Database 21c Masterclass',
      author: 'Prof. Sok Makara',
      size: '12.4 MB',
      date: '2026-08-16',
    },
    {
      id: 5,
      title: 'Final_Project_Requirements.pdf',
      course: 'Modern Web App Architecture',
      author: 'Prof. Sok Chea',
      size: '1.8 MB',
      date: '2026-08-16',
    },
  ]);

  // 5. Enrollments Records
  const [enrollments, setEnrollments] = useState([
    {
      id: 'ENR-01',
      student: 'KIMHONG',
      course: 'Oracle Database 21c Masterclass',
      term: 'Term 2025-2026',
      grade: 'A',
      status: 'Enrolled',
    },
    {
      id: 'ENR-02',
      student: 'Ah Leak',
      course: 'C# .NET 6 Desktop Engineering',
      term: 'Term 2025-2026',
      grade: 'A-',
      status: 'Enrolled',
    },
    {
      id: 'ENR-03',
      student: 'Bro Vuth',
      course: 'Modern Web App Architecture',
      term: 'Term 2025-2026',
      grade: 'B+',
      status: 'Completed',
    },
    {
      id: 'ENR-04',
      student: 'Ah Tmey',
      course: 'IT Project Management & Agile',
      term: 'Term 2025-2026',
      grade: 'A',
      status: 'Completed',
    },
    {
      id: 'ENR-05',
      student: 'AhLong',
      course: 'UI/UX Design Systems & Figma',
      term: 'Term 2025-2026',
      grade: 'A',
      status: 'Completed',
    },
    {
      id: 'ENR-06',
      student: 'SOK Chey',
      course: 'Oracle Database 21c Masterclass',
      term: 'Term 2025-2026',
      grade: 'W',
      status: 'Dropped',
    },
  ]);

  // Students filtering
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Faculty filtering
  const filteredFaculty = faculty.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.bio.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Select student to populate form
  const handleSelectStudent = (s, idx) => {
    playClick();
    setSelectedStudentIdx(idx);
    setStudentForm({
      username: s.username,
      name: s.name,
      email: s.email,
      phone: s.phone,
      dob: s.dob,
      address: s.address,
      password: '',
    });
  };

  // Student CRUD Actions
  const handleAdmitStudent = () => {
    playClick();
    if (!studentForm.username || !studentForm.name) {
      showToast('⚠️ Please enter Student Username and Full Name.');
      return;
    }
    const newStu = {
      id: studentForm.username,
      username: studentForm.username,
      name: studentForm.name,
      email: studentForm.email || `${studentForm.username.toLowerCase()}@campus.edu`,
      phone: studentForm.phone || '012345678',
      dob: studentForm.dob || '2005-01-01',
      address: studentForm.address || 'Phnom Penh',
      major: 'Computer Science',
      status: 'Enrolled',
    };
    setStudents([newStu, ...students]);
    playSuccess();
    showToast(`✅ Student '${newStu.name}' successfully admitted to Oracle DB.`);
  };

  const handleUpdateStudent = () => {
    playClick();
    if (selectedStudentIdx === null) return;
    const updated = [...students];
    updated[selectedStudentIdx] = {
      ...updated[selectedStudentIdx],
      username: studentForm.username,
      name: studentForm.name,
      email: studentForm.email,
      phone: studentForm.phone,
      dob: studentForm.dob,
      address: studentForm.address,
    };
    setStudents(updated);
    playSuccess();
    showToast(`✅ Student record updated successfully in Oracle DB.`);
  };

  const handleDeleteStudent = () => {
    playClick();
    if (selectedStudentIdx === null) return;
    const target = students[selectedStudentIdx];
    setStudents(students.filter((_, i) => i !== selectedStudentIdx));
    setSelectedStudentIdx(null);
    setStudentForm({ username: '', name: '', email: '', phone: '', dob: '', address: '', password: '' });
    playPop();
    showToast(`🗑️ Student '${target.name}' removed from database.`);
  };

  const handleClearStudentForm = () => {
    playClick();
    setSelectedStudentIdx(null);
    setStudentForm({ username: '', name: '', email: '', phone: '', dob: '', address: '', password: '' });
  };

  // Faculty CRUD Actions
  const handleSelectFaculty = (f, idx) => {
    playClick();
    setSelectedFacultyIdx(idx);
    setFacultyForm({
      username: f.username,
      name: f.name,
      email: f.email,
      phone: f.phone,
      dept: f.dept,
      bio: f.bio,
      password: '',
    });
  };

  const handleAddFaculty = () => {
    playClick();
    if (!facultyForm.username || !facultyForm.name) {
      showToast('⚠️ Please enter Faculty Staff ID and Full Name.');
      return;
    }
    const newFac = {
      id: facultyForm.username,
      username: facultyForm.username,
      name: facultyForm.name,
      email: facultyForm.email || `${facultyForm.username.toLowerCase()}@campus.edu`,
      phone: facultyForm.phone || '012345678',
      dept: facultyForm.dept || 'Computer Science',
      bio: facultyForm.bio || 'Academic instructor & researcher.',
    };
    setFaculty([newFac, ...faculty]);
    playSuccess();
    showToast(`✅ Faculty member '${newFac.name}' added to Academic Roster.`);
  };

  const handleUpdateFaculty = () => {
    playClick();
    if (selectedFacultyIdx === null) return;
    const updated = [...faculty];
    updated[selectedFacultyIdx] = {
      ...updated[selectedFacultyIdx],
      username: facultyForm.username,
      name: facultyForm.name,
      email: facultyForm.email,
      phone: facultyForm.phone,
      dept: facultyForm.dept,
      bio: facultyForm.bio,
    };
    setFaculty(updated);
    playSuccess();
    showToast(`✅ Faculty staff profile updated.`);
  };

  const handleDeleteFaculty = () => {
    playClick();
    if (selectedFacultyIdx === null) return;
    const target = faculty[selectedFacultyIdx];
    setFaculty(faculty.filter((_, i) => i !== selectedFacultyIdx));
    setSelectedFacultyIdx(null);
    setFacultyForm({ username: '', name: '', email: '', phone: '', dept: '', bio: '', password: '' });
    playPop();
    showToast(`🗑️ Faculty member '${target.name}' removed.`);
  };

  const handleClearFacultyForm = () => {
    playClick();
    setSelectedFacultyIdx(null);
    setFacultyForm({ username: '', name: '', email: '', phone: '', dept: '', bio: '', password: '' });
  };

  // ClosedXML Multi-Tab Excel Export Generator
  const handleExportClosedXML = () => {
    playClick();
    setExporting(true);
    setTimeout(() => {
      let csvContent = '';
      csvContent += '========================================================================\r\n';
      csvContent += '  CAMPUSCORE LMS ACADEMIC MANAGEMENT SYSTEM v2.0 - AUDIT REPORT\r\n';
      csvContent += '  Generated by: ClosedXML Automated Multi-Tab Reporting Engine\r\n';
      csvContent += `  Timestamp: ${new Date().toISOString()} | Oracle DB: localhost:1521/free (12ms)\r\n`;
      csvContent += '========================================================================\r\n\r\n';

      csvContent += '[TAB 1: ENROLLED STUDENTS ROSTER]\r\n';
      csvContent += 'Username/StudentID,FullName,EmailAddress,ContactPhone,DateOfBirth,ResidentialAddress,Major,Status\r\n';
      students.forEach((s) => {
        csvContent += `"${s.username}","${s.name}","${s.email}","${s.phone}","${s.dob}","${s.address}","${s.major}","${s.status}"\r\n`;
      });
      csvContent += '\r\n';

      csvContent += '[TAB 2: ACADEMIC FACULTY DIRECTORY]\r\n';
      csvContent += 'StaffID,FullName,EmailAddress,ContactPhone,Department,BioCredentials\r\n';
      faculty.forEach((f) => {
        csvContent += `"${f.username}","${f.name}","${f.email}","${f.phone}","${f.dept}","${f.bio}"\r\n`;
      });
      csvContent += '\r\n';

      csvContent += '[TAB 3: COURSE CATALOG & ENROLLMENTS]\r\n';
      csvContent += 'CourseCode,CourseTitle,Instructor,Department,Level,EnrolledStudents,Rating\r\n';
      courses.forEach((c) => {
        csvContent += `"${c.code}","${c.title}","${c.instructor}","${c.dept}","${c.level}",${c.students},${c.rating}\r\n`;
      });
      csvContent += '\r\n';

      csvContent += '[TAB 4: ORACLE DATABASE HEALTH & SESSION TELEMETRY]\r\n';
      csvContent += 'DatabaseEngine,Host,Port,Service,SessionStatus,RoundTripLatency,ActivePoolConnections\r\n';
      csvContent += '"Oracle Database 21c Enterprise","localhost",1521,"free","ACTIVE","12ms",16\r\n';

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'ClosedXML_CampusCore_Audit_Report_2026.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExporting(false);
      playSuccess();
      showToast('📥 ClosedXML Academic Audit Report downloaded successfully!');
    }, 1000);
  };

  // 1-Click Quick Demo Login handler
  const handleQuickLogin = (roleType) => {
    playClick();
    if (roleType === 'Admin') {
      setUserRole('ADMIN');
      setUserName('System Administrator');
      setLoginUsername('Admin');
    } else if (roleType === 'Faculty') {
      setUserRole('INSTRUCTOR');
      setUserName('Prof. Sok Makara');
      setLoginUsername('Makara');
    } else {
      setUserRole('STUDENT');
      setUserName('KIMHONG (BoySmos)');
      setLoginUsername('BoySmos');
    }
    setShowLoginModal(false);
    playSuccess();
    showToast(`🔐 Logged in as ${roleType} (${roleType === 'Admin' ? 'System Administrator' : roleType === 'Faculty' ? 'Prof. Sok Makara' : 'KIMHONG'})`);
  };

  return (
    <div className="campuscore-app-wrapper">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="campuscore-toast-alert"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Application Bar */}
      <div className="campuscore-topbar">
        <div className="topbar-left">
          <div className="campuscore-logo-mark">
            <span className="logo-icon">🎓</span>
            <div className="logo-text-group">
              <span className="logo-title">CampusCore</span>
              <span className="logo-subtitle">Academic Management System</span>
            </div>
          </div>
          <div className="topbar-page-label">
            <span className="page-heading-tag">{activeTab.toUpperCase()}</span>
          </div>
        </div>

        <div className="topbar-center">
          <div className="topbar-time-pill">
            <HiClock className="time-icon" />
            <span>22:04:27 | Sun, 16 Aug 2026</span>
          </div>
          <div className="topbar-search-box">
            <HiSearch className="search-icon" />
            <input
              type="text"
              placeholder="🔍 search records.."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="topbar-search-input"
            />
          </div>
        </div>

        <div className="topbar-right">
          <div className="topbar-bell-btn" title="System Notifications">
            <span className="bell-badge">3</span>
            🔔
          </div>
          <div className="user-profile-pill">
            <div className="user-avatar-circle">
              {userRole === 'ADMIN' ? 'S' : userRole === 'INSTRUCTOR' ? 'M' : 'K'}
            </div>
            <div className="user-details-col">
              <span className="user-role-badge">{userRole}</span>
              <span className="user-name-text">{userName}</span>
            </div>
          </div>
          <button
            className="topbar-sign-btn"
            onClick={() => {
              playClick();
              setShowLoginModal(true);
            }}
            title="Switch User / 1-Click Role Login"
          >
            Switch Role
          </button>
        </div>
      </div>

      {/* Main Layout: Left Sidebar + Right Content Area */}
      <div className="campuscore-main-layout">
        {/* Sidebar Navigation */}
        <aside className="campuscore-sidebar">
          <div className="sidebar-group-title">NAVIGATION</div>
          <nav className="sidebar-menu">
            <button
              className={`sidebar-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('dashboard');
              }}
            >
              <span className="nav-icon">📊</span>
              <span className="nav-label">Dashboard</span>
            </button>

            <button
              className={`sidebar-nav-item ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('students');
              }}
            >
              <span className="nav-icon">👥</span>
              <span className="nav-label">Students</span>
              <span className="nav-count-badge">{students.length}</span>
            </button>

            <button
              className={`sidebar-nav-item ${activeTab === 'instructors' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('instructors');
              }}
            >
              <span className="nav-icon">👨‍🏫</span>
              <span className="nav-label">Instructors</span>
              <span className="nav-count-badge">{faculty.length}</span>
            </button>

            <button
              className={`sidebar-nav-item ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('courses');
              }}
            >
              <span className="nav-icon">📖</span>
              <span className="nav-label">Courses</span>
              <span className="nav-count-badge">{courses.length}</span>
            </button>

            <button
              className={`sidebar-nav-item ${activeTab === 'materials' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('materials');
              }}
            >
              <span className="nav-icon">📄</span>
              <span className="nav-label">Materials</span>
            </button>

            <button
              className={`sidebar-nav-item ${activeTab === 'enrollments' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('enrollments');
              }}
            >
              <span className="nav-icon">📝</span>
              <span className="nav-label">Enrollments</span>
              <span className="nav-count-badge">{enrollments.length}</span>
            </button>

            <button
              className={`sidebar-nav-item ${activeTab === 'reports' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveTab('reports');
              }}
            >
              <span className="nav-icon">📊</span>
              <span className="nav-label">Reports (ClosedXML)</span>
            </button>
          </nav>

          <div className="sidebar-footer-brand">
            <span>CampusCore Academic LMS v2.0</span>
            <div className="oracle-mini-indicator">
              <span className="oracle-dot pulse"></span>
              <span>Oracle 21c Live</span>
            </div>
          </div>
        </aside>

        {/* Dynamic Content Viewport */}
        <main className="campuscore-viewport">
          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <div className="campuscore-dashboard-view">
              {/* Welcome Header Banner */}
              <div className="dashboard-welcome-banner">
                <div className="welcome-text-col">
                  <h2>Good Evening, {userName} 🎓</h2>
                  <p>CampusCore Academic Management System · Term 2025-2026</p>
                </div>
                <div className="welcome-quick-role">
                  <span className="badge-oracle-active">Oracle DB Connected · 12ms</span>
                </div>
              </div>

              {/* Top 4 KPI Metric Cards */}
              <div className="dashboard-kpi-grid">
                <div
                  className="kpi-card kpi-students"
                  onClick={() => {
                    playClick();
                    setActiveTab('students');
                  }}
                >
                  <div className="kpi-icon-wrap">🎓</div>
                  <div className="kpi-info">
                    <span className="kpi-number">{students.length}</span>
                    <span className="kpi-title">Students</span>
                    <span className="kpi-subtext">registered learners</span>
                  </div>
                </div>

                <div
                  className="kpi-card kpi-faculty"
                  onClick={() => {
                    playClick();
                    setActiveTab('instructors');
                  }}
                >
                  <div className="kpi-icon-wrap">👨‍🏫</div>
                  <div className="kpi-info">
                    <span className="kpi-number">{faculty.length}</span>
                    <span className="kpi-title">Faculty</span>
                    <span className="kpi-subtext">active faculty members</span>
                  </div>
                </div>

                <div
                  className="kpi-card kpi-courses"
                  onClick={() => {
                    playClick();
                    setActiveTab('courses');
                  }}
                >
                  <div className="kpi-icon-wrap">📖</div>
                  <div className="kpi-info">
                    <span className="kpi-number">{courses.length}</span>
                    <span className="kpi-title">Courses</span>
                    <span className="kpi-subtext">academic course catalog</span>
                  </div>
                </div>

                <div
                  className="kpi-card kpi-enrollments"
                  onClick={() => {
                    playClick();
                    setActiveTab('enrollments');
                  }}
                >
                  <div className="kpi-icon-wrap">📝</div>
                  <div className="kpi-info">
                    <span className="kpi-number">{enrollments.length}</span>
                    <span className="kpi-title">Enrollments</span>
                    <span className="kpi-subtext">2 active enrolled</span>
                  </div>
                </div>
              </div>

              {/* Academic Quick Actions */}
              <div className="quick-actions-bar">
                <span className="quick-action-label">⚡ Academic Quick Actions</span>
                <div className="quick-action-buttons">
                  <button
                    className="quick-btn btn-admit"
                    onClick={() => {
                      playClick();
                      setActiveTab('students');
                    }}
                  >
                    + Admit Student
                  </button>
                  <button
                    className="quick-btn btn-add-faculty"
                    onClick={() => {
                      playClick();
                      setActiveTab('instructors');
                    }}
                  >
                    + Add Faculty
                  </button>
                  <button
                    className="quick-btn btn-new-course"
                    onClick={() => {
                      playClick();
                      setActiveTab('courses');
                    }}
                  >
                    + New Course
                  </button>
                  <button
                    className="quick-btn btn-reports"
                    onClick={() => {
                      playClick();
                      setActiveTab('reports');
                    }}
                  >
                    📊 Academic Reports
                  </button>
                </div>
              </div>

              {/* Platform Analytics & Charts Row */}
              <div className="dashboard-charts-row">
                <div className="chart-card trends-chart-card">
                  <div className="chart-header">
                    <h4>Platform Analytics · Monthly Enrollment Trends</h4>
                    <div className="chart-legend">
                      <span className="legend-item"><span className="legend-dot enrolled"></span> Enrolled</span>
                      <span className="legend-item"><span className="legend-dot completed"></span> Completed</span>
                    </div>
                  </div>
                  <div className="chart-canvas-sim">
                    <svg viewBox="0 0 500 160" className="trend-svg">
                      <defs>
                        <linearGradient id="enrollGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 10,130 Q 100,115 180,90 T 360,50 T 490,25 L 490,150 L 10,150 Z"
                        fill="url(#enrollGrad)"
                      />
                      <path
                        d="M 10,130 Q 100,115 180,90 T 360,50 T 490,25"
                        fill="none"
                        stroke="#3B82F6"
                        strokeWidth="3"
                      />
                      <path
                        d="M 10,145 Q 100,135 180,110 T 360,80 T 490,55"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2.5"
                        strokeDasharray="4 4"
                      />
                      <circle cx="180" cy="90" r="4" fill="#3B82F6" />
                      <circle cx="360" cy="50" r="4" fill="#3B82F6" />
                      <circle cx="490" cy="25" r="5" fill="#00F0FF" />
                    </svg>
                    <div className="chart-x-axis">
                      <span>Jan</span>
                      <span>Feb</span>
                      <span>Mar</span>
                      <span>Apr</span>
                      <span>May</span>
                      <span>Jun</span>
                    </div>
                  </div>
                </div>

                <div className="chart-card category-donut-card">
                  <div className="chart-header">
                    <h4>Course Categories</h4>
                  </div>
                  <div className="donut-body">
                    <div className="donut-svg-wrap">
                      <svg viewBox="0 0 120 120" className="donut-svg">
                        <circle cx="60" cy="60" r="45" stroke="#3B82F6" strokeWidth="18" fill="none" strokeDasharray="113 283" strokeDashoffset="0" />
                        <circle cx="60" cy="60" r="45" stroke="#10B981" strokeWidth="18" fill="none" strokeDasharray="70 283" strokeDashoffset="-113" />
                        <circle cx="60" cy="60" r="45" stroke="#F59E0B" strokeWidth="18" fill="none" strokeDasharray="56 283" strokeDashoffset="-183" />
                        <circle cx="60" cy="60" r="45" stroke="#8B5CF6" strokeWidth="18" fill="none" strokeDasharray="44 283" strokeDashoffset="-239" />
                      </svg>
                      <div className="donut-center-text">
                        <strong>5</strong>
                        <small>Courses</small>
                      </div>
                    </div>
                    <div className="donut-legend-col">
                      <div className="donut-legend-row"><span className="dot dot-cs"></span> Computer Science (40%)</div>
                      <div className="donut-legend-row"><span className="dot dot-biz"></span> Business (25%)</div>
                      <div className="donut-legend-row"><span className="dot dot-eng"></span> Engineering (20%)</div>
                      <div className="donut-legend-row"><span className="dot dot-des"></span> Design (15%)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Oracle Database System Health Bar */}
              <div className="oracle-health-bar">
                <div className="health-status-col">
                  <span className="health-beacon"></span>
                  <strong>Oracle DB Connected · 12ms</strong>
                  <span className="host-info">Host: localhost:1521/free | Session: ACTIVE | Last Sync: 22:04:19</span>
                </div>
                <div className="health-counts-col">
                  <span>Students: <strong>{students.length}</strong></span>
                  <span>Teachers: <strong>{faculty.length}</strong></span>
                  <span>Courses: <strong>{courses.length}</strong></span>
                  <span>Enrollments: <strong>{enrollments.length}</strong></span>
                </div>
              </div>

              {/* Enrollment Breakdown Progress Bars */}
              <div className="enrollment-breakdown-row">
                <div className="breakdown-card enrolled">
                  <div className="breakdown-info">
                    <strong>2 Enrolled</strong>
                    <span>33%</span>
                  </div>
                  <div className="breakdown-bar"><div className="bar-fill" style={{ width: '33%', background: '#10B981' }}></div></div>
                </div>

                <div className="breakdown-card completed">
                  <div className="breakdown-info">
                    <strong>3 Completed</strong>
                    <span>50%</span>
                  </div>
                  <div className="breakdown-bar"><div className="bar-fill" style={{ width: '50%', background: '#3B82F6' }}></div></div>
                </div>

                <div className="breakdown-card dropped">
                  <div className="breakdown-info">
                    <strong>1 Dropped</strong>
                    <span>16%</span>
                  </div>
                  <div className="breakdown-bar"><div className="bar-fill" style={{ width: '16%', background: '#EF4444' }}></div></div>
                </div>
              </div>

              {/* Activity Timeline & Top Performing Courses */}
              <div className="dashboard-bottom-grid">
                <div className="panel-card activity-timeline-panel">
                  <h4>⏱️ Recent Activity Timeline</h4>
                  <ul className="timeline-list">
                    <li className="timeline-item">
                      <span className="tl-icon">🎓</span>
                      <div className="tl-content">
                        <strong>YSmos</strong> enrolled in <em>'Oracle SQL Fundamentals'</em>
                        <span className="tl-time">2 mins ago</span>
                      </div>
                    </li>
                    <li className="timeline-item">
                      <span className="tl-icon">📄</span>
                      <div className="tl-content">
                        <strong>akara</strong> uploaded new material <em>'Lecture_03.pdf'</em>
                        <span className="tl-time">15 mins ago</span>
                      </div>
                    </li>
                    <li className="timeline-item">
                      <span className="tl-icon">👤</span>
                      <div className="tl-content">
                        New student <strong>'Sophea'</strong> registered an account
                        <span className="tl-time">1 hour ago</span>
                      </div>
                    </li>
                    <li className="timeline-item">
                      <span className="tl-icon">✏️</span>
                      <div className="tl-content">
                        <strong>sara</strong> completed course <em>'C# Advanced Principles'</em>
                        <span className="tl-time">3 hours ago</span>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="panel-card top-courses-panel">
                  <h4>⭐ Top Performing Courses</h4>
                  <div className="top-courses-list">
                    <div className="top-course-item">
                      <div className="tc-header">
                        <span className="tc-title">Oracle Database 21c Masterclass</span>
                        <span className="tc-stars">★★★★½</span>
                      </div>
                      <div className="tc-sub">Prof. Makara • 49 Students</div>
                      <div className="tc-progress-bar"><div className="tc-fill" style={{ width: '85%', background: '#3B82F6' }}></div></div>
                    </div>

                    <div className="top-course-item">
                      <div className="tc-header">
                        <span className="tc-title">C# .NET 6 Desktop Engineering</span>
                        <span className="tc-stars">★★★★½</span>
                      </div>
                      <div className="tc-sub">Dr. Vanna • 36 Students</div>
                      <div className="tc-progress-bar"><div className="tc-fill" style={{ width: '72%', background: '#10B981' }}></div></div>
                    </div>

                    <div className="top-course-item">
                      <div className="tc-header">
                        <span className="tc-title">Modern Web App Architecture</span>
                        <span className="tc-stars">★★★★½</span>
                      </div>
                      <div className="tc-sub">Prof. Dara • 29 Students</div>
                      <div className="tc-progress-bar"><div className="tc-fill" style={{ width: '60%', background: '#8B5CF6' }}></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STUDENTS VIEW (Admission Form + Roster Directory) */}
          {activeTab === 'students' && (
            <div className="campuscore-crud-layout">
              {/* Left Panel: Student Admission Form */}
              <div className="campuscore-form-panel">
                <div className="form-panel-header">
                  <span className="panel-title-icon">🎓</span>
                  <h3>Student Admission Profile</h3>
                </div>

                <div className="form-fields-scroll">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ah Leak"
                      value={studentForm.name}
                      onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="leak@gmail.com"
                      value={studentForm.email}
                      onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Phone</label>
                    <input
                      type="text"
                      placeholder="0118287232"
                      value={studentForm.phone}
                      onChange={(e) => setStudentForm({ ...studentForm, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      value={studentForm.dob}
                      onChange={(e) => setStudentForm({ ...studentForm, dob: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Residential Address</label>
                    <input
                      type="text"
                      placeholder="KomPong Thom"
                      value={studentForm.address}
                      onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Username / Student ID</label>
                    <input
                      type="text"
                      placeholder="Ah Leak"
                      value={studentForm.username}
                      onChange={(e) => setStudentForm({ ...studentForm, username: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>New Password (optional)</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={studentForm.password}
                      onChange={(e) => setStudentForm({ ...studentForm, password: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-actions-row">
                  <button className="btn-crud btn-add" onClick={handleAdmitStudent}>
                    + Admit
                  </button>
                  <button className="btn-crud btn-update" onClick={handleUpdateStudent}>
                    Update
                  </button>
                  <button className="btn-crud btn-delete" onClick={handleDeleteStudent}>
                    ✕ Delete
                  </button>
                  <button className="btn-crud btn-clear" onClick={handleClearStudentForm}>
                    Clear
                  </button>
                </div>
              </div>

              {/* Right Panel: Student Roster & Directory Table */}
              <div className="campuscore-roster-panel">
                <div className="roster-header-bar blue-theme">
                  <div className="roster-heading">
                    <span className="icon">📋</span>
                    <div>
                      <h4>Student Roster & Directory</h4>
                      <small>Enrolled campus learners · Live DB · Sun, 16 Aug 2026</small>
                    </div>
                  </div>
                  <span className="roster-count-badge">{filteredStudents.length} students</span>
                </div>

                <div className="roster-toolbar">
                  <div className="roster-search">
                    <HiSearch />
                    <input
                      type="text"
                      placeholder="Search student records..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button
                    className="btn-toolbar-refresh"
                    onClick={() => {
                      playClick();
                      showToast('🔄 Synchronized student records with Oracle 21c Database.');
                    }}
                  >
                    🔄 Refresh
                  </button>
                </div>

                <div className="roster-table-container">
                  <table className="campuscore-table">
                    <thead>
                      <tr>
                        <th>Username / Student ID</th>
                        <th>Full Name</th>
                        <th>Email Address</th>
                        <th>Phone</th>
                        <th>Date of Birth</th>
                        <th>Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((s, idx) => (
                        <tr
                          key={s.id}
                          className={selectedStudentIdx === idx ? 'row-selected' : ''}
                          onClick={() => handleSelectStudent(s, idx)}
                        >
                          <td>
                            <strong className="text-cyan">{s.username}</strong>
                          </td>
                          <td>{s.name}</td>
                          <td>{s.email}</td>
                          <td>{s.phone}</td>
                          <td>{s.dob}</td>
                          <td>{s.address}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: INSTRUCTORS VIEW (Faculty Form + Roster Directory) */}
          {activeTab === 'instructors' && (
            <div className="campuscore-crud-layout">
              {/* Left Panel: Faculty Staff Profile Form */}
              <div className="campuscore-form-panel">
                <div className="form-panel-header">
                  <span className="panel-title-icon">👨‍🏫</span>
                  <h3>Faculty Staff Profile</h3>
                </div>

                <div className="form-fields-scroll">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Keo Punler"
                      value={facultyForm.name}
                      onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="keoPunler@gmail.com"
                      value={facultyForm.email}
                      onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Phone</label>
                    <input
                      type="text"
                      placeholder="018282822"
                      value={facultyForm.phone}
                      onChange={(e) => setFacultyForm({ ...facultyForm, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Department / Specialization</label>
                    <input
                      type="text"
                      placeholder="Python, Data Science, ML"
                      value={facultyForm.dept}
                      onChange={(e) => setFacultyForm({ ...facultyForm, dept: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>Academic Bio / Credentials</label>
                    <textarea
                      rows="3"
                      placeholder="Data scientist with 12 years in AI research."
                      value={facultyForm.bio}
                      onChange={(e) => setFacultyForm({ ...facultyForm, bio: e.target.value })}
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label>Username / Staff ID</label>
                    <input
                      type="text"
                      placeholder="Punler"
                      value={facultyForm.username}
                      onChange={(e) => setFacultyForm({ ...facultyForm, username: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label>New Password (optional)</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={facultyForm.password}
                      onChange={(e) => setFacultyForm({ ...facultyForm, password: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-actions-row">
                  <button className="btn-crud btn-add" onClick={handleAddFaculty}>
                    + Add Faculty
                  </button>
                  <button className="btn-crud btn-update" onClick={handleUpdateFaculty}>
                    Update
                  </button>
                  <button className="btn-crud btn-delete" onClick={handleDeleteFaculty}>
                    ✕ Delete
                  </button>
                  <button className="btn-crud btn-clear" onClick={handleClearFacultyForm}>
                    Clear
                  </button>
                </div>
              </div>

              {/* Right Panel: Faculty Roster & Instructors Table */}
              <div className="campuscore-roster-panel">
                <div className="roster-header-bar green-theme">
                  <div className="roster-heading">
                    <span className="icon">👨‍🏫</span>
                    <div>
                      <h4>Faculty Roster & Instructors</h4>
                      <small>Academic department faculty & teachers · Sun, 16 Aug 2026</small>
                    </div>
                  </div>
                  <span className="roster-count-badge">{filteredFaculty.length} faculty</span>
                </div>

                <div className="roster-toolbar">
                  <div className="roster-search">
                    <HiSearch />
                    <input
                      type="text"
                      placeholder="Search faculty and instructors..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <button
                    className="btn-toolbar-refresh"
                    onClick={() => {
                      playClick();
                      showToast('🔄 Synchronized faculty database with Oracle 21c.');
                    }}
                  >
                    🔄 Refresh
                  </button>
                </div>

                <div className="roster-table-container">
                  <table className="campuscore-table">
                    <thead>
                      <tr>
                        <th>Staff ID / Username</th>
                        <th>Full Name</th>
                        <th>Email Address</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Bio / Credentials</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFaculty.map((f, idx) => (
                        <tr
                          key={f.id}
                          className={selectedFacultyIdx === idx ? 'row-selected' : ''}
                          onClick={() => handleSelectFaculty(f, idx)}
                        >
                          <td>
                            <strong className="text-green">{f.username}</strong>
                          </td>
                          <td>{f.name}</td>
                          <td>{f.email}</td>
                          <td>{f.phone}</td>
                          <td>{f.dept}</td>
                          <td>{f.bio}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COURSES VIEW */}
          {activeTab === 'courses' && (
            <div className="campuscore-courses-view">
              <div className="view-intro-row">
                <div>
                  <h3>Academic Course Catalog (5 Courses)</h3>
                  <p>Curriculum scheduling, instructor assignments, and student capacities.</p>
                </div>
                <button
                  className="quick-btn btn-admit"
                  onClick={() => {
                    playClick();
                    showToast('📘 Course creation modal ready.');
                  }}
                >
                  + Add New Course
                </button>
              </div>

              <div className="courses-grid-cards">
                {courses.map((c) => (
                  <div key={c.code} className="course-card-item">
                    <div className="course-card-top">
                      <span className="course-code-pill">{c.code}</span>
                      <span className="course-dept-pill">{c.dept}</span>
                    </div>
                    <h4 className="course-card-title">{c.title}</h4>
                    <div className="course-card-meta">
                      <span>👨‍🏫 {c.instructor}</span>
                      <span>⏱️ {c.schedule}</span>
                    </div>
                    <div className="course-card-footer">
                      <span className="students-enrolled-count">👥 {c.students} Enrolled</span>
                      <span className="course-rating-badge">★ {c.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: MATERIALS VIEW */}
          {activeTab === 'materials' && (
            <div className="campuscore-materials-view">
              <div className="view-intro-row">
                <div>
                  <h3>Course Materials & Lecture Notes</h3>
                  <p>Centralized repository for lecture slides, homework assignments, and PDF syllabi.</p>
                </div>
                <button
                  className="quick-btn btn-add-faculty"
                  onClick={() => {
                    playClick();
                    showToast('📄 Select lecture PDF to upload to Oracle Blob storage.');
                  }}
                >
                  + Upload Material
                </button>
              </div>

              <div className="materials-list-container">
                {materials.map((m) => (
                  <div key={m.id} className="material-row-item">
                    <div className="material-icon">📄</div>
                    <div className="material-info-col">
                      <strong className="material-filename">{m.title}</strong>
                      <span className="material-course-tag">{m.course} • Uploaded by {m.author}</span>
                    </div>
                    <div className="material-meta-col">
                      <span className="material-size">{m.size}</span>
                      <span className="material-date">{m.date}</span>
                    </div>
                    <button
                      className="btn-download-file"
                      onClick={() => {
                        playClick();
                        playSuccess();
                        showToast(`⬇️ Downloaded '${m.title}' (${m.size})`);
                      }}
                    >
                      <HiDownload />
                      <span>Download</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: ENROLLMENTS VIEW */}
          {activeTab === 'enrollments' && (
            <div className="campuscore-enrollments-view">
              <div className="view-intro-row">
                <div>
                  <h3>Student Course Enrollments (6 Records)</h3>
                  <p>Real-time enrollment tracking, academic standing, and final grade audit.</p>
                </div>
              </div>

              <div className="roster-table-container">
                <table className="campuscore-table">
                  <thead>
                    <tr>
                      <th>Enrollment ID</th>
                      <th>Student</th>
                      <th>Enrolled Course</th>
                      <th>Academic Term</th>
                      <th>Grade</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((e) => (
                      <tr key={e.id}>
                        <td><span className="id-code-badge">{e.id}</span></td>
                        <td><strong className="text-cyan">{e.student}</strong></td>
                        <td>{e.course}</td>
                        <td>{e.term}</td>
                        <td><span className="grade-badge">{e.grade}</span></td>
                        <td>
                          <span className={`status-pill ${e.status.toLowerCase()}`}>
                            ● {e.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 7: REPORTS & CLOSEDXML VIEW */}
          {activeTab === 'reports' && (
            <div className="campuscore-reports-view">
              <div className="reports-hero-card">
                <div className="reports-hero-text">
                  <div className="closedxml-tag">ClosedXML Engine v0.102</div>
                  <h3>Automated Multi-Tab Excel Academic Audit Generator</h3>
                  <p>
                    Generates formatted spreadsheets with dedicated tabs for Student Roster, Faculty Roster,
                    Course Catalogs, and Oracle Database Session Telemetry for institutional compliance.
                  </p>
                </div>
                <button
                  className="btn-generate-excel"
                  onClick={handleExportClosedXML}
                  disabled={exporting}
                >
                  <HiDownload />
                  <span>{exporting ? 'Generating ClosedXML Spreadsheets...' : 'Export Excel Audit Report (.xlsx / .csv)'}</span>
                </button>
              </div>

              <div className="excel-tabs-preview-grid">
                <div className="preview-sheet-card">
                  <div className="sheet-tab-header">📑 Sheet 1: Students Roster</div>
                  <div className="sheet-preview-body">
                    <p>Includes {students.length} learners with full names, contact phones, DOB, addresses, and academic statuses.</p>
                  </div>
                </div>

                <div className="preview-sheet-card">
                  <div className="sheet-tab-header">📑 Sheet 2: Faculty Roster</div>
                  <div className="sheet-preview-body">
                    <p>Includes {faculty.length} faculty instructors, department specializations, email credentials, and bios.</p>
                  </div>
                </div>

                <div className="preview-sheet-card">
                  <div className="sheet-tab-header">📑 Sheet 3: Course Analytics</div>
                  <div className="sheet-preview-body">
                    <p>Includes {courses.length} courses, enrollment capacities, star ratings, and faculty assignments.</p>
                  </div>
                </div>

                <div className="preview-sheet-card">
                  <div className="sheet-tab-header">📑 Sheet 4: Oracle DB Telemetry</div>
                  <div className="sheet-preview-body">
                    <p>Includes server connection status (localhost:1521/free), roundtrip query latency (12ms), and session hashes.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 1-Click Multi-Role Sign In / Switch Role Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <motion.div
            className="campuscore-login-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLoginModal(false)}
          >
            <motion.div
              className="campuscore-login-card"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Brand Panel */}
              <div className="login-brand-side">
                <div className="brand-header">
                  <div className="brand-logo-cap">🎓</div>
                  <h2>CampusCore LMS</h2>
                  <p>Empowering next-generation campus learning.</p>
                </div>

                <div className="brand-center-graphic">
                  <div className="grad-hat-orb">🎓</div>
                </div>

                <div className="brand-stats-row">
                  <div className="stat-col">
                    <strong>100+</strong>
                    <span>Students</span>
                  </div>
                  <div className="stat-col">
                    <strong>24+</strong>
                    <span>Courses</span>
                  </div>
                  <div className="stat-col">
                    <strong>15+</strong>
                    <span>Faculty</span>
                  </div>
                </div>

                <div className="brand-copyright-tag">
                  © 2026 CampusCore Academic Management · v2.0
                </div>
              </div>

              {/* Right Form Panel */}
              <div className="login-form-side">
                <div className="login-form-header">
                  <div className="login-avatar-badge">🎓</div>
                  <h3>School Portal Sign In</h3>
                  <p>Sign in with your student, faculty, or administrator ID</p>
                </div>

                <div className="login-input-group">
                  <label>Username / Student ID</label>
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    className="portal-input"
                  />
                </div>

                <div className="login-input-group">
                  <label>Password</label>
                  <div className="password-input-wrapper">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="portal-input"
                    />
                    <button
                      type="button"
                      className="password-eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                  </div>
                </div>

                <button
                  className="btn-portal-submit"
                  onClick={() => {
                    playSuccess();
                    setShowLoginModal(false);
                    showToast(`Signed in as ${loginUsername}!`);
                  }}
                >
                  Sign In to Portal →
                </button>

                {/* 1-Click Quick Demo Login Section */}
                <div className="quick-login-section">
                  <div className="quick-login-title">
                    <span>⚡ 1-Click Quick Demo Login</span>
                  </div>
                  <div className="quick-role-buttons">
                    <button
                      className="role-demo-btn btn-admin-role"
                      onClick={() => handleQuickLogin('Admin')}
                    >
                      🔑 Admin
                    </button>
                    <button
                      className="role-demo-btn btn-student-role"
                      onClick={() => handleQuickLogin('Student')}
                    >
                      🎓 Student
                    </button>
                    <button
                      className="role-demo-btn btn-faculty-role"
                      onClick={() => handleQuickLogin('Faculty')}
                    >
                      👨‍🏫 Faculty
                    </button>
                  </div>
                  <small className="quick-hint">Click any role to auto-fill credentials instantly.</small>
                </div>
              </div>

              <button
                className="modal-close-corner"
                onClick={() => setShowLoginModal(false)}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   2. STARBUCKS COFFEE MANAGEMENT POS & ENTERPRISE SIMULATOR
   ───────────────────────────────────────────────────────────── */
const StarbucksPOSDemo = () => {
  const [activeModule, setActiveModule] = useState('pos'); // pos | dashboard | products | invoice | login
  const [userRole, setUserRole] = useState('Admin'); // Admin | Cashier
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([
    { id: 4, name: 'Latte', category: 'Hot Coffee', size: 'Medium', price: 4.50, sizePrice: 1.00, qty: 1 },
    { id: 1, name: 'Espresso', category: 'Hot Coffee', size: 'Large', price: 2.50, sizePrice: 2.00, qty: 1 },
  ]);
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [paymentMethod, setPaymentMethod] = useState('Cash'); // Cash | Card
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [showThermalReceipt, setShowThermalReceipt] = useState(false);
  const { playClick, playSuccess, playHover } = useSound();

  // Full Starbucks Product Roster from screenshots
  const products = [
    { id: 1, name: 'Espresso', category: 'Hot Coffee', price: 2.50, status: 'Active', stock: 'Available', emoji: '☕' },
    { id: 2, name: 'Americano', category: 'Hot Coffee', price: 3.00, status: 'Active', stock: 'Available', emoji: '☕' },
    { id: 3, name: 'Cappuccino', category: 'Hot Coffee', price: 4.00, status: 'Active', stock: 'Available', emoji: '☕' },
    { id: 4, name: 'Latte', category: 'Hot Coffee', price: 4.50, status: 'Active', stock: 'Available', emoji: '☕' },
    { id: 5, name: 'Mocha', category: 'Hot Coffee', price: 5.00, status: 'Active', stock: 'Available', emoji: '☕' },
    { id: 6, name: 'Cold Brew Classic', category: 'Cold Brew', price: 4.50, status: 'Active', stock: 'Available', emoji: '🧊' },
    { id: 7, name: 'Nitro Cold Brew', category: 'Cold Brew', price: 5.50, status: 'Active', stock: 'Available', emoji: '🧊' },
    { id: 8, name: 'Iced Americano', category: 'Cold Brew', price: 3.50, status: 'Active', stock: 'Available', emoji: '🧊' },
    { id: 9, name: 'Caramel Frappuccino', category: 'Frappuccino', price: 5.50, status: 'Active', stock: 'Available', emoji: '🥤' },
    { id: 10, name: 'Mocha Frappuccino', category: 'Frappuccino', price: 5.50, status: 'Active', stock: 'Available', emoji: '🥤' },
    { id: 11, name: 'Vanilla Frappuccino', category: 'Frappuccino', price: 5.00, status: 'Active', stock: 'Available', emoji: '🥤' },
    { id: 12, name: 'Green Tea Latte', category: 'Tea', price: 4.00, status: 'Active', stock: 'Available', emoji: '🍵' },
    { id: 13, name: 'Chai Latte', category: 'Tea', price: 4.50, status: 'Active', stock: 'Available', emoji: '🍵' },
    { id: 14, name: 'Iced Matcha', category: 'Tea', price: 4.50, status: 'Active', stock: 'Available', emoji: '🍵' },
    { id: 15, name: 'Butter Croissant', category: 'Pastries', price: 3.00, status: 'Active', stock: 'Available', emoji: '🥐' },
    { id: 16, name: 'Blueberry Muffin', category: 'Pastries', price: 2.50, status: 'Active', stock: 'Available', emoji: '🧁' },
    { id: 17, name: 'Chocolate Brownie', category: 'Pastries', price: 3.50, status: 'Active', stock: 'Available', emoji: '🍫' },
    { id: 18, name: 'Strawberry Smoothie', category: 'Smoothies', price: 5.00, status: 'Active', stock: 'Available', emoji: '🍓' },
    { id: 19, name: 'Mango Smoothie', category: 'Smoothies', price: 5.00, status: 'Active', stock: 'Available', emoji: '🥭' },
  ];

  const categories = ['All Items', 'Hot Coffee', 'Cold Brew', 'Frappuccino', 'Tea', 'Pastries', 'Smoothies'];

  const filteredProducts = products.filter((p) => {
    const matchesCat = activeCategory === 'All Items' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const sizeOptions = [
    { name: 'Small', addPrice: 0.00, badge: 'S' },
    { name: 'Medium', addPrice: 1.00, badge: 'M' },
    { name: 'Large', addPrice: 2.00, badge: 'L' },
  ];

  const addToCart = (product) => {
    playClick();
    const sizeObj = sizeOptions.find((s) => s.name === selectedSize) || sizeOptions[1];
    const unitPrice = product.price + sizeObj.addPrice;
    
    setCart((prev) => {
      const existingIdx = prev.findIndex((x) => x.id === product.id && x.size === selectedSize);
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = { ...copy[existingIdx], qty: copy[existingIdx].qty + 1 };
        return copy;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          size: selectedSize,
          price: product.price,
          sizePrice: sizeObj.addPrice,
          unitTotal: unitPrice,
          qty: 1,
        },
      ];
    });
  };

  const updateCartQty = (idx, delta) => {
    playClick();
    setCart((prev) => {
      const copy = [...prev];
      const newQty = copy[idx].qty + delta;
      if (newQty <= 0) {
        return copy.filter((_, i) => i !== idx);
      }
      copy[idx] = { ...copy[idx], qty: newQty };
      return copy;
    });
  };

  const removeCartItem = (idx) => {
    playClick();
    setCart((prev) => prev.filter((_, i) => i !== idx));
  };

  // Calculations: Tax is 8% as shown in POS screenshot ($10.00 -> $0.80 tax -> $10.80)
  const cartSubtotal = cart.reduce((sum, item) => {
    const unit = item.price + (item.sizePrice || 0);
    return sum + unit * item.qty;
  }, 0);
  const cartDiscount = 0.00;
  const cartTax = cartSubtotal * 0.08;
  const cartTotal = cartSubtotal - cartDiscount + cartTax;

  const handleChargeOrder = () => {
    playSuccess();
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setShowThermalReceipt(true);
    }, 1200);
  };

  return (
    <div className="demo-sim-body starbucks-full-sim">
      {/* Top Application Ribbon / Brand Bar */}
      <div className="sb-app-ribbon">
        <div className="sb-brand-meta">
          <div className="sb-logo-circle">
            <span className="sb-siren-emblem">☕</span>
          </div>
          <div>
            <h3 className="sb-app-title">Starbucks Coffee <span className="sb-gold">COMPANY</span></h3>
            <span className="sb-app-subtitle">Point of Sale & Enterprise Management System</span>
          </div>
        </div>

        {/* Multi-Module Navigation Tabs */}
        <div className="sb-nav-ribbon">
          {[
            { id: 'pos', label: 'POS Terminal', icon: '💻' },
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'products', label: 'Products (19)', icon: '📦' },
            { id: 'invoice', label: 'Sale Details', icon: '🧾' },
            { id: 'login', label: 'Auth & Roles', icon: '🔐' },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`sb-ribbon-btn ${activeModule === tab.id ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveModule(tab.id);
              }}
              onMouseEnter={() => playHover(2400)}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Current Active User Profile */}
        <div className="sb-user-pill">
          <span className="sb-user-avatar">{userRole === 'Admin' ? 'A' : 'C'}</span>
          <div className="sb-user-text">
            <span className="sb-user-name">{userRole}</span>
            <span className="sb-user-email">{userRole === 'Admin' ? 'admin@coffeeshop.com' : 'cashier@coffeeshop.com'}</span>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          1. POS TERMINAL VIEW
          ───────────────────────────────────────────────────────────── */}
      {activeModule === 'pos' && (
        <div className="sb-pos-view-container">
          {/* Main Left POS Order Area */}
          <div className="sb-pos-main-panel">
            {/* Top POS Search & Category Filter Bar */}
            <div className="sb-pos-filter-bar">
              <div className="sb-pos-search-box">
                <HiSearch className="sb-search-icon" />
                <input
                  type="text"
                  placeholder="Search coffee, drinks, pastries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="sb-pos-search-input"
                />
              </div>

              {/* Size Selector Modifier */}
              <div className="sb-size-selector">
                <span className="sb-size-lbl">SIZE:</span>
                {sizeOptions.map((s) => (
                  <button
                    key={s.name}
                    className={`sb-size-btn ${selectedSize === s.name ? 'active' : ''}`}
                    onClick={() => {
                      playClick();
                      setSelectedSize(s.name);
                    }}
                  >
                    {s.name} {s.addPrice > 0 ? `(+$${s.addPrice.toFixed(2)})` : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Pills */}
            <div className="sb-category-pills-row">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`sb-cat-pill ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => {
                    playClick();
                    setActiveCategory(cat);
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Cards Grid */}
            <div className="sb-products-pos-grid">
              {filteredProducts.map((p) => {
                const curSizeObj = sizeOptions.find((s) => s.name === selectedSize) || sizeOptions[1];
                const displayPrice = p.price + curSizeObj.addPrice;
                return (
                  <div
                    key={p.id}
                    className="sb-pos-card"
                    onClick={() => addToCart(p)}
                    onMouseEnter={() => playHover(2500)}
                  >
                    <div className="sb-pos-card-visual">
                      <span className="sb-card-emoji">{p.emoji}</span>
                      <span className="sb-card-cat-badge">{p.category}</span>
                    </div>
                    <div className="sb-pos-card-details">
                      <h4 className="sb-card-name">{p.name}</h4>
                      <div className="sb-card-price-row">
                        <span className="sb-card-price">${displayPrice.toFixed(2)}</span>
                        <span className="sb-card-size-tag">{selectedSize}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Live Order Cart Register */}
          <div className="sb-pos-register-drawer">
            <div className="sb-register-header">
              <div className="sb-reg-title-wrap">
                <span className="sb-reg-icon">🛒</span>
                <span className="sb-reg-title">Order</span>
                <span className="sb-reg-count-badge">{cart.reduce((s, i) => s + i.qty, 0)}</span>
              </div>
              <button
                className="sb-reg-clear-btn"
                onClick={() => setCart([])}
                title="Clear Order"
              >
                Clear
              </button>
            </div>

            {/* Cart Items List */}
            <div className="sb-register-items-scroll">
              {cart.length === 0 ? (
                <div className="sb-empty-cart-view">
                  <span className="sb-empty-mug">☕</span>
                  <p>Register order is empty</p>
                  <span>Click any drink from the catalog to build ticket</span>
                </div>
              ) : (
                cart.map((item, idx) => {
                  const unitPrice = item.price + (item.sizePrice || 0);
                  const lineTotal = unitPrice * item.qty;
                  return (
                    <div key={`${item.id}-${item.size}-${idx}`} className="sb-cart-item-card">
                      <div className="sb-cart-item-left">
                        <span className="sb-cart-item-title">{item.name}</span>
                        <span className="sb-cart-item-variant">
                          {item.size} · ${unitPrice.toFixed(2)} each
                        </span>
                      </div>
                      <div className="sb-cart-item-actions">
                        <div className="sb-qty-counter">
                          <button onClick={() => updateCartQty(idx, -1)}>-</button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateCartQty(idx, 1)}>+</button>
                        </div>
                        <span className="sb-line-total">${lineTotal.toFixed(2)}</span>
                        <button
                          className="sb-remove-item-btn"
                          onClick={() => removeCartItem(idx)}
                          aria-label="Remove item"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bill Summary Calculations (8% Tax) */}
            <div className="sb-register-summary-box">
              <div className="sb-summary-row">
                <span>Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="sb-summary-row">
                <span>Discount</span>
                <span>-${cartDiscount.toFixed(2)}</span>
              </div>
              <div className="sb-summary-row">
                <span>Tax (8%)</span>
                <span>${cartTax.toFixed(2)}</span>
              </div>
              <div className="sb-summary-row sb-grand-total">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>

              {/* Payment Methods */}
              <div className="sb-payment-methods-grid">
                <button
                  className={`sb-pay-btn ${paymentMethod === 'Cash' ? 'active' : ''}`}
                  onClick={() => {
                    playClick();
                    setPaymentMethod('Cash');
                  }}
                >
                  💵 Cash
                </button>
                <button
                  className={`sb-pay-btn ${paymentMethod === 'Card' ? 'active' : ''}`}
                  onClick={() => {
                    playClick();
                    setPaymentMethod('Card');
                  }}
                >
                  💳 Card / QR
                </button>
              </div>

              {/* Charge Button */}
              <button
                className="sb-charge-btn"
                disabled={cart.length === 0 || checkoutSuccess}
                onClick={handleChargeOrder}
              >
                {checkoutSuccess ? '✓ Order Completed!' : `Charge $${cartTotal.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          2. EXECUTIVE DASHBOARD VIEW
          ───────────────────────────────────────────────────────────── */}
      {activeModule === 'dashboard' && (
        <div className="sb-dashboard-view-container">
          {/* Hero Greeting Card */}
          <div className="sb-dash-hero-card">
            <div className="sb-dash-hero-content">
              <h2 className="sb-dash-greeting">Good Afternoon, {userRole}! ☕</h2>
              <p className="sb-dash-date-line">
                Saturday, August 15, 2026 · Here&apos;s your business overview for today
              </p>
            </div>
            <div className="sb-dash-hero-actions">
              <button
                className="sb-hero-gold-btn"
                onClick={() => {
                  playClick();
                  setActiveModule('pos');
                }}
              >
                ☕ Open POS
              </button>
              <button
                className="sb-hero-glass-btn"
                onClick={() => {
                  playClick();
                  setActiveModule('invoice');
                }}
              >
                📊 Reports & Sales
              </button>
            </div>
          </div>

          {/* 4 Metric KPI Cards */}
          <div className="sb-kpi-grid">
            <div className="sb-kpi-card">
              <div className="sb-kpi-icon-box green-icon">💵</div>
              <div className="sb-kpi-meta">
                <span className="sb-kpi-lbl">TODAY&apos;S REVENUE</span>
                <strong className="sb-kpi-val">$0.00</strong>
                <span className="sb-kpi-sub">0 orders today</span>
              </div>
            </div>

            <div className="sb-kpi-card">
              <div className="sb-kpi-icon-box gold-icon">📅</div>
              <div className="sb-kpi-meta">
                <span className="sb-kpi-lbl">MONTHLY REVENUE</span>
                <strong className="sb-kpi-val">$0.00</strong>
                <span className="sb-kpi-sub">0 orders this month</span>
              </div>
            </div>

            <div className="sb-kpi-card">
              <div className="sb-kpi-icon-box emerald-icon">☕</div>
              <div className="sb-kpi-meta">
                <span className="sb-kpi-lbl">ACTIVE PRODUCTS</span>
                <strong className="sb-kpi-val">19</strong>
                <span className="sb-kpi-sub">6 categories</span>
              </div>
            </div>

            <div className="sb-kpi-card">
              <div className="sb-kpi-icon-box blue-icon">👥</div>
              <div className="sb-kpi-meta">
                <span className="sb-kpi-lbl">STAFF MEMBERS</span>
                <strong className="sb-kpi-val">2</strong>
                <span className="sb-kpi-sub">Active accounts</span>
              </div>
            </div>
          </div>

          {/* Analytics & Top Products Split */}
          <div className="sb-dash-analytics-grid">
            {/* 7-Day Revenue Bar Chart */}
            <div className="sb-analytics-card">
              <div className="sb-card-top-row">
                <h4 className="sb-section-title">📊 Revenue — Last 7 Days</h4>
                <span className="sb-sub-tag">Daily breakdown</span>
              </div>
              <div className="sb-barchart-container">
                {[
                  { day: 'Sun', height: '15%', val: '$14.50' },
                  { day: 'Mon', height: '40%', val: '$38.00' },
                  { day: 'Tue', height: '60%', val: '$58.20' },
                  { day: 'Wed', height: '30%', val: '$29.70' },
                  { day: 'Thu', height: '80%', val: '$78.50' },
                  { day: 'Fri', height: '95%', val: '$92.00' },
                  { day: 'Sat', height: '25%', val: '$24.00' },
                ].map((bar) => (
                  <div key={bar.day} className="sb-chart-col">
                    <div className="sb-bar-track">
                      <div className="sb-bar-fill" style={{ height: bar.height }}>
                        <span className="sb-bar-tooltip">{bar.val}</span>
                      </div>
                    </div>
                    <span className="sb-bar-label">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products Leaderboard */}
            <div className="sb-analytics-card">
              <div className="sb-card-top-row">
                <h4 className="sb-section-title">🏆 Top Products</h4>
                <span className="sb-sub-tag">Leaderboard</span>
              </div>
              <div className="sb-top-products-list">
                {[
                  { rank: 1, name: 'Chocolate Brownie', qty: '×2', revenue: '$8.00' },
                  { rank: 2, name: 'Mango Smoothie', qty: '×1', revenue: '$6.00' },
                  { rank: 3, name: 'Iced Matcha', qty: '×1', revenue: '$6.00' },
                  { rank: 4, name: 'Iced Americano', qty: '×1', revenue: '$5.00' },
                  { rank: 5, name: 'Espresso', qty: '×1', revenue: '$4.00' },
                ].map((item) => (
                  <div key={item.rank} className="sb-top-product-item">
                    <span className="sb-rank-badge">{item.rank}</span>
                    <span className="sb-tp-name">{item.name}</span>
                    <span className="sb-tp-qty">{item.qty}</span>
                    <span className="sb-tp-revenue">{item.revenue}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Transactions Table */}
          <div className="sb-recent-transactions-card">
            <div className="sb-card-top-row">
              <h4 className="sb-section-title">🧾 Recent Transactions</h4>
              <button
                className="sb-view-all-link"
                onClick={() => {
                  playClick();
                  setActiveModule('invoice');
                }}
              >
                View Details →
              </button>
            </div>
            <div className="sb-transaction-row">
              <div className="sb-tx-left">
                <span className="sb-tx-doc-icon">📄</span>
                <div>
                  <strong className="sb-tx-id">INV-20260619-0001</strong>
                  <span className="sb-tx-meta">👤 Admin · 1 month ago</span>
                </div>
              </div>
              <div className="sb-tx-right">
                <span className="sb-tx-status-badge">Completed</span>
                <strong className="sb-tx-amount">$29.70</strong>
                <button
                  className="sb-tx-view-btn"
                  onClick={() => {
                    playClick();
                    setActiveModule('invoice');
                  }}
                  title="View Invoice"
                >
                  👁️
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          3. PRODUCTS & INVENTORY VIEW
          ───────────────────────────────────────────────────────────── */}
      {activeModule === 'products' && (
        <div className="sb-products-view-container">
          <div className="sb-products-control-bar">
            <div className="sb-pos-search-box">
              <HiSearch className="sb-search-icon" />
              <input
                type="text"
                placeholder="Search products in database..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="sb-pos-search-input"
              />
            </div>

            <div className="sb-category-dropdown-wrap">
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="sb-category-select"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <button className="sb-btn-filter" onClick={() => playClick()}>
              Filter
            </button>
            <button
              className="sb-btn-reset"
              onClick={() => {
                playClick();
                setActiveCategory('All Items');
                setSearchQuery('');
              }}
            >
              Reset
            </button>
            <button
              className="sb-btn-add-product"
              onClick={() => {
                playClick();
                alert('Add Product dialog: Connects to Oracle / SQL Server backend repository!');
              }}
            >
              + Add Product
            </button>
          </div>

          {/* Product Roster Cards */}
          <div className="sb-inventory-cards-grid">
            {filteredProducts.map((p) => (
              <div key={p.id} className="sb-inv-card">
                <div className="sb-inv-thumb">
                  <span className="sb-inv-emoji">{p.emoji}</span>
                  <span className="sb-inv-cat-pill">{p.category}</span>
                </div>
                <div className="sb-inv-body">
                  <h4 className="sb-inv-name">{p.name}</h4>
                  <span className="sb-inv-price">${p.price.toFixed(2)}</span>
                  <div className="sb-inv-badges-row">
                    <span className="sb-badge-active">● {p.status}</span>
                    <span className="sb-badge-avail">● {p.stock}</span>
                  </div>
                </div>
                <div className="sb-inv-actions">
                  <button className="sb-act-edit" onClick={() => playClick()} title="Edit Product">✏️</button>
                  <button className="sb-act-del" onClick={() => playClick()} title="Delete Product">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          4. SALE DETAILS & INVOICE VIEW (INV-20260619-0001)
          ───────────────────────────────────────────────────────────── */}
      {activeModule === 'invoice' && (
        <div className="sb-invoice-view-container">
          <div className="sb-invoice-card">
            {/* Invoice Top Header */}
            <div className="sb-inv-header-bar">
              <div>
                <h3 className="sb-inv-code">INV-20260619-0001</h3>
                <span className="sb-inv-date">June 19, 2026 — 07:30 AM</span>
              </div>
              <div className="sb-inv-header-actions">
                <button
                  className="sb-inv-print-btn"
                  onClick={() => {
                    playClick();
                    setShowThermalReceipt(true);
                  }}
                >
                  🖨️ Print Receipt
                </button>
                <button
                  className="sb-inv-back-btn"
                  onClick={() => {
                    playClick();
                    setActiveModule('dashboard');
                  }}
                >
                  ← Back
                </button>
              </div>
            </div>

            {/* 3 Customer / Cashier / Payment Information Pills */}
            <div className="sb-inv-entities-grid">
              <div className="sb-inv-entity-box">
                <span className="sb-ent-label">CUSTOMER</span>
                <strong className="sb-ent-val">Walk-in</strong>
              </div>
              <div className="sb-inv-entity-box">
                <span className="sb-ent-label">CASHIER</span>
                <strong className="sb-ent-val">Admin</strong>
                <span className="sb-ent-sub">admin@coffeeshop.com</span>
              </div>
              <div className="sb-inv-entity-box">
                <span className="sb-ent-label">PAYMENT</span>
                <strong className="sb-ent-val">Cash</strong>
                <span className="sb-ent-status-badge">Completed</span>
              </div>
            </div>

            {/* Itemized Line Ledger */}
            <div className="sb-inv-table-wrap">
              <table className="sb-inv-ledger-table">
                <thead>
                  <tr>
                    <th>ITEM</th>
                    <th>SIZE</th>
                    <th>UNIT PRICE</th>
                    <th>QTY</th>
                    <th>SUBTOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { item: 'Espresso', size: 'Medium', price: '$3.50', qty: '×1', subtotal: '$3.50' },
                    { item: 'Iced Matcha', size: 'Medium', price: '$5.50', qty: '×1', subtotal: '$5.50' },
                    { item: 'Iced Americano', size: 'Medium', price: '$4.50', qty: '×1', subtotal: '$4.50' },
                    { item: 'Chocolate Brownie', size: '—', price: '$3.50', qty: '×1', subtotal: '$3.50' },
                    { item: 'Chocolate Brownie', size: 'Medium', price: '$4.50', qty: '×1', subtotal: '$4.50' },
                    { item: 'Mango Smoothie', size: 'Medium', price: '$6.00', qty: '×1', subtotal: '$6.00' },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td><strong>{row.item}</strong></td>
                      <td>{row.size}</td>
                      <td>{row.price}</td>
                      <td>{row.qty}</td>
                      <td><strong>{row.subtotal}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Financial Ledger Breakdown */}
            <div className="sb-inv-totals-box">
              <div className="sb-inv-totals-row">
                <span>Subtotal</span>
                <span>$27.50</span>
              </div>
              <div className="sb-inv-totals-row">
                <span>Discount</span>
                <span>-$0.00</span>
              </div>
              <div className="sb-inv-totals-row">
                <span>Tax (8%)</span>
                <span>$2.20</span>
              </div>
              <div className="sb-inv-totals-row sb-final-total-row">
                <span>Total</span>
                <strong className="sb-final-amount">$29.70</strong>
              </div>
              <div className="sb-inv-totals-row">
                <span>Paid</span>
                <span>$29.70</span>
              </div>
              <div className="sb-inv-totals-row">
                <span>Change</span>
                <span>$0.00</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          5. MULTI-ROLE AUTH & LOGIN PORTAL VIEW
          ───────────────────────────────────────────────────────────── */}
      {activeModule === 'login' && (
        <div className="sb-login-view-container">
          {/* Left Emerald Brand Hero */}
          <div className="sb-login-hero-pane">
            <div className="sb-login-hero-brand">
              <div className="sb-login-logo-circle">☕</div>
              <h2 className="sb-login-brand-title">Starbucks Coffee</h2>
              <span className="sb-login-brand-tag">COMPANY</span>
              <p className="sb-login-brand-desc">
                Professional Point of Sale System crafted for modern high-volume coffee shops
              </p>
            </div>

            <div className="sb-login-features-list">
              <div className="sb-lf-item">
                <span className="sb-lf-icon">⚡</span>
                <div>
                  <strong>Lightning Fast Checkout</strong>
                  <p>Process customer beverage tickets in seconds</p>
                </div>
              </div>
              <div className="sb-lf-item">
                <span className="sb-lf-icon">📈</span>
                <div>
                  <strong>Real-time Analytics</strong>
                  <p>Track sales, revenue & performance live</p>
                </div>
              </div>
              <div className="sb-lf-item">
                <span className="sb-lf-icon">🛡️</span>
                <div>
                  <strong>Role-based Access Control</strong>
                  <p>Separate Admin & Cashier accounts</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick Access Form */}
          <div className="sb-login-form-pane">
            <div className="sb-login-form-card">
              <h3 className="sb-lf-title">Welcome back</h3>
              <p className="sb-lf-sub">Sign in to your account to continue</p>

              <div className="sb-form-group">
                <label>EMAIL ADDRESS</label>
                <input
                  type="text"
                  readOnly
                  value={userRole === 'Admin' ? 'admin@coffeeshop.com' : 'cashier@coffeeshop.com'}
                  className="sb-form-input"
                />
              </div>

              <div className="sb-form-group">
                <label>PASSWORD</label>
                <input
                  type="password"
                  readOnly
                  value="••••••••••••"
                  className="sb-form-input"
                />
              </div>

              <div className="sb-demo-accounts-box">
                <span className="sb-demo-title">DEMO ACCOUNTS — CLICK TO SWITCH ACTIVE ROLE</span>
                <div className="sb-demo-btns-stack">
                  <button
                    className={`sb-demo-acc-btn ${userRole === 'Admin' ? 'active' : ''}`}
                    onClick={() => {
                      playSuccess();
                      setUserRole('Admin');
                    }}
                  >
                    <span className="sb-acc-avatar">A</span>
                    <div className="sb-acc-text">
                      <strong>admin@coffeeshop.com</strong>
                      <span>admin@123</span>
                    </div>
                    <span className="sb-role-badge admin">ADMIN</span>
                  </button>

                  <button
                    className={`sb-demo-acc-btn ${userRole === 'Cashier' ? 'active' : ''}`}
                    onClick={() => {
                      playSuccess();
                      setUserRole('Cashier');
                    }}
                  >
                    <span className="sb-acc-avatar">C</span>
                    <div className="sb-acc-text">
                      <strong>cashier@coffeeshop.com</strong>
                      <span>cashier@123</span>
                    </div>
                    <span className="sb-role-badge cashier">CASHIER</span>
                  </button>
                </div>
              </div>

              <button
                className="sb-login-submit-btn"
                onClick={() => {
                  playClick();
                  setActiveModule('dashboard');
                }}
              >
                ENTER APPLICATION AS {userRole.toUpperCase()} →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Thermal Receipt Modal */}
      <AnimatePresence>
        {showThermalReceipt && (
          <motion.div
            className="sim-inner-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="sb-thermal-receipt-sheet"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
            >
              <div className="sb-receipt-paper">
                <div className="sb-receipt-top">
                  <span className="sb-receipt-logo">☕</span>
                  <h3 className="sb-receipt-store">STARBUCKS COFFEE</h3>
                  <p className="sb-receipt-branch">STORE #084 — PHNOM PENH, CAMBODIA</p>
                  <p className="sb-receipt-time">INV-20260619-0001 · {new Date().toLocaleString()}</p>
                </div>

                <div className="sb-receipt-divider" />

                <div className="sb-receipt-items">
                  <div className="sb-r-item-row">
                    <span>1x Espresso (Medium)</span>
                    <strong>$3.50</strong>
                  </div>
                  <div className="sb-r-item-row">
                    <span>1x Iced Matcha (Medium)</span>
                    <strong>$5.50</strong>
                  </div>
                  <div className="sb-r-item-row">
                    <span>1x Iced Americano (Medium)</span>
                    <strong>$4.50</strong>
                  </div>
                  <div className="sb-r-item-row">
                    <span>1x Chocolate Brownie</span>
                    <strong>$3.50</strong>
                  </div>
                  <div className="sb-r-item-row">
                    <span>1x Mango Smoothie (Medium)</span>
                    <strong>$6.00</strong>
                  </div>
                </div>

                <div className="sb-receipt-divider" />

                <div className="sb-receipt-finances">
                  <div className="sb-r-fin-row">
                    <span>Subtotal:</span>
                    <span>$27.50</span>
                  </div>
                  <div className="sb-r-fin-row">
                    <span>Tax (8% VAT):</span>
                    <span>$2.20</span>
                  </div>
                  <div className="sb-r-fin-row sb-r-grand">
                    <span>TOTAL:</span>
                    <strong>$29.70</strong>
                  </div>
                  <div className="sb-r-fin-row">
                    <span>Paid (Cash):</span>
                    <span>$29.70</span>
                  </div>
                  <div className="sb-r-fin-row">
                    <span>Change:</span>
                    <span>$0.00</span>
                  </div>
                </div>

                <div className="sb-receipt-divider" />

                <div className="sb-receipt-footer">
                  <p>*** THANK YOU FOR VISITING STARBUCKS ***</p>
                  <p>Cashier: {userRole} · Terminal COM3</p>
                </div>

                <button
                  className="sb-close-receipt-btn"
                  onClick={() => setShowThermalReceipt(false)}
                >
                  Close Receipt
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   3. PIZZA PASTA CORNER POS SIMULATOR
   ───────────────────────────────────────────────────────────── */
const PizzaPOSDemo = () => {
  const [selectedTable, setSelectedTable] = useState('Table 02');
  const [cart, setCart] = useState([
    { id: 1, name: 'Truffle Mushroom Pizza', price: 14.50, qty: 1 },
    { id: 3, name: 'Spaghetti Carbonara', price: 9.80, qty: 2 },
  ]);
  const [appliedDiscount, setAppliedDiscount] = useState(true);
  const { playClick, playSuccess, playHover } = useSound();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = appliedDiscount ? subtotal * 0.15 : 0;
  const total = subtotal - discountAmount;

  return (
    <div className="demo-sim-body pizza-sim">
      <div className="sim-sub-header">
        <div className="table-selector-row">
          <span className="sim-role-lbl">DINE-IN TABLE:</span>
          {['Table 01', 'Table 02', 'Table 03', 'Takeout'].map((t) => (
            <button
              key={t}
              className={`table-btn ${selectedTable === t ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setSelectedTable(t);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="sim-screen-card">
        <div className="pizza-receipt-preview">
          <div className="receipt-paper">
            <h3 className="receipt-brand">🍕 PIZZA PASTA CORNER</h3>
            <p className="receipt-meta">Phnom Penh, Cambodia • Table: {selectedTable}</p>
            <div className="receipt-divider-dash" />

            <div className="receipt-lines">
              {cart.map((item) => (
                <div key={item.id} className="r-line">
                  <span>{item.qty}x {item.name}</span>
                  <strong>${(item.price * item.qty).toFixed(2)}</strong>
                </div>
              ))}
            </div>

            <div className="receipt-divider-dash" />
            <div className="r-total-line">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {appliedDiscount && (
              <div className="r-total-line discount-line">
                <span>Friday Special (15% OFF):</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="r-total-line final-total">
              <span>TOTAL DUE:</span>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <button
              className="receipt-print-btn"
              onClick={() => {
                playClick();
                playSuccess();
                window.print();
              }}
            >
              <HiPrinter /> Print Thermal / PDF Customer Receipt
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   4. E-ATTENDANCE SCHOOL SYSTEM SIMULATOR (.NET WinForms)
   ───────────────────────────────────────────────────────────── */
const EAttendanceDemo = () => {
  const [selectedClass, setSelectedClass] = useState('Class 11-A (Software)');
  const [roster, setRoster] = useState([
    { id: 'STU-201', name: 'Chhem Sopheak', status: 'Present' },
    { id: 'STU-202', name: 'Heng Sovath', status: 'Present' },
    { id: 'STU-203', name: 'Neth Panha', status: 'Late' },
    { id: 'STU-204', name: 'Sorn Sreynich', status: 'Present' },
    { id: 'STU-205', name: 'Touch Dara', status: 'Absent' },
  ]);
  const { playClick, playSuccess } = useSound();

  const toggleStatus = (id, newStatus) => {
    playClick();
    setRoster((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
    );
  };

  const presentCount = roster.filter((s) => s.status === 'Present').length;
  const rate = Math.round((presentCount / roster.length) * 100);

  return (
    <div className="demo-sim-body attendance-sim">
      <div className="sim-sub-header">
        <div className="table-selector-row">
          <span className="sim-role-lbl">ACTIVE CLASS:</span>
          {['Class 11-A (Software)', 'Class 12-B (Database)', 'Class 10-C (Networking)'].map((c) => (
            <button
              key={c}
              className={`table-btn ${selectedClass === c ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setSelectedClass(c);
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="attendance-rate-pill">
          Attendance Rate: <strong>{rate}%</strong>
        </div>
      </div>

      <div className="sim-screen-card">
        <div className="sim-table-wrap">
          <table className="sim-data-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Full Name</th>
                <th>Daily Attendance Action</th>
                <th>Current Status</th>
              </tr>
            </thead>
            <tbody>
              {roster.map((s) => (
                <tr key={s.id}>
                  <td><span className="id-code-badge">{s.id}</span></td>
                  <td><strong className="text-white">{s.name}</strong></td>
                  <td>
                    <div className="attendance-status-buttons">
                      {['Present', 'Late', 'Absent'].map((st) => (
                        <button
                          key={st}
                          className={`att-btn ${st.toLowerCase()} ${s.status === st ? 'active' : ''}`}
                          onClick={() => toggleStatus(s.id, st)}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${s.status.toLowerCase()}`}>
                      ● {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   5. ROG STORE (REPUBLIC OF GAMERS) E-COMMERCE & ADMIN SIMULATOR
   ───────────────────────────────────────────────────────────── */
const ROGStoreDemo = () => {
  const [activeView, setActiveView] = useState('storefront'); // storefront | dashboard | orders | order_detail
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newOrderStatus, setNewOrderStatus] = useState('PENDING');
  const [showBakongModal, setShowBakongModal] = useState(false);
  const [qrSeconds, setQrSeconds] = useState(297); // 04:57
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const { playClick, playSuccess, playHover, playPop } = useSound();

  const [cart, setCart] = useState([
    {
      id: 'ROG-STRIX-18',
      name: 'ROG Strix SCAR 18 (2024)',
      category: 'Gaming Laptops',
      price: 0.10,
      qty: 1,
      emoji: '💻',
    },
  ]);

  const rogProducts = [
    {
      id: 'ROG-ZEPHYRUS-G16',
      name: 'ROG Zephyrus G16 (2024)',
      category: 'Gaming Laptops',
      desc: 'Ultra slim powerhouse with Intel Core Ultra 9 & RTX 4090',
      price: 2199.99,
      origPrice: 2499.99,
      discount: '-12%',
      emoji: '💻',
      badge: 'FEATURED',
    },
    {
      id: 'ROG-STRIX-18',
      name: 'ROG Strix SCAR 18 (2024)',
      category: 'Gaming Laptops',
      desc: 'Ultimate esports laptop with Intel Core i9-14900HX & RTX 4090 175W',
      price: 0.10,
      origPrice: 3899.99,
      discount: '-99%',
      emoji: '💻',
      badge: 'TEST ITEM',
    },
    {
      id: 'ROG-SWIFT-OLED',
      name: 'ROG Swift OLED PG32UCDM',
      category: 'Gaming Monitors',
      desc: '32" 4K QD-OLED 240Hz Gaming Monitor with 0.03ms response time',
      price: 1099.99,
      origPrice: 1299.99,
      discount: '-15%',
      emoji: '🖥️',
      badge: 'FEATURED',
    },
    {
      id: 'ROG-FALCHION-RX',
      name: 'ROG Falchion RX Low Profile',
      category: 'Gaming Keyboards',
      desc: 'Wireless 65% optical mechanical keyboard with ROG SpeedNova',
      price: 149.99,
      origPrice: 169.99,
      discount: '-11%',
      emoji: '⌨️',
      badge: 'FEATURED',
    },
    {
      id: 'ROG-HARPE-ACE',
      name: 'ROG Harpe Ace Aim Lab Edition',
      category: 'Gaming Mice',
      desc: '54g ultralight wireless esports gaming mouse with 36,000 DPI AimPoint',
      price: 129.99,
      origPrice: 149.99,
      discount: '-15%',
      emoji: '🖱️',
      badge: 'FEATURED',
    },
    {
      id: 'ROG-DELTA-S',
      name: 'ROG Delta S Wireless',
      category: 'Audio & Headsets',
      desc: 'Dolby Atmos low-latency 2.4GHz & Bluetooth AI Noise-Canceling',
      price: 179.99,
      origPrice: 199.99,
      discount: '-10%',
      emoji: '🎧',
      badge: 'FEATURED',
    },
    {
      id: 'ROG-RTX-4090',
      name: 'ROG Strix GeForce RTX 4090 OC',
      category: 'Graphics Cards',
      desc: '24GB GDDR6X flagship GPU with patented vapor chamber & Axial-tech',
      price: 1899.99,
      origPrice: 2099.99,
      discount: '-10%',
      emoji: '🎮',
      badge: 'FEATURED',
    },
    {
      id: 'ROG-DDR5-RAM',
      name: 'ROG Strix DDR5 64GB 6000MHz',
      category: 'Components',
      desc: 'High-frequency gaming memory kit with custom Aura Sync RGB',
      price: 249.99,
      origPrice: 289.99,
      discount: '-14%',
      emoji: '⚡',
      badge: 'FEATURED',
    },
  ];

  const categories = ['All', 'Gaming Laptops', 'Gaming Monitors', 'Gaming Keyboards', 'Gaming Mice', 'Audio & Headsets', 'Graphics Cards', 'Components'];

  const [orders, setOrders] = useState([
    {
      id: 'ROG-6A80A83E59FB1',
      customer: 'Ngoun KimHong',
      email: 'smilemrrhong@gmail.com',
      phone: '56564664',
      address: 'Unnamed Road, ភ្នំពេញ 12131 1200, KH',
      items: [{ name: 'ROG Strix SCAR 18 (2024)', price: 0.10, qty: 1 }],
      subtotal: 0.10,
      tax: 0.01,
      shipping: 0.00,
      total: 0.11,
      status: 'PENDING',
      payStatus: 'PENDING',
      payment: 'Bakong Khqr',
      placedDate: 'Aug 15, 2026 17:56',
      updatedDate: 'Aug 15, 2026 17:56',
      orderNum: '#21',
    },
    {
      id: 'ROG-6A798CB821A15',
      customer: 'Mey Jing',
      email: 'mey.jing@gmail.com',
      phone: '56564664',
      address: 'Toul Kork, Phnom Penh, KH',
      items: [{ name: 'ROG Harpe Ace Mouse', price: 0.10, qty: 1 }],
      subtotal: 0.10,
      tax: 0.01,
      shipping: 0.00,
      total: 0.11,
      status: 'CONFIRMED',
      payStatus: 'PAID',
      payment: 'Bakong Khqr',
      placedDate: 'Aug 10, 2026 11:56',
      updatedDate: 'Aug 10, 2026 11:58',
      orderNum: '#20',
    },
    {
      id: 'ROG-6A79BAC621AD4',
      customer: 'Mey Jing',
      email: 'mey.jing@gmail.com',
      phone: '077934356',
      address: 'BKK1, Phnom Penh, KH',
      items: [{ name: 'ROG Falchion Keyboard', price: 0.10, qty: 1 }],
      subtotal: 0.10,
      tax: 0.01,
      shipping: 0.00,
      total: 0.11,
      status: 'PENDING',
      payStatus: 'PENDING',
      payment: 'Bakong Khqr',
      placedDate: 'Aug 10, 2026 11:49',
      updatedDate: 'Aug 10, 2026 11:49',
      orderNum: '#19',
    },
    {
      id: 'ROG-6A79895B9C94B',
      customer: 'Ngoun KimHong',
      email: 'smilemrrhong@gmail.com',
      phone: '56564664',
      address: 'Chaom Chau 2, Phnom Penh, KH',
      items: [{ name: 'ROG Flow X13 (2024)', price: 0.10, qty: 1 }],
      subtotal: 0.10,
      tax: 0.01,
      shipping: 0.00,
      total: 0.11,
      status: 'CONFIRMED',
      payStatus: 'PAID',
      payment: 'Bakong Khqr',
      placedDate: 'Aug 10, 2026 11:40',
      updatedDate: 'Aug 10, 2026 11:42',
      orderNum: '#18',
    },
    {
      id: 'ROG-6A7906413B408',
      customer: 'Ngoun KimHong',
      email: 'smilemrrhong@gmail.com',
      phone: '077934356',
      address: 'Chaom Chau 2, Phnom Penh, KH',
      items: [
        { name: 'ROG Strix SCAR 18 (2024)', price: 3500.79, qty: 1 },
        { name: 'ROG Swift OLED PG32UCDM', price: 63.19, qty: 1 },
      ],
      subtotal: 3563.98,
      tax: 0.00,
      shipping: 0.00,
      total: 3563.98,
      status: 'CONFIRMED',
      payStatus: 'PAID',
      payment: 'Bakong Khqr',
      placedDate: 'Aug 10, 2026 11:01',
      updatedDate: 'Aug 10, 2026 11:05',
      orderNum: '#17',
    },
    {
      id: 'ROG-6A61F8A2EC028',
      customer: 'KIMLIN PLOY',
      email: 'ployathailin@gmail.com',
      phone: '099514585',
      address: 'Sensok, Phnom Penh, KH',
      items: [{ name: 'ROG Delta S Audio', price: 0.10, qty: 1 }],
      subtotal: 0.10,
      tax: 0.01,
      shipping: 0.00,
      total: 0.11,
      status: 'CONFIRMED',
      payStatus: 'PAID',
      payment: 'Bakong Khqr',
      placedDate: 'Jul 23, 2026 11:18',
      updatedDate: 'Jul 23, 2026 11:20',
      orderNum: '#16',
    },
    {
      id: 'ROG-6A61BE8CC1901',
      customer: 'KIMHENG SMEYYY',
      email: 'KIMHONG@gmail.com',
      phone: '077934356',
      address: 'Phnom Penh, KH',
      items: [{ name: 'ROG Strix DDR5 RAM', price: 0.10, qty: 1 }],
      subtotal: 0.10,
      tax: 0.01,
      shipping: 0.00,
      total: 0.11,
      status: 'CONFIRMED',
      payStatus: 'PAID',
      payment: 'Bakong Khqr',
      placedDate: 'Jul 23, 2026 07:11',
      updatedDate: 'Jul 23, 2026 07:15',
      orderNum: '#15',
    },
  ]);

  const filteredProducts = rogProducts.filter((p) => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.email.toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = orderStatusFilter === 'All' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartTax = cartSubtotal > 0 ? (cartSubtotal >= 10 ? cartSubtotal * 0.09 : 0.01) : 0;
  const cartTotal = cartSubtotal + cartTax;

  const addToCart = (product) => {
    playClick();
    setCart((prev) => {
      const idx = prev.findIndex((x) => x.id === product.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          qty: 1,
          emoji: product.emoji,
        },
      ];
    });
    setShowCartDrawer(true);
  };

  const updateCartQty = (idx, delta) => {
    playClick();
    setCart((prev) => {
      const copy = [...prev];
      const newQty = copy[idx].qty + delta;
      if (newQty <= 0) return copy.filter((_, i) => i !== idx);
      copy[idx] = { ...copy[idx], qty: newQty };
      return copy;
    });
  };

  const handleOpenBakong = () => {
    playClick();
    setPaymentSuccess(false);
    setShowBakongModal(true);
  };

  const handleConfirmPaid = () => {
    playSuccess();
    setPaymentSuccess(true);
    setTimeout(() => {
      const newOrderRef = 'ROG-' + Math.random().toString(36).substring(2, 10).toUpperCase() + '9FB';
      const createdOrder = {
        id: newOrderRef,
        customer: 'Ngoun KimHong',
        email: 'smilemrrhong@gmail.com',
        phone: '077934356',
        address: 'Chaom Chau 2, Phnom Penh 12131, KH',
        items: cart.length > 0 ? [...cart] : [{ name: 'ROG Strix SCAR 18 (2024)', price: 0.10, qty: 1 }],
        subtotal: cartSubtotal,
        tax: cartTax,
        shipping: 0.00,
        total: cartTotal,
        status: 'CONFIRMED',
        payStatus: 'PAID',
        payment: 'Bakong Khqr',
        placedDate: 'Just Now',
        updatedDate: 'Just Now',
        orderNum: `#${orders.length + 1}`,
      };
      setOrders([createdOrder, ...orders]);
      setSelectedOrder(createdOrder);
      setNewOrderStatus('CONFIRMED');
      setShowBakongModal(false);
      setShowCartDrawer(false);
      setActiveView('order_detail');
    }, 1200);
  };

  const handleSaveStatusUpdate = () => {
    playSuccess();
    if (!selectedOrder) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrder.id
          ? { ...o, status: newOrderStatus, payStatus: newOrderStatus === 'CONFIRMED' || newOrderStatus === 'SHIPPED' || newOrderStatus === 'DELIVERED' ? 'PAID' : o.payStatus }
          : o
      )
    );
    setSelectedOrder((prev) => ({
      ...prev,
      status: newOrderStatus,
      payStatus: newOrderStatus === 'CONFIRMED' || newOrderStatus === 'SHIPPED' || newOrderStatus === 'DELIVERED' ? 'PAID' : prev.payStatus,
      updatedDate: 'Just now',
    }));
  };

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `0${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="demo-sim-body rog-store-sim">
      {/* Top ROG Navigation Bar */}
      <div className="rog-top-nav">
        <div className="rog-brand-area">
          <div className="rog-logo-icon">▲</div>
          <div className="rog-brand-titles">
            <span className="rog-store-label">ROG Store</span>
            <span className="rog-admin-tag">{activeView === 'storefront' ? 'REPUBLIC OF GAMERS' : 'ADMIN PANEL'}</span>
          </div>
        </div>

        <div className="rog-view-tabs">
          <button
            className={`rog-nav-tab ${activeView === 'storefront' ? 'active' : ''}`}
            onClick={() => {
              playClick();
              setActiveView('storefront');
            }}
          >
            🛍️ Storefront
          </button>
          <button
            className={`rog-nav-tab ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => {
              playClick();
              setActiveView('dashboard');
            }}
          >
            📊 Dashboard
          </button>
          <button
            className={`rog-nav-tab ${activeView === 'orders' ? 'active' : ''}`}
            onClick={() => {
              playClick();
              setActiveView('orders');
            }}
          >
            📋 All Orders ({orders.length})
          </button>
          {selectedOrder && (
            <button
              className={`rog-nav-tab ${activeView === 'order_detail' ? 'active' : ''}`}
              onClick={() => {
                playClick();
                setActiveView('order_detail');
              }}
            >
              🔍 Order Detail
            </button>
          )}
        </div>

        <div className="rog-nav-right">
          <span className="rog-live-indicator">
            <span className="live-pulse" /> Live Sat, Aug 15 2026 17:57
          </span>
          {activeView === 'storefront' && (
            <button
              className="rog-cart-btn"
              onClick={() => {
                playPop();
                setShowCartDrawer(!showCartDrawer);
              }}
            >
              <HiShoppingCart size={18} />
              <span className="cart-badge">{cart.reduce((s, i) => s + i.qty, 0)}</span>
            </button>
          )}
        </div>
      </div>

      {/* ──────────────── 1. STOREFRONT VIEW ──────────────── */}
      {activeView === 'storefront' && (
        <div className="rog-screen-wrap storefront-view">
          <div className="rog-store-hero">
            <div className="hero-text-wrap">
              <h2 className="rog-section-hero-title">FEATURED PRODUCTS</h2>
              <p className="rog-section-hero-subtitle">Handpicked ROG elite — the gear champions rely on</p>
            </div>
            <div className="rog-category-pills">
              {categories.map((c) => (
                <button
                  key={c}
                  className={`rog-cat-pill ${activeCategory === c ? 'active' : ''}`}
                  onClick={() => {
                    playClick();
                    setActiveCategory(c);
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="rog-products-grid">
            {filteredProducts.map((p) => (
              <div key={p.id} className="rog-product-card">
                <div className="prod-top-badges">
                  {p.discount && <span className="discount-tag">{p.discount}</span>}
                  <span className="feat-tag">{p.badge}</span>
                </div>
                <div className="prod-emoji-frame">
                  <span className="prod-emoji">{p.emoji}</span>
                </div>
                <div className="prod-info-block">
                  <span className="prod-category-sub">{p.category.toUpperCase()}</span>
                  <h4 className="prod-title">{p.name}</h4>
                  <p className="prod-desc">{p.desc}</p>
                  <div className="prod-price-row">
                    {p.origPrice && <span className="orig-price">${p.origPrice.toLocaleString()}</span>}
                    <span className="current-price">${p.price < 1 ? p.price.toFixed(2) : p.price.toLocaleString()}</span>
                  </div>
                  <button className="rog-add-cart-btn" onClick={() => addToCart(p)}>
                    ADD TO CART
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Floating AI Bot button */}
          <div className="rog-floating-ai">
            <span className="ai-bot-circle">🤖</span>
            <span className="ai-bot-label">ROG AI</span>
          </div>

          {/* Cart Drawer Slide-out */}
          {showCartDrawer && (
            <div className="rog-cart-drawer">
              <div className="cart-drawer-header">
                <h3>🛒 YOUR ROG CART</h3>
                <button className="close-cart-btn" onClick={() => setShowCartDrawer(false)}>
                  <HiX />
                </button>
              </div>
              <div className="cart-items-list">
                {cart.length === 0 ? (
                  <p className="empty-cart-msg">Your cart is currently empty.</p>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="cart-item-row">
                      <div className="ci-info">
                        <span className="ci-name">{item.name}</span>
                        <span className="ci-price">${item.price.toFixed(2)}</span>
                      </div>
                      <div className="ci-controls">
                        <button onClick={() => updateCartQty(idx, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateCartQty(idx, 1)}>+</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="cart-drawer-footer">
                  <div className="cf-line"><span>Subtotal:</span><strong>${cartSubtotal.toFixed(2)}</strong></div>
                  <div className="cf-line"><span>VAT Tax (9%):</span><strong>${cartTax.toFixed(2)}</strong></div>
                  <div className="cf-line total"><span>TOTAL:</span><strong className="text-red">${cartTotal.toFixed(2)}</strong></div>
                  <button className="rog-checkout-btn" onClick={handleOpenBakong}>
                    <HiQrcode /> CHECKOUT WITH BAKONG KHQR
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ──────────────── 2. DASHBOARD VIEW ──────────────── */}
      {activeView === 'dashboard' && (
        <div className="rog-screen-wrap dashboard-view">
          {/* Top Banner KPI */}
          <div className="dash-top-banner">
            <div className="banner-left">
              <span className="banner-date">📅 SATURDAY, AUGUST 15 2026</span>
              <div className="banner-kpis">
                <span className="kpi-main"><strong>1</strong> orders today</span>
                <span className="kpi-rev"><strong>$0.11</strong> revenue</span>
                <span className="kpi-cust"><strong>1</strong> customers</span>
                <span className="kpi-delta">▲ 100% vs yesterday</span>
              </div>
            </div>
            <div className="banner-right">
              <span>YESTERDAY</span>
              <strong>0 orders ($0.00)</strong>
            </div>
          </div>

          {/* Metric Cards Grid */}
          <div className="dash-metric-cards-grid">
            <div className="metric-card active-card">
              <span className="mc-label">TODAY'S ORDERS</span>
              <div className="mc-val-row">
                <span className="mc-num">1</span>
                <span className="mc-trend">▲ 100% vs yesterday</span>
              </div>
            </div>
            <div className="metric-card active-card">
              <span className="mc-label">TODAY'S REVENUE</span>
              <div className="mc-val-row">
                <span className="mc-num text-green">$0.11</span>
                <span className="mc-trend">▲ 100% vs yesterday</span>
              </div>
            </div>
            <div className="metric-card">
              <span className="mc-label">TODAY'S CUSTOMERS</span>
              <div className="mc-val-row">
                <span className="mc-num">1</span>
                <span className="mc-sub">unique emails</span>
              </div>
            </div>
            <div className="metric-card">
              <span className="mc-label">THIS MONTH ORDERS</span>
              <div className="mc-val-row">
                <span className="mc-num">8</span>
                <span className="mc-sub">$3,564.73 revenue</span>
              </div>
            </div>
            <div className="metric-card">
              <span className="mc-label">TOTAL ORDERS</span>
              <div className="mc-val-row">
                <span className="mc-num">{orders.length}</span>
                <span className="mc-sub">$7,346.02 all-time</span>
              </div>
            </div>
            <div className="metric-card">
              <span className="mc-label">TOTAL PRODUCTS</span>
              <div className="mc-val-row">
                <span className="mc-num">16</span>
                <span className="mc-sub">in catalog</span>
              </div>
            </div>
          </div>

          {/* Charts & Status Layout */}
          <div className="dash-two-col-layout">
            <div className="dash-panel-box chart-box">
              <div className="panel-hdr">
                <h4>ORDERS — LAST 7 DAYS</h4>
                <span className="panel-sub-date">Aug 9 – Aug 15</span>
              </div>
              <div className="mini-bar-chart">
                <div className="bar-col"><div className="bar-stick" style={{ height: '5%' }} /><span className="bar-day">Sun</span></div>
                <div className="bar-col"><div className="bar-stick active-bar" style={{ height: '85%' }} /><span className="bar-day">Mon</span></div>
                <div className="bar-col"><div className="bar-stick" style={{ height: '5%' }} /><span className="bar-day">Tue</span></div>
                <div className="bar-col"><div className="bar-stick" style={{ height: '5%' }} /><span className="bar-day">Wed</span></div>
                <div className="bar-col"><div className="bar-stick" style={{ height: '5%' }} /><span className="bar-day">Thu</span></div>
                <div className="bar-col"><div className="bar-stick" style={{ height: '5%' }} /><span className="bar-day">Fri</span></div>
                <div className="bar-col"><div className="bar-stick red-bar" style={{ height: '35%' }} /><span className="bar-day">Sat</span></div>
              </div>
              <div className="chart-legend-foot">Total: 8 orders • $3,564.73</div>
            </div>

            <div className="dash-panel-box status-box">
              <div className="panel-hdr"><h4>ORDER STATUS</h4></div>
              <div className="status-progress-list">
                <div className="sp-item"><span className="sp-name text-amber">● Pending</span><span className="sp-count">6</span></div>
                <div className="sp-item"><span className="sp-name text-green">● Confirmed</span><span className="sp-count">15</span></div>
                <div className="sp-item"><span className="sp-name text-blue">● Processing</span><span className="sp-count">0</span></div>
                <div className="sp-item"><span className="sp-name text-purple">● Shipped</span><span className="sp-count">0</span></div>
                <div className="sp-item"><span className="sp-name text-teal">● Delivered</span><span className="sp-count">0</span></div>
                <div className="sp-item"><span className="sp-name text-gray">● Cancelled</span><span className="sp-count">0</span></div>
              </div>

              <div className="panel-hdr" style={{ marginTop: '1.2rem' }}><h4>PAYMENT METHODS</h4></div>
              <div className="status-progress-list">
                <div className="sp-item"><span className="sp-name text-red">● BAKONG KHQR</span><span className="sp-count">19</span></div>
                <div className="sp-item"><span className="sp-name text-blue">● Credit Card</span><span className="sp-count">1</span></div>
                <div className="sp-item"><span className="sp-name text-amber">● PayPal</span><span className="sp-count">1</span></div>
              </div>
            </div>
          </div>

          {/* Today's Orders & Top Products */}
          <div className="dash-bottom-grid">
            <div className="dash-panel-box">
              <div className="panel-hdr flex-between">
                <h4>TODAY'S ORDERS (1)</h4>
                <button className="view-all-link" onClick={() => setActiveView('orders')}>View all →</button>
              </div>
              <div className="mini-orders-table">
                <div className="mo-row header"><span>ORDER</span><span>CUSTOMER</span><span>TOTAL</span><span>STATUS</span><span>TIME</span></div>
                <div className="mo-row clickable" onClick={() => { setSelectedOrder(orders[0]); setActiveView('order_detail'); }}>
                  <span className="text-red font-mono">ROG-6A80A83E59FB1</span>
                  <span>Ngoun KimHong</span>
                  <span className="text-green">$0.11</span>
                  <span className="badge-amber">PENDING</span>
                  <span>17:56</span>
                </div>
              </div>
            </div>

            <div className="dash-panel-box">
              <div className="panel-hdr"><h4>🏆 TOP PRODUCTS</h4></div>
              <div className="top-prods-list">
                <div className="tp-item">
                  <span className="tp-title">ROG Strix SCAR 18 (2024)</span>
                  <span className="tp-units">9 units</span>
                  <span className="tp-rev">$3,500.79</span>
                </div>
                <div className="tp-item">
                  <span className="tp-title">ROG Flow X13 (2024)</span>
                  <span className="tp-units">8 units</span>
                  <span className="tp-rev">$0.80</span>
                </div>
                <div className="tp-item">
                  <span className="tp-title">ROG Harpe Ace Aim Lab</span>
                  <span className="tp-units">3 units</span>
                  <span className="tp-rev">$0.30</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────── 3. ALL ORDERS VIEW ──────────────── */}
      {activeView === 'orders' && (
        <div className="rog-screen-wrap orders-view">
          <div className="orders-filter-bar">
            <div className="filter-search-box">
              <HiSearch className="fs-icon" />
              <input
                type="text"
                placeholder="Search order, name, email..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
              />
            </div>
            <input type="text" placeholder="mm/dd/yyyy" className="date-filter-inp" />
            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              className="status-select-inp"
            >
              <option value="All">All statuses</option>
              <option value="PENDING">PENDING</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="SHIPPED">SHIPPED</option>
            </select>
            <button className="filter-apply-btn" onClick={playClick}>Filter</button>
            <span className="total-orders-badge">{filteredOrders.length} orders</span>
          </div>

          <div className="orders-table-wrapper">
            <table className="rog-orders-table">
              <thead>
                <tr>
                  <th>ORDER #</th>
                  <th>CUSTOMER</th>
                  <th>PHONE</th>
                  <th>ITEMS</th>
                  <th>PAYMENT</th>
                  <th>TOTAL</th>
                  <th>STATUS</th>
                  <th>PAY STATUS</th>
                  <th>DATE</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr key={o.id} onClick={() => { setSelectedOrder(o); setNewOrderStatus(o.status); setActiveView('order_detail'); }}>
                    <td><span className="order-code-red font-mono">{o.id}</span></td>
                    <td>
                      <div className="cust-cell">
                        <strong>{o.customer}</strong>
                        <span className="cust-email">{o.email}</span>
                      </div>
                    </td>
                    <td><span className="phone-tag">{o.phone}</span></td>
                    <td><span className="items-badge">{o.items.length}</span></td>
                    <td><span className="pay-method-badge">{o.payment}</span></td>
                    <td><strong className="text-green">${o.total.toFixed(2)}</strong></td>
                    <td>
                      <span className={`status-badge-pill ${o.status.toLowerCase()}`}>
                        {o.status}
                      </span>
                    </td>
                    <td>
                      <span className={`pay-badge-pill ${o.payStatus.toLowerCase()}`}>
                        {o.payStatus}
                      </span>
                    </td>
                    <td><span className="date-cell">{o.placedDate}</span></td>
                    <td><button className="view-order-btn">View →</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ──────────────── 4. ORDER DETAIL VIEW ──────────────── */}
      {activeView === 'order_detail' && selectedOrder && (
        <div className="rog-screen-wrap order-detail-view">
          <div className="detail-top-nav">
            <button className="back-orders-btn" onClick={() => setActiveView('orders')}>
              <HiArrowLeft /> Back to orders
            </button>
            <div className="detail-order-title-group">
              <span className="det-order-id font-mono text-red">{selectedOrder.id}</span>
              <span className={`status-badge-pill ${selectedOrder.status.toLowerCase()}`}>{selectedOrder.status}</span>
              <span className="det-time">{selectedOrder.placedDate}</span>
            </div>
          </div>

          <div className="detail-two-col-grid">
            {/* Left Content */}
            <div className="detail-left-col">
              <div className="detail-card">
                <h4>ORDER ITEMS ({selectedOrder.items.length})</h4>
                <table className="items-breakdown-table">
                  <thead>
                    <tr><th>PRODUCT</th><th>PRICE</th><th>QTY</th><th>TOTAL</th></tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((it, idx) => (
                      <tr key={idx}>
                        <td><div className="it-cell">💻 <span>{it.name}</span></div></td>
                        <td>${it.price.toFixed(2)}</td>
                        <td>{it.qty}</td>
                        <td><strong>${(it.price * it.qty).toFixed(2)}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="detail-subtotals-box">
                  <div className="st-row"><span>Subtotal</span><span>${selectedOrder.subtotal.toFixed(2)}</span></div>
                  <div className="st-row"><span>Tax (9%)</span><span>${selectedOrder.tax.toFixed(2)}</span></div>
                  <div className="st-row"><span>Shipping</span><span className="text-green">FREE</span></div>
                  <div className="st-row grand-total"><span>TOTAL</span><strong className="text-green">${selectedOrder.total.toFixed(2)}</strong></div>
                </div>
              </div>

              <div className="detail-split-cards">
                <div className="detail-card">
                  <h4>SHIPPING ADDRESS</h4>
                  <div className="address-body">
                    <strong>{selectedOrder.customer}</strong>
                    <p>{selectedOrder.phone}</p>
                    <p>{selectedOrder.address}</p>
                  </div>
                </div>
                <div className="detail-card">
                  <h4>PAYMENT INFO</h4>
                  <div className="payment-body">
                    <p><span>Method:</span> <strong>{selectedOrder.payment}</strong></p>
                    <p><span>Status:</span> <strong className="text-green">{selectedOrder.payStatus}</strong></p>
                    <p><span>Email:</span> {selectedOrder.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="detail-right-col">
              <div className="detail-card status-manager-card">
                <h4>UPDATE STATUS</h4>
                <div className="status-radio-group">
                  {['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map((st) => (
                    <label key={st} className={`status-radio-label ${newOrderStatus === st ? 'active ' + st.toLowerCase() : ''}`}>
                      <input
                        type="radio"
                        name="order_status"
                        value={st}
                        checked={newOrderStatus === st}
                        onChange={() => setNewOrderStatus(st)}
                      />
                      <span className="radio-dot" />
                      <span className="st-label-text">{st}</span>
                    </label>
                  ))}
                </div>
                <button className="btn-update-status" onClick={handleSaveStatusUpdate}>
                  UPDATE STATUS
                </button>
              </div>

              <div className="detail-card order-meta-card">
                <h4>ORDER INFO</h4>
                <div className="meta-lines">
                  <div className="ml-row"><span>Placed</span><span>{selectedOrder.placedDate}</span></div>
                  <div className="ml-row"><span>Updated</span><span>{selectedOrder.updatedDate}</span></div>
                  <div className="ml-row"><span>Order ID</span><span>{selectedOrder.orderNum || '#21'}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ──────────────── 5. BAKONG KHQR POPUP MODAL ──────────────── */}
      {showBakongModal && (
        <div className="bakong-modal-overlay" onClick={() => setShowBakongModal(false)}>
          <div className="bakong-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="bakong-header-bar">
              <div className="bakong-logo-title">
                <span className="kh-tag">KH</span>
                <span className="bar-pipe">|</span>
                <span className="qr-tag">QR</span>
                <span className="bakong-txt">BAKONG</span>
              </div>
              <button className="bakong-close-btn" onClick={() => setShowBakongModal(false)}>
                <HiX />
              </button>
            </div>

            <div className="bakong-body">
              <div className="bakong-merchant-row">
                <div className="b-merchant">
                  <span className="bm-label">MERCHANT</span>
                  <span className="bm-val">KIMHONG NGOUN</span>
                </div>
                <div className="b-order-ref">
                  <span className="bm-label">ORDER REF</span>
                  <span className="bm-val font-mono">ROG-6A80A83E59FB1</span>
                </div>
              </div>

              <div className="bakong-amount-display">
                <span className="currency-lbl">AMOUNT</span>
                <div className="amt-val">
                  <span className="dollar-sign">$</span>
                  <span className="amt-num">{cartTotal.toFixed(2)}</span>
                  <span className="usd-tag">USD</span>
                </div>
              </div>

              {/* Dynamic QR Box with Bakong scan corners */}
              <div className="bakong-qr-frame">
                <div className="qr-corner top-left" />
                <div className="qr-corner top-right" />
                <div className="qr-corner bottom-left" />
                <div className="qr-corner bottom-right" />
                
                {/* SVG Bakong QR Code Representation */}
                <svg className="bakong-qr-svg" viewBox="0 0 200 200" width="160" height="160">
                  <rect width="200" height="200" fill="#FFFFFF" rx="8" />
                  {/* Top-Left Target */}
                  <rect x="15" y="15" width="45" height="45" fill="#0A0D14" rx="4" />
                  <rect x="23" y="23" width="29" height="29" fill="#FFFFFF" />
                  <rect x="29" y="29" width="17" height="17" fill="#E60026" />

                  {/* Top-Right Target */}
                  <rect x="140" y="15" width="45" height="45" fill="#0A0D14" rx="4" />
                  <rect x="148" y="23" width="29" height="29" fill="#FFFFFF" />
                  <rect x="154" y="29" width="17" height="17" fill="#E60026" />

                  {/* Bottom-Left Target */}
                  <rect x="15" y="140" width="45" height="45" fill="#0A0D14" rx="4" />
                  <rect x="23" y="148" width="29" height="29" fill="#FFFFFF" />
                  <rect x="29" y="154" width="17" height="17" fill="#E60026" />

                  {/* Center Bakong Logo Badge */}
                  <circle cx="100" cy="100" r="18" fill="#E60026" />
                  <text x="100" y="104" fill="#FFFFFF" fontSize="10" fontWeight="900" textAnchor="middle">KH</text>

                  {/* QR Pattern Data Dots */}
                  <rect x="75" y="20" width="8" height="8" fill="#1E293B" />
                  <rect x="90" y="25" width="8" height="8" fill="#1E293B" />
                  <rect x="110" y="20" width="8" height="8" fill="#1E293B" />
                  <rect x="20" y="75" width="8" height="8" fill="#1E293B" />
                  <rect x="40" y="85" width="8" height="8" fill="#1E293B" />
                  <rect x="70" y="65" width="8" height="8" fill="#1E293B" />
                  <rect x="120" y="70" width="8" height="8" fill="#1E293B" />
                  <rect x="150" y="80" width="8" height="8" fill="#1E293B" />
                  <rect x="175" y="90" width="8" height="8" fill="#1E293B" />
                  <rect x="70" y="130" width="8" height="8" fill="#1E293B" />
                  <rect x="90" y="145" width="8" height="8" fill="#1E293B" />
                  <rect x="130" y="135" width="8" height="8" fill="#1E293B" />
                  <rect x="155" y="155" width="8" height="8" fill="#1E293B" />
                </svg>
              </div>

              <div className="bakong-status-pulse">
                <span className="amber-dot" /> Waiting for payment...
              </div>
              <div className="bakong-timer-lbl">
                QR expires in <strong>{formatTimer(qrSeconds)}</strong>
              </div>
              <p className="bakong-instruction">
                Open your Cambodian banking app • Scan • Pay
                <br />Then tap <strong>"I'VE PAID"</strong>
              </p>

              <div className="bakong-actions-row">
                <button className="btn-bakong-cancel" onClick={() => setShowBakongModal(false)}>
                  CANCEL
                </button>
                <button className="btn-bakong-paid" onClick={handleConfirmPaid}>
                  {paymentSuccess ? '✓ VERIFIED!' : "✓ I'VE PAID"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   MAIN INTERACTIVE PROJECT DEMO MODAL
   ───────────────────────────────────────────────────────────── */
const ProjectDemoModal = ({ project, onClose }) => {
  const { playClick } = useSound();

  return (
    <motion.div
      className="project-demo-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-demo-window"
        initial={{ scale: 0.92, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 30, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Desktop System Title Bar */}
        <div className="demo-window-titlebar">
          <div className="titlebar-traffic-lights">
            <span className="traffic-dot close-dot" onClick={onClose} />
            <span className="traffic-dot min-dot" />
            <span className="traffic-dot max-dot" />
          </div>

          <div className="titlebar-system-name">
            <HiDesktopComputer className="system-icon" />
            <span>{project.title} — Live Interactive Demo</span>
          </div>

          <button
            className="titlebar-close-btn"
            onClick={() => {
              playClick();
              onClose();
            }}
            aria-label="Close Demo"
          >
            <HiX />
          </button>
        </div>

        {/* Project Specific Interactive Simulator Body */}
        <div className="demo-simulator-content">
          {project.id === 1 && <ELearningDemo />}
          {project.id === 2 && <StarbucksPOSDemo />}
          {project.id === 3 && <PizzaPOSDemo />}
          {(project.id === 4 || project.id === 5) && <ROGStoreDemo />}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectDemoModal;

