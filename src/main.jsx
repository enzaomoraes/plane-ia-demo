import React, { useState } from 'react';
import './index.css';
import ReactDOM from 'react-dom/client';
import { 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  Users, 
  BrainCircuit, 
  Sparkles,
  Smile,
  Frown,
  Meh,
  LogOut,
  Bell,
  Moon,
  Settings,
  Crown,
  Plus,
  X
} from 'lucide-react';

// --- DADOS MOCKADOS (SIMULAÇÃO) ---

const TEACHER_SCHEDULE = [
  { time: "08:00", subject: "Matemática - 9º Ano A", type: "class", status: "done" },
  { time: "09:40", subject: "Planejamento Pedagógico", type: "planning", status: "active", aiTip: "Dica IA: Otimize corrigindo as provas do 8º B agora." },
  { time: "10:30", subject: "Atendimento - Ana Silva", type: "meeting", status: "upcoming" },
  { time: "11:20", subject: "Física - 1º Ano B", type: "class", status: "upcoming" }
];

const MOCK_NOTIFICATIONS = {
  teacher: [
    { id: 1, text: "Ana Silva completou a tarefa antes do prazo.", time: "10 min atrás", read: false },
    { id: 2, text: "Lembrete: Reunião às 14:00.", time: "1h atrás", read: false },
    { id: 3, text: "Humor da turma 9º A melhorou 15%.", time: "2h atrás", read: true },
  ],
  student: [
    { id: 1, text: "Prof. Ricardo corrigiu sua prova.", time: "5 min atrás", read: false },
    { id: 2, text: "Hora do Pomodoro! Vamos estudar?", time: "30 min atrás", read: false },
  ]
};

const MOCK_SCHEDULE = {
  "Segunda": [{ time: "08:00", subject: "Matemática" }, { time: "10:30", subject: "Português" }],
  "Terça": [{ time: "08:00", subject: "Geografia" }, { time: "09:00", subject: "Física" }],
  "Quarta": [{ time: "08:00", subject: "Matemática" }, { time: "10:30", subject: "Química" }],
  "Quinta": [{ time: "08:00", subject: "História" }, { time: "10:30", subject: "Redação" }],
  "Sexta": [{ time: "08:00", subject: "Biologia" }, { time: "10:30", subject: "Sociologia" }],
};

const MOCK_STUDENTS = [
  {
    id: 1,
    name: "Ana Silva",
    avatar: "AS",
    status: "needs_attention",
    academicScore: 7.2,
    emotionalScore: "Ansiosa",
    moodHistory: ['😐', '😕', '😫', '😕', '😐'],
    aiInsight: "Queda em Matemática detectada. Diários indicam ansiedade pré-prova.",
  },
  {
    id: 2,
    name: "Pedro Santos",
    avatar: "PS",
    status: "stable",
    academicScore: 8.9,
    emotionalScore: "Motivado",
    moodHistory: ['🙂', '🙂', '🤩', '🙂', '🙂'],
    aiInsight: "Interesse alto em programação. Sugerir monitoria.",
  },
  {
    id: 3,
    name: "Carla Diaz",
    avatar: "CD",
    status: "improving",
    academicScore: 6.5,
    emotionalScore: "Cansada",
    moodHistory: ['😫', '😫', '😕', '😐', '🙂'],
    aiInsight: "Tarefas entregues de madrugada. Possível privação de sono.",
  }
];

// --- HOOK DE TEMAS ---
const useAppTheme = () => {
  const [isDark, setIsDark] = useState(false);
  const [color, setColor] = useState('indigo'); 

  const colors = {
    indigo: { primary: 'bg-indigo-600', hover: 'hover:bg-indigo-700', text: 'text-indigo-600', light: 'bg-indigo-50', border: 'border-indigo-200' },
    emerald: { primary: 'bg-emerald-600', hover: 'hover:bg-emerald-700', text: 'text-emerald-600', light: 'bg-emerald-50', border: 'border-emerald-200' },
    rose: { primary: 'bg-rose-600', hover: 'hover:bg-rose-700', text: 'text-rose-600', light: 'bg-rose-50', border: 'border-rose-200' },
    violet: { primary: 'bg-violet-600', hover: 'hover:bg-violet-700', text: 'text-violet-600', light: 'bg-violet-50', border: 'border-violet-200' },
  };

  return { isDark, setIsDark, color, setColor, themeClasses: colors[color] };
};

// --- COMPONENTES ---

const Button = ({ children, onClick, variant = 'primary', className = '', themeClasses, size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-2';
  const baseStyle = `${sizeClass} rounded-lg font-medium transition-all duration-200 flex items-center gap-2 justify-center`;
  
  const variants = {
    primary: `${themeClasses?.primary || 'bg-indigo-600'} text-white ${themeClasses?.hover || 'hover:bg-indigo-700'} shadow-md hover:shadow-lg`,
    secondary: "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700",
    ghost: "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800",
    outline: `border-2 ${themeClasses?.border || 'border-indigo-200'} ${themeClasses?.text || 'text-indigo-600'} hover:bg-slate-50 dark:hover:bg-slate-800`
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 transition-colors ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, type = 'neutral' }) => {
  const styles = {
    neutral: "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300",
    success: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400",
    warning: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${styles[type]}`}>
      {children}
    </span>
  );
};

// --- HEADER ---

const Header = ({ userType, user, onLogout, appTheme }) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  const notifications = MOCK_NOTIFICATIONS[userType] || [];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-30 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${appTheme.themeClasses.primary} transition-colors`}>
          <BrainCircuit className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-xl text-slate-800 dark:text-white transition-colors">
          Plane.IA <span className="text-xs font-normal text-slate-500 dark:text-slate-400 ml-1 capitalize">{userType === 'teacher' ? 'Docente' : 'Estudante'}</span>
        </span>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Notificações */}
        <div className="relative">
          <Button variant="ghost" className="!p-2 relative" onClick={() => setNotifOpen(!notifOpen)}>
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>}
          </Button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50 overflow-hidden">
              <div className="p-3 border-b border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                <span className="font-semibold text-sm text-slate-700 dark:text-slate-200">Notificações</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map(notif => (
                  <div key={notif.id} className={`p-3 border-b border-slate-50 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${!notif.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}>
                    <p className="text-sm text-slate-700 dark:text-slate-300">{notif.text}</p>
                    <span className="text-xs text-slate-400 mt-1 block">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Menu Usuário */}
        <div className="relative border-l border-slate-200 dark:border-slate-700 pl-4">
          <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 p-1.5 rounded-lg transition-colors">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user.role}</p>
            </div>
            <div className={`w-10 h-10 ${appTheme.themeClasses.light} dark:bg-slate-700 rounded-full flex items-center justify-center ${appTheme.themeClasses.text} font-bold`}>
              {user.avatar}
            </div>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-50 p-2">
              <div className="p-3 mb-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase mb-3">Aparência</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2"><Moon className="w-4 h-4"/> Modo Escuro</span>
                  <button onClick={() => appTheme.setIsDark(!appTheme.isDark)} className={`w-10 h-6 rounded-full p-1 transition-colors ${appTheme.isDark ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transform transition-transform ${appTheme.isDark ? 'translate-x-4' : ''}`}></div>
                  </button>
                </div>
                <div>
                  <span className="text-sm text-slate-700 dark:text-slate-300 block mb-2">Cor de Destaque</span>
                  <div className="flex gap-2">
                    {['indigo', 'emerald', 'rose', 'violet'].map((c) => (
                      <button key={c} onClick={() => appTheme.setColor(c)} className={`w-6 h-6 rounded-full border-2 ${c === 'indigo' ? 'bg-indigo-500' : c === 'emerald' ? 'bg-emerald-500' : c === 'rose' ? 'bg-rose-500' : 'bg-violet-500'} ${appTheme.color === c ? 'border-slate-600 dark:border-white' : 'border-transparent'}`} />
                    ))}
                  </div>
                </div>
              </div>
              
              <button onClick={() => setShowPremiumModal(true)} className="w-full text-left p-3 rounded-lg hover:bg-gradient-to-r hover:from-amber-50 hover:to-orange-50 dark:hover:from-amber-900/20 dark:hover:to-orange-900/20 group border border-amber-100 dark:border-amber-900/30 mb-2 transition-all">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500 font-bold text-sm">
                  <Crown className="w-4 h-4" />
                  <span>Assinar Premium</span>
                </div>
              </button>

              <button onClick={onLogout} className="w-full text-left p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                <LogOut className="w-4 h-4" /> Sair
              </button>
            </div>
          )}
        </div>
      </div>

      {showPremiumModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-xl text-amber-600 dark:text-amber-500 inline-block"><Crown className="w-8 h-8" /></div>
               <button onClick={() => setShowPremiumModal(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Seja Premium</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">Desbloqueie todo o potencial da IA.</p>
            <Button className="w-full" themeClasses={appTheme.themeClasses}>Assinar Agora</Button>
          </div>
        </div>
      )}
    </header>
  );
};

// --- VIEWS ---

const LoginView = ({ onLogin, appTheme }) => (
  <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 flex items-center justify-center p-6 transition-colors`}>
    <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-lg ${appTheme.themeClasses.primary}`}><BrainCircuit className="w-8 h-8 text-white" /></div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white">Plane.IA</h1>
        </div>
        <p className="text-xl text-slate-600 dark:text-slate-300">Conectando desenvolvimento acadêmico e bem-estar.</p>
        <div className="grid gap-4 pt-4">
          <button onClick={() => onLogin('teacher')} className="p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:shadow-md transition-all flex items-center gap-4 text-left">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full"><Users className="w-6 h-6" /></div>
            <div><h3 className="font-bold text-slate-800 dark:text-white">Professor(a)</h3><p className="text-sm text-slate-500">Gestão e Insights</p></div>
          </button>
          <button onClick={() => onLogin('student')} className="p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:shadow-md transition-all flex items-center gap-4 text-left">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full"><Users className="w-6 h-6" /></div>
            <div><h3 className="font-bold text-slate-800 dark:text-white">Aluno(a)</h3><p className="text-sm text-slate-500">Estudos e Rotina</p></div>
          </button>
        </div>
      </div>
    </div>
  </div>
);

const TeacherDashboard = ({ onLogout, appTheme }) => {
  const [selectedStudent, setSelectedStudent] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col transition-colors">
      <Header userType="teacher" user={{ name: 'Prof. Ricardo', role: 'Ciências Exatas', avatar: 'PR' }} onLogout={onLogout} appTheme={appTheme} />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 dark:from-indigo-900 dark:to-slate-900 rounded-2xl p-6 text-white shadow-lg">
             <h2 className="text-2xl font-bold mb-2">Bom dia, Ricardo!</h2>
             <div className="flex items-start gap-3 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 mt-4">
               <Sparkles className="w-6 h-6 text-yellow-300 shrink-0" />
               <p className="text-white/90 text-sm">Sugestão: Turma 9º A com duas provas hoje. Que tal um "quebra-gelo" inicial?</p>
             </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2"><Calendar className="w-5 h-5 text-slate-400" /> Agenda de Hoje</h3>
            <div className="space-y-3">
              {TEACHER_SCHEDULE.map((item, idx) => (
                <Card key={idx} className={`p-4 flex gap-4 ${item.status === 'active' ? `border-l-4 border-l-${appTheme.color}-500` : ''}`}>
                  <div className="min-w-[80px] text-center"><span className="text-lg font-bold text-slate-700 dark:text-slate-200">{item.time}</span></div>
                  <div className="flex-1 border-l border-slate-100 dark:border-slate-700 pl-4">
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">{item.subject}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 capitalize">{item.type === 'class' ? 'Aula Regular' : 'Atividade'}</p>
                    {item.aiTip && <div className={`mt-2 text-xs ${appTheme.themeClasses.light} ${appTheme.themeClasses.text} p-2 rounded flex gap-2`}><BrainCircuit className="w-3 h-3" />{item.aiTip}</div>}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <Card className="h-full flex flex-col">
            <div className="p-5 border-b border-slate-100 dark:border-slate-700"><h3 className="font-bold text-slate-700 dark:text-white flex gap-2"><Users className="w-5 h-5 text-slate-400" /> Alunos em Foco</h3></div>
            <div className="flex-1 overflow-y-auto p-2 space-y-2 max-h-[600px]">
              {MOCK_STUDENTS.map(student => (
                <div key={student.id} onClick={() => setSelectedStudent(selectedStudent?.id === student.id ? null : student)} className={`p-3 rounded-xl cursor-pointer border transition-all ${selectedStudent?.id === student.id ? `${appTheme.themeClasses.light} ${appTheme.themeClasses.border}` : 'bg-white dark:bg-slate-800 border-transparent hover:bg-slate-50 dark:hover:bg-slate-700'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${student.status === 'needs_attention' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>{student.avatar}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{student.name}</h4>
                      <div className="flex gap-2 mt-1"><span className={`text-xs px-1.5 rounded flex gap-1 ${student.emotionalScore === 'Motivado' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>{student.emotionalScore}</span></div>
                    </div>
                  </div>
                  {selectedStudent?.id === student.id && (
                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700 animate-in fade-in">
                      <div className="mb-2 text-xs text-slate-500">Humor da semana: {student.moodHistory.join(' ')}</div>
                      <div className={`text-xs p-3 rounded-lg border mb-3 bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-300`}>{student.aiInsight}</div>
                      <Button size="sm" className="w-full" themeClasses={appTheme.themeClasses}>Ver Perfil</Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

const StudentDashboard = ({ onLogout, appTheme }) => {
  const [view, setView] = useState('dashboard');
  const [tasks, setTasks] = useState([
    { id: 1, title: "Revisar Logaritmos", subject: "Matemática", duration: "45 min", done: false },
    { id: 2, title: "Ler Cap. 4", subject: "História", duration: "30 min", done: true },
    { id: 3, title: "Exercícios", subject: "Física", duration: "60 min", done: false }
  ]);

  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col transition-colors">
      <Header userType="student" user={{ name: 'Ana Silva', role: 'Nível 5 - Focado', avatar: 'AS' }} onLogout={onLogout} appTheme={appTheme} />
      
      <main className="flex-1 max-w-lg mx-auto w-full p-4 space-y-6">
        <div className="flex p-1 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
          <button onClick={() => setView('dashboard')} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'dashboard' ? `${appTheme.themeClasses.light} ${appTheme.themeClasses.text}` : 'text-slate-500'}`}>Dashboard</button>
          <button onClick={() => setView('schedule')} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${view === 'schedule' ? `${appTheme.themeClasses.light} ${appTheme.themeClasses.text}` : 'text-slate-500'}`}>Cronograma</button>
        </div>

        {view === 'dashboard' ? (
          <>
            <Card className={`p-4 ${appTheme.themeClasses.primary} text-white border-none shadow-lg`}>
              <h2 className="text-lg font-bold mb-1">Como você está hoje?</h2>
              <div className="flex justify-between gap-2 mt-4">
                {['😫', '😕', '😐', '🙂', '🤩'].map((emoji, i) => <button key={i} className="text-2xl hover:scale-125 transition-transform">{emoji}</button>)}
              </div>
            </Card>

            <Card className={`p-5 border-l-4 border-l-${appTheme.color}-500`}>
              <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2"><Sparkles className={`w-5 h-5 ${appTheme.themeClasses.text}`} /><h3 className="font-bold text-slate-800 dark:text-white">Sugestão de Estudo</h3></div>
                  <Badge type="success">IA Ativa</Badge>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">Prova de Matemática na Quinta. Vamos de <b>Pomodoro</b>?</p>
              <div className="flex gap-3"><Button className="w-full text-sm" themeClasses={appTheme.themeClasses}>Iniciar (25 min)</Button></div>
            </Card>

            <div className="space-y-3">
               <h3 className="font-bold text-slate-700 dark:text-slate-200">Tarefas</h3>
               {tasks.map(task => (
                <div key={task.id} onClick={() => toggleTask(task.id)} className={`bg-white dark:bg-slate-800 p-4 rounded-xl border flex items-center gap-4 cursor-pointer ${task.done ? 'opacity-50' : `hover:border-${appTheme.color}-300`}`}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${task.done ? `${appTheme.themeClasses.primary} border-transparent` : 'border-slate-300'}`}>{task.done && <CheckCircle className="w-4 h-4 text-white" />}</div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${task.done ? 'line-through' : ''} text-slate-800 dark:text-slate-200`}>{task.title}</h4>
                    <span className="text-xs text-slate-500 flex items-center gap-1 mt-1"><BookOpen className="w-3 h-3"/> {task.subject} • {task.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-4 animate-in fade-in">
             <h2 className="text-xl font-bold text-slate-800 dark:text-white">Seu Cronograma</h2>
             {Object.entries(MOCK_SCHEDULE).map(([day, slots]) => (
               <Card key={day} className="p-0 overflow-hidden">
                 <div className={`px-4 py-2 ${appTheme.themeClasses.light} border-b ${appTheme.themeClasses.border}`}><span className={`font-bold ${appTheme.themeClasses.text}`}>{day}</span></div>
                 <div className="p-2">
                   {slots.map((slot, idx) => (
                     <div key={idx} className="flex items-center py-2 px-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg">
                       <div className="w-16 font-mono text-xs text-slate-500">{slot.time}</div>
                       <div className="flex-1 font-medium text-slate-700 dark:text-slate-300 text-sm">{slot.subject}</div>
                     </div>
                   ))}
                 </div>
               </Card>
             ))}
          </div>
        )}
      </main>
    </div>
  );
};

// --- PONTO DE ENTRADA DO REACT ---

function App() {
  const [userType, setUserType] = useState(null); 
  const appTheme = useAppTheme();

  return (
    <div className={`${appTheme.isDark ? 'dark' : ''} font-sans text-slate-900 antialiased transition-colors duration-300`}>
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
        {!userType && <LoginView onLogin={setUserType} appTheme={appTheme} />}
        {userType === 'teacher' && <TeacherDashboard onLogout={() => setUserType(null)} appTheme={appTheme} />}
        {userType === 'student' && <StudentDashboard onLogout={() => setUserType(null)} appTheme={appTheme} />}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);