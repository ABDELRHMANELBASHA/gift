/* =========================================================================
   ملف الإعدادات — ده الملف الوحيد اللي محتاج تعدّل فيه.
   عدّل الكلام اللي بين العلامتين " ... " بس، ومتمسحش علامات التنصيص
   ولا الفاصلة اللي بعدها.

   بعد أي تعديل: اعمل Commit لو بتعدّل من على GitHub مباشرة.
   ========================================================================= */

const GIFT = {

  /* ── 1) العنوان اللي فوق في الشريط ───────────────────────────────── */
  title: "For Zainab · 12/12",

  /* ── 2) صفحة الغلاف ──────────────────────────────────────────────── */
  openText: "Open it",

  /* ── 3) صفحة الجواب ──────────────────────────────────────────────── */
  letterTitle: "HAPPY 12/12",

  letterBody: `Zainab♥️.

I wanted to give you this day in a small way. Not because it is a special date on any calendar, but because being with you makes an ordinary day feel like one.

I love the small things most. The way you laugh before you finish your sentence. The way you hold my hand when we cross the street. The way a normal afternoon turns into a memory just because you were there.

So here it is. A small place that says what I am not always good at saying out loud. You are my favourite person, Zozo. And I want a lot more days like this one.`,

  /* سطر التوقيع تحت الجواب. سيبها فاضية "" لو مش عايزها. */
  signature: "Always yours,\nAbdelrahman",

  /* ── 4) صفحة الصور ───────────────────────────────────────────────── */
  favoriteLabel: "Favorite person",

  /* صور شريط الفيلم. تقدر تحط من صورة واحدة لحد 6 صور. */
  photos: [
    "assets/photo-1.jpg",
    "assets/photo-2.jpg",
    "assets/photo-3.jpg",
    "assets/photo-4.jpg"
  ],

  /* الكلام المكتوب بخط اليد على ورق النوتبوك (كل سطر لوحده). */
  noteText: `The best part of my day
is always the same.
It's you.

I don't need a special date.
Any day with you
is already one.

Zozo,
you are my favourite
person to do nothing with.`,

  /* ── 5) صفحة الأغنية ─────────────────────────────────────────────── */
  songTitle: "أوقات أشوف ملامحك",
  songArtist: "فرقة المصريين",

  /* ملف الأغنية. لازم يكون mp3 اسمه song.mp3 جوه فولدر assets */
  songFile: "assets/song.mp3",

  /* لتشغيل الأغنية في متصفح يوتيوب بدل الملف: حطّ الكود بتاع الفيديو هنا
     (الجزء اللي بعد v= في اللينك). لو سيبتها فاضية "" هيشتغل ملف mp3. */
  youtubeId: "pUfAgBj3Uzg",

  /* صورة كارت الأغنية (الصورة اللي بتظهر جوه الإطار) */
  songPhoto: "assets/song-photo.jpg",

  /* ── 6) صفحة الاقتباس ────────────────────────────────────────────── */
  quote: "If I could live one day again and again, it would be any day with you.",

  /* ── 7) اتجاه الصفحة ─────────────────────────────────────────────── */
  /* "ltr" للإنجليزي، و "rtl" لو الجواب عربي */
  direction: "ltr"

};
