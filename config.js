/* ==========================================================================
   New Year Spark — محمد & بسملة
   --------------------------------------------------------------------------
   كل حاجة بتتغير موجودة هنا. عدّل السطور اللي تحت وخلاص.
   Everything you may want to change lives in this file.

   PHOTOS: put the image files next to this file (or in an "assets" folder),
   then write the path in src, e.g.  src: 'assets/photo-1.jpg'
   Leave src as '' and the card shows a neat placeholder instead.
   ========================================================================== */

const SPARK = {
  /* كلمة السر اللي بتتكتب في أول الصفحة */
  unlock: '10/12/2026',

  /* يوم البداية اللي العدّاد بيحسب منه (سنة-شهر-يوم T ساعة:دقيقة:ثانية) */
  startDate: '2026-12-10T00:00:00',

  names: { him: 'محمد', her: 'بسملة' },

  /* الأغنية: حطّ الملف باسم assets/song.mp3 جوه الريبو */
  song: { src: 'assets/song.mp3', title: 'تملي معاك' },

  /* الصور — الترتيب هو ترتيب ظهورها */
  photos: [
    { src: '', caption: 'أول مرة شفتك فيها' },
    { src: '', caption: 'ضحكتك اللي بتظبط يومي' },
    { src: '', caption: 'أي يوم عادي معاكي' },
    { src: '', caption: 'لما نتكلم لحد الفجر' },
    { src: '', caption: 'أول مرة قلتلك إني بحبك' },
    { src: '', caption: 'سنة جديدة وإحنا سوا' }
  ],

  /* الفيديوهات — نفس الحكاية: حطّ الملفات في assets وحطّ المسار */
  videos: [
    { src: '', caption: 'حبيت أقولك حاجة' },
    { src: '', caption: 'ذكرى حلوة' },
    { src: '', caption: 'سنة جديدة' }
  ]
};
