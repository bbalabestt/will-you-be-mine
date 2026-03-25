/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, Check, Timer, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

// --- Types & Constants ---

type Level = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface State {
  currentLevel: Level;
  score: number;
}

const SAKURA_COUNT = 15;

// --- Components ---

const SakuraPetals = () => {
  const petals = useMemo(() => 
    Array.from({ length: SAKURA_COUNT }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${8 + Math.random() * 7}s`,
      delay: `${Math.random() * 10}s`,
      size: `${15 + Math.random() * 15}px`,
    }))
  , []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="sakura-petal text-pink opacity-60"
          style={{
            left: p.left,
            animationDuration: p.duration,
            animationDelay: p.delay,
            fontSize: p.size,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
};

const ProgressBar = ({ level }: { level: number }) => {
  if (level === 0 || level === 6) return null;
  const progress = (level / 5) * 100;
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-64 z-40">
      <div className="glass-card px-4 py-2">
        <div className="flex justify-between text-xs font-mono text-text-mid mb-1">
          <span>Chapter {level} of 5</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-petal rounded-full overflow-hidden border border-glass-border">
          <motion.div
            className="h-full bg-rose"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 50 }}
          />
        </div>
      </div>
    </div>
  );
};

const Toast = ({ message, visible }: { message: string; visible: boolean }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="fixed bottom-12 left-1/2 -translate-x-1/2 glass-card px-6 py-3 z-[100] text-text-mid font-medium border-rose/30"
      >
        {message}
      </motion.div>
    )}
  </AnimatePresence>
);

// --- Level Screens ---

const LandingScreen = ({ onStart }: { onStart: () => void; key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-center justify-center min-h-screen text-center px-6 relative z-10"
  >
    <motion.h1 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-4xl md:text-6xl font-black text-text-dark mb-4 leading-tight"
    >
      Something I've Been <br /> Meaning To Ask You
    </motion.h1>
    <motion.p 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="text-lg md:text-xl text-text-mid mb-12 italic"
    >
      "A little journey before the big question ✨"
    </motion.p>
    <motion.button
      initial={{ scale: 0.9, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{ 
        scale: [1, 1.03, 1],
        opacity: 1,
        transition: { 
          scale: { repeat: Infinity, duration: 2 },
          opacity: { duration: 0.5 }
        }
      }}
      onClick={onStart}
      className="btn-primary text-xl flex items-center gap-2"
    >
      Begin Our Story <ChevronRight size={24} />
    </motion.button>
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="mt-16 flex gap-6 text-sm font-mono text-text-light"
    >
      <span>💫 22 dates</span>
      <span>·</span>
      <span>37 days</span>
      <span>·</span>
      <span>1 question</span>
    </motion.div>
  </motion.div>
);

const Level1Match = ({ onNext }: { onNext: () => void; key?: React.Key }) => {
  const [swiped, setSwiped] = useState<null | 'right'>(null);

  const handleLike = () => {
    setSwiped('right');
    setTimeout(onNext, 600);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 pt-20 pb-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl font-bold text-text-dark mb-2">Do you remember?</h2>
        <p className="text-text-mid italic">"You matched with him on Feb 22... and your life changed forever."</p>
      </motion.div>

      <AnimatePresence>
        {!swiped ? (
          <motion.div
            key="match-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ x: 500, opacity: 0, rotate: 20 }}
            className="glass-card w-full max-w-sm overflow-hidden"
          >
            <div className="bg-gradient-to-r from-rose to-pink p-6 text-white flex justify-between items-center">
              <Heart fill="white" />
              <span className="font-mono text-xs uppercase tracking-widest opacity-80">New Match!</span>
            </div>
            <div className="p-8">
              <h2 className="text-3xl font-bold text-text-dark mb-1">Phattiya M.</h2>
              <p className="text-xs text-text-light mb-6">Matched on Feb 22, 2026 via Coffee Meets Bagel</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-blush text-text-mid px-3 py-1 rounded-full text-sm">🍜 Food lover</span>
                <span className="bg-blush text-text-mid px-3 py-1 rounded-full text-sm">🏃 Cardio & Exploring life</span>
                <span className="bg-blush text-text-mid px-3 py-1 rounded-full text-sm">✈️ Japan 2027</span>
              </div>
              
              <div className="space-y-2 text-xs text-text-mid border-t border-rose/10 pt-4 mb-6">
                <div className="flex justify-between"><span>🎂 Birth:</span> <span className="font-bold">Friday, 16 Oct 1998</span></div>
                <div className="flex justify-between"><span>🧠 MBTI:</span> <span className="font-bold">E/ISFJ, FAPE</span></div>
                <div className="flex justify-between"><span>🩸 Blood:</span> <span className="font-bold">Type O</span></div>
                <div className="flex justify-between"><span>♎ Zodiac:</span> <span className="font-bold">Libra</span></div>
                <div className="flex justify-between"><span>🦐 Allergy:</span> <span className="font-bold text-rose">A lot of shrimp</span></div>
                <div className="flex justify-between"><span>🧴 Skin:</span> <span className="font-bold">Dry, sensitive, itchy</span></div>
                <div className="flex justify-between"><span>📏 Body:</span> <span className="font-bold">31-25-34 | 156cm, 46kg</span></div>
                <div className="flex justify-between"><span>👟 Shoes:</span> <span className="font-bold">Size 37</span></div>
                <div className="flex justify-between"><span>🎁 First Gift:</span> <span className="font-bold">Flower/Shirt & Volcano candle</span></div>
              </div>
              
              <p className="text-text-mid italic border-l-4 border-petal pl-4 py-1">
                "Morning person. Cat lover. Quality time seeker."
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex justify-center mt-12">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          className="w-20 h-20 rounded-full bg-white border-2 border-rose flex items-center justify-center text-rose hover:bg-rose hover:text-white transition-all shadow-xl shadow-rose/20"
        >
          <Heart size={40} fill="currentColor" />
        </motion.button>
      </div>
    </div>
  );
};

const Level2FoodQuiz = ({ onNext, updateScore }: { onNext: () => void, updateScore: (s: number) => void; key?: React.Key }) => {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  const [localScore, setLocalScore] = useState(0);
  const [showToast, setShowToast] = useState(false);

  const questions = [
    {
      q: "What is your absolute favorite food in the universe?",
      options: ["Sushi 🍣", "Fried Chicken 🍗", "Pasta 🍝", "Beef 🥩"],
      correct: -1 // Special case: any answer is correct
    },
    {
      q: "You are allergic to a lot of...",
      options: ["Peanuts 🥜", "Dairy 🥛", "Shrimp 🦐", "Gluten 🌾"],
      correct: 2
    },
    {
      q: "Your perfect coffee order is...",
      options: ["Sweet caramel macchiato ☕", "Seaweed Matcha tone (low sweet) 🍵", "Iced americano with syrup", "Matcha latte with oat milk"],
      correct: 1
    }
  ];

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    
    const isCorrect = questions[qIndex].correct === -1 || idx === questions[qIndex].correct;

    if (isCorrect) {
      setSelected(idx);
      setLocalScore(prev => prev + 1);
      setTimeout(() => {
        if (qIndex < questions.length - 1) {
          setQIndex(prev => prev + 1);
          setSelected(null);
        } else {
          updateScore(localScore + 1);
          onNext();
        }
      }, 1000);
    } else {
      setWrong(idx);
      setShowToast(true);
      setTimeout(() => {
        setWrong(null);
        setShowToast(false);
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 pt-20 pb-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl font-bold text-text-dark mb-2">You Know Yourself</h2>
        <p className="text-text-mid italic">"Let's see if you remember your own favorites..."</p>
      </motion.div>

      <div className="w-full max-w-lg glass-card p-8">
        <div className="flex justify-between items-center mb-8">
          <span className="bg-rose text-white px-3 py-1 rounded-full text-xs font-mono">Q{qIndex + 1} / 3</span>
          <span className="font-mono text-text-mid">⭐ {localScore}/3</span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-text-dark mb-8 text-center">
          {questions[qIndex].q}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questions[qIndex].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              className={`p-4 rounded-xl border-2 transition-all text-left font-medium ${
                selected === i ? 'bg-green-500 border-green-500 text-white' :
                wrong === i ? 'bg-red-500 border-red-500 text-white animate-shake' :
                'border-rose/30 text-text-mid hover:border-rose hover:bg-rose/5'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      <Toast message="Hmm, try again! 💭" visible={showToast} />
    </div>
  );
};

const Level3MemoryLane = ({ onNext, updateScore }: { onNext: () => void, updateScore: (s: number) => void; key?: React.Key }) => {
  const [viewedAll, setViewedAll] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const cards = [
    {
      title: "📅 Feb 26 — Date #1",
      desc: "Shopee Building Lobby → Kemuri Restaurant (Booked) → Drive home safely 🚗",
      note: "You wore a brown open chest shirt, untied hair, and that cute smile. I'll never forget it.",
      image: "/First Date 2.JPG"
    },
    {
      title: "📞 The Long Call",
      desc: "1:21:21 hours on the phone 📱",
      note: "Your voice is amazing. We talked for so long before meeting again the next day.",
      image: "/First Matcha.JPG"
    },
    {
      title: "🌹 Late Valentine",
      desc: "A surprise for the girl who never got flowers. 💐",
      note: "I know you like pink, white, and black. We met a bit late, but our journey is perfect.",
      image: "/First Date.JPG"
    },
    { title: "🥩 Mar 3 — Date #3", desc: "Hospital run → IKEA → Movie night at home 🎬", note: "Taking care of each other.", image: "/IMG_1671.JPG" },
    { title: "🍖 Mar 6 — Date #5 · Milestone", desc: "Mookata Banthatong 🔥", note: "You grabbed his hand after Mookata. 🫶", image: "/IMG_1674.JPG" },
    { title: "💋 Date #12 · First Kiss", desc: "The Circle — in the car 🚗✨", note: "A moment neither of us will forget.", image: "/Ikeaa.JPG" },
    { title: "🏋️ Exercise Date", desc: "Working out together → Elevator selfie 💪", note: "Building a healthy life together.", image: "/Exercise Date.JPG" },
    { title: "🌙 Date #18 · Big Night", desc: "Beef dinner → Rock Bouldering → Stayed at the condo 🏠", note: "The best night. (Rating: ⭐⭐⭐)", image: "/Chargee Morning.JPG" },
    { title: "🚗 Pick Her Home", desc: "Driving her home safe every night 🌙", note: "The little things that matter most.", image: "/Pick her home.JPG" }
  ];

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        setViewedAll(true);
      }
    }
  };

  const handleQuiz = (idx: number) => {
    if (idx === 2) {
      updateScore(1);
      onNext();
    } else {
      setWrong(idx);
      setShowToast(true);
      setTimeout(() => {
        setWrong(null);
        setShowToast(false);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 pt-20 pb-8 relative z-10">
      {!showQuiz ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-text-dark mb-2">Your Story</h2>
            <p className="text-text-mid italic">"A few chapters from your beautiful journey..."</p>
          </motion.div>

          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-6 overflow-x-auto w-full max-w-4xl pb-8 snap-x snap-mandatory no-scrollbar"
          >
            {cards.map((card, i) => (
              <div key={i} className="snap-center shrink-0 w-[85vw] md:w-80 glass-card p-0 overflow-hidden flex flex-col justify-between min-h-[400px]">
                <div>
                  {card.image && (
                    <div className="h-48 w-full overflow-hidden">
                      <img src={card.image} alt={card.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-rose mb-4">{card.title}</h3>
                    <p className="text-text-mid mb-4">{card.desc}</p>
                  </div>
                </div>
                <div className="p-8 pt-0">
                  <p className="text-sm text-text-light italic border-t border-rose/10 pt-4">{card.note}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            {cards.map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-rose/20" />)}
          </div>
          {viewedAll && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => { setShowQuiz(true); window.scrollTo(0, 0); }}
              className="btn-primary mt-12"
            >
              I remember it all ✨
            </motion.button>
          )}
        </>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-lg glass-card p-8">
          <h2 className="text-2xl font-bold text-text-dark mb-8 text-center">
            On which date did you first reach for his hand? 🤝
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {[
              "Date #1 — First dinner at Kemuri",
              "Date #3 — IKEA trip",
              "Date #5 — Mookata Banthatong",
              "Date #6 — Central World"
            ].map((opt, i) => (
              <button
                key={i}
                onClick={() => handleQuiz(i)}
                className={`p-4 rounded-xl border-2 transition-all text-left font-medium ${
                  wrong === i ? 'bg-red-500 border-red-500 text-white animate-shake' :
                  'border-rose/30 text-text-mid hover:border-rose hover:bg-rose/5'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </motion.div>
      )}
      <Toast message="Think about that bottle... 🍶" visible={showToast} />
    </div>
  );
};

const Level4KnowYourPerson = ({ onNext, updateScore }: { onNext: () => void, updateScore: (s: number) => void; key?: React.Key }) => {
  const [qIndex, setQIndex] = useState(0);
  const [timer, setTimer] = useState(20);
  const [localScore, setLocalScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const statements = [
    { text: "Your love languages include Acts of Service, Physical Touch, and Quality Time.", ans: true },
    { text: "You are an ISFJ (and sometimes ESFJ) personality type.", ans: true },
    { text: "You are scared of spiders.", ans: true },
    { text: "Your blood type is O.", ans: true },
    { text: "Your bucket list includes Japan in 2027.", ans: true }
  ];

  const handleAnswer = (val: boolean | null) => {
    if (feedback) return;
    
    const isCorrect = val === statements[qIndex].ans;
    if (isCorrect) {
      setLocalScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (qIndex < statements.length - 1) {
        setQIndex(q => q + 1);
        setTimer(20);
        setFeedback(null);
      } else {
        updateScore(localScore + (isCorrect ? 1 : 0));
        onNext();
      }
    }, 1000);
  };

  useEffect(() => {
    if (feedback) return;
    if (timer === 0) {
      handleAnswer(null);
      return;
    }
    const id = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(id);
  }, [timer, feedback, qIndex]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 pt-20 pb-8 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl font-bold text-text-dark mb-2">About You</h2>
        <p className="text-text-mid italic">"A few truths about the person he loves..."</p>
      </motion.div>

      <div className="w-full max-w-lg glass-card p-8 relative overflow-hidden">
        <div className="flex justify-between items-center mb-8">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle 
                cx="24" cy="24" r="20" 
                fill="none" stroke="currentColor" strokeWidth="4" 
                className="text-petal"
              />
              <motion.circle
                cx="24" cy="24" r="20"
                fill="none" stroke="currentColor" strokeWidth="4"
                strokeDasharray="125.6"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: 125.6 - (timer / 20) * 125.6 }}
                className="text-rose"
              />
            </svg>
            <span className="font-mono text-sm font-bold text-text-mid">{timer}</span>
          </div>
          <span className="font-mono text-text-mid">⭐ {localScore}/5</span>
        </div>

        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-text-light mb-2 block">Statement {qIndex + 1} of 5</span>
          <h2 className="text-2xl md:text-3xl font-bold text-text-dark">
            "{statements[qIndex].text}"
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <button 
            onClick={() => handleAnswer(true)}
            className={`py-6 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
              feedback === 'correct' && statements[qIndex].ans === true ? 'bg-green-500 border-green-500 text-white' :
              feedback === 'wrong' && statements[qIndex].ans === false ? 'bg-red-500 border-red-500 text-white animate-shake' :
              'border-green-100 text-green-600 hover:bg-green-50'
            }`}
          >
            <Check size={32} />
            <span className="font-bold">TRUE</span>
          </button>
          <button 
            onClick={() => handleAnswer(false)}
            className={`py-6 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
              feedback === 'correct' && statements[qIndex].ans === false ? 'bg-green-500 border-green-500 text-white' :
              feedback === 'wrong' && statements[qIndex].ans === true ? 'bg-red-500 border-red-500 text-white animate-shake' :
              'border-rose/10 text-rose hover:bg-rose/5'
            }`}
          >
            <X size={32} />
            <span className="font-bold">FALSE</span>
          </button>
        </div>

        {feedback && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`absolute inset-0 flex items-center justify-center pointer-events-none ${feedback === 'correct' ? 'bg-green-500/10' : 'bg-red-500/10'}`}
          >
            {feedback === 'correct' ? <Sparkles size={120} className="text-green-500 opacity-20" /> : <X size={120} className="text-red-500 opacity-20" />}
          </motion.div>
        )}
      </div>
    </div>
  );
};

const Level5TheQuestion = ({ onYes }: { onYes: () => void; key?: React.Key }) => {
  const [phase, setPhase] = useState<'typewriter' | 'question'>('typewriter');
  const [text, setText] = useState('');
  const [showModal, setShowModal] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const fullText = `Dear Phattiya,

We've been on 22 dates.
We've shared 37 days of laughs, fun, sex, future planning, and so on.
We've talked for hours on the phone—that 1:21:21 call where I first fell for your amazing voice.

I'll never forget our first date—you in that brown open chest shirt, untied hair, and that cute smile at the Shopee Building Lobby. We went to Kemuri, and I knew then I wanted to take you home safely every night.

I remember giving you those flowers for our late Valentine—knowing you'd never received them before and how much you love pink, white, and black. We might have met a bit late, but our journey together is perfect.

You grabbed my hand after Mookata.
I fell a little more with every drive home.

And somewhere between ramen nights and fitness sessions,
I realized something very simple:

I don't want any of my days
to pass without you in them.

So I have one question for you...`;

  const longThaiText = `ตลอดเวลาที่เราคุยกันมา
เราคุยกันแทบทุกเรื่องในชีวิตที่เรานึกออกเลยนะ

ทั้งเรื่อง การเป็นแฟนกัน เรื่องเซ็กส์และแรงดึงดูดระหว่างกัน
เรื่อง เป้าหมายระยะสั้น เป้าหมายระยะกลาง
เรื่อง มุมมองอนาคตที่เราจะมีกันอยู่ และการคำนึงถึงกันในชีวิต

เราได้พูดถึง ความอยากที่จะมีกันและกันในอนาคต
พูดถึง emotional connection ที่เรารู้สึกต่อกัน

เราคุยถึง นิสัย บุคลิก ความเป็นตัวตนของกันและกัน
คุยถึง พื้นฐานของความรัก ว่าการเป็นแฟนที่ดีควรมีอะไรให้กันบ้าง

คุยถึง ความซื่อสัตย์ และความหมายของการรักแฟนของเธอ

เรากล้าคุยกันแบบ deep talk
กล้าแชร์ความรู้สึกจริง ๆ ของตัวเอง

เราคุยถึง lifestyle การใช้ชีวิต sense of humor
และ แรงดึงดูดที่ทำให้เราอยากเป็นคู่รักกัน

เราคุยถึง มุมมองต่อความรัก

คุยถึง สุขภาพ การดูแลร่างกาย เพื่อที่เราจะได้อยู่ด้วยกันไปนาน ๆ

เราคุยถึง เรื่องการกิน วิธีการกิน อาหารที่ชอบ

คุยถึง เรื่องการงาน ความตั้งใจพัฒนาตัวเอง
ไม่เลื่อนลอย ไม่หวังพึ่งอีกฝ่าย
ไม่เอาเปรียบกัน

คุยถึง การใช้เงิน
การซื้อของด้วยเหตุผล มากกว่าอารมณ์

คุยถึง การใช้ชีวิต
ไม่โลดโผน ไม่หว่านเสน่ห์ ไม่ทำให้อีกฝ่ายต้องไม่สบายใจ
ให้คนที่คบด้วยรู้สึกปลอดภัยและมั่นคงทางอารมณ์

เราคุยถึง อดีตวัยเด็ก
ครอบครัว พ่อแม่ ญาติ ๆ

คุยถึง ความคิด
วิธีจัดการปัญหา
วิธีจัดการอารมณ์

คุยถึง การอยู่ด้วยกันในห้องเดียวกัน ความต้องการด้านเวลาจากอีกฝ่าย และพื้นที่ส่วนตัวของกันและกัน

เรื่อง งานบ้าน ความสะอาด การจัดของ
สไตล์การแต่งห้อง
อุณหภูมิแอร์

เราคุยถึง perfect Sunday morning

คุยถึง การท่องเที่ยว

คุยถึง การออกกำลังกาย

และคุยถึง การรับมือความลำบากในชีวิต

ซึ่งจริงๆ ที่เขียนมาเท่าที่ออก จริงๆเราก็คุยกันเยอะกว่านี้มากๆ และจากทุกเรื่องที่เราคุยกัน
มันทำให้เค้ารู้สึกว่า

ถึงแม้เราจะรู้จักกันแค่ ประมาณสองเดือน

แต่ความลึกของการที่เราได้รู้จักกัน
มันลึกกว่าความสัมพันธ์หลาย ๆ คู่ที่รู้จักกันมานานมาก เรื่องบางเรื่องคนแต่งงานกันไปแล้วยังไม่รู้ยังไม่คุยเลยก็มี เค้าว่าเรา ตั้งใจรักกับความสัมพันธ์ครั้งนี้ จริงๆ เค้าก็ไม่เคย เดท ไม่เคยคิด เยอะกับใคร ขนาดนี้ เทอคือคนที่มาถูกที่ ถูกเวลา เริ่มต้นได้ถูกต้องในการจะเป็นแฟน มากกว่า การเป็นเพื่อน หรือค่อยรักกันแบบ งง แล้ว ไปมีประเด็นที่จะทำให้เลิกกันได้ทีหลัง

เทอมีปัจจัยที่ชีวิตจะพลิกผันและเปลี่ยนแปลง ไม่มากแล้ว ด้วยอายุ ด้วยวัย มันเหมาะกับการเป็นคนสุดท้ายของกันและกัน และถึงจะมีความเปลี่ยนแปลง รวยขึ้นยากจนลง ย้ายถิ่นฐาน เค้าคิดว่าเราสองคนจัดการมันได้ และไม่เลิกกันง่ายๆ แน่ๆ

สำหรับเค้า
เวลาจะมากหรือน้อย มันไม่สำคัญเท่ากับการที่คนสองคนคลิกกันจริง ๆ

และสำหรับเค้า
เราคลิกกันมากจริง ๆ

เค้ารู้สึกว่า
เค้าพร้อมที่จะดูแลเทอในอนาคตแล้ว

จากทุกเรื่องที่เราได้ศึกษากันมา
เค้าไม่เห็นประเด็นไหนเลย
ที่จะกลายเป็นปัญหาที่เรารับกันไม่ได้

และถ้ามีอะไรในอนาคต
เราก็ยังสามารถ ค่อย ๆ ปรับจูนกันต่อไปได้

แต่สิ่งหนึ่งที่เค้ารู้สึกชัดมากคือ

เค้าไม่อยากให้เวลาในแต่ละวัน
ผ่านไปโดยไม่มีเทออยู่ในนั้นแล้ว

เค้าอยากใช้เวลาที่เหลือของชีวิต
ใช้มันไปกับเทอ

ถ้าคิดตามค่าเฉลี่ยชีวิตคน

มันยังเหลือประมาณ
อีก 15,500 วัน

และเค้าอยากใช้มัน
กับเทอ

เพราะจริง ๆ แล้ว

ตั้งแต่วันแรกที่เราเจอกัน
เค้าก็เลือกเทอแล้ว

และเค้าภูมิใจมาก
ถ้าต่อจากนี้

เทอจะเป็น
คนรักของเค้า

เพราะงั้น

เค้าอยากถามเทอตรง ๆ ว่า

เทอจะเป็นแฟนกับเค้าไหม
แล้วให้เราใช้เวลาที่เหลือ
ค่อย ๆ รู้จักกัน
และเดินไปด้วยกันต่อจากนี้`;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      
      // Auto-scroll logic
      if (letterRef.current) {
        letterRef.current.scrollTop = letterRef.current.scrollHeight;
      }

      if (i > fullText.length) {
        clearInterval(interval);
        setTimeout(() => setPhase('question'), 2000);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 pt-20 pb-8 relative z-10 text-center">
      <AnimatePresence mode="wait">
        {phase === 'typewriter' ? (
          <motion.div 
            key="typewriter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            ref={letterRef}
            className="max-w-xl font-playfair text-xl md:text-2xl text-text-mid leading-relaxed whitespace-pre-wrap max-h-[70vh] overflow-y-auto no-scrollbar py-12"
          >
            {text}
          </motion.div>
        ) : (
          <motion.div 
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="mb-8"
            >
              <Heart size={80} className="text-rose fill-rose" />
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-black text-text-dark mb-16 leading-tight">
              Will you be my girlfriend? 💕
            </h2>
            
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowModal(true)}
                className="btn-primary text-2xl px-16 py-6 shadow-2xl shadow-rose/40"
              >
                I am still not sure... 💭
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-warm-white w-full max-w-2xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-rose/10 flex justify-between items-center bg-rose/5">
                <h3 className="text-2xl font-bold text-text-dark">Our Journey Together</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-rose/10 rounded-full transition-colors text-text-light"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 md:p-12 text-left">
                <div className="font-playfair text-lg md:text-xl text-text-mid leading-relaxed whitespace-pre-wrap">
                  {longThaiText}
                </div>
              </div>

              <div className="p-8 border-t border-rose/10 bg-rose/5 flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onYes}
                  className="btn-primary text-xl px-12 py-4 shadow-xl shadow-rose/30"
                >
                  Yes, I will be your girlfriend! 💕
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FinaleScreen = ({}: { key?: React.Key }) => {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-6 relative z-10 bg-gradient-to-b from-rose/20 to-deep-rose/40"
    >
      <div className="glass-card p-12 max-w-2xl w-full">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="text-6xl mb-8"
        >
          🎉
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black text-text-dark mb-6">You said YES! 🎉</h1>
        
        <div className="text-xl text-text-mid mb-12 space-y-4">
          <p>"You have 15,000+ days left."</p>
          <p className="font-bold">Let's use every single one together. 💕</p>
          <p className="text-sm text-text-light mt-8">— Balabest, March 2026</p>
        </div>
      </div>

      <footer className="fixed bottom-8 text-xs text-white/60 font-medium">
        Made with 💕 by someone who really means it
      </footer>

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                top: '100%', 
                left: `${Math.random() * 100}%`,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                top: '-10%',
                left: `${Math.random() * 100}%`,
                rotate: 360
              }}
              transition={{ 
                duration: Math.random() * 2 + 2,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              className="absolute text-2xl"
            >
              {['💕', '🌸', '✨', '🎉', '💖'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [state, setState] = useState<State>({
    currentLevel: 0,
    score: 0
  });

  const nextLevel = () => {
    window.scrollTo(0, 0);
    setState(prev => ({
      ...prev,
      currentLevel: (prev.currentLevel + 1) as Level
    }));
  };

  const updateScore = (points: number) => {
    setState(prev => ({
      ...prev,
      score: prev.score + points
    }));
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SakuraPetals />
      <ProgressBar level={state.currentLevel} />

      <AnimatePresence mode="wait">
        {state.currentLevel === 0 && (
          <LandingScreen key="l0" onStart={nextLevel} />
        )}
        {state.currentLevel === 1 && (
          <Level1Match key="l1" onNext={nextLevel} />
        )}
        {state.currentLevel === 2 && (
          <Level2FoodQuiz key="l2" onNext={nextLevel} updateScore={updateScore} />
        )}
        {state.currentLevel === 3 && (
          <Level3MemoryLane key="l3" onNext={nextLevel} updateScore={updateScore} />
        )}
        {state.currentLevel === 4 && (
          <Level4KnowYourPerson key="l4" onNext={nextLevel} updateScore={updateScore} />
        )}
        {state.currentLevel === 5 && (
          <Level5TheQuestion key="l5" onYes={nextLevel} />
        )}
        {state.currentLevel === 6 && (
          <FinaleScreen key="l6" />
        )}
      </AnimatePresence>
    </div>
  );
}
