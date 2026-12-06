/* =========================================================
   كل محتوى الموقع هون — عدّل هذا الملف بس
   All site content lives here — edit only this file
   ========================================================= */
window.SITE = {

  /* روابط التواصل — Contact links */
  links: {
    email: "abuloha.ayoub@gmail.com",
    phone: "+970592741328",
    behance: "https://www.behance.net/abulohaayoub",
    linkedin: "https://www.linkedin.com/in/Ayoub-Abuloha",
    cv: "assets/Ayoub-Abuloha-CV.pdf"
  },

  /* التصنيفات — بتطلع كأزرار فلتر فوق المشاريع */
  categories: {
    anim:    { ar: "3D وأنيميشن", en: "3D & Animation" },
    game:    { ar: "ألعاب",       en: "Games"          },
    motion:  { ar: "موشن وفيديو", en: "Motion & Video" },
    graphic: { ar: "جرافيك",      en: "Graphic"        }
  },

  /* المشاريع — الأقوى أول
     media: { type: "video", src, poster } فيديو مرفوع على الموقع
            { type: "youtube", id }         فيديو يوتيوب
            { type: "image", src }          صورة
            { type: "behance", id }         مشروع بيهانس
     preview: فيديو قصير صامت بيشتغل على البطاقة لما تمرّر الماوس (اختياري) */
  projects: [
    {
      cat: "anim", year: "2025", tags: ["Blender", "Premiere Pro"],
      cover: "assets/projects/clockmaker/still-2.webp",
      preview: "assets/projects/clockmaker/preview.mp4",
      title: { ar: "صانع الساعات — The Clockmaker", en: "The Clockmaker" },
      desc: {
        ar: "فيلم أنيميشن قصير ثلاثي الأبعاد — مشروع التخرج. صممت الشخصيات والبيئة، عملت المودلنغ والريغ والأنيميشن، وركّبت اللقطات ومنتجتها.",
        en: "3D animated short film — graduation project. Designed the characters and the clock-shop world, then modeled, rigged, animated and edited every shot."
      },
      media: [
        { type: "video", src: "assets/projects/clockmaker/film.mp4", poster: "assets/projects/clockmaker/still-2.webp" },
        { type: "image", src: "assets/projects/clockmaker/still-1.webp" },
        { type: "image", src: "assets/projects/clockmaker/still-3.webp" },
        { type: "image", src: "assets/projects/clockmaker/still-4.webp" },
        { type: "image", src: "assets/projects/clockmaker/still-6.webp" },
        { type: "image", src: "assets/projects/clockmaker/env-1.webp" },
        { type: "image", src: "assets/projects/clockmaker/env-2.webp" },
        { type: "image", src: "assets/projects/clockmaker/env-3.webp" },
        { type: "image", src: "assets/projects/clockmaker/env-4.webp" },
        { type: "image", src: "assets/projects/clockmaker/watch-2.webp" }
      ]
    },
    {
      cat: "anim", year: "2025", tags: ["Blender", "Rigging", "Sculpting"],
      cover: "assets/projects/characters/cover.webp",
      preview: "assets/projects/characters/face-anim.mp4",
      title: { ar: "تصميم شخصيات وريغ", en: "Character Design & Rigging" },
      desc: {
        ar: "شخصيات «صانع الساعات»: سكلبت، تكستشر، ريغ للوجه والجسم مع كنترولات للتعابير، واختبارات أنيميشن.",
        en: "The Clockmaker cast: sculpting, texturing, full face and body rigs with expression controls, and animation tests."
      },
      media: [
        { type: "video", src: "assets/projects/characters/face-anim.mp4", poster: "assets/projects/characters/poster.webp" },
        { type: "video", src: "assets/projects/characters/clockmaker-rig.mp4" },
        { type: "video", src: "assets/projects/characters/body-anim.mp4" },
        { type: "video", src: "assets/projects/characters/girl-rig.mp4", poster: "assets/projects/characters/girl-rig.webp" },
        { type: "image", src: "assets/projects/characters/girl-textured.webp" },
        { type: "image", src: "assets/projects/characters/girl-wire.webp" },
        { type: "image", src: "assets/projects/characters/customer-front.webp" },
        { type: "image", src: "assets/projects/characters/customer-side.webp" },
        { type: "image", src: "assets/projects/characters/sculpt-head.webp" },
        { type: "image", src: "assets/projects/characters/sculpt-beard.webp" }
      ]
    },
    {
      cat: "motion", year: "2025", tags: ["Blender", "Fluid Sim", "Product Viz"],
      cover: "assets/projects/soulflow/poster.webp",
      preview: "assets/projects/soulflow/reel-square.mp4",
      title: { ar: "SoulFlow — إعلان منتج 3D", en: "SoulFlow — 3D Product Commercial" },
      desc: {
        ar: "إعلان ثلاثي الأبعاد لزيت شعر: محاكاة سوائل، إضاءة منتجات، ونسخ عمودية جاهزة للسوشال ميديا.",
        en: "3D commercial for a hair-oil brand: liquid simulation, product lighting and vertical cuts made for social media."
      },
      media: [
        { type: "video", src: "assets/projects/soulflow/reel-vertical.mp4", poster: "assets/projects/soulflow/shot-04.webp" },
        { type: "video", src: "assets/projects/soulflow/reel-square.mp4", poster: "assets/projects/soulflow/poster.webp" },
        { type: "image", src: "assets/projects/soulflow/shot-04.webp" },
        { type: "image", src: "assets/projects/soulflow/shot-06.webp" },
        { type: "image", src: "assets/projects/soulflow/shot-08.webp" },
        { type: "image", src: "assets/projects/soulflow/still-1.webp" },
        { type: "image", src: "assets/projects/soulflow/bottle-1.webp" }
      ]
    },
    {
      cat: "motion", year: "", tags: ["Motion Graphics", "Editing"],
      cover: "",
      title: { ar: "معمارية الكلمات — Words Have Weight", en: "Words Have Weight — معمارية الكلمات" },
      desc: {
        ar: "فيديو بنسختين، عربي وإنجليزي.",
        en: "A video in two versions, Arabic and English."
      },
      media: [
        { type: "youtube", id: "nCQ_5Ip5TO4" },
        { type: "youtube", id: "-e3nkV4uq-M" }
      ]
    },
    {
      cat: "game", year: "2024", tags: ["Figma", "UI/UX", "Mobile"],
      cover: "assets/projects/townbuilder/cover.webp",
      preview: "assets/projects/townbuilder/prototype.mp4",
      title: { ar: "Town Builder — واجهات لعبة موبايل", en: "Town Builder — Mobile Game UI" },
      desc: {
        ar: "تصميم واجهات لعبة موبايل وبروتوتايب تفاعلي: الشاشة الرئيسية، المتجر، اختيار المراحل، وشاشة اللعب.",
        en: "Mobile game UI and an interactive prototype: home, store, level select and in-game screens."
      },
      media: [
        { type: "video", src: "assets/projects/townbuilder/prototype.mp4", poster: "assets/projects/townbuilder/cover.webp" },
        { type: "image", src: "assets/projects/townbuilder/screen-1.webp" },
        { type: "image", src: "assets/projects/townbuilder/screen-2.webp" },
        { type: "image", src: "assets/projects/townbuilder/screen-3.webp" },
        { type: "image", src: "assets/projects/townbuilder/screen-4.webp" }
      ]
    },
    {
      cat: "game", year: "", tags: ["Game Design", "UI", "Illustrator"],
      cover: "assets/projects/bellamy/mockup.webp",
      title: { ar: "Bellamy — هوية لعبة فضاء", en: "Bellamy — Space Game Identity" },
      desc: {
        ar: "لعبة موبايل عن رائد فضاء صغير: شاشات اللعبة (القصة، المكافآت، الأنظمة، التواصل) وتصميم العلبة والمنتجات.",
        en: "Mobile game about a little astronaut: in-game screens (story, rewards, systems, contact) plus packaging and merch."
      },
      media: [
        { type: "image", src: "assets/projects/bellamy/mockup.webp" },
        { type: "image", src: "assets/projects/bellamy/screen-1.webp" },
        { type: "image", src: "assets/projects/bellamy/screen-3.webp" },
        { type: "image", src: "assets/projects/bellamy/screen-6.webp" },
        { type: "image", src: "assets/projects/bellamy/screen-4.webp" },
        { type: "image", src: "assets/projects/bellamy/screen-5.webp" },
        { type: "image", src: "assets/projects/bellamy/screen-2.webp" }
      ]
    },
    {
      cat: "anim", year: "", tags: ["Body Mechanics", "Blender"],
      cover: "assets/projects/gymnastics/Handstand.webp",
      preview: "assets/projects/gymnastics/moves.mp4",
      title: { ar: "أنيميشن حركات جمباز", en: "Gymnastics Animation" },
      desc: {
        ar: "دراسة حركة الجسم: عجلة جانبية، دحرجة، وقوف على اليدين والرأس، وتوازن — كل حركة من ثلاث زوايا.",
        en: "Body-mechanics study: cartwheel, forward roll, handstand, headstand and T-balance — each from three angles."
      },
      media: [
        { type: "video", src: "assets/projects/gymnastics/moves.mp4", poster: "assets/projects/gymnastics/Handstand.webp" },
        { type: "image", src: "assets/projects/gymnastics/Cartwheel.webp" }
      ]
    },
    {
      cat: "graphic", year: "", tags: ["Photoshop", "Social Media"],
      cover: "assets/projects/ramadan/cover.webp",
      title: { ar: "عروض رمضان — حملة سوشال ميديا", en: "Ramadan Offers — Social Campaign" },
      desc: {
        ar: "سلسلة تصاميم عروض لسوبرماركت بهوية موحّدة، جاهزة للنشر على السوشال ميديا.",
        en: "A series of offer posts for a supermarket, built on one consistent look for social media."
      },
      media: ["01", "07", "13", "02", "08", "10", "03", "15"].map((n) => ({ type: "image", src: "assets/projects/ramadan/item-" + n + ".webp" }))
    },
    {
      cat: "anim", year: "", tags: ["Blender", "Lighting"],
      cover: "assets/projects/renders/bike.webp",
      title: { ar: "رندرات 3D", en: "3D Renders" },
      desc: {
        ar: "مودلنغ وإضاءة ورندر: موتورسيكل، ومشاهد خيال علمي بإضاءة نيون.",
        en: "Modeling, lighting and rendering: a motorcycle study and neon-lit sci-fi scenes."
      },
      media: [
        { type: "image", src: "assets/projects/renders/bike.webp" },
        { type: "image", src: "assets/projects/renders/scifi-1.webp" },
        { type: "image", src: "assets/projects/renders/scifi-2.webp" },
        { type: "image", src: "assets/projects/renders/scifi-3.webp" }
      ]
    }
  ],

  /* الإنجازات — locked:true بتطلع كإنجاز مقفول */
  achievements: [
    { icon: "cap",   title: { ar: "بكالوريوس تصميم الألعاب", en: "B.A. in Game Design" },
                     desc:  { ar: "جامعة النجاح الوطنية — نابلس، 2021–2025. مشروع التخرج: فيلم «صانع الساعات».", en: "An-Najah National University — Nablus, 2021–2025. Graduation project: The Clockmaker." } },
    { icon: "board", title: { ar: "مساعد تدريس — جامعة النجاح", en: "Teaching Assistant — An-Najah" },
                     desc:  { ar: "2025–2026: إدارة مشاريع تصميم ألعاب، كتابة وثائق GDD، وتدريب الطلاب على محركات الألعاب لحد نماذج قابلة للعب.", en: "2025–2026: ran game-design projects, guided students through GDDs, and taught game engines up to playable prototypes." } },
    { icon: "pad",   title: { ar: "تدريب في Chickmania Entertainment", en: "Internship at Chickmania Entertainment" },
                     desc:  { ar: "مطوّر ألعاب متدرّب — عمّان، الأردن، 2024: تطوير أنظمة اللعب وتوثيقها، وتصميم مسارات المستخدم مع فريق UI/UX.", en: "Game developer intern — Amman, Jordan, 2024: built and documented game systems and designed user flows with the UI/UX team." } },
    { icon: "film",  title: { ar: "فيلم أنيميشن 3D كامل", en: "A full 3D short film" },
                     desc:  { ar: "«صانع الساعات»: شخصيات، بيئة، ريغ، أنيميشن ومونتاج — من الفكرة للفيلم النهائي.", en: "The Clockmaker: characters, environment, rigging, animation and edit — from idea to final film." } },
    { icon: "star",  title: { ar: "مطوّر ومصمم مستقل", en: "Freelance developer & designer" },
                     desc:  { ar: "ألعاب Unity، إعلانات منتجات 3D، وتصاميم سوشال ميديا لعملاء.", en: "Unity games, 3D product commercials and social media design for clients." } },
    { icon: "lock", locked: true, title: { ar: "إنجاز جاي…", en: "Next achievement…" },
                     desc:  { ar: "مكان فاضي لإنجاز جديد.", en: "Reserved for what comes next." } }
  ],

  /* المهارات والأدوات */
  skills: {
    ar: ["تصميم الألعاب", "تطوير الألعاب", "توثيق GDD", "تصميم ومودلنغ الشخصيات", "ريغ", "أنيميشن 3D", "موشن جرافيك", "تصميم جرافيك", "مونتاج"],
    en: ["Game Design", "Game Development", "GDD Documentation", "Character Design & Modeling", "Rigging", "3D Animation", "Motion Graphics", "Graphic Design", "Video Editing"]
  },
  tools: ["Unity (C#)", "Unreal Engine", "Blender", "After Effects", "Premiere Pro", "Photoshop", "Illustrator", "Figma"],

  /* النصوص — Text in both languages */
  i18n: {
    ar: {
      metaTitle: "أيوب أبو لوحة — مصمم ألعاب",
      navWork: "الأعمال", navAbout: "عنّي", navAch: "الإنجازات", navContact: "تواصل",
      langBtn: "EN",
      heroHi: "أهلًا، أنا",
      name: "أيوب أبو لوحة",
      roles: "مصمم ألعاب · مطوّر · 3D وموشن · مصمم جرافيك",
      heroLead: "بصمم وببني ألعاب وعوالم ثلاثية الأبعاد — من فكرة على ورقة لحد لعبة شغّالة، فيلم أنيميشن، أو إعلان بيتحرك.",
      ctaWork: "شوف أعمالي", ctaCv: "السيرة الذاتية",
      press: "اضغط للبدء",
      workTitle: "اختار مرحلة",
      workLead: "اضغط على أي مشروع عشان تشوفه.",
      all: "الكل", viewBehance: "شوف المشروع على بيهانس", soonImg: "الصور رح تنضاف قريبًا.", media: "عرض",
      sampleNote: "",
      level: "المرحلة",
      play: "تشغيل",
      soon: "الفيديو رح ينضاف قريبًا.",
      openYt: "افتح على يوتيوب",
      aboutTitle: "بطاقة اللاعب",
      aboutBody: "أنا أيوب، مصمم ألعاب من فلسطين، خريج تصميم الألعاب من جامعة النجاح الوطنية. بشتغل على اللعبة من أولها: الفكرة والأنظمة ووثائق التصميم، البرمجة بـ Unity، لحد الشخصيات والعوالم ثلاثية الأبعاد. وجنب الألعاب بعمل موشن جرافيك وإعلانات منتجات 3D ومونتاج، وتصاميم جرافيك وسوشال ميديا للبراندات.",
      statClass: "الصنف", statClassV: "مصمم ألعاب",
      statBase: "المقر", statBaseV: "نابلس، فلسطين",
      statGuild: "الشهادة", statGuildV: "بكالوريوس تصميم ألعاب",
      statLang: "اللغات", statLangV: "عربي · إنجليزي",
      skillsTitle: "المهارات",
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
      roles: "Game Designer · Developer · 3D & Motion · Graphic Designer",
      heroLead: "I design and build games and 3D worlds — from a sketch on paper to a playable game, an animated film or a commercial that moves.",
      ctaWork: "See my work", ctaCv: "Résumé",
      press: "PRESS START",
      workTitle: "Select a level",
      workLead: "Pick any project to open it.",
      all: "All", viewBehance: "View on Behance", soonImg: "Images coming soon.", media: "View",
      sampleNote: "",
      level: "Level",
      play: "Play",
      soon: "Video coming soon.",
      openYt: "Open on YouTube",
      aboutTitle: "Player card",
      aboutBody: "I'm Ayoub, a game designer from Palestine with a B.A. in Game Design from An-Najah National University. I work on a game from the ground up: concept, systems and design docs, programming in Unity, all the way to 3D characters and worlds. Alongside games I make motion graphics, 3D product commercials and video edits, plus graphic and social media design for brands.",
      statClass: "Class", statClassV: "Game Designer",
      statBase: "Base", statBaseV: "Nablus, Palestine",
      statGuild: "Degree", statGuildV: "B.A. Game Design",
      statLang: "Languages", statLangV: "Arabic · English",
      skillsTitle: "Skills",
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
