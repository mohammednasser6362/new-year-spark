/* build v4 — 2026-12-23 */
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
    { src: 'assets/photo-1.jpg', caption: 'حتى لو بينا مسافات… قلبي دايمًا معاكي وقريب منك ❤️' },
    { src: 'assets/photo-2.jpg', caption: 'عايزك ليا لوحدي… إنتِ أجمل اختيار اخترته في حياتي 🤍' },
    { src: 'assets/photo-3.jpg', caption: 'معاكي كل لحظة بتبقى سحر وحكاية ما تتنسيش ✨' },
    { src: 'assets/photo-4.jpg', caption: 'أحلى وألطف حاجة بتفرح قلبي كل يوم 🥰' },
    { src: 'assets/photo-5.jpg', caption: 'في حضنك بلاقي راحتي وأماني في الدنيا كلها 💜' },
    { src: 'assets/photo-6.jpg', caption: 'أجمل سهرة عندي هي أي لحظة نقضيها سوا تحت القمر 🌙' },
    { src: 'assets/photo-7.jpg', caption: 'إيدي في إيدك لآخر العمر… و2027 أجمل وإحنا مع بعض ❤️' }
  ],

  /* الفيديوهات */
  videos: [
    { src: 'assets/video-1.mp4', caption: '' },
    { src: 'assets/video-2.mp4', caption: '' },
    { src: 'assets/video-3.mp4', caption: '' }
  ]
};
