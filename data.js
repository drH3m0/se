/* ============================================================
   بيانات الخريجين — عدّل هذه القائمة فقط
   كل خريج:
     name     الاسم (إجباري)
     story    كلمته أو رسالته (اختياري)
     photo    رابط صورة أو مسار داخل مجلد photos مثل "photos/ahmed.jpg".
              لو فاضي (أو شلته) الصفحة بترسم صورة رمزية وهمية تلقائياً
              بنفس ألوان الجدار — مفيش صور حقيقية ولا روابط خارجية.
     gender   "m" أو "f" — يحدد شكل الصورة الرمزية (شعر/حجاب). اختياري،
              لو سيبته فاضي بيتحدد من الاسم.
     facebook / instagram / whatsapp  (اختياري) whatsapp رقم بصيغة دولية
     pinned   true يضيف نجمة ذهبية على الكارت
   ============================================================ */
const GRADUATES = [
  { name: "أحمد محمد علي", story: "سبع سنين عدّوا زي اللحظة. النهاردة الحلم بقى حقيقة، والبالطو الأبيض بقى مسؤولية.", photo: "", gender: "m", facebook: "", instagram: "", whatsapp: "", pinned: true },
  { name: "سارة إبراهيم", story: "لكل ليلة سهرت فيها، ولكل مرة حسيت إن الطريق صعب: شكراً إنك ماستسلمتش.", photo: "", gender: "f", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "محمد حسن", story: "الطب مش شغلانة، الطب رسالة. وبإذن الله نكون عند حسن الظن.", photo: "", gender: "m", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "مريم عبد الرحمن", story: "أول واحدة في العيلة تلبس البالطو الأبيض. الفرحة دي لكل اللي وقفوا جنبي.", photo: "", gender: "f", facebook: "", instagram: "", whatsapp: "", pinned: true },
  { name: "يوسف سامي", story: "من أول محاضرة تشريح لآخر امتحان، الرحلة كانت صعبة بس تستاهل.", photo: "", gender: "m", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "فاطمة الزهراء", story: "النهاردة مش نهاية، النهاردة أول الطريق لحياة مخصصة لخدمة الناس.", photo: "", gender: "f", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "عمر خالد", story: "شكراً لكل صديق كان معايا في المحاضرات والكشوفات والليالي الطويلة.", photo: "", gender: "m", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "حبيبة مصطفى", story: "كنت بخاف من البدايات، بس النهاردة أثبت إن الحلم أقوى من الخوف.", photo: "", gender: "f", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "كريم عادل", story: "دفعة 2026، فخور إني واحد منكم. المستقبل مستنينا.", photo: "", gender: "m", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "نور الهدى", story: "الحمد لله الذي بنعمته تتم الصالحات. التخرج أول الخطوات مش آخرها.", photo: "", gender: "f", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "عبد الله محمود", story: "لكل مريض هشوفه في حياتي: هكون أهلاً للثقة دي.", photo: "", gender: "m", facebook: "", instagram: "", whatsapp: "", pinned: false },
  { name: "جنى أشرف", story: "الصداقات اللي اتكونت هنا أغلى من أي شهادة.", photo: "", gender: "f", facebook: "", instagram: "", whatsapp: "", pinned: false },
];
