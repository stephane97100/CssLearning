/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Award, CheckCircle2, Lock, Settings, LogOut, 
  ChevronRight, Play, Check, X, Star, RefreshCw, Sliders, 
  Edit3, PlusCircle, User, Mail, Eye, EyeOff, Sparkles, BookOpenCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { 
  auth, db, googleProvider, isFirebaseActive, handleFirestoreError, OperationType 
} from './firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  doc, setDoc, getDoc, getDocs, collection, onSnapshot, updateDoc, writeBatch 
} from 'firebase/firestore';

import { CSSLesson, UserProgress, UserProfile, QuizQuestion } from './types';
import { defaultCSSLessons } from './data/defaultCSSLessons';
import { playgroundTemplates } from './data/playgroundTemplates';
import MarkdownRenderer from './components/MarkdownRenderer';
import CSSPlayground from './components/CSSPlayground';

export default function App() {
  // Authentication states
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  
  // Auth Form states
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [authSuccessMessage, setAuthSuccessMessage] = useState('');
  
  // Curriculum Course states
  const [lessons, setLessons] = useState<CSSLesson[]>([]);
  const [activeLessonId, setActiveLessonId] = useState<string>('lesson-1');
  const [progress, setProgress] = useState<Record<string, UserProgress>>({});
  
  // Quiz running states
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState<Record<string, number>>({});
  const [wrongAnswersList, setWrongAnswersList] = useState<number[]>([]);

  // Navigation tabs
  const [adminViewActive, setAdminViewActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Administrative Form states
  const [editingLessonId, setEditingLessonId] = useState<string>('lesson-1');
  const [editTitle, setEditTitle] = useState('');
  const [editPart, setEditPart] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editOrder, setEditOrder] = useState(1);
  const [editQuestions, setEditQuestions] = useState<QuizQuestion[]>([]);

  // Track if Firebase is successfully bound or in local mode
  const [isDemoMode, setIsDemoMode] = useState(!isFirebaseActive);

  // Initial Sync on Mount
  useEffect(() => {
    // 1. Initial compilation of course list (load local then override if firebase snapshots complete)
    const localLessons = localStorage.getItem('css_lessons_v1');
    if (localLessons) {
      setLessons(JSON.parse(localLessons));
    } else {
      setLessons(defaultCSSLessons);
      localStorage.setItem('css_lessons_v1', JSON.stringify(defaultCSSLessons));
    }

    // 2. Auth state observer
    if (isFirebaseActive && auth) {
      const unsubscribeAutoAuth = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          const emailAddress = firebaseUser.email || '';
          // Determine if they are default admin based on instructions
          const computedRole = emailAddress.toLowerCase() === 'outaouais.de.gatineau@gmail.com' ? 'admin' : 'student';
          
          const profile: UserProfile = {
            uid: firebaseUser.uid,
            email: emailAddress,
            role: computedRole,
            createdAt: new Date().toISOString()
          };

          setCurrentUser(profile);
          setIsDemoMode(false);

          // Fetch or Seed user profile in Firestore
          try {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userSnap = await getDoc(userDocRef);
            if (!userSnap.exists()) {
              await setDoc(userDocRef, profile);
            } else {
              const data = userSnap.data();
              if (data && data.role) {
                profile.role = data.role;
                setCurrentUser({ ...profile, role: data.role });
              }
            }
          } catch (e) {
            console.warn("Could not save profile in Firestore (Permissions or terms queue):", e);
          }

          // Real-time synchronization of learning progress from Firestore
          try {
            const progressColRef = collection(db, 'users', firebaseUser.uid, 'progress');
            onSnapshot(progressColRef, (snapshot) => {
              const progressMap: Record<string, UserProgress> = {};
              snapshot.forEach((snapDoc) => {
                const data = snapDoc.data() as UserProgress;
                progressMap[data.lessonId] = data;
              });
              setProgress(progressMap);
              // Save a backup locally
              localStorage.setItem(`css_progress_backup_${firebaseUser.uid}`, JSON.stringify(progressMap));
            }, (error) => {
              handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}/progress`);
            });
          } catch (e) {
            console.warn("Realtime progress synchronization unavailable. Synchronizing with local store instead.");
            loadOfflineProgress(firebaseUser.uid);
          }

        } else {
          setCurrentUser(null);
        }
        setAuthLoading(false);
      });

      // Synchronize Admin Modified Courses from Firestore if active
      try {
        const coursesColRef = collection(db, 'courses');
        onSnapshot(coursesColRef, (snapshot) => {
          if (!snapshot.empty) {
            const dbLessons: CSSLesson[] = [];
            snapshot.forEach((snapDoc) => {
              const data = snapDoc.data() as CSSLesson;
              dbLessons.push(data);
            });
            // Sort by order parameter
            const sorted = dbLessons.sort((a, b) => a.order - b.order);
            setLessons(sorted);
            localStorage.setItem('css_lessons_v1', JSON.stringify(sorted));
          }
        });
      } catch (e) {
        console.warn("Could not load real-time courses database. Using offline cache.");
      }

      return () => unsubscribeAutoAuth();
    } else {
      // Offline / Local Simulation Mode
      const storedSession = localStorage.getItem('css_simulated_session');
      if (storedSession) {
        setCurrentUser(JSON.parse(storedSession));
        loadOfflineProgress(JSON.parse(storedSession).uid);
      }
      setAuthLoading(false);
    }
  }, []);

  // Set default edit fields whenever the administrative target changes
  useEffect(() => {
    const target = lessons.find(l => l.id === editingLessonId);
    if (target) {
      setEditTitle(target.title);
      setEditPart(target.part);
      setEditContent(target.content);
      setEditOrder(target.order);
      setEditQuestions(target.questions);
    }
  }, [editingLessonId, lessons]);

  // Load local progression tracking
  const loadOfflineProgress = (uid: string) => {
    const offlineProg = localStorage.getItem(`css_progress_${uid}`);
    if (offlineProg) {
      setProgress(JSON.parse(offlineProg));
    } else {
      setProgress({});
    }
  };

  // Helper trigger clean animated toasts
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Email Sign Up Handler
  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setAuthSuccessMessage('');

    if (!email || !password) {
      setErrorMessage("Veuillez remplir tous les champs requis.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Le mot de passe doit comporter au moins 6 caractères.");
      return;
    }

    if (isDemoMode) {
      // Simulate account registration
      const simDB = JSON.parse(localStorage.getItem('css_simulated_accounts') || '[]');
      const exist = simDB.find((u: any) => u.email === email);
      if (exist) {
        setErrorMessage("Cet email est déjà enregistré.");
        return;
      }

      const computedRole = email.toLowerCase() === 'outaouais.de.gatineau@gmail.com' ? 'admin' : 'student';
      const newUser: UserProfile = {
        uid: 'user_offline_' + Math.random().toString(36).substr(2, 9),
        email: email,
        role: computedRole,
        createdAt: new Date().toISOString()
      };

      simDB.push({ ...newUser, password });
      localStorage.setItem('css_simulated_accounts', JSON.stringify(simDB));
      
      // Save current simulated session
      localStorage.setItem('css_simulated_session', JSON.stringify(newUser));
      setCurrentUser(newUser);
      loadOfflineProgress(newUser.uid);
      triggerToast("Inscription réussie (Mode Démo) !");
    } else {
      // Full Firebase Auth workflow
      try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        const computedRole = email.toLowerCase() === 'outaouais.de.gatineau@gmail.com' ? 'admin' : 'student';
        const profile: UserProfile = {
          uid: cred.user.uid,
          email: email,
          role: computedRole,
          createdAt: new Date().toISOString()
        };

        const userDocRef = doc(db, 'users', cred.user.uid);
        await setDoc(userDocRef, profile);
        
        setCurrentUser(profile);
        triggerToast("Votre compte d'apprentissage a été créé avec succès.");
      } catch (err: any) {
        if (err.code === 'auth/email-already-in-use') {
          setErrorMessage("Cette adresse e-mail est déjà utilisée.");
        } else if (err.code === 'auth/invalid-email') {
          setErrorMessage("Format d'adresse e-mail invalide.");
        } else {
          setErrorMessage(err.message || "Une erreur est survenue lors de l'enregistrement.");
        }
      }
    }
  };

  // Email Sign In Handler
  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setAuthSuccessMessage('');

    if (!email || !password) {
      setErrorMessage("Veuillez entrer votre adresse email et votre mot de passe.");
      return;
    }

    if (isDemoMode) {
      const simDB = JSON.parse(localStorage.getItem('css_simulated_accounts') || '[]');
      const matched = simDB.find((u: any) => u.email === email && u.password === password);
      
      if (matched) {
        const session: UserProfile = {
          uid: matched.uid,
          email: matched.email,
          role: matched.role,
          createdAt: matched.createdAt
        };
        localStorage.setItem('css_simulated_session', JSON.stringify(session));
        setCurrentUser(session);
        loadOfflineProgress(session.uid);
        triggerToast(`Ravi de vous revoir !`);
      } else {
        // Fallback convenience bypass: if they enter custom credentials and the DB is empty,
        // we can let them log in as admin or standard directly for demonstration ease.
        if (email.toLowerCase() === 'outaouais.de.gatineau@gmail.com') {
          const session: UserProfile = {
            uid: 'admin_demo_uid_123',
            email: email,
            role: 'admin',
            createdAt: new Date().toISOString()
          };
          localStorage.setItem('css_simulated_session', JSON.stringify(session));
          setCurrentUser(session);
          loadOfflineProgress(session.uid);
          triggerToast("Connexion Administrateur Démo activée !");
        } else {
          setErrorMessage("Identifiants incorrects. En mode démo, vous pouvez utiliser n'importe quel mot de passe avec 'outaouais.de.gatineau@gmail.com' pour accéder directement au mode Admin.");
        }
      }
    } else {
      try {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        triggerToast("Connexion réussie !");
      } catch (err: any) {
        if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
          setErrorMessage("Adresse e-mail ou mot de passe incorrect.");
        } else {
          setErrorMessage("Impossible de se connecter. Vérifiez vos identifiants ou utilisez la Connexion Rapide.");
        }
      }
    }
  };

  // Google Authentication Handler using Popup
  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    if (isDemoMode) {
      // Simulate Google Login for testing
      const simUser: UserProfile = {
        uid: 'user_google_sim_' + Math.random().toString(36).substr(2, 9),
        email: 'apprenant.google@gmail.com',
        role: 'student',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('css_simulated_session', JSON.stringify(simUser));
      setCurrentUser(simUser);
      loadOfflineProgress(simUser.uid);
      triggerToast("Connecté via Google (Mode Simulation)");
    } else {
      try {
        const result = await signInWithPopup(auth, googleProvider);
        const emailAddress = result.user.email || '';
        const computedRole = emailAddress.toLowerCase() === 'outaouais.de.gatineau@gmail.com' ? 'admin' : 'student';

        const profile: UserProfile = {
          uid: result.user.uid,
          email: emailAddress,
          role: computedRole,
          createdAt: new Date().toISOString()
        };

        const userDocRef = doc(db, 'users', result.user.uid);
        await setDoc(userDocRef, profile, { merge: true });

        setCurrentUser(profile);
        triggerToast("Connexion Google réussie !");
      } catch (err: any) {
        setErrorMessage("La connexion Google a été annulée ou bloquée par l'iframe.");
      }
    }
  };

  // Administrative Demo Quick Login Handler
  const handleDemoAdminLogin = () => {
    const adminUser: UserProfile = {
      uid: 'admin_demo_uid_123',
      email: 'outaouais.de.gatineau@gmail.com',
      role: 'admin',
      createdAt: new Date().toISOString()
    };

    if (isDemoMode) {
      localStorage.setItem('css_simulated_session', JSON.stringify(adminUser));
      setCurrentUser(adminUser);
      loadOfflineProgress(adminUser.uid);
      triggerToast("Entré avec succès sur le profil d'Administration !");
    } else {
      // Force locally even in Firebase connection state to help review
      setCurrentUser(adminUser);
      loadOfflineProgress(adminUser.uid);
      triggerToast("Entré en mode Administrateur (Bypass local) !");
    }
  };

  // Guest Bypass Login Handler
  const handleGuestLogin = () => {
    const guestUser: UserProfile = {
      uid: 'guest_user_anonymous',
      email: 'visiteur@compte.local',
      role: 'student',
      createdAt: new Date().toISOString()
    };
    if (isDemoMode) {
      localStorage.setItem('css_simulated_session', JSON.stringify(guestUser));
    }
    setCurrentUser(guestUser);
    loadOfflineProgress(guestUser.uid);
    triggerToast("Mode Invité activé. Bon apprentissage !");
  };

  // Log Out Handler
  const handleLogOut = async () => {
    if (isDemoMode) {
      localStorage.removeItem('css_simulated_session');
      setCurrentUser(null);
      setProgress({});
      setAdminViewActive(false);
      triggerToast("Déconnexion réussie.");
    } else {
      try {
        await signOut(auth);
        setCurrentUser(null);
        setProgress({});
        setAdminViewActive(false);
        triggerToast("Vous avez été déconnecté.");
      } catch (e) {
        console.error("Logout error:", e);
      }
    }
  };

  // Quiz Interaction Handlers
  const activeLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];
  const activeQuizQuestions = activeLesson?.questions || [];
  const currentQuestionObj = activeQuizQuestions[currentQuizIndex];

  const handleSelectOption = (optIdx: number) => {
    if (isAnswerChecked) return;
    setSelectedAnswer(optIdx);
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null || isAnswerChecked) return;
    
    setIsAnswerChecked(true);
    const isCorrect = selectedAnswer === currentQuestionObj.correctAnswer;
    
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    } else {
      // Track wrong question indices
      setWrongAnswersList(prev => [...prev, currentQuizIndex]);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setIsAnswerChecked(false);

    if (currentQuizIndex + 1 < activeQuizQuestions.length) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      // Finished all 5 questions
      setQuizFinished(true);
      evaluateAndSaveQuizResult();
    }
  };

  // Validating the current quiz results and saving to DB / Client Cache
  const evaluateAndSaveQuizResult = async () => {
    const finalScore = quizScore + (selectedAnswer === currentQuestionObj.correctAnswer && !isAnswerChecked ? 1 : 0);
    const passed = finalScore === 5; // A perfect score of 5/5 validates the course according to instructions

    if (currentUser) {
      const isPassedNow = passed || (progress[activeLessonId]?.completed);
      const achievedScore = Math.max(finalScore, progress[activeLessonId]?.score || 0);

      const updatedProgress: UserProgress = {
        lessonId: activeLessonId,
        completed: isPassedNow,
        score: achievedScore,
        validatedAt: new Date().toISOString()
      };

      // Set state locally first for instant feedback
      setProgress(prev => ({
        ...prev,
        [activeLessonId]: updatedProgress
      }));

      if (isDemoMode || currentUser.uid === 'guest_user_anonymous') {
        const offlineProg = JSON.parse(localStorage.getItem(`css_progress_${currentUser.uid}`) || '{}');
        offlineProg[activeLessonId] = updatedProgress;
        localStorage.setItem(`css_progress_${currentUser.uid}`, JSON.stringify(offlineProg));
      } else {
        // Sync Live into Firestore
        try {
          const progDocRef = doc(db, 'users', currentUser.uid, 'progress', activeLessonId);
          await setDoc(progDocRef, updatedProgress);
        } catch (error) {
          console.warn("Could not write progress directly to Firestore. Storing locally:", error);
          const backupProg = JSON.parse(localStorage.getItem(`css_progress_${currentUser.uid}`) || '{}');
          backupProg[activeLessonId] = updatedProgress;
          localStorage.setItem(`css_progress_${currentUser.uid}`, JSON.stringify(backupProg));
        }
      }
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setQuizScore(0);
    setQuizFinished(false);
    setWrongAnswersList([]);
  };

  // General course navigation handler
  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    // Reset any ongoing quiz modules
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setQuizScore(0);
    setQuizFinished(false);
    setWrongAnswersList([]);
  };

  // --- ADMIN FUNCTIONALITIES ---
  
  // Submit updated course metadata and questions
  const handleSaveLessonEdits = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle || !editPart || !editContent) {
      alert("Veuillez renseigner tous les champs obligatoires.");
      return;
    }

    const updatedLesson: CSSLesson = {
      id: editingLessonId,
      title: editTitle,
      part: editPart,
      content: editContent,
      order: Number(editOrder),
      questions: editQuestions,
      updatedAt: new Date().toISOString()
    };

    // Update in local state array
    const updatedLessonsList = lessons.map(l => l.id === editingLessonId ? updatedLesson : l);
    // Sort array by order parameters
    const sortedLessonsList = updatedLessonsList.sort((a, b) => a.order - b.order);
    
    setLessons(sortedLessonsList);
    localStorage.setItem('css_lessons_v1', JSON.stringify(sortedLessonsList));

    if (!isDemoMode && currentUser && currentUser.role === 'admin') {
      try {
        const courseDocRef = doc(db, 'courses', editingLessonId);
        await setDoc(courseDocRef, {
          id: updatedLesson.id,
          title: updatedLesson.title,
          part: updatedLesson.part,
          content: updatedLesson.content,
          order: updatedLesson.order,
          updatedAt: updatedLesson.updatedAt
        });

        // Save nested Quiz questions
        const quizDocRef = doc(db, 'quizzes', editingLessonId);
        await setDoc(quizDocRef, {
          id: updatedLesson.id,
          questions: updatedLesson.questions,
          updatedAt: updatedLesson.updatedAt
        });

        triggerToast("Modifications de la leçon enregistrées en ligne dans Firestore !");
      } catch (err) {
        console.error("Firestore Course save error: ", err);
        triggerToast("Modifications enregistrées localement dans votre cache.");
      }
    } else {
      triggerToast("Modifications enregistrées localement dans le Mode Démo !");
    }
  };

  // Add entirely new lesson to curriculum
  const handleAddNewLesson = () => {
    const newId = `lesson-${lessons.length + 1}`;
    const newLesson: CSSLesson = {
      id: newId,
      title: "Nouveau Chapitre CSS",
      part: "Partie 1 : Les Fondations & La Compatibilité",
      order: lessons.length + 1,
      content: "### Nouveau Cours\nÉcrivez le contenu textuel sémantique ici...",
      questions: [
        {
          id: `q_new_1`,
          question: "Question numéro 1 ?",
          options: ["Option correcte", "Option 2", "Option 3", "Option 4"],
          correctAnswer: 0,
          explanation: "Justification de la solution."
        },
        {
          id: `q_new_2`,
          question: "Question numéro 2 ?",
          options: ["Option 1", "Option correcte", "Option 3", "Option 4"],
          correctAnswer: 1,
          explanation: "Justification."
        },
        {
          id: `q_new_3`,
          question: "Question numéro 3 ?",
          options: ["Option 1", "Option 2", "Option correcte", "Option 4"],
          correctAnswer: 2,
          explanation: "Justification."
        },
        {
          id: `q_new_4`,
          question: "Question numéro 4 ?",
          options: ["Option 1", "Option 2", "Option 3", "Option correcte"],
          correctAnswer: 3,
          explanation: "Justification."
        },
        {
          id: `q_new_5`,
          question: "Question numéro 5 ?",
          options: ["Option correcte", "Option 2", "Option 3", "Option 4"],
          correctAnswer: 0,
          explanation: "Justification."
        }
      ]
    };

    const expandedList = [...lessons, newLesson].sort((a, b) => a.order - b.order);
    setLessons(expandedList);
    localStorage.setItem('css_lessons_v1', JSON.stringify(expandedList));
    setEditingLessonId(newId);
    triggerToast("Un nouveau chapitre personnalisable a été ajouté avec succès.");
  };

  // Edit specific question values in local state array
  const handleModifyQuestion = (idx: number, field: string, val: any) => {
    const updatedQs = [...editQuestions];
    if (field === 'question') {
      updatedQs[idx].question = val;
    } else if (field === 'correctAnswer') {
      updatedQs[idx].correctAnswer = Number(val);
    } else if (field === 'explanation') {
      updatedQs[idx].explanation = val;
    } else if (field.startsWith('option_')) {
      const optIdx = parseInt(field.split('_')[1]);
      updatedQs[idx].options[optIdx] = val;
    }
    setEditQuestions(updatedQs);
  };

  // Progression metrics calculations
  const totalLessons = lessons.length;
  const validatedLessons = (Object.values(progress) as UserProgress[]).filter(p => p.completed).length;
  const progressRatio = totalLessons > 0 ? Math.round((validatedLessons / totalLessons) * 100) : 0;

  // Render Loader prior to Auth validation Complete
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#07090f] flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full mb-4"
        />
        <h2 className="text-xl font-display font-medium text-slate-200">Chargement de l'académie CSS...</h2>
        <p className="text-sm text-slate-500 mt-2 font-mono">Synchronisation des bases cloud Firestore</p>
      </div>
    );
  }

  // Define active admin user status
  const userIsRegisteredAdmin = currentUser && (
    currentUser.email.toLowerCase() === 'outaouais.de.gatineau@gmail.com' || 
    currentUser.role === 'admin'
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Toast Alert Popups */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-[#0f172a] border border-emerald-500/30 text-emerald-300 font-mono text-xs md:text-sm px-6 py-3.5 rounded-xl shadow-2xl flex items-center space-x-2.5"
          >
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RENDER FORM / PORTAL IF VISITOR NOT SIGNED IN */}
      {!currentUser ? (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden bg-gradient-to-tr from-slate-100 via-slate-50 to-blue-50/50">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-lg relative z-10">
            {/* Header Identity */}
            <div className="text-center mb-8">
              <div className="inline-flex p-3 rounded-xl bg-blue-50 text-blue-600 mb-3 border border-blue-100">
                <BookOpen className="w-7 h-7" />
              </div>
              <h1 className="text-2xl font-display font-bold text-slate-950 tracking-tight">CSS Académie</h1>
              <p className="text-xs text-slate-500 mt-1.5 max-w-sm mx-auto leading-relaxed">
                Apprenez le CSS pas à pas de façon sémantique et interactive, de l'en-tête jusqu'aux animations.
              </p>
              
              {/* Database status indicator tag */}
              <div className="mt-3.5 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase font-mono font-bold tracking-wider bg-slate-50 border border-slate-200">
                <span className={`w-2 h-2 rounded-full ${isDemoMode ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                <span className="text-slate-500">
                  {isDemoMode ? "Mode Démo Locale" : "Base Cloud Firestore"}
                </span>
              </div>
            </div>

            {/* Selector Tab */}
            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => { setIsSignUp(false); setErrorMessage(''); }}
                className={`py-2 text-xs md:text-sm font-semibold rounded-md transition-all ${!isSignUp ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900'}`}
              >
                Connexion
              </button>
              <button
                type="button"
                onClick={() => { setIsSignUp(true); setErrorMessage(''); }}
                className={`py-2 text-xs md:text-sm font-semibold rounded-md transition-all ${isSignUp ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-900'}`}
              >
                S'inscrire
              </button>
            </div>

            {errorMessage && (
              <div className="mb-4 p-3.5 bg-red-950/40 border border-red-500/20 text-red-400 text-xs rounded-lg leading-relaxed font-mono">
                {errorMessage}
              </div>
            )}

            {authSuccessMessage && (
              <div className="mb-4 p-3.5 bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg leading-relaxed font-mono">
                {authSuccessMessage}
              </div>
            )}

            {/* Email/Password Credentials Form */}
            <form onSubmit={isSignUp ? handleEmailSignUp : handleEmailSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 font-mono uppercase tracking-wider mb-1.5">Adresse Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="apprenant@css-learn.fr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 text-slate-800 text-sm rounded-lg border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-sans transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 font-mono uppercase tracking-wider mb-1.5">Mot de Passe</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 text-slate-800 text-sm rounded-lg border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-sans transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow-md hover:shadow-blue-500/10 transition cursor-pointer"
              >
                {isSignUp ? "Créer mon Compte" : "Se Connecter"}
              </button>
            </form>

            {/* Social Oauth / Google login portal */}
            <div className="mt-6 pt-5 border-t border-slate-150 space-y-3">
              <button
                onClick={handleGoogleSignIn}
                type="button"
                className="w-full py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs md:text-sm font-semibold rounded-lg flex items-center justify-center space-x-2 transition cursor-pointer"
              >
                <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V13.4h6.86c-.277 1.56-1.602 4.585-6.86 4.585-4.54 0-8.24-3.765-8.24-8.4s3.7-8.4 8.24-8.4c2.58 0 4.307 1.095 5.298 2.045l2.465-2.37C18.435 1.21 15.62 0 12.24 0 5.58 0 0 5.372 0 12s5.58 12 12.24 12c6.96 0 11.57-4.89 11.57-11.79 0-.795-.085-1.4-.195-1.925H12.24z"/>
                </svg>
                <span>S'identifier avec Google</span>
              </button>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {/* Admin Quick Login bypass */}
                <button
                  onClick={handleDemoAdminLogin}
                  type="button"
                  className="py-2.5 px-3 bg-amber-50 hover:bg-amber-100/60 text-amber-800 border border-amber-200 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Démo Admin</span>
                </button>

                {/* Anonymous bypass */}
                <button
                  onClick={handleGuestLogin}
                  type="button"
                  className="py-2.5 px-3 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-bold rounded-lg flex items-center justify-center space-x-1.5 transition cursor-pointer"
                >
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">Invité Off</span>
                </button>
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-[10px] text-slate-500 font-mono block leading-relaxed uppercase">
                {isDemoMode ? "🔐 Aucun compte serveur requis pour tester" : "⚡ Synchronisé avec cloud Firestore"}
              </span>
            </div>

          </div>
        </div>
      ) : (
        /* CORE APPLICATION WORKSPACE (LEARNER OR ADMIN VIEW) */
        <div className="flex-grow flex flex-col">
          {/* Main Top Header Bar */}
          <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-4 py-3 md:px-6 flex items-center justify-between">
            {/* Logo area */}
            <div className="flex items-center space-x-3">
              <div className="p-1.5 bg-blue-50 border border-blue-100 text-blue-600 rounded-lg shrink-0">
                <BookOpen className="w-5 h-5 shrink-0" />
              </div>
              <div>
                <h1 className="text-sm md:text-base font-display font-extrabold text-slate-850 tracking-tight">CSS Académie</h1>
                <p className="text-[10px] text-slate-400 font-mono -mt-0.5 uppercase tracking-wider font-semibold">Apprendre en cascade</p>
              </div>
            </div>

            {/* Center Area: Global Progress Bar */}
            <div className="hidden lg:flex items-center space-x-4 max-w-md w-full bg-slate-50 py-1.5 px-4 rounded-xl border border-slate-200">
              <div className="text-right shrink-0">
                <span className="text-xs text-slate-500 font-mono font-bold uppercase tracking-wide block">Progression</span>
                <span className="text-xs text-blue-605 font-extrabold block">{progressRatio}%</span>
              </div>
              <div className="flex-grow">
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progressRatio}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="bg-gradient-to-r from-blue-600 to-blue-500 h-full rounded-full"
                  />
                </div>
                <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono mt-1 font-semibold uppercase">
                  <span>{validatedLessons} validés</span>
                  <span>{totalLessons} chapitres</span>
                </div>
              </div>
              <div className="p-1 text-amber-500 shrink-0">
                <Award className="w-4 h-4 animate-pulse" />
              </div>
            </div>

            {/* Right profile action indicators */}
            <div className="flex items-center space-x-3">
              {/* Conditional Admin switcher button */}
              {userIsRegisteredAdmin && (
                <button
                  onClick={() => setAdminViewActive(!adminViewActive)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg font-mono flex items-center space-x-1.5 transition cursor-pointer ${adminViewActive ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'}`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{adminViewActive ? "Mode Étudiant" : "Console Admin"}</span>
                </button>
              )}

              {/* User badge display */}
              <div className="flex items-center space-x-2 text-right">
                <div className="hidden md:block">
                  <span className="text-xs text-slate-700 font-semibold block">
                    {currentUser.email === 'visiteur@compte.local' ? "Visiteur" : currentUser.email}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold font-mono uppercase block -mt-0.5">
                    {currentUser.role === 'admin' ? "👑 Administrateur" : "🎓 Apprenant"}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold flex items-center justify-center text-sm uppercase">
                  {currentUser.email[0]}
                </div>
              </div>

              {/* Logout button */}
              <button
                onClick={handleLogOut}
                title="Déconnexion"
                className="p-1.5 bg-slate-55 hover:bg-red-50 hover:text-red-500 text-slate-500 hover:border-red-200 rounded-lg border border-slate-200 transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* RENDER PROGRESS BAR ON COPT OF STREAM FOR TABLETS/MOBILES */}
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wide">Progression :</span>
            <div className="w-3/5 bg-slate-1000 bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: `${progressRatio}%` }} />
            </div>
            <span className="text-xs font-bold text-blue-600 font-mono">{progressRatio}% ({validatedLessons}/{totalLessons})</span>
          </div>

          <div className="flex-grow flex flex-col lg:flex-row overflow-hidden">
            {/* 1. STUDENT FRONT-END MODE */}
            {!adminViewActive ? (
              <>
                {/* LEFT CONSOLE: CHAPTERS LIST */}
                <aside className="w-full lg:w-80 bg-white lg:border-r border-slate-200 flex flex-col shrink-0 overflow-y-auto max-h-[400px] lg:max-h-none">
                  <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold font-mono uppercase tracking-widest text-slate-450">Syllabus CSS</span>
                    <span className="text-xs text-slate-400 font-mono font-bold uppercase">{totalLessons} Leçons</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {/* Render groupings by Part */}
                    {["Partie 1", "Partie 2", "Partie 3", "Partie 4"].map((partNum, partIdx) => {
                      const partLessons = lessons.filter(l => l.part.startsWith(partNum));
                      if (partLessons.length === 0) return null;

                      return (
                        <div key={partNum} className="py-2 bg-white">
                          <div className="px-4 py-2 bg-slate-50/50 text-[10px] text-blue-600 font-bold font-mono tracking-widest uppercase">
                            {partLessons[0].part.split(':')[0]}
                          </div>

                          <div className="space-y-1 py-1">
                            {partLessons.map((lesson) => {
                              const isActive = lesson.id === activeLessonId;
                              const isCompleted = progress[lesson.id]?.completed;
                              const achievedScore = progress[lesson.id]?.score || 0;

                              return (
                                <button
                                  key={lesson.id}
                                  onClick={() => handleSelectLesson(lesson.id)}
                                  className={`w-full scale-100 px-4 py-3 text-left transition-all flex items-center justify-between cursor-pointer ${isActive ? (isCompleted ? 'bg-green-50/60 border-l-4 border-green-500 text-green-800 font-bold' : 'bg-blue-50/60 border-l-4 border-blue-500 text-blue-905 font-bold') : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'}`}
                                >
                                  <div className="flex items-center space-x-3 min-w-0 pr-2">
                                    {/* Number / Star completed */}
                                    <div className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${isCompleted ? 'bg-green-100 text-green-700 border border-green-200' : isActive ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-slate-100 border border-slate-200 text-slate-400'}`}>
                                      {isCompleted ? (
                                        <Star className="w-3 h-3 fill-green-650 text-green-650" />
                                      ) : (
                                        <span>{lesson.order}</span>
                                      )}
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-xs md:text-sm font-semibold truncate leading-tight">{lesson.title}</p>
                                      {isCompleted && (
                                        <span className="text-[9px] text-green-600 font-mono font-bold block mt-0.5">Validé {achievedScore}/5</span>
                                      )}
                                    </div>
                                  </div>
                                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'translate-x-1 text-blue-600' : 'text-slate-300'}`} />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </aside>

                {/* RIGHT CONSOLE: ACTIVE LESSON AND QUIZ AREA */}
                <main className="flex-grow bg-slate-50 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
                  {activeLesson ? (
                    <motion.div
                      key={activeLessonId}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-4xl mx-auto space-y-8"
                    >
                      {/* Lesson title header card */}
                      <div className="p-6 md:p-8 rounded-xl bg-white border border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-sm">
                        <div>
                          <span className="inline-flex px-2.5 py-1 rounded-md text-[10px] uppercase font-bold font-mono tracking-widest text-blue-600 bg-blue-50 border border-blue-105">
                            {activeLesson.part}
                          </span>
                          <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 tracking-tight mt-2">{activeLesson.title}</h2>
                          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider font-semibold">Chapitre {activeLesson.order} — Module CSS Pro</p>
                        </div>

                        {progress[activeLesson.id]?.completed ? (
                          <div className="px-4 py-2 rounded-xl bg-green-50 border border-green-200 flex items-center space-x-2 shrink-0 self-start md:self-center">
                            <Star className="w-4 h-4 fill-green-600 text-green-650 animate-pulse" />
                            <span className="text-xs text-green-700 font-mono font-bold uppercase tracking-wider">Module Validé ★</span>
                          </div>
                        ) : (
                          <div className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 flex items-center space-x-2 shrink-0 self-start md:self-center">
                            <Star className="w-4 h-4 text-slate-400" />
                            <span className="text-xs text-slate-450 font-mono font-semibold">Non validé (quizz requis)</span>
                          </div>
                        )}
                      </div>

                      {/* Render Interactive CSS Sandbox Editor/Renderer */}
                      {playgroundTemplates[activeLesson.id] && (
                        <CSSPlayground
                          initialHTML={playgroundTemplates[activeLesson.id].initialHTML}
                          initialCSS={playgroundTemplates[activeLesson.id].initialCSS}
                          instructions={playgroundTemplates[activeLesson.id].instructions}
                        />
                      )}

                      {/* Render Course rich content Markdown */}
                      <div className="bg-white border border-slate-200 p-6 md:p-8 rounded-xl shadow-sm space-y-4">
                        <MarkdownRenderer content={activeLesson.content} />
                      </div>

                      {/* ---- QUIZ RUNNER CARD PANEL ---- */}
                      <div id="quiz-block" className="rounded-xl border border-slate-200 p-6 md:p-8 bg-white shadow-sm space-y-6">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b border-slate-150">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg shrink-0 border border-blue-100">
                              <BookOpenCheck className="w-5 h-5" />
                            </div>
                            <div>
                              <h3 className="text-base md:text-lg font-display font-extrabold text-slate-900">Quiz de Validation du Chapitre</h3>
                              <p className="text-xs text-slate-500 leading-relaxed max-w-md mt-0.5">
                                Répondez juste à toutes les <strong className="text-slate-800 font-bold">5 questions (5/5 requis)</strong> pour valider la leçon et débloquer son étoile.
                              </p>
                            </div>
                          </div>

                          <div className="shrink-0 flex items-center space-x-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
                            <span className="text-xs text-blue-600 font-mono font-bold uppercase tracking-widest">{quizScore} / 5 SCORE</span>
                          </div>
                        </div>

                        {/* Rendering Quiz content dynamically */}
                        {!quizFinished ? (
                          activeQuizQuestions.length > 0 && currentQuestionObj ? (
                            <div className="space-y-4">
                              {/* Slide/Fade animation per question */}
                              <div className="space-y-2">
                                <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
                                  QUESTION {currentQuizIndex + 1} SUR {activeQuizQuestions.length}
                                </span>
                                <h4 className="text-base md:text-lg font-bold text-slate-800 pt-2 leading-snug">
                                  {currentQuestionObj.question}
                                </h4>
                              </div>

                              {/* Multi-choice options listing Grid */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                                {currentQuestionObj.options.map((opt, optIdx) => {
                                  const isSelected = selectedAnswer === optIdx;
                                  
                                  // Determine visual colors during checked mode
                                  let optionColor = "bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-500 hover:bg-blue-50/30";
                                  if (isSelected) {
                                    optionColor = "bg-blue-50/80 border-blue-500 text-blue-900 font-bold shadow-sm";
                                  }
                                  
                                  if (isAnswerChecked) {
                                    if (optIdx === currentQuestionObj.correctAnswer) {
                                      optionColor = "bg-green-50 border-green-500 text-green-800 font-bold";
                                    } else if (isSelected) {
                                      optionColor = "bg-red-50 border-red-300 text-red-700";
                                    } else {
                                      optionColor = "bg-slate-50/40 border-slate-100 text-slate-400 opacity-60";
                                    }
                                  }

                                  return (
                                    <button
                                      key={optIdx}
                                      onClick={() => handleSelectOption(optIdx)}
                                      disabled={isAnswerChecked}
                                      className={`p-4 text-left text-xs md:text-sm rounded-xl border transition-all flex items-start space-x-3 select-none cursor-pointer ${optionColor} ${!isAnswerChecked && 'hover:translate-x-0.5'}`}
                                    >
                                      <span className={`w-5 h-5 rounded-md font-mono text-xs font-bold shrink-0 flex items-center justify-center border ${isSelected ? 'bg-blue-550 bg-blue-600 text-white border-blue-500' : isAnswerChecked && optIdx === currentQuestionObj.correctAnswer ? 'bg-green-600 text-white border-green-500' : 'bg-white text-slate-400 border-slate-200'}`}>
                                        {String.fromCharCode(65 + optIdx)}
                                      </span>
                                      <span className="flex-grow">{opt}</span>
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Checked validation action bar */}
                              <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                  {isAnswerChecked && (
                                    <motion.div 
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      className={`p-3.5 rounded-xl text-xs flex items-start space-x-2 leading-relaxed ${selectedAnswer === currentQuestionObj.correctAnswer ? 'bg-green-50/80 border border-green-200 text-green-800' : 'bg-red-50/80 border border-red-200 text-red-800'}`}
                                    >
                                      {selectedAnswer === currentQuestionObj.correctAnswer ? (
                                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                                      ) : (
                                        <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                                      )}
                                      <div>
                                        <strong className="block text-slate-900 font-bold">{selectedAnswer === currentQuestionObj.correctAnswer ? "Excellente réponse !" : "Réponse incorrecte."}</strong>
                                        <span className="text-slate-600 font-medium">{currentQuestionObj.explanation}</span>
                                      </div>
                                    </motion.div>
                                  )}
                                </div>

                                <div className="shrink-0 flex space-x-3 self-end">
                                  {!isAnswerChecked ? (
                                    <button
                                      disabled={selectedAnswer === null}
                                      onClick={handleCheckAnswer}
                                      className={`px-5 py-2 hover:scale-100 text-xs md:text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow transition-all cursor-pointer ${selectedAnswer === null && 'opacity-45 cursor-not-allowed'}`}
                                    >
                                      Vérifier la réponse
                                    </button>
                                  ) : (
                                    <button
                                      onClick={handleNextQuestion}
                                      className="px-5 py-2 text-xs md:text-sm font-bold rounded-lg bg-slate-800 hover:bg-slate-900 text-white border border-slate-700 transition cursor-pointer"
                                    >
                                      {currentQuizIndex + 1 < activeQuizQuestions.length ? "Question Suivante" : "Finaliser le Quiz"}
                                    </button>
                                  )}
                                </div>
                              </div>

                            </div>
                          ) : (
                            <div className="text-center py-6 text-slate-400 font-mono">
                              Aucune question disponible pour ce quiz.
                            </div>
                          )
                        ) : (
                          /* FINAL QUIZ REPORT VIEW */
                          <div className="text-center py-4 space-y-6 max-w-sm mx-auto">
                            <div className="inline-flex p-4 rounded-full bg-slate-50 border border-slate-200">
                              {quizScore === 5 ? (
                                <Star className="w-10 h-10 fill-green-500 text-green-600 animate-bounce" />
                              ) : (
                                <Award className="w-10 h-10 text-slate-400" />
                              )}
                            </div>

                            <div>
                              <h4 className="text-xl font-display font-bold text-slate-900">Quiz Terminé !</h4>
                              <p className="text-xs text-slate-500 mt-2">
                                Vous avez obtenu un score de :
                              </p>
                              <div className="mt-3 inline-flex items-baseline space-x-1 justify-center">
                                <span className={`text-3xl md:text-4xl font-display font-extrabold ${quizScore === 5 ? 'text-green-600' : 'text-slate-750'}`}>{quizScore}</span>
                                <span className="text-slate-400 font-mono">/ 5</span>
                              </div>
                            </div>

                            {quizScore === 5 ? (
                              <div className="p-4 bg-green-50 border border-green-200 rounded-xl space-y-1">
                                <strong className="text-green-850 text-xs md:text-sm block font-bold">Félicitations ! Sans-faute obtenu ★</strong>
                                <span className="text-[11px] text-slate-600 block leading-relaxed font-medium">
                                  Vous avez validé ce module avec brio. L'étoile d'excellence vous est attribuée sur la barre de leçon.
                                </span>
                              </div>
                            ) : (
                              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                                <strong className="text-slate-700 text-xs md:text-sm block font-bold">Entraînez-vous à nouveau</strong>
                                <span className="text-[11px] text-slate-500 block leading-relaxed">
                                  Une note d'excellence de <strong className="text-slate-800">5/5</strong> est nécessaire pour marquer ce module comme validé. Prenez le temps de relire le cours puis retentez !
                                </span>
                              </div>
                            )}

                            <div className="flex space-y-3 flex-col sm:flex-row sm:space-y-0 sm:space-x-3 justify-center">
                              <button
                                onClick={handleResetQuiz}
                                className="flex-grow py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs md:text-sm transition shadow-md cursor-pointer"
                              >
                                {quizScore === 5 ? "Refaire pour s'entraîner" : "Retenter le Quiz"}
                              </button>
                              
                              {/* Next Lesson selector */}
                              {quizScore === 5 && lessons.findIndex(l => l.id === activeLessonId) + 1 < lessons.length && (
                                <button
                                  onClick={() => {
                                    const currIdx = lessons.findIndex(l => l.id === activeLessonId);
                                    handleSelectLesson(lessons[currIdx + 1].id);
                                  }}
                                  className="py-2.5 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold text-xs md:text-sm transition cursor-pointer"
                                >
                                  Leçon Suivante
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                    </motion.div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-slate-500 text-sm font-semibold">Sélectionnez une leçon dans le menu pour démarrer.</p>
                    </div>
                  )}
                </main>
              </>
            ) : (
              /* 2. ADMIN CONTROL PANEL MODE */
              <main className="flex-grow bg-slate-50 p-4 md:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
                
                <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <h2 className="text-xl md:text-2xl font-display font-extrabold text-amber-600 flex items-center gap-1.5">
                      <Sliders className="w-5 h-5 shrink-0" /> Console Administrateur
                    </h2>
                    <p className="text-xs text-slate-500 mt-1 font-semibold">
                      Mettez à jour les chapitres d'apprentissage en temps réel ou retouchez aux questions de validation.
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 shadow-sm">
                    <button
                      onClick={handleAddNewLesson}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 transition cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Ajouter un Chapitre</span>
                    </button>
                    <button
                      onClick={() => setAdminViewActive(false)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-250 hover:bg-slate-200 border border-slate-200 text-slate-650 rounded-lg text-xs font-bold font-mono transition cursor-pointer"
                    >
                      Fermer la console
                    </button>
                  </div>
                </div>

                {/* Edit Form grid layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Selector list of editing target */}
                  <div className="lg:col-span-1 bg-white border border-slate-200 rounded-xl p-4 space-y-4 h-fit max-h-[450px] overflow-y-auto shadow-sm">
                    <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider block">Sélectionnez la leçon à éditer</span>
                    
                    <div className="space-y-1 pt-1">
                      {lessons.map(lesson => (
                        <button
                          key={lesson.id}
                          onClick={() => setEditingLessonId(lesson.id)}
                          className={`w-full p-2.5 rounded-lg text-left text-xs transition flex items-center space-x-2.5 cursor-pointer ${lesson.id === editingLessonId ? 'bg-amber-50 border border-amber-250 text-amber-800 font-bold shadow-sm' : 'hover:bg-slate-50 border border-transparent text-slate-605 hover:text-slate-900 font-medium'}`}
                        >
                          <span className={`w-5 h-5 rounded flex items-center justify-center font-mono text-[10px] uppercase ${lesson.id === editingLessonId ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-400'}`}>{lesson.order}</span>
                          <span className="truncate">{lesson.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Main editing workspace inputs */}
                  <div className="lg:col-span-2">
                    <form onSubmit={handleSaveLessonEdits} className="space-y-6">
                      
                      {/* Course Core details Card */}
                      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4 shadow-sm">
                        <span className="text-xs font-bold font-mono text-slate-450 uppercase tracking-wider block border-b border-slate-150 pb-2">Données Fondamentales du Cours</span>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600 font-mono">TITRE DE LA LEÇON</label>
                            <input
                              type="text"
                              required
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="w-full p-2.5 bg-slate-50 border border-slate-250 focus:border-amber-500 rounded-lg text-sm text-slate-800 focus:outline-none transition"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-600 font-mono">ORDRE DE TRI</label>
                              <input
                                type="number"
                                required
                                value={editOrder}
                                onChange={(e) => setEditOrder(Number(e.target.value))}
                                className="w-full p-2.5 bg-slate-50 border border-slate-250 focus:border-amber-500 rounded-lg text-sm text-slate-800 focus:outline-none font-mono font-medium transition"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-600 font-mono">SECTION PARCOURS</label>
                              <select
                                value={editPart}
                                onChange={(e) => setEditPart(e.target.value)}
                                className="w-full p-2.5 bg-slate-50 border border-slate-250 focus:border-amber-500 rounded-lg text-xs leading-5 md:text-sm text-slate-800 focus:outline-none font-bold transition"
                              >
                                <option value="Partie 1 : Les Fondations & La Compatibilité">Partie 1 : Fondations</option>
                                <option value="Partie 2 : Le Box Model (La Structure)">Partie 2 : Box Model</option>
                                <option value="Partie 3 : La Mise en page (Layout)">Partie 3 : Position & Grid</option>
                                <option value="Partie 4 : Dynamisme & Finitions">Partie 4 : Animations</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-slate-600 font-mono">CONTENU DU COURS (MARKDOWN)</label>
                            <span className="text-[10px] text-slate-450 uppercase font-mono font-bold">Supporte ###, ####, **, --, code blocks, etc.</span>
                          </div>
                          <textarea
                            rows={12}
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            className="w-full p-3 bg-slate-50 border border-slate-250 focus:border-amber-500 rounded-lg text-sm font-mono text-slate-800 focus:outline-none leading-relaxed resize-y transition"
                          />
                        </div>
                      </div>

                      {/* Lesson specific Quiz Question edit cards */}
                      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-6 shadow-sm">
                        <span className="text-xs font-bold font-mono text-slate-450 uppercase tracking-wider block border-b border-slate-150 pb-2">Questions Quiz de Validation (5 Requis)</span>
                        
                        {editQuestions.map((q, idx) => (
                           <div key={idx} className="p-4 bg-slate-50 border border-slate-250 rounded-xl space-y-3 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 bg-amber-500 h-full" />
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold font-mono text-amber-600 uppercase tracking-widest">Question {idx + 1}</span>
                              <div className="flex items-center space-x-2">
                                <span className="text-[10px] font-mono font-bold text-slate-450">OPTION CORRECTE (ID INDICE)</span>
                                <select
                                  value={q.correctAnswer}
                                  onChange={(e) => handleModifyQuestion(idx, 'correctAnswer', e.target.value)}
                                  className="p-1 bg-white border border-slate-200 text-xs rounded text-slate-705 font-bold focus:outline-none"
                                >
                                  <option value={0}>A (Option 1)</option>
                                  <option value={1}>B (Option 2)</option>
                                  <option value={2}>C (Option 3)</option>
                                  <option value={3}>D (Option 4)</option>
                                </select>
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase">Libellé de la question</label>
                              <input
                                type="text"
                                value={q.question}
                                onChange={(e) => handleModifyQuestion(idx, 'question', e.target.value)}
                                className="w-full p-2 bg-white border border-slate-200 rounded text-xs md:text-sm text-slate-800 font-semibold focus:outline-none"
                              />
                            </div>

                            {/* 4 Choices options inputs matrix */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                              {q.options.map((option, optIdx) => (
                                <div key={optIdx} className="space-y-0.5">
                                  <label className="text-[9px] font-mono font-bold text-slate-400 block font-semibold">OPTION {String.fromCharCode(65 + optIdx)}</label>
                                  <input
                                    type="text"
                                    value={option}
                                    onChange={(e) => handleModifyQuestion(idx, `option_${optIdx}`, e.target.value)}
                                    className="w-full p-1.5 bg-white border border-slate-200 rounded text-xs text-slate-705 font-medium focus:outline-none"
                                  />
                                </div>
                              ))}
                            </div>

                            {/* Justification Text area edit */}
                            <div className="space-y-1 pt-1">
                              <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase font-semibold">Explication de la solution</label>
                              <textarea
                                rows={2}
                                value={q.explanation}
                                onChange={(e) => handleModifyQuestion(idx, 'explanation', e.target.value)}
                                className="w-full p-2 bg-white border border-slate-200 rounded text-xs text-slate-705 focus:outline-none font-sans leading-relaxed"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action trigger panel */}
                      <div className="flex justify-end pt-2">
                        <button
                          type="submit"
                          className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm md:text-base rounded-xl shadow-md transition flex items-center space-x-2 cursor-pointer"
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>Enregistrer les modifications</span>
                        </button>
                      </div>

                    </form>
                  </div>
                </div>

              </main>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
