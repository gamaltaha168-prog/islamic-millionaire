 
const prizes = new Array(
"100 نقطة",
"200 نقطة",
"300 نقطة",
"500 نقطة",
"1,000 نقطة",
"2,000 نقطة",
"4,000 نقطة",
"8,000 نقطة",
"16,000 نقطة",
"32,000 نقطة",
"64,000 نقطة",
"125,000 نقطة",
"250,000 نقطة",
"500,000 نقطة",
"1,000,000 نقطة"
);
const safeMilestones = new Array(4, 9);
const easyQuestions = new Array(
{
cat: "السيرة النبوية - سهل",
q: "في أي عام وُلد النبي محمد صلى الله عليه وسلم؟",
options: new Array("عام الفيل", "عام الحزن", "عام الوفود", "عام الرمادة"),
answer: 0,
info: "وُلد النبي صلى الله عليه وسلم بمكة المكرمة في عام الفيل، وهو العام الذي حاول فيه أبرهة الحبشي هدم الكعبة."
},
{
cat: "الفقه الإسلامي - سهل",
q: "كم عدد الصلوات المفروضة في اليوم والليلة على المسلم؟",
options: new Array("ثلاث صلوات", "أربع صلوات", "خمس صلوات", "سبع صلوات"),
answer: 2,
info: "الصلوات المفروضة خمس في اليوم والليلة (الفجر، الظهر، العصر، المغرب، العشاء)، وفُرضت ليلة الإسراء والمعراج."
},
{
cat: "السيرة النبوية - سهل",
q: "ما اسم الغار الذي كان يتعبد فيه النبي صلى الله عليه وسلم قبل البعثة؟",
options: new Array("غار ثور", "غار حراء", "غار الجبل", "غار أحد"),
answer: 1,
info: "غار حراء يقع في جبل النور بمكة المكرمة، وفيه نزل الوحي لأول مرة بآيات سورة العلق."
},
{
cat: "الفقه الإسلامي - سهل",
q: "ما هي الصلاة التي لا ركوع فيها ولا سجود؟",
options: new Array("صلاة الكسوف", "صلاة الاستسقاء", "صلاة الجنازة", "صلاة الضحى"),
answer: 2,
info: "صلاة الجنازة تتكون من أربع تكبيرات يُقرأ فيها الفاتحة والصلاة على النبي والدعاء للميت دون ركوع أو سجود."
},
{
cat: "السيرة النبوية - سهل",
q: "من هي مرضعة النبي صلى الله عليه وسلم التي أقام عندها في بني سعد؟",
options: new Array("أم أيمن", "حليمة السعدية", "ثويبة الأسلمية", "الشفاء بنت عوف"),
answer: 1,
info: "أرضعته السيدة حليمة السعدية في بادية بني سعد، فحلّت البركة على بيتها ومواشيها طوال إقامته عندها."
},
{
cat: "الفقه الإسلامي - سهل",
q: "ما هو الركن الثاني من أركان الإسلام بعد الشهادتين؟",
options: new Array("إيتاء الزكاة", "إقام الصلاة", "صوم رمضان", "حج البيت"),
answer: 1,
info: "إقام الصلاة هو الركن الثاني من أركان الإسلام الخمسة، وهي عماد الدين وأول ما يُحاسب عليه العبد يوم القيامة."
},
{
cat: "السيرة النبوية - سهل",
q: "ما هو الاسم القديم للمدينة المنورة قبل هجرة النبي صلى الله عليه وسلم إليها؟",
options: new Array("الطائف", "يثرب", "خيبر", "تبوك"),
answer: 1,
info: "كانت تُعرف باسم يثرب قبل الهجرة، ثم سُميت المدينة المنورة وطيبة وطابة بعد أن هاجر إليها النبي صلى الله عليه وسلم."
},
{
cat: "الفقه الإسلامي - سهل",
q: "كم عدد أشواط الطواف حول الكعبة المشرفة؟",
options: new Array("خمسة أشواط", "ستة أشواط", "سبعة أشواط", "تسعة أشواط"),
answer: 2,
info: "الطواف حول الكعبة سبعة أشواط، يبدأ كل شوط من الحجر الأسود وينتهي عنده."
},
{
cat: "السيرة النبوية - سهل",
q: "من هو أول من آمن بالنبي صلى الله عليه وسلم من النساء؟",
options: new Array("عائشة بنت أبي بكر", "خديجة بنت خويلد", "فاطمة الزهراء", "حفصة بنت عمر"),
answer: 1,
info: "أم المؤمنين خديجة بنت خويلد رضي الله عنها هي أول من آمن بالرسالة وصدّق النبي صلى الله عليه وسلم وآزره بمالها ونفسها."
},
{
cat: "الفقه الإسلامي - سهل",
q: "ما اسم الطهارة البديلة بالصعيد الطاهر عند فقدان الماء أو العجز عن استعماله؟",
options: new Array("الوضوء", "الغسل", "التيمم", "المسح"),
answer: 2,
info: "التيمم رخصة شرعية عند عدم وجود الماء أو الخوف من الضرر باستعماله، ويكون بضرب اليدين بالتراب الطاهر ومسح الوجه والكفين."
}
);
const mediumQuestions = new Array(
{
cat: "الفقه الإسلامي - متوسط",
q: "ما حكم قراءة الفاتحة في كل ركعة من الصلاة عند جمهور الفقهاء؟",
options: new Array("سنة مؤكدة", "مستحبة", "ركن من أركان الصلاة", "مباحة"),
answer: 2,
info: "قراءة الفاتحة ركن من أركان الصلاة لقول النبي صلى الله عليه وسلم: (لا صلاة لمن لم يقرأ بفاتحة الكتاب)."
},
{
cat: "السيرة النبوية - متوسط",
q: "من هو الصحابي الذي أشار على النبي صلى الله عليه وسلم بحفر الخندق؟",
options: new Array("سلمان الفارسي", "أبو عبيدة بن الجراح", "سعد بن معاذ", "حذيفة بن اليمان"),
answer: 0,
info: "أشار سلمان الفارسي رضي الله عنه بحفر الخندق شمال المدينة في غزوة الأحزاب (السنة 5 هـ) لحمايتها من جيوش المشركين."
},
{
cat: "الفقه الإسلامي - متوسط",
q: "ما هو المقدار الواجب إخراجه في زكاة المال النقدي إذا بلغ النصاب وحال عليه الحول؟",
options: new Array("نصف العشر (5%)", "ربع العشر (2.5%)", "العشر (10%)", "الخمس (20%)"),
answer: 1,
info: "القدر الواجب في زكاة النقود وعروض التجارة هو ربع العشر (2.5%) أي ما يعادل 25 من كل ألف."
},
{
cat: "السيرة النبوية - متوسط",
q: "في أي سنة هجرية وقع صلح الحديبية؟",
options: new Array("السنة الرابعة للهجرة", "السنة الخامسة للهجرة", "السنة السادسة للهجرة", "السنة الثامنة للهجرة"),
answer: 2,
info: "وقع صلح الحديبية في ذي القعدة من السنة السادسة للهجرة، وسماه الله تعالى في القرآن (فتحاً مبيناً)."
},
{
cat: "الفقه الإسلامي - متوسط",
q: "ما اسم السجدتين اللتين يسجدهما المصلي لجبر خلل أو سهو في صلاته؟",
options: new Array("سجود التلاوة", "سجود الشكر", "سجود السهو", "سجود القربة"),
answer: 2,
info: "سجود السهو سجدتان يسجدهما المصلي قبل السلام أو بعده لجبر النقص أو الزيادة أو الشك الواقع سهواً في الصلاة."
},
{
cat: "السيرة النبوية - متوسط",
q: "من هو الصحابي الذي رافق النبي صلى الله عليه وسلم في رحلة الهجرة إلى المدينة؟",
options: new Array("عمر بن الخطاب", "عثمان بن عفان", "أبو بكر الصديق", "علي بن أبي طالب"),
answer: 2,
info: "أبو بكر الصديق رضي الله عنه هو رفيق النبي صلى الله عليه وسلم في الهجرة، وقد ذكره الله بقوله: (ثاني اثنين إذ هما في الغار)."
},
{
cat: "الفقه الإسلامي - متوسط",
q: "ما حكم صلاة العيدين عند جمهور العلماء؟",
options: new Array("فرض عين", "سنة مؤكدة أو فرض كفاية", "مباحة", "مندوبة فقط للرجال"),
answer: 1,
info: "صلاة العيدين سنة مؤكدة عند المالكية والشافعية، وفرض كفاية عند الحنابلة، وواظب عليها النبي صلى الله عليه وسلم."
},
{
cat: "السيرة النبوية - متوسط",
q: "في أي غزوة جُرح النبي صلى الله عليه وسلم وكُسرت رباعيته؟",
options: new Array("غزوة بدر", "غزوة أحد", "غزوة تبوك", "غزوة حنين"),
answer: 1,
info: "وقعت غزوة أحد في السنة الثالثة للهجرة، وفيها جُرح وجه النبي صلى الله عليه وسلم وكُسرت رباعيته بعد مخالفة الرماة لأمره."
},
{
cat: "الفقه الإسلامي - متوسط",
q: "كم يوماً يصوم من أراد صيام الست من شوال بعد رمضان؟",
options: new Array("ثلاثة أيام", "ستة أيام", "عشرة أيام", "خمسة عشر يوماً"),
answer: 1,
info: "من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر، لأن الحسنة بعشر أمثالها (30 + 6 = 36 × 10 = 360 يوماً)."
},
{
cat: "السيرة النبوية - متوسط",
q: "ما اسم الناقة التي هاجر عليها النبي صلى الله عليه وسلم إلى المدينة؟",
options: new Array("القصواء", "العضباء", "الجدعاء", "البراق"),
answer: 0,
info: "القصواء هي ناقة النبي صلى الله عليه وسلم التي بركت في موضع مسجده الشريف بالمدينة المنورة."
}
);
const hardQuestions = new Array(
{
cat: "السيرة النبوية - متقدم",
q: "من هو الصحابي الذي نام في فراش النبي صلى الله عليه وسلم ليلة الهجرة لرد الأمانات؟",
options: new Array("زيد بن حارثة", "علي بن أبي طالب", "عبد الله بن مسعود", "الزبير بن العوام"),
answer: 1,
info: "بات علي بن أبي طالب رضي الله عنه في فراش النبي صلى الله عليه وسلم ليُعمّي على قريش ويرد ودائع أهل مكة إليهم."
},
{
cat: "الفقه الإسلامي - متقدم",
q: "ما هو الميقات المكاني المخصص لأهل مصر والشام والمغرب عند الإحرام للحج أو العمرة؟",
options: new Array("ذو الحليفة", "قرن المنازل", "الجحفة", "يلملم"),
answer: 2,
info: "الجحفة (وتُحرم الناس اليوم من رابغ لمحاذاتها) هي ميقات أهل الشام ومصر والمغرب ومن مرّ عليها."
},
{
cat: "السيرة النبوية - متقدم",
q: "من هو أول سفير في الإسلام أرسله النبي صلى الله عليه وسلم إلى المدينة لتعليم أهلها؟",
options: new Array("مصعب بن عمير", "معاذ بن جبل", "أبو موسى الأشعري", "عمرو بن أمية"),
answer: 0,
info: "أُرسل مصعب بن عمير رضي الله عنه بعد بيعة العقبة الأولى فأسلم على يديه كبار سادة الأنصار كسعد بن معاذ وأسيد بن حضير."
},
{
cat: "الفقه الإسلامي - متقدم",
q: "كم عدد تكبيرات صلاة العيدين في الركعة الأولى بعد تكبيرة الإحرام عند الجمهور؟",
options: new Array("خمس تكبيرات", "ست تكبيرات", "سبع تكبيرات", "تسع تكبيرات"),
answer: 2,
info: "يكبر الإمام والمأموم في الركعة الأولى سبع تكبيرات بعد تكبيرة الإحرام، وفي الركعة الثانية خمس تكبيرات بعد تكبيرة القيام."
},
{
cat: "السيرة النبوية - خبير",
q: "من هو الصحابي الذي اهتز لموته عرش الرحمن كما ثبت في الصحيحين؟",
options: new Array("سعد بن أبي وقاص", "سعد بن معاذ", "أسيد بن حضير", "أبو دجانة"),
answer: 1,
info: "هو سيد الأوس سعد بن معاذ رضي الله عنه، تُوفي متأثراً بجراحه بعد غزوة الخندق، فقال النبي: (اهتز عرش الرحمن لموت سعد بن معاذ)."
},
{
cat: "الفقه الإسلامي - متقدم",
q: "ما اسم البيع الذي يُشترط فيه تسليم رأس المال في مجلس العقد وتأجيل تسليم السلعة؟",
options: new Array("بيع المرابحة", "بيع السَّلَم", "بيع العينة", "بيع التولية"),
answer: 1,
info: "بيع السَّلَم هو بيع موصوف في الذمة بثمن معجّل يُدفع في مجلس العقد وسلعة مؤجلة إلى أجل معلوم، وقد رخص فيه الشرع تيسيراً على الناس."
},
{
cat: "السيرة النبوية - متقدم",
q: "من هو ملك الحبشة العادل الذي استضاف المسلمين المهاجرين الأوائل؟",
options: new Array("المقوقس", "النجاشي أصحمة", "هرقل", "كسرى"),
answer: 1,
info: "النجاشي أصحمة ملك الحبشة آوى الصحابة وحماهم، ثم أسلم وصلى عليه النبي صلى الله عليه وسلم صلاة الغائب عند وفاته."
},
{
cat: "الفقه الإسلامي - خبير",
q: "ما هي الصلاة التي تُصلى عند انحباس المطر وطلب السقيا من الله؟",
options: new Array("صلاة الكسوف", "صلاة الاستخارة", "صلاة الاستسقاء", "صلاة التسابيح"),
answer: 2,
info: "صلاة الاستسقاء سنة مؤكدة عند الجدب وانحباس المطر، وتُصلى ركعتين كصلاة العيد يعقبهما خطبة ودعاء واستغفار."
},
{
cat: "السيرة النبوية - خبير",
q: "في أي عام هجري فُتحت مكة المكرمة؟",
options: new Array("السنة السابعة للهجرة", "السنة الثامنة للهجرة", "السنة التاسعة للهجرة", "السنة العاشرة للهجرة"),
answer: 1,
info: "وقع فتح مكة في شهر رمضان من السنة الثامنة للهجرة، وفيه عفا النبي صلى الله عليه وسلم عن أهل مكة وحُطّمت الأصنام."
},
{
cat: "الفقه الإسلامي - خبير",
q: "ما هو نصاب زكاة الذهب الخالص بالجرامات عند جمهور الفقهاء المعاصرين؟",
options: new Array("50 جراماً", "75 جراماً", "85 جراماً", "100 جرام"),
answer: 2,
info: "نصاب الذهب الخالص (عيار 24) يعادل عشرين مثقالاً، وتساوي 85 جراماً تقريباً، فإذا ملكها المسلم وحال عليها الحول وجبت فيها الزكاة."
}
);
const reservePool = new Array(
{
cat: "الفقه الإسلامي - احتياطي",
q: "ما حكم صلاة الوتر عند جمهور الفقهاء (المالكية والشافعية والحنابلة)؟",
options: new Array("فرض عين", "سنة مؤكدة", "مباحة", "فرض كفاية"),
answer: 1,
info: "صلاة الوتر سنة مؤكدة عند الجمهور، وأقلها ركعة واحدة، ووقتها ما بين صلاة العشاء وطلوع الفجر."
},
{
cat: "السيرة النبوية - احتياطي",
q: "من هو الصحابي الجليل الملقب بـ (أمين هذه الأمة)؟",
options: new Array("أبو عبيدة بن الجراح", "معاذ بن جبل", "طلحة بن عبيد الله", "سعيد بن زيد"),
answer: 0,
info: "قال النبي صلى الله عليه وسلم: (لكل أمة أمين، وأمين هذه الأمة أبو عبيدة بن الجراح)."
},
{
cat: "الفقه الإسلامي - احتياطي",
q: "كم عدد الركعات في صلاة الكسوف حسب السنة النبوية الصحيحة؟",
options: new Array("ركعتان في كل ركعة ركوعان", "أربع ركعات بتسليمة واحدة", "ركعتان كصلاة الفجر", "ست ركعات"),
answer: 0,
info: "صلاة الكسوف ركعتان، في كل ركعة قيامان وقراءتان وركوعان وسجدتان، وتُصلى عند كسوف الشمس أو خسوف القمر."
}
);
const letters = new Array("أ", "ب", "ج", "د");
const QUESTION_TIME = 30;
let currentIndex = 0;
let activeQuestions = new Array();
let isLocked = false;
let used5050 = false;
let usedAudience = false;
let usedSkip = false;
let usedExtraTime = false;
let timeLeft = QUESTION_TIME;
let timerInterval = null;
let pendingAction = null;
function shuffleArray(arr) {
const copy = arr.slice();
for (let i = copy.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
const temp = copy.at(i);
copy.splice(i, 1, copy.at(j));
copy.splice(j, 1, temp);
}
return copy;
}
function buildRandomSet() {
const e = shuffleArray(easyQuestions).slice(0, 5);
const m = shuffleArray(mediumQuestions).slice(0, 5);
const h = shuffleArray(hardQuestions).slice(0, 5);
return e.concat(m, h);
}
function initGame() {
stopTimer();
currentIndex = 0;
isLocked = false;
used5050 = false;
usedAudience = false;
usedSkip = false;
usedExtraTime = false;
pendingAction = null;
activeQuestions = buildRandomSet();
document.getElementById("btn-5050").disabled = false;
document.getElementById("btn-audience").disabled = false;
document.getElementById("btn-skip").disabled = false;
document.getElementById("btn-time").disabled = false;
document.getElementById("end-modal").classList.remove("show");
renderLadder();
loadQuestion();
}
function startTimer() {
stopTimer();
timeLeft = QUESTION_TIME;
updateTimerUI();
timerInterval = setInterval(function() {
if (isLocked) {
stopTimer();
return;
}
timeLeft--;
updateTimerUI();
if (timeLeft <= 0) {
stopTimer();
handleTimeOut();
}
}, 1000);
}
function stopTimer() {
if (timerInterval) {
clearInterval(timerInterval);
timerInterval = null;
}
}
function updateTimerUI() {
const display = document.getElementById("timer-display");
const bar = document.getElementById("timer-bar");
display.textContent = timeLeft;
const maxTime = timeLeft > QUESTION_TIME ? timeLeft : QUESTION_TIME;
const percentage = Math.max(0, Math.min(100, (timeLeft / maxTime) * 100));
bar.style.width = percentage + "%";
display.classList.remove("warning", "danger");
if (timeLeft <= 7) {
display.classList.add("danger");
bar.style.background = "#f87171";
} else if (timeLeft <= 15) {
display.classList.add("warning");
bar.style.background = "#fbbf24";
} else {
bar.style.background = "linear-gradient(90deg, #10b981, #eab308)";
}
}
function showExplanation(item, nextStepType) {
document.getElementById("explanation-text").textContent = item.info;
document.getElementById("explanation-box").classList.add("show");
const nextBtn = document.getElementById("btn-next");
if (nextStepType === "next") {
nextBtn.textContent = "السؤال التالي ⬅";
} else if (nextStepType === "win") {
nextBtn.textContent = "عرض النتيجة النهائية 🏆";
} else {
nextBtn.textContent = "عرض النتيجة النهائية";
}
pendingAction = nextStepType;
nextBtn.classList.add("show");
document.getElementById("btn-withdraw").style.display = "none";
}
function proceedNext() {
if (pendingAction === "next") {
currentIndex++;
loadQuestion();
} else if (pendingAction === "win") {
showEndModal(
"مبروك! أتممت المسابقة بنجاح!",
"أجبت على جميع أسئلة السيرة والفقه وحصلت على الجائزة الكبرى: " + prizes.at(currentIndex) + "."
);
} else if (pendingAction === "lose") {
const guaranteed = getGuaranteedPrize();
showEndModal(
"انتهت المسابقة",
"للأسف الإجابة غير صحيحة. رصيدك المضمون هو: " + guaranteed + "."
);
} else if (pendingAction === "timeout") {
const guaranteed = getGuaranteedPrize();
showEndModal(
"انتهى الوقت!",
"انتهى العد التنازلي قبل اختيار الإجابة. رصيدك المضمون هو: " + guaranteed + "."
);
}
}
function handleTimeOut() {
isLocked = true;
const item = activeQuestions.at(currentIndex);
const correctIdx = item.answer;
document.getElementById("opt-" + correctIdx).classList.add("correct");
document.getElementById("status-banner").textContent = "انتهى الوقت المخصص للسؤال! اقرأ الفائدة بالأسفل:";
showExplanation(item, "timeout");
}
function renderLadder() {
const ladderList = document.getElementById("ladder-list");
ladderList.innerHTML = "";
prizes.forEach(function(prize, idx) {
const li = document.createElement("li");
li.className = "ladder-item";
if (safeMilestones.includes(idx) || idx === prizes.length - 1) {
li.classList.add("milestone");
}
if (idx === currentIndex) {
li.classList.add("active");
} else if (idx < currentIndex) {
li.classList.add("passed");
}
li.innerHTML = "" + (idx + 1) + "" + prize + "";
ladderList.appendChild(li);
});
}
function loadQuestion() {
isLocked = false;
pendingAction = null;
document.getElementById("explanation-box").classList.remove("show");
document.getElementById("btn-next").classList.remove("show");
document.getElementById("btn-withdraw").style.display = "inline-block";
const item = activeQuestions.at(currentIndex);
document.getElementById("category-badge").textContent = "التصنيف: " + item.cat;
document.getElementById("question-text").textContent = item.q;
document.getElementById("status-banner").textContent =
"السؤال رقم " + (currentIndex + 1) + " بقيمة " + prizes.at(currentIndex);
const container = document.getElementById("options-container");
container.innerHTML = "";
item.options.forEach(function(opt, i) {
const btn = document.createElement("button");
btn.className = "option-btn";
btn.id = "opt-" + i;
btn.innerHTML = "" + letters.at(i) + ": " + opt + "";
btn.onclick = function() { selectAnswer(i); };
container.appendChild(btn);
});
renderLadder();
startTimer();
}
function selectAnswer(selectedIdx) {
if (isLocked) return;
isLocked = true;
stopTimer();
const item = activeQuestions.at(currentIndex);
const correctIdx = item.answer;
const selectedBtn = document.getElementById("opt-" + selectedIdx);
const correctBtn = document.getElementById("opt-" + correctIdx);
selectedBtn.classList.add("selected");
document.getElementById("status-banner").textContent = "جاري التحقق من الإجابة...";
setTimeout(function() {
selectedBtn.classList.remove("selected");
if (selectedIdx === correctIdx) {
selectedBtn.classList.add("correct");
document.getElementById("status-banner").textContent = "إجابة صحيحة! بارك الله فيك.";
const step = (currentIndex === prizes.length - 1) ? "win" : "next";
showExplanation(item, step);
} else {
selectedBtn.classList.add("wrong");
correctBtn.classList.add("correct");
document.getElementById("status-banner").textContent = "إجابة خاطئة! راجع الشرح بالأسفل:";
showExplanation(item, "lose");
}
}, 750);
}
function getGuaranteedPrize() {
if (currentIndex > 9) return prizes.at(9);
if (currentIndex > 4) return prizes.at(4);
return "0 نقطة";
}
function useFiftyFifty() {
if (used5050 || isLocked) return;
used5050 = true;
document.getElementById("btn-5050").disabled = true;
const correctIdx = activeQuestions.at(currentIndex).answer;
const allIndices = new Array(0, 1, 2, 3);
const wrongIndices = allIndices.filter(function(i) { return i !== correctIdx; });
wrongIndices.sort(function() { return Math.random() - 0.5; });
document.getElementById("opt-" + wrongIndices.at(0)).classList.add("hidden-option");
document.getElementById("opt-" + wrongIndices.at(1)).classList.add("hidden-option");
document.getElementById("status-banner").textContent = "تم حذف إجابتين خاطئتين!";
}
function useAudience() {
if (usedAudience || isLocked) return;
usedAudience = true;
document.getElementById("btn-audience").disabled = true;
const correctIdx = activeQuestions.at(currentIndex).answer;
const allIndices = new Array(0, 1, 2, 3);
const visibleIndices = allIndices.filter(function(i) {
return !document.getElementById("opt-" + i).classList.contains("hidden-option");
});
let remaining = 100;
const votes = new Map();
const correctVote = Math.floor(Math.random() * 21) + 55;
votes.set(correctIdx, correctVote);
remaining -= correctVote;
const others = visibleIndices.filter(function(i) { return i !== correctIdx; });
others.forEach(function(idx, pos) {
if (pos === others.length - 1) {
votes.set(idx, remaining);
} else {
const v = Math.floor(Math.random() * remaining);
votes.set(idx, v);
remaining -= v;
}
});
const summary = visibleIndices
.map(function(i) { return letters.at(i) + ": " + votes.get(i) + "%"; })
.join("  |  ");
document.getElementById("status-banner").textContent = "تصويت الجمهور ← " + summary;
}
function useSkip() {
if (usedSkip || isLocked) return;
usedSkip = true;
document.getElementById("btn-skip").disabled = true;
const randomReserve = reservePool.at(Math.floor(Math.random() * reservePool.length));
activeQuestions.splice(currentIndex, 1, randomReserve);
loadQuestion();
document.getElementById("status-banner").textContent = "تم استبدال السؤال بسؤال احتياطي!";
}
function useExtraTime() {
if (usedExtraTime || isLocked) return;
usedExtraTime = true;
document.getElementById("btn-time").disabled = true;
timeLeft += 20;
updateTimerUI();
document.getElementById("status-banner").textContent = "تمت إضافة 20 ثانية إضافية للعداد!";
}
function withdrawGame() {
if (isLocked) return;
stopTimer();
const earned = currentIndex === 0 ? "0 نقطة" : prizes.at(currentIndex - 1);
showEndModal("تم الانسحاب بنجاح", "قررت الانسحاب والاحتفاظ برصيد: " + earned + ".");
}
function showEndModal(title, message) {
document.getElementById("modal-title").textContent = title;
document.getElementById("modal-message").textContent = message;
document.getElementById("end-modal").classList.add("show");
}
function restartGame() {
initGame();
}
window.addEventListener("DOMContentLoaded", initGame);


