import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Sparkles,
  Play,
  ArrowRight,
  Search,
  Award,
  CheckCircle2,
  Clock,
  Settings,
  RefreshCw,
  Moon,
  Sun,
  AlertCircle,
  Atom,
  FlaskConical,
  Compass,
  Languages,
  Binary,
  Dna,
  Globe,
  Share2,
  ExternalLink,
  ChevronLeft,
  User,
  Heart,
  HelpCircle,
  Check,
  Lock,
  Unlock,
  Users,
  Trash2,
  LogOut,
  Plus,
  KeyRound,
  FileText,
  GraduationCap
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// =========================================================================
// 1. واجهات وتعاريف الأنواع (TYPES & INTERFACES)
// =========================================================================

interface Lesson {
  id: string;
  title: string;       // اسم الحصة
  videoUrl: string;    // لينك الحصة الذي سيجعل القالب يشتغل
  duration: string;    // مدة الحصة
  description: string; // وصف الحصة وعناصر الدرس
}

interface Subject {
  id: string;
  name: string;        // اسم المادة الدراسية
  tagline: string;     // نبذة سريعة ملهمة
  teacher: string;     // اسم المدرس الافتراضي
  iconName: string;    // المفتاح لربط الأيقونة الرسومية
  lessons: Lesson[];   // مصفوفة من 6 حصص وقوالب للفيديوهات
}

interface Student {
  code: string;        // كود الطالب (فريد)
  name: string;        // اسم الطالب
  password: string;    // كلمة المرور
}

interface LoginLog {
  id: string;
  studentCode: string;
  studentName: string;
  timestamp: string;   // وقت الدخول بالتنسيق العربي
}

interface CurrentUser {
  role: "student" | "director";
  code?: string;
  name: string;
}

// =========================================================================
// 2. البيانات الافتراضية للمواد والحصص الـ 6 (INITIAL SUBJECTS DATA)
// =========================================================================

const INITIAL_SUBJECTS_DATA: Subject[] = [
  {
    id: "arabic",
    name: "اللغة العربية",
    tagline: "أبحر في عمق لغة الضاد وبلاغتها العريقة ونحوها الميسر",
    teacher: "أ. محمد عبد الرحمن",
    iconName: "BookOpen",
    lessons: [
      {
        id: "arabic-1",
        title: "حكم وشعريات - مدخل في علم البلاغة والبيان",
        videoUrl: "https://www.youtube.com/watch?v=5rT884C62gY",
        duration: "45 دقيقة",
        description: "شرح شامل ومفصل لمفهوم البلاغة والفصاحة، وكيف تُميز بين التعبيرات الحقيقية والمجازية بأسلوب سلس وجذاب."
      },
      {
        id: "arabic-2",
        title: "النحو الميسر - أحكام المبتدأ والخبر ونواسخهما",
        videoUrl: "https://www.youtube.com/watch?v=vV23UvG_cAg",
        duration: "52 دقيقة",
        description: "قواعد الجملة الاسمية كاملة مع حلول عملية على نماذج الإعراب الشائعة لتسهيل الفهم والحل السريع."
      },
      {
        id: "arabic-3",
        title: "تاريخ الأدب الجاهلي - البيئة وخصائص المعلقات",
        videoUrl: "https://www.youtube.com/watch?v=bL88y9Ysc8I",
        duration: "38 دقيقة",
        description: "رحلة تاريخية مميزة لدراسة العصر الجاهلي وأهم شعراء المعلقات وسمات القصيدة في ذلك الوقت."
      },
      {
        id: "arabic-4",
        title: "النصوص الوجدانية - تحليل قصيدة الغزل العذري",
        videoUrl: "https://www.youtube.com/watch?v=F07_G_I32mI",
        duration: "41 دقيقة",
        description: "تطبيق عملي لأقوى استراتيجيات تفكيك النصوص الشعرية واستخراج مواطن الجمال والصور البلاغية."
      },
      {
        id: "arabic-5",
        title: "كتابة المقال الإبداعي وأصول التعبير الصحفي",
        videoUrl: "https://www.youtube.com/watch?v=XW9zR4g6O4Y",
        duration: "30 دقيقة",
        description: "فن التعبير الإنشائي وطرق تنظيم الأفكار وصياغة مقدمات وخواتيم مبتكرة للحصول على الدرجة الكاملة."
      },
      {
        id: "arabic-6",
        title: "المراجعة النهائية الشاملة لقسم النحو والصرف",
        videoUrl: "https://www.youtube.com/watch?v=GAnGfepX_N0",
        duration: "65 دقيقة",
        description: "تطبيقات وتدريبات تفاعلية مكثفة تحاكي نمط اختبارات نهاية العام وفق أحدث التعديلات الوزارية."
      }
    ]
  },
  {
    id: "english",
    name: "اللغة الإنجليزية",
    tagline: "اتقن مهارات التواصل الأكاديمي، القواعد والمحادثة بطلاقة",
    teacher: "أ. سامح الجيار",
    iconName: "Languages",
    lessons: [
      {
        id: "english-1",
        title: "Grammar Masterclass - Tenses & Actions",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "48 دقيقة",
        description: "دراسة شاملة وبسيطة للاختلافات بين أزمنة الحاضر والماضي والمستقبل وكيفية توظيفها بشكل سليم."
      },
      {
        id: "english-2",
        title: "Listening & Accents - Active Communication",
        videoUrl: "https://www.youtube.com/watch?v=1FMyco7rZ5M",
        duration: "42 دقيقة",
        description: "تمارين وتدريبات عملية لتنشيط مهارات الاستماع والمحادثة وفهم اللهجات العالمية المختلفة بطلاقة."
      },
      {
        id: "english-3",
        title: "Writing Strategies - How to Construct a Perfect Essay",
        videoUrl: "https://www.youtube.com/watch?v=GwjM_vN3K1Q",
        duration: "50 دقيقة",
        description: "تعلم المنهجية الصحيحة لكتابة المقالات الأكاديمية والربط بين الأفكار باستخدام الروابط الانتقالية."
      },
      {
        id: "english-4",
        title: "Vocabulary Boost - Daily Business Idioms",
        videoUrl: "https://www.youtube.com/watch?v=Vz8lW6Z0Kqg",
        duration: "35 دقيقة",
        description: "أقوى المصطلحات والعبارات الاصطلاحية الإنجليزية لثراء حصيلتك اللغوية وتعزيز قدرتك التعبيرية."
      },
      {
        id: "english-5",
        title: "Reading Comprehension and Analysis Methods",
        videoUrl: "https://www.youtube.com/watch?v=7XId_G_5cO4",
        duration: "40 دقيقة",
        description: "الطرق الذهبية لتحليل وفهم القطع الخارجية الطويلة وحل الأسئلة الصعبة في أسرع وقت ممكن."
      },
      {
        id: "english-6",
        title: "Exam Preparation - Solved Authentic Model Papers",
        videoUrl: "https://www.youtube.com/watch?v=N6Z3fD6J69E",
        duration: "58 دقيقة",
        description: "مراجعة شاملة وحل مباشر لنماذج الامتحانات الرسمية السابقة مع مناقشة تكتيكات كسب نقاط الأسئلة المقالية."
      }
    ]
  },
  {
    id: "math",
    name: "الرياضيات",
    tagline: "عالم الأرقام والهندسة التحليلية متبلوراً بأسلوب مبسط وممتع",
    teacher: "أ. أحمد فاروق",
    iconName: "Binary",
    lessons: [
      {
        id: "math-1",
        title: "أساسيات الجبر المتقدم وحل المعادلات الكسرية",
        videoUrl: "https://www.youtube.com/watch?v=K80EIn5vK4s",
        duration: "55 دقيقة",
        description: "شرح معمق للجبر الخطي والمعادلات ذوات الحدود، مع حلول سريعة لاختصار الكسور وتبسيط الدوال الجبرية."
      },
      {
        id: "math-2",
        title: "حساب المثلثات وعلاقة الهندسة بالدوائر ونسبها",
        videoUrl: "https://www.youtube.com/watch?v=1tV63xclW_I",
        duration: "46 دقيقة",
        description: "المفاهيم الأساسية لنسب الزوايا والدوال الدائرية وقوانين جيب التمام، بروابط بصرية تفاعلية رائعة."
      },
      {
        id: "math-3",
        title: "التفاضل والتكامل - مفهوم النهاية والمشتقات الأولى",
        videoUrl: "https://www.youtube.com/watch?v=b92KqMhO1fA",
        duration: "60 دقيقة",
        description: "الكشف عن سر التفاضل والتكامل برسم بياني ومفاهيم بصرية حية تفسر معدلات التغير الهندسي المباشر."
      },
      {
        id: "math-4",
        title: "الهندسة الفراغية - الإحداثيات والمتجهات ثلاثية الأبعاد",
        videoUrl: "https://www.youtube.com/watch?v=OnyZ69xOfsY",
        duration: "44 دقيقة",
        description: "تعرّف على الفراغ الثلاثي وأسلوب رصد المجموعات والخطوط المستقيمة في الفراغ الكوني بذكاء."
      },
      {
        id: "math-5",
        title: "الإحصاء الرياضي والاحتمالات واستراتيجيات التوزيع",
        videoUrl: "https://www.youtube.com/watch?v=0A6gqbe4pRE",
        duration: "40 دقيقة",
        description: "دراسة الاحتمالات الشرطية ونظريات العشوائية والتوزيع الطبيعي بالاستقراء والتحليل الإحصائي."
      },
      {
        id: "math-6",
        title: "بنك الأسئلة الرياضية وحلول تحديات المتفوقين",
        videoUrl: "https://www.youtube.com/watch?v=O1m_W7Zre10",
        duration: "70 دقيقة",
        description: "تفكيك وحل أسئلة الذكاء الرياضي والمسائل المركبة بطرق غير تقليدية وموفرة للوقت والجهد."
      }
    ]
  },
  {
    id: "physics",
    name: "الفيزياء",
    tagline: "اكتشف قوانين الكون، الكهربائية، الميكانيكا والطاقة الكهرومغناطيسية",
    teacher: "أ. حازم السعيد",
    iconName: "Atom",
    lessons: [
      {
        id: "physics-1",
        title: "قانون أوم وتطبيقات توصيل المقاومات الكهربائية",
        videoUrl: "https://www.youtube.com/watch?v=34d7uFfM1P8",
        duration: "50 دقيقة",
        description: "دراسة تفاعل الشحنات الكهربائية وتوصيل المقاومات على التوالي والتوازي لتبسيط وتصميم الدوائر المعقدة."
      },
      {
        id: "physics-2",
        title: "الميكانيكا الكلاسيكية - دراسة قوانين نيوتن الثلاثة للحركة",
        videoUrl: "https://www.youtube.com/watch?v=A8vHkO1f7U4",
        duration: "45 دقيقة",
        description: "أسرار القوى والحركة والجاذبية في الطبيعة وتطبيقات المقذوفات والاحتكاك على الأسطح المائلة."
      },
      {
        id: "physics-3",
        title: "مقدمة في الفيزياء الحديثة - النظرية النسبية وميكانيكا الكم",
        videoUrl: "https://www.youtube.com/watch?v=mD_22nN-Jhs",
        duration: "55 دقيقة",
        description: "نظرة ثورية على نشأة الكون والطبيعة المزدوجة للضوء والجسيمات ومفهوم الفوتونات المبهر."
      },
      {
        id: "physics-4",
        title: "الضوء الفيزيائي - نظريات الانعكاس والانكسار والتداخل",
        videoUrl: "https://www.youtube.com/watch?v=e_RkQy_9b-M",
        duration: "48 دقيقة",
        description: "شرح خصائص الموجات الكهرومغناطيسية وسلوك الضوء عند العبور من أوساط شفافة مختلفة."
      },
      {
        id: "physics-5",
        title: "الحث الكهرومغناطيسي والمولدات الكهربائية (الدينامو)",
        videoUrl: "https://www.youtube.com/watch?v=vWeHsh06Y1o",
        duration: "52 دقيقة",
        description: "قانون فاراداي لتوليد التيارات المترددة وفهم مبدأ عمل المحولات والمحركات في الصناعة المعاصرة."
      },
      {
        id: "physics-6",
        title: "حل مسائل وتدريبات معقدة في الدوائر المغناطيسية",
        videoUrl: "https://www.youtube.com/watch?v=o0vC544SscM",
        duration: "60 دقيقة",
        description: "الاستراتيجية الشاملة لحل مسائل الفيزياء الصعبة وتحليل الرسوم البيانية بدقة وضمان الدرجة الممتازة."
      }
    ]
  },
  {
    id: "chemistry",
    name: "الكيمياء",
    tagline: "أسرار الجدول الدوري، كيمياء الكربون العضوية ومعادلات الاتزان",
    teacher: "أ. شريف يسري",
    iconName: "FlaskConical",
    lessons: [
      {
        id: "chemistry-1",
        title: "الكيمياء العضوية - تصنيف وتسمية الهيدروكربونات Alkanes",
        videoUrl: "https://www.youtube.com/watch?v=xZMyD6wEOnw",
        duration: "58 دقيقة",
        description: "تبسيط قواعد تسمية المركبات العضوية وفق نظام الأيوباك IUPAC وفهم الأيزوميرات الكيميائية بامتياز."
      },
      {
        id: "chemistry-2",
        title: "خصائص عناصر الجدول الدوري والروابط الكيميائية",
        videoUrl: "https://www.youtube.com/watch?v=zR6zN2TfeVw",
        duration: "45 دقيقة",
        description: "استعراض تدرج خواص وتفاعلات الفلزات واللافلزات الستة وأنواع الروابط الأيونية والتساهمية والفلزية."
      },
      {
        id: "chemistry-3",
        title: "حسابات المولات والمعادلات الموزونة والتركيزات الكيميائية",
        videoUrl: "https://www.youtube.com/watch?v=qT_VfN_GExI",
        duration: "52 دقيقة",
        description: "القواعد الذهبية للحسابات الكيميائية وتعيين المادة المحددة للتفاعل وتركيز المحاليل المولارية."
      },
      {
        id: "chemistry-4",
        title: "الاتزان الأيوني وكيفية حساب سرعة التفاعلات",
        videoUrl: "https://www.youtube.com/watch?v=WcoP0h36p_8",
        duration: "47 دقيقة",
        description: "قانون لوشاتيليه ومؤثرات الحرارة والصغط والتركيز على سير التفاعلات الانعكاسية في المصانع."
      },
      {
        id: "chemistry-5",
        title: "مفهوم الكواشف والأحماض والقواعد وقوانين الرقم الهيدروجيني pH",
        videoUrl: "https://www.youtube.com/watch?v=zTz_iWwzOig",
        duration: "40 دقيقة",
        description: "شرح نظرية برونستد لوري وأرهينيوس في تعريف المحاليل الكيميائية وتطبيقات المعايرة العملية."
      },
      {
        id: "chemistry-6",
        title: "تجارب معملية مصورة في الكيمياء الكهربائية والتحليلية",
        videoUrl: "https://www.youtube.com/watch?v=DOfvHshY9yA",
        duration: "55 دقيقة",
        description: "استكشاف تفاعلات الأكسدة والاختزال والخلايا الجلفانية لتصفية المعادن وتعبئة البطاريات الحديثة."
      }
    ]
  },
  {
    id: "biology",
    name: "الأحياء",
    tagline: "ابحث في عجيب صنع الخلايا، الشيفرة الجينية وكائنات الطبيعة الحيّة",
    teacher: "د. هبة الشافعي",
    iconName: "Dna",
    lessons: [
      {
        id: "biology-1",
        title: "تخليق البروتين وخصائص الشيفرة الوراثية وتكوينات الـ DNA",
        videoUrl: "https://www.youtube.com/watch?v=O1m_W7Zre10",
        duration: "46 دقيقة",
        description: "التفاصيل الدقيقة لنسخ المعلومات الوراثية واصطناع الأحماض الأمينية وتشفير الصفات في نوى الخلايا."
      },
      {
        id: "biology-2",
        title: "عضيات الخلية ووظائف السيتوبلازم والميتوكوندريا",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "40 دقيقة",
        description: "نظرة مجهرية ساحرة على عوالم غشاء الخلية والتنفس الخلوي وإنتاج جزيئات الـ ATP المحملة بالطاقة الشديدة."
      },
      {
        id: "biology-3",
        title: "الجزيئيات الحيوية ووظائف الجينات الوراثية",
        videoUrl: "https://www.youtube.com/watch?v=1tV63xclW_I",
        duration: "50 دقيقة",
        description: "دراسة الهيكل العضوي للبروتينات المفسفرة والكربوهيدرات والليبيدات وصدم الأنشطة الحركية في الأنسجة الحية."
      },
      {
        id: "biology-4",
        title: "قوانين مندل الوراثية وتأثيرات الطفرات الحتمية",
        videoUrl: "https://www.youtube.com/watch?v=b92KqMhO1fA",
        duration: "42 دقيقة",
        description: "أسرار السيادة التامة وانعدام السيادة الوراثية في تشكيل الأجيال وصدم الصفات المتنحية والظاهرية."
      },
      {
        id: "biology-5",
        title: "استراتيجيات التنوع الحيوي وهرم تصنيفات الأحياء الكبرى",
        videoUrl: "https://www.youtube.com/watch?v=OnyZ69xOfsY",
        duration: "38 دقيقة",
        description: "دراسة مرنة حول تصنيف الفيروسات والبكتيريا والطلائعيات إلى الممالك الحيوانية والنباتية الواسعة."
      },
      {
        id: "biology-6",
        title: "الفسيولوجيا النباتية - أسرار عملية البناء الضوئي والكلوروفيل",
        videoUrl: "https://www.youtube.com/watch?v=34d7uFfM1P8",
        duration: "48 دقيقة",
        description: "تفكيك دورات كلفن والتفاعلات الحساسة للضوء والظلام في إطلاق سكر الجلوكوز ونقل الغذاء للأوراق الحية."
      }
    ]
  },
  {
    id: "history",
    name: "التاريخ",
    tagline: "أبحر في حكايات الماضي، تأسيس الإمبراطوريات العظمى وأثرها الإنساني",
    teacher: "أ. عصام جلال",
    iconName: "Compass",
    lessons: [
      {
        id: "history-1",
        title: "مهد البشرية - سمات وأسرار حضارات الشرق الأدنى القديم",
        videoUrl: "https://www.youtube.com/watch?v=Y8X6N2Sg9U4",
        duration: "45 دقيقة",
        description: "الظروف البيئية والاجتماعية التي ساهمت في تأسيس الحضارات البابلية والآشورية والكنعانية الخالدة."
      },
      {
        id: "history-2",
        title: "تاريخ مصر القديمة - عصر بناة الأهرام والهيكل التنظيمي للمملكة",
        videoUrl: "https://www.youtube.com/watch?v=U0kbyD38cFE",
        duration: "50 دقيقة",
        description: "دراسة تطور النظم السياسية والدينية والعمرانية الفائقة التي أسسها ملوك الفراعنة الأحرار."
      },
      {
        id: "history-3",
        title: "العصور الوسطى - الإمبراطورية البيزنطية وفتوحات الدولة الأموية",
        videoUrl: "https://www.youtube.com/watch?v=A8vHkO1f7U4",
        duration: "42 دقيقة",
        description: "نقاط التحول العسكري والجغرافي وتطور العلوم والعلاقات الاجتماعية والدولية في القرون الوسطى."
      },
      {
        id: "history-4",
        title: "الثورة الصناعية الكبرى وكيف غيّرت وسائل الإنتاج في العالم",
        videoUrl: "https://www.youtube.com/watch?v=vWeHsh06Y1o",
        duration: "40 دقيقة",
        description: "من الحرف اليدوية البسيطة إلى الآلات البخارية العملاقة وظهور الرأسمالية والتحولات الديموغرافية."
      },
      {
        id: "history-5",
        title: "محطات في تاريخ الشرق الأوسط المعاصر حتى مطلع القرن العشرين",
        videoUrl: "https://www.youtube.com/watch?v=mD_22nN-Jhs",
        duration: "48 دقيقة",
        description: "تأثيرات السيطرة الأجنبية ومشاريع التحديث والبعثات الثقافية التي رسمت خارطة الاستقلال الوطني."
      },
      {
        id: "history-6",
        title: "النهج الأمثل لتحليل الخرائط الزمنية والوثائق والمخطوطات التاريخية",
        videoUrl: "https://www.youtube.com/watch?v=XW9zR4g6O4Y",
        duration: "35 دقيقة",
        description: "كيف تنقد وتستقرئ النصوص والخرائط وتستخدم المنهج العلمي السليم لكشف حقائق الأكاذيب التاريخية."
      }
    ]
  },
  {
    id: "geography",
    name: "الجغرافيا",
    tagline: "امتداد الطبيعة والتضاريس والمناخ والجغرافيا البشرية التفاعلية",
    teacher: "د. يسرا رشاد",
    iconName: "Globe",
    lessons: [
      {
        id: "geography-1",
        title: "جغرافية مصر الطبيعية - التضاريس والامتداد الفلكي والجغرافي",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "50 دقيقة",
        description: "استعراض الهيكل الطبيعي لوادي النيل والدلتا والصحاري كربوع جغرافية وخصائص الحدود والامتدادات."
      },
      {
        id: "geography-2",
        title: "المناخ والغطاء النباتي الطبيعي وتحديات التصحر العربي",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "42 دقيقة",
        description: "الأقاليم المناخية وتوزيع الأمطار ومؤثرات المناخ على الأنشطة وعلاجه بالطبيعة والنباتات المحلية."
      },
      {
        id: "geography-3",
        title: "الجغرافيا البشرية - الأهرامات السكانية وديموغرافية النمو العربي",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "44 دقيقة",
        description: "دراسة التوزيع السكاني والهجرات وتخطيط المدن في مواجهة الانفجار الديموغرافي وتحديات التنمية المستدامة."
      },
      {
        id: "geography-4",
        title: "الموارد الاقتصادية ومناطق استخراج المعادن ومصادر الطاقة الكبـرى",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "46 دقيقة",
        description: "الفوسفات والحديد والبترول ومرافق الطاقة المتجددة (الرياح والشمس) كنقاط تنموية استراتيجية واعدة."
      },
      {
        id: "geography-5",
        title: "مفهوم الاستشعار عن بعد ومقدمة في نظم المعلومات الجغرافية GIS",
        videoUrl: "https://www.youtube.com/watch?v=843Sg_eE6Q4",
        duration: "52 دقيقة",
        description: "كيف يتم تصوير الأرض بالأقمار الصناعية واستخراج البيانات وتخطيط البنية التحتية بخرائط تفاعلية دقيقة."
      },
      {
        id: "geography-6",
        title: "البيئات المتطرفة وتأثير غازات الدفيئة على الاحتباس الحراري مائياً",
        videoUrl: "https://www.youtube.com/watch?v=5rT884C62gY",
        duration: "48 دقيقة",
        description: "المشكلات البيئية الكبرى ومخاطر غرق المدن الساحلية وسبل حماية الكوكب بوسائل الطاقة النظيفة الخضراء."
      }
    ]
  }
];

const INITIAL_STUDENTS_DATA: Student[] = [
  { code: "101", name: "أحمد السعيد", password: "123" },
  { code: "102", name: "منى فاروق", password: "456" },
  { code: "103", name: "عمرو شريف", password: "789" }
];

// مجمع الأيقونات لتبسيط الوصول وحل أي مشاكل في الاستيراد والتشغيل السريع
const SubjectIcon = ({ name, className }: { name: string; className: string }) => {
  switch (name) {
    case "BookOpen": return <BookOpen className={className} />;
    case "Languages": return <Languages className={className} />;
    case "Binary": return <Binary className={className} />;
    case "Atom": return <Atom className={className} />;
    case "FlaskConical": return <FlaskConical className={className} />;
    case "Dna": return <Dna className={className} />;
    case "Compass": return <Compass className={className} />;
    case "Globe": return <Globe className={className} />;
    default: return <BookOpen className={className} />;
  }
};

const getSubjectColorClasses = (id: string) => {
  switch (id) {
    case "arabic":
      return {
        bg: "bg-emerald-50/80 hover:bg-emerald-50 border-emerald-100 text-emerald-700",
        bubble: "bg-emerald-100 text-emerald-800",
        accent: "text-emerald-600",
        bar: "bg-emerald-500",
        border: "hover:border-emerald-300 hover:shadow-emerald-500/5"
      };
    case "english":
      return {
        bg: "bg-blue-50/80 hover:bg-blue-50 border-blue-100 text-blue-700",
        bubble: "bg-blue-100 text-blue-800",
        accent: "text-blue-600",
        bar: "bg-blue-500",
        border: "hover:border-blue-300 hover:shadow-blue-500/5"
      };
    case "math":
      return {
        bg: "bg-violet-50/80 hover:bg-violet-50 border-violet-100 text-violet-700",
        bubble: "bg-violet-100 text-violet-800",
        accent: "text-violet-600",
        bar: "bg-violet-500",
        border: "hover:border-violet-300 hover:shadow-violet-500/5"
      };
    case "physics":
      return {
        bg: "bg-amber-50/80 hover:bg-amber-50 border-amber-100 text-amber-700",
        bubble: "bg-amber-100 text-amber-800",
        accent: "text-amber-600",
        bar: "bg-amber-500",
        border: "hover:border-amber-300 hover:shadow-amber-500/5"
      };
    case "chemistry":
      return {
        bg: "bg-pink-50/80 hover:bg-pink-50 border-pink-100 text-pink-700",
        bubble: "bg-pink-100 text-pink-800",
        accent: "text-pink-600",
        bar: "bg-pink-500",
        border: "hover:border-pink-300 hover:shadow-pink-500/5"
      };
    case "biology":
      return {
        bg: "bg-teal-50/80 hover:bg-teal-50 border-teal-100 text-teal-700",
        bubble: "bg-teal-100 text-teal-800",
        accent: "text-teal-600",
        bar: "bg-teal-500",
        border: "hover:border-teal-300 hover:shadow-teal-500/5"
      };
    case "history":
      return {
        bg: "bg-orange-50/80 hover:bg-orange-50 border-orange-100 text-orange-700",
        bubble: "bg-orange-100 text-orange-850",
        accent: "text-orange-600",
        bar: "bg-orange-500",
        border: "hover:border-orange-300 hover:shadow-orange-500/5"
      };
    case "geography":
      return {
        bg: "bg-cyan-50/80 hover:bg-cyan-50 border-cyan-100 text-cyan-700",
        bubble: "bg-cyan-100 text-cyan-800",
        accent: "text-cyan-600",
        bar: "bg-cyan-500",
        border: "hover:border-cyan-300 hover:shadow-cyan-500/5"
      };
    default:
      return {
        bg: "bg-indigo-50/80 hover:bg-indigo-50 border-indigo-100 text-indigo-700",
        bubble: "bg-indigo-100 text-indigo-800",
        accent: "text-indigo-600",
        bar: "bg-indigo-500",
        border: "hover:border-indigo-300 hover:shadow-indigo-500/5"
      };
  }
};

export default function App() {
  // ----------------------------------------------------
  // حالات تخزين البيانات الفاعلة لمدير والطلاب (MANAGEMENT STATES)
  // ----------------------------------------------------
  
  // 1. كلمة مرور المدير الافتراضية والمسجلة
  const [directorPassword, setDirectorPassword] = useState<string>(() => {
    return localStorage.getItem("edu_platform_director_pass") || "1681";
  });

  // 2. قائمة الطلاب المسجلين بالمنصة
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem("edu_platform_students");
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS_DATA;
  });

  // 3. سجلات دخول الطلاب للمتابعة من قبل المدير
  const [loginLogs, setLoginLogs] = useState<LoginLog[]>(() => {
    const saved = localStorage.getItem("edu_platform_login_logs");
    return saved ? JSON.parse(saved) : [];
  });

  // 4. حالة تسجيل الدخول الحالي (null تعني أن البوابة مقفلة ويجب تسجيل الدخول)
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(() => {
    const saved = localStorage.getItem("edu_platform_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  // 5. حالة تبويب بوابة الدخول المزدوجة ("student" للافتراضي أو "director")
  const [loginTab, setLoginTab] = useState<"student" | "director">("student");

  // نماذج الإدخال لبوابة تسجيل الدخول
  const [studentCodeInput, setStudentCodeInput] = useState("");
  const [studentPasswordInput, setStudentPasswordInput] = useState("");
  const [directorPasswordInput, setDirectorPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // حالات لوحة الإدارة الشاملة (الدمج المتكامل)
  const [showControlPanel, setShowControlPanel] = useState(false);
  const [controlPanelTab, setControlPanelTab] = useState<"students" | "lessons">("students");

  // حالات لوحة إدارة الطلاب من قبل المدير
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentCode, setNewStudentCode] = useState("");
  const [newStudentPass, setNewStudentPass] = useState("");
  const [editStudentCode, setEditStudentCode] = useState<string | null>(null);
  const [confirmDeleteCode, setConfirmDeleteCode] = useState<string | null>(null);
  const [confirmClearLogs, setConfirmClearLogs] = useState(false);
  const [editStudentNewPass, setEditStudentNewPass] = useState("");
  const [editDirectorNewPass, setEditDirectorNewPass] = useState("");
  const [adminActionSuccess, setAdminActionSuccess] = useState("");

  // ----------------------------------------------------
  // حالات المنصة التعليمية الاعتيادية
  // ----------------------------------------------------
  // أ. قائمة المواد والروابط المعدلة حياً
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem("edu_platform_subjects");
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTS_DATA;
  });

  // ب. المادة النشطة حالياً
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);

  // ج. الدرس أو الحصة المعروضة بالفيديو
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  // د. شريط البحث الفوري
  const [searchQuery, setSearchQuery] = useState("");

  // هـ. حصص منجزة دراسياً
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem("edu_platform_completed");
    return saved ? JSON.parse(saved) : [];
  });

  // و. لوحة تعديل فيديوهات المواد (صلاحية حصرية للمدير)
  const [showLiveCustomizer, setShowLiveCustomizer] = useState(false);
  const [customizerSubjectId, setCustomizerSubjectId] = useState<string>("arabic");
  const [copiedLessonId, setCopiedLessonId] = useState<string | null>(null);
  const [customizerSuccess, setCustomizerSuccess] = useState(false);
  const currentEditingSubject = subjects.find(s => s.id === customizerSubjectId);

  // ز. المفضلات
  const [likedSubjects, setLikedSubjects] = useState<string[]>(() => {
    const saved = localStorage.getItem("edu_platform_liked");
    return saved ? JSON.parse(saved) : [];
  });

  // حـ. وضع المذاكرة الليلي (Dark Mode)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("edu_platform_dark_mode") === "true";
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("edu_platform_dark_mode", String(isDarkMode));
  }, [isDarkMode]);

  // ----------------------------------------------------
  // المزامنة الدائمة بالذاكرة المحلية لجميع البيانات (PERSISTENCE)
  // ----------------------------------------------------
  useEffect(() => {
    localStorage.setItem("edu_platform_director_pass", directorPassword);
  }, [directorPassword]);

  useEffect(() => {
    localStorage.setItem("edu_platform_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("edu_platform_login_logs", JSON.stringify(loginLogs));
  }, [loginLogs]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("edu_platform_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("edu_platform_current_user");
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem("edu_platform_subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("edu_platform_completed", JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem("edu_platform_liked", JSON.stringify(likedSubjects));
  }, [likedSubjects]);

  // ----------------------------------------------------
  // وظائف الدخول والخروج واللوك المالي (AUTH HANDLERS)
  // ----------------------------------------------------

  // تسجيل دخول الطالب
  const handleStudentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!studentCodeInput.trim() || !studentPasswordInput.trim()) {
      setLoginError("يرجى إدخال كود الطالب وكلمة المرور بالكامل.");
      return;
    }

    const foundStudent = students.find(
      (s) => s.code === studentCodeInput.trim() && s.password === studentPasswordInput.trim()
    );

    if (foundStudent) {
      // تفاصيل التوقيت بالتنسيق العربي الجذاب
      const arabicTimeStr = new Date().toLocaleString("ar-EG", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        day: "numeric",
        month: "short",
        year: "numeric"
      });

      // إضافة لسجل التحركات حياً
      const newLog: LoginLog = {
        id: Math.random().toString(36).substring(2, 9),
        studentCode: foundStudent.code,
        studentName: foundStudent.name,
        timestamp: arabicTimeStr
      };
      setLoginLogs((prev) => [newLog, ...prev]);

      // تعيين الجلسة الحالية
      setCurrentUser({
        role: "student",
        code: foundStudent.code,
        name: foundStudent.name
      });

      // تنظيف المدخلات
      setStudentCodeInput("");
      setStudentPasswordInput("");
    } else {
      setLoginError("البيانات المدخلة خاطئة، يرجى التحقق من الكود أو كلمة المرور.");
    }
  };

  // تسجيل دخول المدير
  const handleDirectorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!directorPasswordInput.trim()) {
      setLoginError("يرجى إدخال كلمة مرور الإدارة.");
      return;
    }

    if (directorPasswordInput.trim() === directorPassword) {
      setCurrentUser({
        role: "director",
        name: "مدير المنصة"
      });
      setDirectorPasswordInput("");
    } else {
      setLoginError("كلمة مرور المدير غير صحيحة، يرجى المحاولة مجدداً.");
    }
  };

  // تسجيل الخروج
  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedSubjectId(null);
    setActiveLessonId(null);
    setShowLiveCustomizer(false);
    setShowAdminDashboard(false);
    setShowControlPanel(false);
  };

  // ----------------------------------------------------
  // صلاحيات إدارة الطلاب من قبل المدير (DIRECTOR POWERS)
  // ----------------------------------------------------

  // إضافة طالب جديد
  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminActionSuccess("");

    if (!newStudentName.trim() || !newStudentCode.trim() || !newStudentPass.trim()) {
      alert("الرجاء ملء كافة بيانات الطالب الجديد.");
      return;
    }

    // التحقق من تكرار الكود
    const exists = students.some((s) => s.code === newStudentCode.trim());
    if (exists) {
      alert("عذراً، كود الطالب هذا مستخدم مسبقاً من قبل طالب آخر.");
      return;
    }

    const nStudent: Student = {
      name: newStudentName.trim(),
      code: newStudentCode.trim(),
      password: newStudentPass.trim()
    };

    setStudents((prev) => [...prev, nStudent]);
    setNewStudentName("");
    setNewStudentCode("");
    setNewStudentPass("");
    triggerAdminNotice("تم إضافة الطالب بنجاح إلى جدول المنصة!");
  };

  // حذف طالب
  const handleDeleteStudent = (code: string) => {
    setStudents((prev) => prev.filter((s) => s.code !== code));
    triggerAdminNotice("تم حذف الطالب وإلغاء صلاحية دخوله بنجاح.");
  };

  // تغيير كلمة مرور طالب محدد
  const handleEditStudentPassword = (code: string) => {
    if (!editStudentNewPass.trim()) {
      alert("يرجى كتابة كلمة مرور جديدة أولاً.");
      return;
    }

    setStudents((prev) =>
      prev.map((s) => {
        if (s.code === code) {
          return { ...s, password: editStudentNewPass.trim() };
        }
        return s;
      })
    );

    setEditStudentCode(null);
    setEditStudentNewPass("");
    triggerAdminNotice("تم تحديث كلمة مرور الطالب بنجاح.");
  };

  // تغيير كلمة مرور المدير الخاصة
  const handleChangeDirectorPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editDirectorNewPass.trim()) {
      alert("يرجى كتابة كلمة مرور الإدارة الجديدة.");
      return;
    }

    setDirectorPassword(editDirectorNewPass.trim());
    setEditDirectorNewPass("");
    triggerAdminNotice("تم تغيير كلمة مرور المدير بنجاح! احتفظ بالرمز الجديد جيداً.");
  };

  const triggerAdminNotice = (msg: string) => {
    setAdminActionSuccess(msg);
    setTimeout(() => setAdminActionSuccess(""), 4000);
  };

  // تنظيف سجل الحركات المتراكم للطلاب
  const handleClearLogs = () => {
    setLoginLogs([]);
    triggerAdminNotice("تم مسح سجل الحضور بالكامل بنجاح.");
  };

  // ----------------------------------------------------
  // وظائف المساعدة العامة والروابط وعمليات المادة (HELPERS)
  // ----------------------------------------------------
  const currentSubject = subjects.find(s => s.id === selectedSubjectId);
  const activeLesson = currentSubject?.lessons.find(l => l.id === activeLessonId) || currentSubject?.lessons[0];

  const formatEmbedUrl = (url: string) => {
    if (!url) return "";
    let videoId = "";
    
    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1]?.split(/[?#]/)[0];
    } else if (url.includes("youtube.com/watch")) {
      const urlParams = new URLSearchParams(url.split("?")[1]);
      videoId = urlParams.get("v") || "";
    } else if (url.includes("youtube.com/embed/")) {
      videoId = url.split("youtube.com/embed/")[1]?.split(/[?#]/)[0];
    }

    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    }
    return url;
  };

  const toggleLessonCompletion = (lessonId: string) => {
    setCompletedLessons(prev => {
      if (prev.includes(lessonId)) {
        return prev.filter(id => id !== lessonId);
      } else {
        return [...prev, lessonId];
      }
    });
  };

  const toggleLikeSubject = (e: React.MouseEvent, subjectId: string) => {
    e.stopPropagation();
    setLikedSubjects(prev => {
      if (prev.includes(subjectId)) {
        return prev.filter(id => id !== subjectId);
      } else {
        return [...prev, subjectId];
      }
    });
  };

  const handleCopyLink = (lesson: Lesson) => {
    navigator.clipboard.writeText(lesson.videoUrl).then(() => {
      setCopiedLessonId(lesson.id);
      setTimeout(() => setCopiedLessonId(null), 3500);
    });
  };

  const handleUpdateLesson = (
    subjId: string,
    lessonId: string,
    newTitle: string,
    newUrl: string,
    newDuration: string,
    newDescription: string
  ) => {
    // التحقق الصارم من أن المستخدم الحالي هو المدير لتجنب التلاعب الخلفي
    if (currentUser?.role !== "director") {
      alert("عذراً، لا تمتلك الصلاحيات الإدارية لتعديل روابط المواد!");
      return;
    }

    setSubjects(prev =>
      prev.map(subject => {
        if (subject.id === subjId) {
          return {
            ...subject,
            lessons: subject.lessons.map(lesson => {
              if (lesson.id === lessonId) {
                return {
                  ...lesson,
                  title: newTitle,
                  videoUrl: newUrl,
                  duration: newDuration,
                  description: newDescription
                };
              }
              return lesson;
            })
          };
        }
        return subject;
      })
    );
    setCustomizerSuccess(true);
    setTimeout(() => setCustomizerSuccess(false), 3000);
  };

  const handleUpdateSubject = (
    subjId: string,
    newName: string,
    newTagline?: string,
    newTeacher?: string
  ) => {
    if (currentUser?.role !== "director") {
      alert("عذراً، لا تمتلك الصلاحيات الإدارية لتعديل بيانات المواد!");
      return;
    }

    setSubjects(prev =>
      prev.map(subject => {
        if (subject.id === subjId) {
          return {
            ...subject,
            name: newName,
            ...(newTagline !== undefined ? { tagline: newTagline } : {}),
            ...(newTeacher !== undefined ? { teacher: newTeacher } : {})
          };
        }
        return subject;
      })
    );
    setCustomizerSuccess(true);
    setTimeout(() => setCustomizerSuccess(false), 3000);
  };

  const handleResetToDefaults = () => {
    if (currentUser?.role !== "director") {
      alert("عذراً، هذا الإجراء متاح فقط لمدير المنصة.");
      return;
    }
    if (window.confirm("هل أنت متأكد من رغبتك في إعادة تعيين كافة الحصص والروابط والطلاب الأصليين؟")) {
      setSubjects(INITIAL_SUBJECTS_DATA);
      setStudents(INITIAL_STUDENTS_DATA);
      setCompletedLessons([]);
      setSelectedSubjectId(null);
      setActiveLessonId(null);
      setCustomizerSuccess(true);
      setTimeout(() => setCustomizerSuccess(false), 3000);
    }
  };

  const getSubjectCompletionRate = (subject: Subject) => {
    const subjectLessonsIds = subject.lessons.map(l => l.id);
    const completedInThisSubject = completedLessons.filter(id => subjectLessonsIds.includes(id));
    return Math.round((completedInThisSubject.length / subject.lessons.length) * 100);
  };

  const matchingLessons = searchQuery.trim() === "" ? [] : subjects.flatMap(s => 
    s.lessons.filter(l => l.title.includes(searchQuery) || l.description.includes(searchQuery)).map(l => ({
      ...l,
      subjectName: s.name,
      subjectId: s.id
    }))
  ).slice(0, 5);

  // =========================================================================
  // 3. عرض شاشة تسجيل الدخول المقفلة إذا لم يكن هناك مستخدم مسجل
  // =========================================================================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col items-center justify-center p-4 relative" dir="rtl">
        
        {/* زر تبديل الوضع الليلي العائم */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 dark:text-slate-200 rounded-full text-xs font-bold transition-all border border-slate-200 cursor-pointer shadow-sm"
            title={isDarkMode ? "التبديل إلى الوضع النهاري" : "شغّل كشاف المذاكرة الليلي"}
          >
            {isDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span>نهاري</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>وضع ليلي مُريح للعين</span>
              </>
            )}
          </button>
        </div>

        {/* صندوق واجهة الدخول بتصميم نقي وتأثير ظلال ناعمة */}
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden transition-all duration-300">
          
          {/* لمسات جمالية بسيطة في الخلفية */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-50 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-slate-100 rounded-full blur-2xl pointer-events-none" />

          {/* ترويسة الشاشة */}
          <div className="text-center mb-8 relative z-10">
            <motion.div 
              whileHover={{ scale: 1.15, rotate: [0, -10, 10, 0] }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-amber-400 rounded-3xl flex items-center justify-center text-white font-bold text-3xl mx-auto shadow-xl shadow-indigo-600/25 ring-2 ring-indigo-550/15 mb-4 select-none cursor-pointer"
            >
              <span className="drop-shadow-md pb-0.5">🎓</span>
            </motion.div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">بوابة الأوائل للتعليم</h1>
            <p className="text-xs text-slate-550 mt-1.5 leading-relaxed">يرجى تسجيل الدخول للحصول على صلاحيات التعلّم والمتابعة</p>
          </div>

          {/* تبويبات الانتقال بين دخول الطالب وعضو الإدارة */}
          <div className="flex border-b border-slate-200 mb-6 relative z-10">
            <button
              onClick={() => { setLoginTab("student"); setLoginError(""); }}
              className={`flex-1 pb-3 text-sm font-bold text-center border-b-2 transition-all ${
                loginTab === "student"
                  ? "border-indigo-650 text-indigo-705"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              بوابة الطالب
            </button>
            <button
              onClick={() => { setLoginTab("director"); setLoginError(""); }}
              className={`flex-1 pb-3 text-sm font-bold text-center border-b-2 transition-all ${
                loginTab === "director"
                  ? "border-indigo-650 text-indigo-705"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              بوابة الإدارة (المدير)
            </button>
          </div>

          {/* رسائل التنبيه بالأخطاء إن وجدت */}
          {loginError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2 font-medium">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          {/* نموذج تسجيل دخول الطالب */}
          {loginTab === "student" ? (
            <form onSubmit={handleStudentLogin} className="space-y-4 relative z-10">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">كود الطالب:</label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="أدخل كودك الدراسي"
                    value={studentCodeInput}
                    onChange={(e) => setStudentCodeInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pr-9 pl-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">كلمة مرور الطالب:</label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">
                    <KeyRound className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="أدخل كلمة المرور"
                    value={studentPasswordInput}
                    onChange={(e) => setStudentPasswordInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pr-9 pl-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm active:scale-98 mt-6"
              >
                الدخول كطالب بالمنصة
              </button>
            </form>
          ) : (
            /* نموذج تسجيل دخول المدير */
            <form onSubmit={handleDirectorLogin} className="space-y-4 relative z-10">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5">رمز الدخول الخاص بالمدير:</label>
                <div className="relative">
                  <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400">
                    <KeyRound className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="أدخل رمز مرور المدير"
                    value={directorPasswordInput}
                    onChange={(e) => setDirectorPasswordInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pr-9 pl-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-mono font-semibold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold p-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm active:scale-98 mt-6"
              >
                الدخول كمدير المنصة
              </button>
            </form>
          )}

        </div>

      </div>
    );
  }

  // =========================================================================
  // 4. الواجهة والمنصة الأساسية مع معالجة الصلاحيات (MAIN VIEW)
  // =========================================================================
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans antialiased flex flex-col selection:bg-indigo-100 selection:text-indigo-900 transition-colors duration-200" dir="rtl">
      
      {/* ----------------------------------------------------
          أعلى الواجهة: الترويسة وسمات العضوية الحالية واللوجو
          ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 py-3 sm:py-4 shadow-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* اليمين: اللوجو والعودة للصفحة الرئيسية */}
          <div className="flex items-center gap-3 cursor-pointer select-none group" onClick={() => setSelectedSubjectId(null)}>
            <motion.div 
              whileHover={{ scale: 1.2, rotate: 360, transition: { type: "spring", stiffness: 260, damping: 10 } }}
              animate={{ 
                y: [0, -3, 0],
                rotate: [0, 4, -4, 0],
                transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
              className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-amber-400 flex items-center justify-center shadow-md shadow-indigo-500/25 ring-2 ring-indigo-500/10 group-hover:shadow-indigo-500/40 select-none cursor-pointer"
            >
              <span className="text-2xl drop-shadow-md pb-0.5">🎓</span>
            </motion.div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                أكاديمية تفوق الأوائل
              </h1>
              <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold">التميز، الفهم والتمكين الصحيح</p>
            </div>
          </div>

          {/* الوسط: شريط البحث لحصص المنصة بالكامل */}
          <div className="relative w-full md:w-80 lg:w-96">
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="ابحث عن حصة، درس، أو موضوع دراسي حراً..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full py-2 pr-10 pl-4 text-xs sm:text-sm text-slate-850 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white dark:focus:bg-slate-900 transition-all font-semibold"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            
            {/* القائمة السريعة للبحث */}
            <AnimatePresence>
              {searchQuery.trim() !== "" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-2 shadow-xl z-50 divide-y divide-slate-100 dark:divide-slate-700/50"
                >
                  <div className="px-3 py-1.5 text-xs text-slate-400 dark:text-slate-500 font-bold">الفئات والدروس المطابقة:</div>
                  {matchingLessons.length > 0 ? (
                    matchingLessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => {
                          setSelectedSubjectId(lesson.subjectId);
                          setActiveLessonId(lesson.id);
                          setSearchQuery("");
                        }}
                        className="w-full text-right px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-all flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {lesson.title}
                          </div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">مادة: {lesson.subjectName}</div>
                        </div>
                        <ChevronLeft className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-all" />
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-4 text-center text-xs text-slate-500">لا توجد حصص تطابق هذا التعبير.</div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* اليسار: هوية الدخول، خيارات الإدارة، وزر الخروج */}
          <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
            
            {/* زر تبديل وضع المذاكرة الليلي (Dark Mode) */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="h-9 px-3.5 bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200/90 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-full text-xs font-bold transition-all border border-slate-200/80 dark:border-slate-700 cursor-pointer shadow-xs flex items-center justify-center gap-1.5 active:scale-95"
              title={isDarkMode ? "التبديل إلى الوضع النهاري" : "تفعيل كشاف المذاكرة الليلي مريح للعين"}
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span className="hidden sm:inline">نهاري</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="hidden sm:inline">ليلي</span>
                </>
              )}
            </button>

            {/* مؤشر هوية المستخدم وسلطاته */}
            <div className="h-9 px-3.5 bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/85 rounded-full text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shadow-xs select-none">
              <User className="w-3.5 h-3.5 text-indigo-550 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
              <span className="truncate max-w-[120px] sm:max-w-none">{currentUser.name} {currentUser.role === "director" ? "👑" : `(كود: ${currentUser.code})`}</span>
            </div>

            {/* أزرار مخصصة للمدير حصراً */}
            {currentUser.role === "director" && (
              <button
                onClick={() => {
                  setShowControlPanel(!showControlPanel);
                }}
                className={`h-9 px-4 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-95 ${
                  showControlPanel
                    ? "bg-gradient-to-r from-indigo-600 to-amber-500 text-white border-0 shadow-md shadow-indigo-500/15 ring-2 ring-indigo-500/15"
                    : "bg-indigo-50/60 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 border border-indigo-200/40 dark:border-indigo-800/40 font-bold"
                }`}
              >
                <Settings className={`w-3.5 h-3.5 ${showControlPanel ? "animate-spin-slow" : "group-hover:rotate-45"}`} />
                <span>لوحة التحكم والضبط الشاملة</span>
              </button>
            )}

            {/* زر تسجيل الخروج لقفل الشاشة والمحافظة على الأمان */}
            <button
              onClick={handleLogout}
              className="h-9 px-3.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-355 hover:bg-rose-50/90 dark:hover:bg-rose-950/40 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-200 dark:hover:border-rose-900/50 rounded-full text-xs font-bold transition-all border border-slate-200 dark:border-slate-700 cursor-pointer flex items-center justify-center gap-1.5 active:scale-95 shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">تسجيل خروج</span>
            </button>

          </div>

        </div>
      </header>

      {/* ----------------------------------------------------
          الصفحة الرئيسية ولوحة الإدارة النشطة حياً
          ---------------------------------------------------- */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <AnimatePresence>
          {showControlPanel && currentUser.role === "director" && (
            <motion.section
              initial={{ opacity: 0, scale: 0.98, y: -25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -25 }}
              className="bg-white dark:bg-slate-900 border-2 border-indigo-500/20 dark:border-indigo-500/40 rounded-3xl p-5 sm:p-6 mb-8 shadow-xl relative"
              id="unified-control-panel"
            >
              <div className="absolute top-0 left-0 bg-gradient-to-tr from-indigo-600 to-indigo-700 text-white px-5 py-1.5 rounded-bl-2xl text-[10px] font-bold tracking-wider shadow-sm">
                بوابة الإدارة والتحكم الشاملة
              </div>

              {/* ترويسة اللوحة المشتركة */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 mb-6 border-b border-slate-200/85 dark:border-slate-800 gap-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Settings className="w-5 h-5 text-indigo-600 animate-spin-slow animate-pulse" />
                    السيطرة الكاملة وإعدادات المنصة المتكاملة
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 pb-1">
                    بوابة الإدارة العليا: إدارة الطلاب والمناهج والروابط بنقرة واحدة ومن واجهة مشتركة موحدة ومريحة.
                  </p>
                </div>
                <div className="flex items-center gap-2 self-stretch md:self-auto shrink-0">
                  <button
                    onClick={() => setShowControlPanel(false)}
                    className="flex-1 md:flex-initial px-4 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
                  >
                    إغلاق اللوحة
                  </button>
                </div>
              </div>

              {/* قسم مؤشرات الأداء الحية للوحة */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 bg-slate-55/50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-205/50 dark:border-slate-805">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">الطلاب المسجلين من قبلك</span>
                    <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{students.length} طالب</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-r border-slate-200/80 dark:border-slate-850 pt-3 sm:pt-0 sm:pr-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 dark:text-amber-400 flex items-center justify-center font-bold">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">المواد والمسارات المتوفرة</span>
                    <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{subjects.length} مواد تدريبية</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-r border-slate-200/80 dark:border-slate-850 pt-3 sm:pt-0 sm:pr-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">سجلات الحضور والدخول</span>
                    <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">{loginLogs.length} حركة تسجيل</span>
                  </div>
                </div>
              </div>

              {/* شريط تبويب اللوحة المشتركة */}
              <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6">
                <button
                  type="button"
                  onClick={() => setControlPanelTab("students")}
                  className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-all ${
                    controlPanelTab === "students"
                      ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                      : "border-transparent text-slate-450 hover:text-slate-650 dark:hover:text-slate-350"
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>إدارة تراخيص الطلاب والحضور</span>
                </button>
                <button
                  type="button"
                  onClick={() => setControlPanelTab("lessons")}
                  className={`pb-3 px-4 text-xs sm:text-sm font-bold border-b-2 flex items-center gap-2 transition-all ${
                    controlPanelTab === "lessons"
                      ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                      : "border-transparent text-slate-450 hover:text-slate-650 dark:hover:text-slate-350"
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>تعديل المناهج والحصص والفيديوهات</span>
                </button>
              </div>

              {/* محتوى التبويب الأول: إدارة الطلاب */}
              {controlPanelTab === "students" && (
                <div>
                  {/* تلميح مخصص */}
                  <div className="mb-4 text-xs text-slate-500 dark:text-slate-400">
                    أضف طلاباً جدداً، وامنح رموز الدخول وتابع نشاط الجلسات اليومية حياً.
                  </div>

                  {/* نجاح العمليات الإدارية */}
                  {adminActionSuccess && (
                    <div className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-250 dark:border-emerald-900/50 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2 font-bold animate-pulse">
                      <CheckCircle2 className="w-4 h-4 text-emerald-650" />
                      <span>{adminActionSuccess}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* 1. نموذج إضافة طالب جديد وتغيير باسوورد الأدمن */}
                    <div className="lg:col-span-4 bg-slate-50 dark:bg-slate-950/20 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                      <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-1.5 pb-2 border-b border-slate-250/50 dark:border-slate-800">
                        <Plus className="w-4 h-4 text-indigo-600" />
                        تسجيل طالب جديد بالمنصة
                      </h3>
                      <form onSubmit={handleAddStudent} className="space-y-3.5">
                        <div>
                          <label className="block text-[10px] text-slate-500 dark:text-slate-450 mb-1 font-bold">اسم الطالب ثلاثي:</label>
                          <input
                            type="text"
                            required
                            placeholder="مثال: يوسف أحمد حسني"
                            value={newStudentName}
                            onChange={(e) => setNewStudentName(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-850 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold text-right"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 dark:text-slate-450 mb-1 font-bold">كود Student الفريد:</label>
                          <input
                            type="text"
                            required
                            placeholder="مثال: 104"
                            value={newStudentCode}
                            onChange={(e) => setNewStudentCode(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 dark:text-slate-450 mb-1 font-bold">كلمة مرور مخصصة:</label>
                          <input
                            type="text"
                            required
                            placeholder="مثال: pass99"
                            value={newStudentPass}
                            onChange={(e) => setNewStudentPass(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
                        >
                          حفظ وتسجيل الطالب فورياً
                        </button>
                      </form>

                      {/* تغيير كلمة مرور المدير */}
                      <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 mt-6 mb-3 flex items-center gap-1.5 pb-2 border-b border-slate-250/50 dark:border-slate-800">
                        <KeyRound className="w-4 h-4 text-amber-500" />
                        تعديل رمز مرور المدير
                      </h3>
                      <form onSubmit={handleChangeDirectorPassword} className="space-y-2">
                        <div>
                          <label className="block text-[10px] text-slate-500 dark:text-slate-450 mb-1 font-bold">رمز المدير الجديد:</label>
                          <input
                            type="text"
                            required
                            placeholder="اكتب الرمز الجديد هنا..."
                            value={editDirectorNewPass}
                            onChange={(e) => setEditDirectorNewPass(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-2 text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold font-mono"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition-colors cursor-pointer"
                        >
                          تغيير رمز قفل المدير
                        </button>
                      </form>
                    </div>

                    {/* 2. جدول الطلاب الحاليين */}
                    <div className="lg:col-span-5 bg-white dark:bg-slate-950/10 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm max-h-[420px] overflow-y-auto">
                      <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 mb-3 flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                        <span className="flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-indigo-600" />
                          جدول الطلاب المسجلين بالمنصة ({students.length})
                        </span>
                      </h3>

                      {students.length === 0 ? (
                        <div className="text-center py-8 text-xs text-slate-400">لا يوجد أي طلاب مسجلين بالمنصة حالياً.</div>
                      ) : (
                        <div className="space-y-2.5">
                          {students.map((student) => (
                            <div
                              key={student.code}
                              className="bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 p-3 rounded-xl flex items-center justify-between gap-2 animate-feed"
                            >
                              <div>
                                <p className="text-xs font-bold text-slate-850 dark:text-slate-205 text-right">{student.name}</p>
                                <p className="text-[10px] text-slate-450 dark:text-slate-400 mt-0.5 text-right">
                                  كود: <code className="bg-slate-200/65 dark:bg-slate-850 px-1 py-0.2 rounded font-semibold font-mono text-indigo-700 dark:text-indigo-400">{student.code}</code> | كلمة المرور: <code className="bg-slate-200/65 dark:bg-slate-850 px-1 py-0.2 rounded font-semibold font-mono text-amber-700 dark:text-amber-400">{student.password}</code>
                                </p>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                {editStudentCode === student.code ? (
                                  <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-lg border border-slate-300 dark:border-slate-700">
                                    <input
                                      type="text"
                                      placeholder="جديد"
                                      value={editStudentNewPass}
                                      onChange={(e) => setEditStudentNewPass(e.target.value)}
                                      className="w-16 text-[10px] p-1 border border-slate-200 rounded text-slate-850 dark:text-slate-100 dark:bg-slate-800 outline-none font-semibold"
                                    />
                                    <button
                                      onClick={() => handleEditStudentPassword(student.code)}
                                      className="p-1 bg-emerald-500 text-white rounded text-[9px] font-bold cursor-pointer"
                                    >
                                      حفظ
                                    </button>
                                    <button
                                      onClick={() => setEditStudentCode(null)}
                                      className="p-1 bg-slate-200 dark:bg-slate-755 text-slate-655 dark:text-slate-300 rounded text-[9px] cursor-pointer"
                                    >
                                      🗙
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setEditStudentCode(student.code)}
                                    className="px-2 py-1 bg-slate-200 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950 hover:text-indigo-750 dark:hover:text-indigo-300 text-slate-600 dark:text-slate-300 rounded-lg text-[9px] font-bold transition-all cursor-pointer"
                                  >
                                    تعديل الرمز
                                  </button>
                                )}

                                {confirmDeleteCode === student.code ? (
                                  <div className="flex items-center gap-1.5 bg-red-50 dark:bg-red-955/30 p-1 rounded-lg border border-red-200/50 dark:border-red-900/40">
                                    <span className="text-[9px] font-bold text-red-600 dark:text-red-400">تأكيد؟</span>
                                    <button
                                      onClick={() => {
                                        handleDeleteStudent(student.code);
                                        setConfirmDeleteCode(null);
                                      }}
                                      className="px-1.5 py-0.5 bg-red-650 text-white rounded text-[8.5px] font-extrabold cursor-pointer hover:bg-red-700 transition-colors"
                                    >
                                      حذف
                                    </button>
                                    <button
                                      onClick={() => setConfirmDeleteCode(null)}
                                      className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded text-[8.5px] font-bold cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-650 transition-colors"
                                    >
                                      إلغاء
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => setConfirmDeleteCode(student.code)}
                                    className="p-1 text-slate-400 hover:text-red-655 rounded-lg transition-colors hover:bg-red-50 dark:hover:bg-red-955/30 cursor-pointer"
                                    title="حذف الطالب"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 3. سجل الحضور لتتبع الحضور اليومي */}
                    <div className="lg:col-span-3 bg-slate-50 dark:bg-slate-950/20 rounded-2xl p-4 border border-slate-205 dark:border-slate-800 max-h-[420px] overflow-y-auto font-sans">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-250/50 dark:border-slate-800 mb-3">
                        <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 font-sans">
                          <FileText className="w-4 h-4 text-emerald-600" />
                          سجل الحضور والولوج
                        </h3>
                        {loginLogs.length > 0 && (
                          confirmClearLogs ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-[9px] font-bold text-red-650">تأكيد؟</span>
                              <button
                                onClick={() => {
                                  handleClearLogs();
                                  setConfirmClearLogs(false);
                                }}
                                className="text-[8.5px] px-1.5 py-0.5 bg-red-650 text-white rounded font-extrabold cursor-pointer hover:bg-red-700 transition-colors"
                              >
                                نعم
                              </button>
                              <button
                                onClick={() => setConfirmClearLogs(false)}
                                className="text-[8.5px] px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded font-bold cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                              >
                                لا
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmClearLogs(true)}
                              className="text-[9px] text-red-655 hover:underline font-bold cursor-pointer"
                            >
                              مسح السجل
                            </button>
                          )
                        )}
                      </div>

                      {loginLogs.length === 0 ? (
                        <div className="text-center py-10 text-[10px] text-slate-400">لا توجد عمليات دخول مسجلة مؤخراً.</div>
                      ) : (
                        <div className="space-y-2">
                          {loginLogs.map((log) => (
                            <div
                              key={log.id}
                              className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800/80 p-2.5 rounded-xl text-right relative shadow-xs"
                            >
                              <span className="absolute top-2 left-2 px-1 text-[8px] bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-400 rounded font-semibold font-mono">
                                كود: {log.studentCode}
                              </span>
                              <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200 text-right">{log.studentName}</p>
                              <p className="text-[9px] text-slate-500 mt-1 flex items-center justify-start gap-1 font-mono">
                                <Clock className="w-2.5 h-2.5 text-indigo-500" />
                                <span>{log.timestamp}</span>
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* محتوى التبويب الثاني: تعديل المناهج والدروس */}
              {controlPanelTab === "lessons" && (
                <div>
                  {/* تلميح مخصص */}
                  <div className="mb-4 text-xs text-slate-500 dark:text-slate-400">
                    اختر المادة الدراسية لتعديل اسمها، اسم المعلم، ووصفها، بجانب تعيين رابط الفيديو ومدة وتفاصيل الحصص الستة.
                  </div>

                  {/* تصفير البيانات والروابط حراً */}
                  <div className="flex items-center gap-2 mb-4 justify-start flex-wrap">
                    <button
                      onClick={handleResetToDefaults}
                      className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/45 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 rounded-full text-xs font-bold transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>إعادة ضبط المصنع لجميع الروابط والدروس أساسياً</span>
                    </button>
                    {customizerSuccess && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold animate-pulse">
                        🛡️ تم حفظ وتثبيت تعديلات المناهج بنجاح حياً!
                      </span>
                    )}
                  </div>

                  {/* اختيار مادة التعديل */}
                  <div className="mb-5 bg-slate-50 dark:bg-slate-950/20 p-4 rounded-2xl border border-slate-205 dark:border-slate-800">
                    <label className="block text-xs font-bold text-slate-650 dark:text-slate-300 mb-2">1. حدد التخصص أو المادة الدراسية للمراجعة والتعديل:</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
                      {subjects.map((sub) => {
                        const isSelected = customizerSubjectId === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => setCustomizerSubjectId(sub.id)}
                            className={`py-2 px-3 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-355 border-slate-205 dark:border-slate-808 hover:bg-slate-100 dark:hover:bg-slate-800"
                            }`}
                          >
                            {sub.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* باقي عناصر تعديل المادة والحصص الستة */}
                  {currentEditingSubject && (
                    <div className="space-y-6">
                      {/* أ. تعديل تفاصيل المادة كاسم الأستاذ وغيرها */}
                      <div className="p-4 bg-amber-50/20 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-900 rounded-2xl">
                        <h3 className="text-xs font-extrabold text-amber-955 dark:text-amber-300 mb-3 flex items-center gap-1.5 pb-2 border-b border-amber-200/50 dark:border-amber-900/50">
                          <Settings className="w-3.5 h-3.5 text-amber-500" />
                          <span>تعديل تفاصيل مادة ({currentEditingSubject.name}) الدراسية بالكامل:</span>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1 font-bold text-right">اسم المادة الفعلي:</label>
                            <input
                              type="text"
                              value={currentEditingSubject.name}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSubjects(prev => prev.map(s => s.id === currentEditingSubject.id ? { ...s, name: val } : s));
                                setCustomizerSuccess(true);
                                setTimeout(() => setCustomizerSuccess(false), 2000);
                              }}
                              className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-755 rounded-lg p-2 text-slate-850 dark:text-slate-200 font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1 font-bold text-right">شعار توضيحي / شعار الدرس (Tagline):</label>
                            <input
                              type="text"
                              value={currentEditingSubject.tagline}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSubjects(prev => prev.map(s => s.id === currentEditingSubject.id ? { ...s, tagline: val } : s));
                                setCustomizerSuccess(true);
                                setTimeout(() => setCustomizerSuccess(false), 2000);
                              }}
                              className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-755 rounded-lg p-2 text-slate-850 dark:text-slate-200 text-right font-medium"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 dark:text-slate-400 mb-1 font-bold text-right">اسم الأستاذ المدرس وفريق الشرح:</label>
                            <input
                              type="text"
                              value={currentEditingSubject.teacher}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSubjects(prev => prev.map(s => s.id === currentEditingSubject.id ? { ...s, teacher: val } : s));
                                setCustomizerSuccess(true);
                                setTimeout(() => setCustomizerSuccess(false), 2000);
                              }}
                              className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-755 rounded-lg p-2 text-slate-850 dark:text-slate-200"
                            />
                          </div>
                        </div>
                      </div>

                      {/* ب. تعديل الحصص الـ 6 بالتفصيل والنسخ الكبسة */}
                      <div>
                        <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 mb-4">
                          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 font-sans">
                            <Plus className="w-3.5 h-3.5 text-indigo-650 animate-pulse" />
                            تفاصيل وربط الحصص الستة لمادة ({currentEditingSubject.name})
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {currentEditingSubject.lessons.map((lesson, idx) => (
                            <div key={lesson.id} className="bg-slate-50 dark:bg-slate-955/40 p-4 border border-slate-205 dark:border-slate-800 rounded-2xl relative shadow-xs">
                              <span className="absolute top-3 left-3 text-[9px] px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 font-extrabold rounded-md text-indigo-700 dark:text-indigo-400 font-sans">
                                الحصة {idx + 1}
                              </span>

                              <div className="space-y-2.5">
                                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                                  <div className="sm:col-span-8">
                                    <label className="block text-[9.5px] text-slate-450 font-bold mb-1 text-right">اسم الدرس / الحصة الدراسية:</label>
                                    <input
                                      type="text"
                                      value={lesson.title}
                                      onChange={(e) => {
                                        const titleVal = e.target.value;
                                        setSubjects(prev => prev.map(s => {
                                          if (s.id === currentEditingSubject.id) {
                                            return {
                                              ...s,
                                              lessons: s.lessons.map(l => l.id === lesson.id ? { ...l, title: titleVal } : l)
                                            };
                                          }
                                          return s;
                                        }));
                                      }}
                                      className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-750 rounded-lg p-1.5 text-slate-855 dark:text-white font-bold text-right"
                                    />
                                  </div>
                                  <div className="sm:col-span-4">
                                    <label className="block text-[9.5px] text-slate-450 font-bold mb-1 text-center font-sans">المدة:</label>
                                    <input
                                      type="text"
                                      value={lesson.duration}
                                      onChange={(e) => {
                                        const valStr = e.target.value;
                                        setSubjects(prev => prev.map(s => {
                                          if (s.id === currentEditingSubject.id) {
                                            return {
                                              ...s,
                                              lessons: s.lessons.map(l => l.id === lesson.id ? { ...l, duration: valStr } : l)
                                            };
                                          }
                                          return s;
                                        }));
                                      }}
                                      className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-750 rounded-lg p-1.5 text-slate-855 dark:text-white font-bold text-center font-sans"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1">
                                    <label className="block text-[9.5px] text-slate-450 font-bold text-right">رابط كود تشغيل الفيديو / الرابط الفعلي (URL):</label>
                                    <div className="flex gap-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setCopiedLessonId(lesson.videoUrl);
                                          navigator.clipboard.writeText(lesson.videoUrl || "");
                                          setTimeout(() => setCopiedLessonId(null), 1500);
                                        }}
                                        className="text-[8.5px] bg-slate-200 dark:bg-slate-800 hover:bg-slate-350 dark:hover:bg-slate-700 px-1.5 py-0.5 rounded text-slate-655 dark:text-slate-350 cursor-pointer"
                                      >
                                        {copiedLessonId === lesson.videoUrl ? "تم النسخ!" : "نسخ الرابط"}
                                      </button>
                                    </div>
                                  </div>
                                  <input
                                    type="text"
                                    value={lesson.videoUrl}
                                    placeholder="أدخل معرف يوتيوب أو رابط تشغيل الفيديو..."
                                    onChange={(e) => {
                                      const urlValue = e.target.value;
                                      setSubjects(prev => prev.map(s => {
                                        if (s.id === currentEditingSubject.id) {
                                          return {
                                            ...s,
                                            lessons: s.lessons.map(l => l.id === lesson.id ? { ...l, videoUrl: urlValue } : l)
                                          };
                                        }
                                        return s;
                                      }));
                                    }}
                                    className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-755 rounded-lg p-1.5 font-mono text-slate-805 dark:text-orange-400 ltr-input"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[9.5px] text-slate-450 font-bold mb-1 text-right">ملخص المنهج ومحتوى هذه الحصة بالتفصيل:</label>
                                  <textarea
                                    value={lesson.description}
                                    rows={2}
                                    onChange={(e) => {
                                      const descVal = e.target.value;
                                      setSubjects(prev => prev.map(s => {
                                        if (s.id === currentEditingSubject.id) {
                                          return {
                                            ...s,
                                            lessons: s.lessons.map(l => l.id === lesson.id ? { ...l, description: descVal } : l)
                                          };
                                        }
                                        return s;
                                      }));
                                    }}
                                    className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-750 rounded-lg p-1.5 text-slate-800 dark:text-slate-250 font-semibold text-right"
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </motion.section>
          )}
        </AnimatePresence>

        {/* ب. لوحة تعديل وتعديل المواد والدروس الستة - حصرية تماماً للمجير */}
        <AnimatePresence>
          {showLiveCustomizer && currentUser.role === "director" && (
            <motion.section
              initial={{ opacity: 0, scale: 0.98, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -20 }}
              className="bg-white border-2 border-amber-500/25 rounded-3xl p-5 mb-8 shadow-md relative overflow-hidden"
              id="live-editor-panel"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-4 mb-5 border-b border-slate-200 gap-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-amber-500 animate-pulse" />
                    محرر الحصص ومصفوفة تشغيل الفيديوهات
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">بصفتك مديراً للمنصة، تستطيع تخصيص اسم كل حصة مخصصة ولينك تشغيلها لكل مادة وتنعكس حياً لدى الطلاب.</p>
                </div>
                <div className="flex items-center gap-2 self-stretch md:self-auto">
                  <button
                    onClick={handleResetToDefaults}
                    className="flex-1 md:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 rounded-full text-xs font-bold transition-all"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>إعادة تعيين كافة الروابط والبيانات</span>
                  </button>
                  <button
                    onClick={() => setShowLiveCustomizer(false)}
                    className="flex-1 md:flex-initial px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs border border-slate-200 transition-all font-bold"
                  >
                    إغلاق المحرر
                  </button>
                </div>
              </div>

              {/* اختيار المادة لتعديل حصصها */}
              <div className="mb-5">
                <label className="block text-xs font-bold text-slate-600 mb-2">1. اختر المادة التي تود التعديل على حصصها الستة الكلية:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
                  {subjects.map((sub) => {
                    const isSelected = customizerSubjectId === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setCustomizerSubjectId(sub.id)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold text-center border transition-all ${
                          isSelected
                            ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {sub.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* تعديل بيانات ومعلومات المادة ككل أولاً */}
              {currentEditingSubject && (
                <div className="mb-6 p-4 bg-amber-50/40 border border-amber-200 rounded-2xl">
                  <h3 className="text-xs font-extrabold text-amber-900 mb-3 flex items-center gap-1.5 pb-2 border-b border-amber-200/50">
                    <Settings className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
                    <span>تعديل تفاصيل مادة ({currentEditingSubject.name}) الدراسية:</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] text-slate-500 mb-1 font-bold">اسم المادة الدراسي:</label>
                      <input
                        type="text"
                        value={currentEditingSubject.name}
                        onChange={(e) => handleUpdateSubject(customizerSubjectId, e.target.value, currentEditingSubject.tagline, currentEditingSubject.teacher)}
                        placeholder="اسم المادة..."
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-500 mb-1 font-bold">نبذة المادة أو الشعار:</label>
                      <input
                        type="text"
                        value={currentEditingSubject.tagline}
                        onChange={(e) => handleUpdateSubject(customizerSubjectId, currentEditingSubject.name, e.target.value, currentEditingSubject.teacher)}
                        placeholder="نبذة ملهمة سريعة..."
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-500 mb-1 font-bold">اسم معلم المادة:</label>
                      <input
                        type="text"
                        value={currentEditingSubject.teacher}
                        onChange={(e) => handleUpdateSubject(customizerSubjectId, currentEditingSubject.name, currentEditingSubject.tagline, e.target.value)}
                        placeholder="اسم المعلم..."
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all font-bold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* سرد الحصص الـ 6 الخاصة بالمادة لتعديل اسم الرابط والدرس */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-3">
                  2. عدّل المربعات لتغيير اسم الحصة وعنوان لينك الفيديو فورياً:
                </label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subjects.find(s => s.id === customizerSubjectId)?.lessons.map((lesson, idx) => (
                    <div key={lesson.id} className="bg-slate-50/70 border border-slate-200 p-4 rounded-2xl relative">
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-amber-105 text-amber-800 text-[10px] font-bold">
                        قالب الدرس {idx + 1}
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5 text-indigo-650" />
                        الدرس رقم #{idx + 1}
                      </h4>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1 font-semibold">اسم الحصة الدراسي:</label>
                          <input
                            type="text"
                            defaultValue={lesson.title}
                            onChange={(e) => handleUpdateLesson(customizerSubjectId, lesson.id, e.target.value, lesson.videoUrl, lesson.duration, lesson.description)}
                            placeholder="اكتب هنا اسم الحصة..."
                            className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1 font-semibold">لينك الحصة لتشغيل بالفيديو:</label>
                          <input
                            type="text"
                            defaultValue={lesson.videoUrl}
                            onChange={(e) => handleUpdateLesson(customizerSubjectId, lesson.id, lesson.title, e.target.value, lesson.duration, lesson.description)}
                            placeholder="ألصق رابط يوتيوب أو فيديو مباشر..."
                            className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-mono"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] text-slate-500 mb-1 font-semibold">مدة تشغيل الحصة:</label>
                            <input
                              type="text"
                              defaultValue={lesson.duration}
                              onChange={(e) => handleUpdateLesson(customizerSubjectId, lesson.id, lesson.title, lesson.videoUrl, e.target.value, lesson.description)}
                              className="w-full text-xs bg-white border border-slate-200 rounded-lg p-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-500 mb-1 font-semibold">وصف الدرس السريع:</label>
                            <input
                              type="text"
                              defaultValue={lesson.description}
                              onChange={(e) => handleUpdateLesson(customizerSubjectId, lesson.id, lesson.title, lesson.videoUrl, lesson.duration, e.target.value)}
                              className="w-full text-xs bg-white border border-slate-200 rounded-lg p-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-semibold"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.section>
          )}
        </AnimatePresence>

        {/* ----------------------------------------------------
            محتوى الصفحة الفعلي (HOME SCREEN & SUBJECT SCREEN)
            ---------------------------------------------------- */}
        <AnimatePresence mode="wait">
          
          {/* أولاً: الصفحة الرئيسية التي تسرد المواد الثمانية بصورة جذابة */}
          {!selectedSubjectId ? (
            <motion.div
              key="home-grid"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-8 text-right flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 tracking-tight">مرحباً بك، يا بطل</h2>
                  <p className="text-slate-500 text-sm">اختر المادة الدراسية لتستعرض حصصك الـ 6 وتبدأ رحلة التعلم اليوم بتميز</p>
                </div>
                
                {/* لمحة سريعة عن مستوى الإنجاز الإجمالي للطالب */}
                <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Award className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">الحصص المنجزة كلياً:</span>
                    <span className="block text-xs font-extrabold text-slate-850">
                      {completedLessons.length} حصة من أصل {subjects.length * 6}
                    </span>
                  </div>
                </div>
              </div>

              {/* شبكة توزيع المواد الثمانية الكلية (8 SUBJECT ARRAYS) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {subjects.map((sub) => {
                  const colorClasses = getSubjectColorClasses(sub.id);
                  const isLiked = likedSubjects.includes(sub.id);
                  const completionRate = getSubjectCompletionRate(sub);
                  
                  return (
                    <div
                      key={sub.id}
                      onClick={() => setSelectedSubjectId(sub.id)}
                      className={`group minimal-card rounded-2xl p-6 flex flex-col justify-between gap-5 relative overflow-hidden cursor-pointer ${colorClasses.border}`}
                    >
                      {/* زر المفضلة الودود لأخذ تفاعلية الطالب */}
                      <button
                        onClick={(e) => toggleLikeSubject(e, sub.id)}
                        className="absolute top-4 left-4 p-1.5 rounded-full hover:bg-slate-100 transition-colors z-10"
                      >
                        <Heart
                          className={`w-4 h-4 transition-all ${
                            isLiked ? "fill-red-500 text-red-500 scale-110" : "text-slate-400 hover:text-red-500"
                          }`}
                        />
                      </button>

                      {/* الجزء العلوي: الأيقونة والاسم */}
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition-all ${colorClasses.bg} group-hover:scale-105 shadow-xs`}>
                          <SubjectIcon name={sub.iconName} className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-all font-sans">
                            {sub.name}
                          </h3>
                          <span className="text-[10px] text-slate-400 block mt-0.5">{sub.teacher}</span>
                        </div>
                      </div>

                      {/* الجزء الأوسط: نبذة مختصرة ملهمة */}
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed min-h-[36px]">
                        {sub.tagline}
                      </p>

                      {/* الجزء السفلي: النسبة المئوية للإنجاز والدروس */}
                      <div className="pt-4 border-t border-slate-100">
                        <div className="flex items-center justify-between text-[11px] text-slate-555 font-bold mb-1.5">
                          <span>نسبة إنجاز المادة</span>
                          <span>{completionRate}%</span>
                        </div>
                        
                        {/* خط التقدم النقي المليء بالألوان التبسيطية */}
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${colorClasses.bar}`}
                            style={{ width: `${completionRate}%` }}
                          />
                        </div>

                        {/* مؤشر تشويقي أسفل المربع لبدء التعلم */}
                        <div className="mt-4 flex items-center justify-between text-xs font-bold text-slate-650 group-hover:text-indigo-600 transition-all pt-1">
                          <span>تصفح الـ 6 محاضرات</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-[-4px] transition-transform text-slate-400 group-hover:text-indigo-600" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </motion.div>
          ) : (
            /* ثانياً: واجهة المادة المحددة المليئة بقوالب الفيديوهات ومشغل Iframe المتطور */
            <motion.div
              key="subject-detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* ترويسة المادة وحجم الإنجاز */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setSelectedSubjectId(null); setActiveLessonId(null); }}
                    className="p-2 hover:bg-slate-205 bg-slate-100 border border-slate-200 rounded-xl transition-colors text-slate-700"
                    title="الرجوع لقائمة المواد الدراسية"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{currentSubject.name}</h2>
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-[11px] rounded-full font-bold">
                        بإشراف {currentSubject.teacher}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{currentSubject.tagline}</p>
                  </div>
                </div>

                {/* نسبة المادة الكلية */}
                <div className="bg-white border border-slate-200 py-3 px-5 rounded-2xl flex items-center gap-3">
                  <div className="text-right">
                    <span className="block text-[10px] text-slate-400 font-bold">معدل التعلم الحالي:</span>
                    <span className="block text-sm font-extrabold text-slate-800">{getSubjectCompletionRate(currentSubject)}% مُنجز</span>
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-indigo-650 flex items-center justify-center font-bold text-xs text-indigo-700 font-mono">
                    {currentSubject.lessons.filter(l => completedLessons.includes(l.id)).length}/6
                  </div>
                </div>
              </div>

              {/* الترتيب المتطور: مشغل الفيديوهات المطور (يسار) + قوالب الفيديوهات الستة كقائمة دروس تفاعلية (يمين) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* القسم الأيمن (4 أعمدة): قوالب الفيديوهات الـ 6 (6 LESSON TEMPLATES) */}
                <div className="lg:col-span-5 space-y-3.5 order-2 lg:order-1">
                  <h3 className="text-sm font-bold text-slate-400 flex items-center gap-1.5 pb-2.5 border-b border-slate-200">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    قوالب الدروس الستة المتوفرة بالمصفوفة:
                  </h3>

                  <div className="space-y-3.5 h-[560px] overflow-y-auto pr-1">
                    {currentSubject.lessons.map((lesson, idx) => {
                      const isActive = activeLesson?.id === lesson.id;
                      const isDone = completedLessons.includes(lesson.id);
                      
                      return (
                        <div
                          key={lesson.id}
                          className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                            isActive
                              ? "bg-white border-indigo-605 shadow-md"
                              : "bg-white border-slate-200 hover:bg-slate-50"
                          }`}
                          onClick={() => {
                            setActiveLessonId(lesson.id);
                            // الانتقال للأعلى بالتمرير الذكي عند نقر الدرس هاتفياً
                            window.scrollTo({ top: 120, behavior: "smooth" });
                          }}
                        >
                          {/* رمز الحصة */}
                          <span className="absolute top-3.5 left-3.5 bg-slate-100 text-slate-500 font-semibold font-mono text-[9px] px-2 py-0.5 rounded-full">
                            الحصة {idx + 1}
                          </span>

                          <div className="flex items-start gap-3">
                            {/* مربع التحكم بالإنجاز للتفاعل حياً للمذاكرة */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleLessonCompletion(lesson.id);
                              }}
                              className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all shrink-0 mt-0.5 ${
                                isDone
                                  ? "bg-emerald-500 border-emerald-500 text-white"
                                  : "bg-slate-100 border-slate-350 hover:border-indigo-500"
                              }`}
                            >
                              {isDone && <Check className="w-3.5 h-3.5" />}
                            </button>

                            <div className="flex-1 pr-1">
                              <h4 className={`text-xs sm:text-sm font-bold text-slate-850 line-clamp-2 ${isActive ? "text-indigo-650" : "text-slate-800"}`}>
                                {lesson.title}
                              </h4>
                              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{lesson.description}</p>
                              
                              <div className="flex items-center gap-3 mt-2.5 text-[10px] text-slate-450 font-semibold">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-slate-400" />
                                  <span>{lesson.duration}</span>
                                </span>
                                <span>•</span>
                                <span className="text-[10px] text-indigo-500 font-bold hover:underline cursor-pointer">
                                  {isActive ? "يتم تشغيلها حالياً 🎬" : "اضغط للمشاهدة البدء"}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* القسم الأيسر (7 أعمدة): قالب مشغل الفيديو التفاعلي والبيانات المكملة للحصة */}
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 shadow-xs space-y-4 order-1 lg:order-2">
                  <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center gap-2">
                      <Play className="w-4 h-4 text-indigo-605" />
                      <span className="text-xs font-extrabold text-slate-800">قالب وعارض الحصص المتطور</span>
                    </div>
                    {/* وسم حالة الإنجاز الحالي في أعلى الفيديو */}
                    <button
                      onClick={() => activeLesson && toggleLessonCompletion(activeLesson.id)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all flex items-center gap-1 ${
                        activeLesson && completedLessons.includes(activeLesson.id)
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-300"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-205"
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{activeLesson && completedLessons.includes(activeLesson.id) ? "تم استكمالها بنجاح والدراسة ✓" : "تحديد كمكتملة"}</span>
                    </button>
                  </div>

                  {/* مشغل الفيديو الذكي القائم على Embed URLs المحمية */}
                  {activeLesson ? (
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-md ring-1 ring-slate-100">
                      <iframe
                        src={formatEmbedUrl(activeLesson.videoUrl)}
                        title={activeLesson.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    </div>
                  ) : (
                    <div className="aspect-video rounded-2xl bg-slate-100 flex flex-col items-center justify-center border border-dashed border-slate-300 text-slate-400 text-center p-4">
                      <Play className="w-12 h-12 text-slate-200 mb-2" />
                      <span>لا تتوفر وسائط فيديو قابلة للعرض حالياً</span>
                    </div>
                  )}

                  {/* تفاصيل الحصة الحالية النشطة بشكل أنيق */}
                  {activeLesson && (
                    <div className="bg-slate-50/70 rounded-2xl p-4 border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-extrabold">
                          المحاضرة قيد الاستماع حالياً
                        </span>
                        
                        {/* أدوات المشاركة */}
                        {currentUser?.role === "director" && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleCopyLink(activeLesson)}
                              className="flex items-center gap-1 text-[10px] bg-white hover:bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg border border-slate-200 transition-all font-bold"
                            >
                              <Share2 className="w-3 h-3 text-slate-400" />
                              <span>{copiedLessonId === activeLesson.id ? "تم نسخ الرابط! ✓" : "مشاركة الرابط"}</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                        {activeLesson.title}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {activeLesson.description}
                      </p>

                      <div className="pt-3 border-t border-slate-200 flex justify-between items-center text-[11px] text-slate-450 font-bold">
                        <span>مدة الحصة: {activeLesson.duration}</span>
                        {currentUser?.role === "director" && (
                          <a
                            href={activeLesson.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 text-indigo-650 hover:underline"
                          >
                            <span>فتح في يوتيوب</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* إشعار الأمان والدليل التوجيهي لمدير المنصة فقط */}
                  {currentUser?.role === "director" && (
                    <div className="p-3.5 bg-yellow-50/50 border border-yellow-200 rounded-xl text-[11px] text-amber-800 leading-relaxed">
                      🌟 <strong>إدارة وتعديل الفيديوهات:</strong> بصفتك مديراً للمنصة، يمكنك الضغط على زر <strong>تعديل الفيديوهات والحصص</strong> الظاهر في أعلى الصفحة لإدخال عناوين وروابط جديدة ومخصصة لجميع المواد الدراسية وحث الطلاب على الدخول. تم حظر وإخفاء ميزات النسخ والمشاركة والمشاهدة الخارجية للطلاب تماماً التزاماً بالسرية الشاملة وحظر نشر الروابط خارج المنصة.
                    </div>
                  )}

                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* ----------------------------------------------------
          تذييل الواجهة (FOOTER)
          ---------------------------------------------------- */}
      <footer className="bg-slate-900 text-slate-400 px-6 py-5 text-xs border-t border-slate-800 shrink-0 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-indigo-600 flex items-center justify-center text-white font-extrabold">
              A
            </div>
            <span>جميع الحقوق محفوظة &copy; {new Date().getFullYear()} منصة الأوائل التعليمية المتطورة</span>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer font-semibold">الدعم الأكاديمي</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer font-semibold">شروط الاستخدام</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer font-semibold">بوابة حماية الطالب</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
