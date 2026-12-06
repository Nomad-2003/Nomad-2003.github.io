/* =========================================================
   كل محتوى الموقع هون — عدّل هذا الملف بس
   All site content lives here — edit only this file
   ========================================================= */
window.SITE = {

  /* روابط التواصل — Contact links */
  links: {
    email: "abuloha.ayoub@gmail.com",
    behance: "https://www.behance.net/abulohaayoub",
    linkedin: "https://www.linkedin.com/in/Ayoub-Abuloha",
    cv: "assets/Ayoub-CV.pdf"          // حط ملف الـ CV بمجلد assets بهذا الاسم
  },

  /* التصنيفات — بتطلع كأزرار فلتر فوق المشاريع */
  categories: {
    game:    { ar: "ألعاب",  en: "Games"   },
    motion:  { ar: "موشن",   en: "Motion"  },
    graphic: { ar: "جرافيك", en: "Graphic" }
  },

  /* المشاريع — كل مشروع إله media: قائمة فيها فيديوهات أو صور أو مشروع بيهانس
     { type: "youtube", id: "dQw4w9WgXcQ" }               ← من رابط https://youtu.be/dQw4w9WgXcQ
     { type: "image",   src: "assets/projects/x/1.webp" }   ← صورة مرفوعة على الموقع
     { type: "behance", id: "123456789" }                  ← الرقم من رابط behance.net/gallery/123456789/...
     cover: صورة الغلاف (اختياري — إذا فاضي بتنسحب صورة الفيديو من يوتيوب) */
  projects: [
    { cat: "game",    year: "", tags: [], cover: "", media: [{ type: "youtube", id: "" }], title: { ar: "المشروع الأول",  en: "Project one"   }, desc: { ar: "وصف قصير للمشروع ودورك فيه.", en: "A short line on the project and your role in it." } },
    { cat: "motion",  year: "", tags: [], cover: "", media: [{ type: "youtube", id: "" }], title: { ar: "المشروع الثاني", en: "Project two"   }, desc: { ar: "وصف قصير للمشروع ودورك فيه.", en: "A short line on the project and your role in it." } },
    { cat: "graphic", year: "", tags: [], cover: "", media: [{ type: "behance", id: "" }], title: { ar: "المشروع الثالث", en: "Project three" }, desc: { ar: "وصف قصير للمشروع ودورك فيه.", en: "A short line on the project and your role in it." } },
    { cat: "game",    year: "", tags: [], cover: "", media: [{ type: "youtube", id: "" }, { type: "image", src: "" }], title: { ar: "المشروع الرابع", en: "Project four"  }, desc: { ar: "وصف قصير للمشروع ودورك فيه.", en: "A short line on the project and your role in it." } },
    { cat: "motion",  year: "", tags: [], cover: "", media: [{ type: "youtube", id: "" }], title: { ar: "المشروع الخامس", en: "Project five"  }, desc: { ar: "وصف قصير للمشروع ودورك فيه.", en: "A short line on the project and your role in it." } },
    { cat: "graphic", year: "", tags: [], cover: "", media: [{ type: "image", src: "" }], title: { ar: "المشروع السادس", en: "Project six"   }, desc: { ar: "وصف قصير للمشروع ودورك فيه.", en: "A short line on the project and your role in it." } }
  ],

  /* الإنجازات — locked:true بتطلع كإنجاز مقفول (مكان فاضي لإنجاز جاي) */
  achievements: [
    { icon: "cap",    title: { ar: "دراسة تصميم وتطوير الألعاب", en: "Game Design & Development studies" },
                      desc:  { ar: "جامعة النجاح الوطنية — نابلس، فلسطين.", en: "An-Najah National University — Nablus, Palestine." } },
    { icon: "pad",    title: { ar: "مطوّر Unity مستقل", en: "Freelance Unity developer" },
                      desc:  { ar: "تصميم وبرمجة ألعاب لعملاء من الفكرة لحد النسخة الجاهزة.", en: "Designing and building games for clients, from first idea to finished build." } },
    { icon: "board",  title: { ar: "محاضر جامعي", en: "University instructor" },
                      desc:  { ar: "جامعة النجاح — مساقات «الذكاء الاصطناعي في ألعاب الفيديو» و«مقدمة في الأنيميشن».", en: "An-Najah University — teaching “AI in Video Games” and “Introduction to Animation”." } },
    { icon: "lock", locked: true, title: { ar: "إنجاز جاي…", en: "Next achievement…" },
                      desc:  { ar: "مكان فاضي لإنجاز جديد.", en: "Reserved for what comes next." } }
  ],

  /* الأدوات — Toolbox */
  tools: ["Unity", "C#", "Blender", "Photoshop", "Illustrator", "After Effects"],

  /* النصوص — Text in both languages */
  i18n: {
    ar: {
      metaTitle: "أيوب أبو لوحة — مصمم ألعاب",
      navWork: "الأعمال", navAbout: "عنّي", navAch: "الإنجازات", navContact: "تواصل",
      langBtn: "EN",
      heroHi: "أهلًا، أنا",
      name: "أيوب أبو لوحة",
      roles: "مصمم ألعاب · مطوّر · مصمم جرافيك",
      heroLead: "بصمم وببني ألعاب وتجارب تفاعلية — من فكرة على ورقة لحد لعبة شغّالة بين إيدين اللاعب.",
      ctaWork: "شوف أعمالي", ctaCv: "السيرة الذاتية",
      press: "اضغط للبدء",
      workTitle: "اختار مرحلة",
      workLead: "اضغط على أي مشروع عشان تشوفه.",
      all: "الكل", viewBehance: "شوف المشروع على بيهانس", soonImg: "الصور رح تنضاف قريبًا.", media: "عرض",
      sampleNote: "مشاريع مؤقتة — رح نستبدلها بالمشاريع الحقيقية.",
      level: "المرحلة",
      play: "تشغيل",
      soon: "الفيديو رح ينضاف قريبًا.",
      openYt: "افتح على يوتيوب",
      aboutTitle: "بطاقة اللاعب",
      aboutBody: "أنا أيوب، مصمم ألعاب ومطوّر ومصمم جرافيك من فلسطين. درست تصميم وتطوير الألعاب بجامعة النجاح الوطنية، وبشتغل على كل مرحلة من اللعبة: الفكرة والميكانيكس، البرمجة بـ Unity، والشكل والحركة.",
      statClass: "الصنف", statClassV: "مصمم + مطوّر",
      statBase: "المقر", statBaseV: "فلسطين",
      statGuild: "الجامعة", statGuildV: "النجاح الوطنية",
      toolsTitle: "الأدوات",
      achTitle: "إنجازات مفتوحة",
      achLead: "اللي أنجزته لحد هسّا.",
      contactTitle: "جاهز نبلّش لعبة جديدة؟",
      contactLead: "عندك مشروع أو فرصة شغل؟ ابعتلي.",
      email: "إيميل", behance: "بيهانس", linkedin: "لينكد إن", cv: "تحميل الـ CV",
      close: "إغلاق",
      footer: "صُمّم وبُني بحب في فلسطين"
    },
    en: {
      metaTitle: "Ayoub Abuloha — Game Designer",
      navWork: "Work", navAbout: "About", navAch: "Achievements", navContact: "Contact",
      langBtn: "ع",
      heroHi: "Hi, I'm",
      name: "Ayoub Abuloha",
      roles: "Game Designer · Developer · Graphic Designer",
      heroLead: "I design and build games and interactive experiences — from a sketch on paper to a game running in the player's hands.",
      ctaWork: "See my work", ctaCv: "Résumé",
      press: "PRESS START",
      workTitle: "Select a level",
      workLead: "Pick any project to open it.",
      all: "All", viewBehance: "View on Behance", soonImg: "Images coming soon.", media: "View",
      sampleNote: "Placeholder projects — to be replaced with the real work.",
      level: "Level",
      play: "Play",
      soon: "Video coming soon.",
      openYt: "Open on YouTube",
      aboutTitle: "Player card",
      aboutBody: "I'm Ayoub, a game designer, developer and graphic designer from Palestine. I studied game design and development at An-Najah National University, and I work across every stage of a game: the idea and mechanics, programming in Unity, and the look and motion.",
      statClass: "Class", statClassV: "Designer + Developer",
      statBase: "Base", statBaseV: "Palestine",
      statGuild: "University", statGuildV: "An-Najah National",
      toolsTitle: "Toolbox",
      achTitle: "Achievements unlocked",
      achLead: "What I've done so far.",
      contactTitle: "Ready to start a new game?",
      contactLead: "Have a project or a role in mind? Get in touch.",
      email: "Email", behance: "Behance", linkedin: "LinkedIn", cv: "Download CV",
      close: "Close",
      footer: "Designed and built with love in Palestine"
    }
  }
};
