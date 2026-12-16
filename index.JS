<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>مسابقة المليون الإسلامية الشاملة</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      background: radial-gradient(circle at top, #1b2a6b 0%, #0d1333 65%, #060919 100%);
      color: #f8fafc;
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 16px;
    }

    .game-wrapper {
      width: 100%;
      max-width: 1100px;
      background: rgba(13, 21, 56, 0.96);
      border: 2px solid #eab308;
      border-radius: 20px;
      box-shadow: 0 0 40px rgba(234, 179, 8, 0.28);
      overflow: hidden;
      display: grid;
      grid-template-columns: 1fr 275px;
    }

    @media (max-width: 820px) {
      .game-wrapper {
        grid-template-columns: 1fr;
      }
      .ladder-panel {
        border-right: none !important;
        border-top: 2px solid #eab308;
      }
    }

    .main-panel {
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 15px;
    }

    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    .title-area {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .game-title {
      font-size: 1.45rem;
      font-weight: bold;
      color: #fde047;
      text-shadow: 0 2px 10px rgba(253, 224, 71, 0.35);
    }

    .badges-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .category-badge {
      display: inline-block;
      background: rgba(16, 185, 129, 0.16);
      color: #6ee7b7;
      border: 1px solid #10b981;
      border-radius: 8px;
      padding: 3px 12px;
      font-size: 0.85rem;
    }

    .highscore-badge {
      display: inline-block;
      background: rgba(234, 179, 8, 0.16);
      color: #fde047;
      border: 1px solid #eab308;
      border-radius: 8px;
      padding: 3px 12px;
      font-size: 0.85rem;
      font-weight: bold;
    }

    .top-controls {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .sound-btn {
      background: #070b24;
      color: #fde047;
      border: 2px solid #eab308;
      border-radius: 30px;
      padding: 6px 14px;
      font-size: 0.9rem;
      font-weight: bold;
      cursor: pointer;
    }

    .timer-container {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #070b24;
      border: 2px solid #eab308;
      border-radius: 30px;
      padding: 6px 16px;
    }

    .timer-label {
      font-size: 0.9rem;
      color: #fef08a;
    }

    .timer-value {
      font-size: 1.35rem;
      font-weight: bold;
      color: #34d399;
      min-width: 34px;
      text-align: center;
    }

    .timer-value.warning {
      color: #fbbf24;
    }

    .timer-value.danger {
      color: #f87171;
      animation: pulse 0.8s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.15); }
    }

    .timer-bar-bg {
      width: 100%;
      height: 8px;
      background: #070b24;
      border-radius: 6px;
      overflow: hidden;
      border: 1px solid rgba(234, 179, 8, 0.3);
    }

    .timer-bar-fill {
      height: 100%;
      width: 100%;
      background: linear-gradient(90deg, #10b981, #eab308);
      transition: width 1s linear, background 0.3s ease;
    }

    .lifelines {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .lifeline-btn {
      background: linear-gradient(180deg, #1e3a8a 0%, #172554 100%);
      color: #fde047;
      border: 2px solid #eab308;
      border-radius: 25px;
      padding: 8px 14px;
      font-size: 0.92rem;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .lifeline-btn:hover:not(:disabled) {
      background: #eab308;
      color: #090d26;
      transform: translateY(-2px);
    }

    .lifeline-btn:disabled {
      opacity: 0.35;
      cursor: not-allowed;
      text-decoration: line-through;
    }

    .status-banner {
      background: rgba(30, 58, 138, 0.45);
      border: 1px solid rgba(234, 179, 8, 0.45);
      border-radius: 10px;
      padding: 11px 16px;
      text-align: center;
      font-size: 1rem;
      color: #fef08a;
      min-height: 46px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .question-box {
      background: linear-gradient(180deg, #1e3a8a 0%, #0f172a 100%);
      border: 2px solid #eab308;
      border-radius: 14px;
      padding: 22px 18px;
      text-align: center;
      font-size: 1.26rem;
      font-weight: bold;
      line-height: 1.6;
      box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.65);
    }

    .options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    @media (max-width: 600px) {
      .options-grid {
        grid-template-columns: 1fr;
      }
    }

    .option-btn {
      background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
      color: #ffffff;
      border: 2px solid #3b82f6;
      border-radius: 12px;
      padding: 14px 16px;
      font-size: 1.05rem;
      text-align: right;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 12px;
      transition: all 0.2s ease;
    }

    .option-btn:hover:not(:disabled) {
      border-color: #fde047;
      background: linear-gradient(180deg, #1d4ed8 0%, #1e3a8a 100%);
    }

    .option-btn:disabled {
      cursor: default;
    }

    .option-letter {
      color: #fde047;
      font-weight: bold;
      font-size: 1.15rem;
    }

    .option-btn.selected {
      background: linear-gradient(180deg, #d97706 0%, #92400e 100%);
      border-color: #fde047;
      color: #fff;
    }

    .option-btn.correct {
      background: linear-gradient(180deg, #059669 0%, #064e3b 100%);
      border-color: #6ee7b7;
      color: #fff;
    }

    .option-btn.wrong {
      background: linear-gradient(180deg, #dc2626 0%, #7f1d1d 100%);
      border-color: #fca5a5;
      color: #fff;
    }

    .option-btn.hidden-option {
      visibility: hidden;
      pointer-events: none;
    }

    .explanation-box {
      display: none;
      background: rgba(16, 185, 129, 0.14);
      border: 1px solid #10b981;
      border-right: 5px solid #10b981;
      border-radius: 12px;
      padding: 14px 16px;
      color: #ecfdf5;
      line-height: 1.65;
      font-size: 0.98rem;
      animation: fadeIn 0.35s ease;
    }

    .explanation-box.show {
      display: block;
    }

    .explanation-title {
      color: #6ee7b7;
      font-weight: bold;
      margin-bottom: 4px;
      display: block;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .controls-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .action-btn {
      background: linear-gradient(180deg, #fde047 0%, #ca8a04 100%);
      color: #090d26;
      border: none;
      border-radius: 10px;
      padding: 11px 20px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      transition: transform 0.15s ease;
    }

    .action-btn:hover {
      transform: scale(1.03);
    }

    .action-btn.secondary {
      background: transparent;
      color: #fde047;
      border: 1px solid #eab308;
    }

    .action-btn.next-btn {
      background: linear-gradient(180deg, #34d399 0%, #059669 100%);
      color: #042f2e;
      display: none;
    }

    .action-btn.next-btn.show {
      display: inline-block;
    }

    .ladder-panel {
      background: #070b24;
      border-right: 2px solid #eab308;
      padding: 18px 14px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .ladder-title {
      text-align: center;
      color: #fde047;
      font-weight: bold;
      margin-bottom: 10px;
      font-size: 1.05rem;
    }

    .ladder-list {
      list-style: none;
      display: flex;
      flex-direction: column-reverse;
      gap: 5px;
    }

    .ladder-item {
      display: flex;
      justify-content: space-between;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.92rem;
      color: #94a3b8;
    }

    .ladder-item.milestone {
      color: #ffffff;
      font-weight: bold;
    }

    .ladder-item.active {
      background: #eab308;
      color: #090d26;
      font-weight: bold;
    }

    .ladder-item.passed {
      color: #34d399;
    }

    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(6, 9, 25, 0.9);
      display: none;
      justify-content: center;
      align-items: center;
      padding: 20px;
      z-index: 100;
    }

    .modal-overlay.show {
      display: flex;
    }

    .modal-card {
      background: #0f172a;
      border: 2px solid #eab308;
      border-radius: 16px;
      max-width: 460px;
      width: 100%;
      padding: 28px;
      text-align: center;
      box-shadow: 0 0 35px rgba(234, 179, 8, 0.35);
    }

    .modal-card h2 {
      color: #fde047;
      margin-bottom: 12px;
      font-size: 1.6rem;
    }

    .modal-card p {
      font-size: 1.1rem;
      line-height: 1.6;
      margin-bottom: 22px;
      color: #e2e8f0;
    }
  </style>
</head>
<body>

  <div class="game-wrapper">
    <div class="main-panel">
      <div class="top-bar">
        <div class="title-area">
          <div class="game-title">مسابقة المليون الإسلامية الشاملة</div>
          <div class="badges-row">
            <span class="category-badge" id="category-badge">التصنيف: جاري التحميل</span>
            <span class="highscore-badge" id="highscore-badge">🏆 أعلى رصيد: 0 نقطة</span>
          </div>
        </div>

        <div class="top-controls">
          <button class="sound-btn" id="btn-sound" onclick="toggleSound()">🔊 الصوت: مفعل</button>
          <div class="timer-container">
            <span class="timer-label">الوقت المتبقي:</span>
            <span class="timer-value" id="timer-display">30</span>
            <span class="timer-label">ث</span>
          </div>
        </div>
      </div>

      <div class="timer-bar-bg">
        <div class="timer-bar-fill" id="timer-bar"></div>
      </div>

      <div class="lifelines">
        <button class="lifeline-btn" id="btn-5050" onclick="useFiftyFifty()">حذف إجابتين (50:50)</button>
        <button class="lifeline-btn" id="btn-audience" onclick="useAudience()">رأي الجمهور</button>
        <button class="lifeline-btn" id="btn-skip" onclick="useSkip()">تغيير السؤال</button>
        <button class="lifeline-btn" id="btn-time" onclick="useExtraTime()">+20 ثانية إضافية</button>
      </div>

      <div class="status-banner" id="status-banner">
        أجب قبل انتهاء الوقت للانتقال إلى المستوى التالي!
      </div>

      <div class="question-box" id="question-text">
        جاري تحميل السؤال...
      </div>

      <div class="options-grid" id="options-container"></div>

      <div class="explanation-box" id="explanation-box">
        <span class="explanation-title">فائدة وشرح مختصر:</span>
        <span id="explanation-text"></span>
      </div>

      <div class="controls-bar">
        <button class="action-btn secondary" id="btn-withdraw" onclick="withdrawGame()">الانسحاب بالرصيد الحالي</button>
        <button class="action-btn next-btn" id="btn-next" onclick="proceedNext()">السؤال التالي ⬅</button>
        <button class="action-btn" onclick="restartGame()">إعادة اللعبة</button>
      </div>
    </div>

    <div class="ladder-panel">
      <div class="ladder-title">سلم الجوائز</div>
      <ul class="ladder-list" id="ladder-list"></ul>
    </div>
  </div>

  <div class="modal-overlay" id="end-modal">
    <div class="modal-card">
      <h2 id="modal-title">انتهت اللعبة</h2>
      <p id="modal-message"></p>
      <button class="action-btn" onclick="restartGame()">العب مرة أخرى (بأسئلة جديدة)</button>
    </div>
  </div>



   <script>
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

    const prizeValues = new Array(
      100, 200, 300, 500, 1000,
      2000, 4000, 8000, 16000, 32000,
      64000, 125000, 250000, 500000, 1000000
    );

    const safeMilestones = new Array(4, 9);

    const easyQuestions = new Array(
      {
        cat: "القرآن الكريم - سهل",
        q: "ما هي أول سورة نزلت كاملة في القرآن الكريم؟",
        options: new Array("سورة العلق", "سورة الفاتحة", "سورة المدثر", "سورة الإخلاص"),
        answer: 1,
        info: "سورة الفاتحة هي أول سورة نزلت كاملة دفعة واحدة، وتُسمى أم الكتاب والسبع المثاني."
      },
      {
        cat: "أمهات المؤمنين - سهل",
        q: "من هي أول زوجات النبي صلى الله عليه وسلم وأم أولاده ما عدا إبراهيم؟",
        options: new Array("عائشة بنت أبي بكر", "خديجة بنت خويلد", "حفصة بنت عمر", "سودة بنت زمعة"),
        answer: 1,
        info: "أم المؤمنين خديجة بنت خويلد رضي الله عنها لم يتزوج النبي غيرها حتى توفيت، وأنجبت له القاسم وعبد الله وزينب ورقية وأم كلثوم وفاطمة."
      },
      {
        cat: "الصحابة - سهل",
        q: "من هو أول خليفة للمسلمين بعد وفاة النبي صلى الله عليه وسلم؟",
        options: new Array("عمر بن الخطاب", "عثمان بن عفان", "أبو بكر الصديق", "علي بن أبي طالب"),
        answer: 2,
        info: "أبو بكر الصديق رضي الله عنه هو أول الخلفاء الراشدين وأفضل الصحابة، ورفيق النبي في الهجرة."
      },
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
        cat: "القرآن الكريم - سهل",
        q: "كم عدد سور القرآن الكريم؟",
        options: new Array("112 سورة", "113 سورة", "114 سورة", "115 سورة"),
        answer: 2,
        info: "يتكون القرآن الكريم من 114 سورة، تبدأ بسورة الفاتحة وتنتهي بسورة الناس."
      },
      {
        cat: "الصحابة - سهل",
        q: "من هو الصحابي الذي لُقّب بـ (سيف الله المسلول)؟",
        options: new Array("حمزة بن عبد المطلب", "خالد بن الوليد", "الزبير بن العوام", "سعد بن أبي وقاص"),
        answer: 1,
        info: "لقبه النبي صلى الله عليه وسلم بسيف الله المسلول في غزوة مؤتة لبراعته وشجاعته الفائقة في قيادة الجيش."
      },
      {
        cat: "أمهات المؤمنين - سهل",
        q: "من هي أم المؤمنين التي اشتهرت بكثرة رواية الحديث والفقه والعلم؟",
        options: new Array("عائشة بنت أبي بكر", "زينب بنت جحش", "أم سلمة", "ميمونة بنت الحارث"),
        answer: 0,
        info: "عائشة بنت أبي بكر الصديق رضي الله عنهما هي أفقه نساء الأمة وأكثرهن رواية لحديث رسول الله صلى الله عليه وسلم."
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
        cat: "القرآن الكريم - سهل",
        q: "ما هي السورة التي تُسمى (قلب القرآن)؟",
        options: new Array("سورة يس", "سورة الرحمن", "سورة الملك", "سورة الكهف"),
        answer: 0,
        info: "تُعرف سورة يس بقلب القرآن لما اشتملت عليه من دلائل التوحيد والبعث والنشور."
      },
      {
        cat: "الصحابة - سهل",
        q: "من هو أول مؤذن في الإسلام؟",
        options: new Array("عبد الله بن أم مكتوم", "بلال بن رباح", "أبو محذورة", "سعد القرظ"),
        answer: 1,
        info: "بلال بن رباح رضي الله عنه هو مؤذن الرسول صلى الله عليه وسلم، واختاره النبي لنداء الصوت وجماله."
      },
      {
        cat: "أمهات المؤمنين - سهل",
        q: "من هي أم المؤمنين التي أُودعت عندها نسخة المصحف الشريف بعد جمع القرآن؟",
        options: new Array("صفية بنت حيي", "حفصة بنت عمر", "جويرية بنت الحارث", "رملة بنت أبي سفيان"),
        answer: 1,
        info: "حفصة بنت عمر بن الخطاب رضي الله عنهما حُفظت عندها الصحف التي جُمع فيها القرآن في عهد أبي بكر الصديق."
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
        q: "كم عدد أشواط الطواف حول الكعبة المشرفة؟",
        options: new Array("خمسة أشواط", "ستة أشواط", "سبعة أشواط", "تسعة أشواط"),
        answer: 2,
        info: "الطواف حول الكعبة سبعة أشواط، يبدأ كل شوط من الحجر الأسود وينتهي عنده."
      }
    );

    const mediumQuestions = new Array(
      {
        cat: "القرآن الكريم - متوسط",
        q: "ما هي أطول آية في القرآن الكريم؟",
        options: new Array("آية الكرسي", "آية الدين", "آخر آية في سورة البقرة", "آية النور"),
        answer: 1,
        info: "آية الدين هي الآية رقم 282 من سورة البقرة، وتتناول أحكام كتابة الديون وتوثيقها بالشهود."
      },
      {
        cat: "أمهات المؤمنين - متوسط",
        q: "من هي أم المؤمنين التي كانت تُلقب بـ (أم المساكين) لكثرة صدقتها وعطفها؟",
        options: new Array("زينب بنت خزيمة", "سودة بنت زمعة", "أم حبيبة", "ميمونة بنت الحارث"),
        answer: 0,
        info: "زينب بنت خزيمة رضي الله عنها لُقّبت بأم المساكين منذ الجاهلية وفي الإسلام لكثرة إطعامها الفقراء والمساكين."
      },
      {
        cat: "الصحابة - متوسط",
        q: "من هو الصحابي الذي أشار على النبي صلى الله عليه وسلم بحفر الخندق؟",
        options: new Array("سلمان الفارسي", "أبو عبيدة بن الجراح", "سعد بن معاذ", "حذيفة بن اليمان"),
        answer: 0,
        info: "أشار سلمان الفارسي رضي الله عنه بحفر الخندق شمال المدينة في غزوة الأحزاب (السنة 5 هـ) لحمايتها من جيوش المشركين."
      },
      {
        cat: "القرآن الكريم - متوسط",
        q: "ما هي السورة التي تخلو من البسملة في بدايتها؟",
        options: new Array("سورة الأنفال", "سورة التوبة", "سورة النمل", "سورة الحج"),
        answer: 1,
        info: "سورة التوبة (براءة) هي السورة الوحيدة في القرآن التي لا تبدأ بالبسملة لأنها نزلت بالبراءة من المشركين ونبذ عهودهم."
      },
      {
        cat: "أمهات المؤمنين - متوسط",
        q: "من هي أم المؤمنين التي أشارت على النبي صلى الله عليه وسلم بحلق رأسه يوم الحديبية؟",
        options: new Array("عائشة بنت أبي بكر", "أم سلمة", "حفصة بنت عمر", "صفية بنت حيي"),
        answer: 1,
        info: "أم سلمة هند بنت أبي أمية رضي الله عنها أشارت على النبي أن يخرج ويحلق رأسه وينحر هديه فاقتدى به الصحابة فوراً."
      },
      {
        cat: "الصحابة - متوسط",
        q: "من هو الصحابي الذي لُقّب بـ (ذو النورين)؟",
        options: new Array("علي بن أبي طالب", "عثمان بن عفان", "طلحة بن عبيد الله", "عبد الرحمن بن عوف"),
        answer: 1,
        info: "لُقّب عثمان بن عفان رضي الله عنه بذي النورين لأنه تزوج ابنتي النبي صلى الله عليه وسلم: رقية ثم أم كلثوم بعد وفاتها."
      },
      {
        cat: "الفقه الإسلامي - متوسط",
        q: "ما حكم قراءة الفاتحة في كل ركعة من الصلاة عند جمهور الفقهاء؟",
        options: new Array("سنة مؤكدة", "مستحبة", "ركن من أركان الصلاة", "مباحة"),
        answer: 2,
        info: "قراءة الفاتحة ركن من أركان الصلاة لقول النبي صلى الله عليه وسلم: (لا صلاة لمن لم يقرأ بفاتحة الكتاب)."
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
        cat: "القرآن الكريم - متوسط",
        q: "ما هي السورة التي ذُكرت فيها البسملة مرتين؟",
        options: new Array("سورة النمل", "سورة البقرة", "سورة الإسراء", "سورة القصص"),
        answer: 0,
        info: "ذُكرت البسملة في بداية سورة النمل، ومرة ثانية في قوله تعالى: (إنه من سليمان وإنه بسم الله الرحمن الرحيم)."
      },
      {
        cat: "الصحابة - متوسط",
        q: "من هو الصحابي الذي أُطلق عليه لقب (ترجمان القرآن)؟",
        options: new Array("عبد الله بن مسعود", "عبد الله بن عباس", "أبي بن كعب", "زيد بن ثابت"),
        answer: 1,

info: "عبد الله بن عباس رضي الله عنهما دعا له النبي صلى الله عليه وسلم بقوله: (اللهم فقهه في الدين وعلمه التأويل)."
},
{
cat: "أمهات المؤمنين - متوسط",
q: "من هي أم المؤمنين التي زوّجها الله لنبيه من فوق سبع سماوات؟",
options: new Array("زينب بنت جحش", "جويرية بنت الحارث", "سودة بنت زمعة", "خديجة بنت خويلد"),
answer: 0,
info: "زينب بنت جحش رضي الله عنها نزل في زواجها قوله تعالى: (فلما قضى زيد منها وطراً زوجناكها) لإبطال التبني."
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
info: "من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر، لأن الحسنة بعشر أمثالها."
}
);
const hardQuestions = new Array(
{
cat: "القرآن الكريم - متقدم",
q: "من هو الصحابي الوحيد الذي ذُكر اسمه صراحةً في القرآن الكريم؟",
options: new Array("أبو بكر الصديق", "زيد بن حارثة", "بلال بن رباح", "أنس بن مالك"),
answer: 1,
info: "ذُكر اسم زيد بن حارثة رضي الله عنه في الآية 37 من سورة الأحزاب: (فلما قضى زيد منها وطراً زوجناكها)."
},
{
cat: "أمهات المؤمنين - متقدم",
q: "من هي أم المؤمنين التي كان أبوها زعيم بني المصطلق وأُعتق بسبب زواجها مئة أهل بيت؟",
options: new Array("صفية بنت حيي", "جويرية بنت الحارث", "ميمونة بنت الحارث", "أم حبيبة"),
answer: 1,
info: "جويرية بنت الحارث رضي الله عنها أعتق الصحابة أسرى قومها إكراماً لمصاهرة النبي صلى الله عليه وسلم، فقالت عائشة: ما أعلم امرأة كانت أعظم بركة على قومها منها."
},
{
cat: "الصحابة - متقدم",
q: "من هو الصحابي الجليل الذي كُلّف بجمع القرآن الكريم في عهد أبي بكر وعثمان؟",
options: new Array("زيد بن ثابت", "معاذ بن جبل", "أبو موسى الأشعري", "أبي بن كعب"),
answer: 0,
info: "زيد بن ثابت رضي الله عنه كان من كتّاب الوحي، واختاره أبو بكر ثم عثمان رضي الله عنهما لرئاسة لجنة جمع القرآن ونسخه."
},
{
cat: "أمهات المؤمنين - خبير",
q: "من هي آخر أمهات المؤمنين وفاةً؟",
options: new Array("عائشة بنت أبي بكر", "أم سلمة", "ميمونة بنت الحارث", "صفية بنت حيي"),
answer: 1,
info: "أم سلمة هند بنت أبي أمية رضي الله عنها هي آخر أمهات المؤمنين وفاةً، وتوفيت سنة 61 هـ وقيل 62 هـ."
},
{
cat: "القرآن الكريم - خبير",
q: "كم عدد السور القرآنية التي تبدأ بالحروف المقطعة (الم)؟",
options: new Array("أربع سور", "خمس سور", "ست سور", "سبع سور"),
answer: 2,
info: "السور الست التي تبدأ بـ (الم) هي: البقرة، آل عمران، العنكبوت، الروم، لقمان، والسجدة."
},
{
cat: "الصحابة - متقدم",
q: "من هو الصحابي الذي تستحي منه الملائكة كما أخبر النبي صلى الله عليه وسلم؟",
options: new Array("أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"),
answer: 2,
info: "قال النبي صلى الله عليه وسلم في حق عثمان بن عفان رضي الله عنه: (ألا أستحي من رجل تستحي منه الملائكة)."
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
q: "ما هو الميقات المكاني المخصص لأهل مصر والشام والمغرب عند الإحرام للحج أو العمرة؟",
options: new Array("ذو الحليفة", "قرن المنازل", "الجحفة", "يلملم"),
answer: 2,
info: "الجحفة (وتُحرم الناس اليوم من رابغ لمحاذاتها) هي ميقات أهل الشام ومصر والمغرب ومن مرّ عليها."
},
{
cat: "الصحابة - خبير",
q: "من هو الصحابي الذي اهتز لموته عرش الرحمن كما ثبت في الصحيحين؟",
options: new Array("سعد بن أبي وقاص", "سعد بن معاذ", "أسيد بن حضير", "أبو دجانة"),
answer: 1,
info: "هو سيد الأوس سعد بن معاذ رضي الله عنه، تُوفي متأثراً بجراحه بعد غزوة الخندق، فقال النبي: (اهتز عرش الرحمن لموت سعد بن معاذ)."
},
{
cat: "الفقه الإسلامي - متقدم",
q: "كم عدد تكبيرات صلاة العيدين في الركعة الأولى بعد تكبيرة الإحرام عند الجمهور؟",
options: new Array("خمس تكبيرات", "ست تكبيرات", "سبع تكبيرات", "تسع تكبيرات"),
answer: 2,
info: "يكبر الإمام والمأموم في الركعة الأولى سبع تكبيرات بعد تكبيرة الإحرام، وفي الركعة الثانية خمس تكبيرات بعد تكبيرة القيام."
},
{
cat: "أمهات المؤمنين - متقدم",
q: "من هي أم المؤمنين التي تزوجها النبي صلى الله عليه وسلم في عمرة القضاء وكانت آخر من تزوجهن؟",
options: new Array("ميمونة بنت الحارث", "صفية بنت حيي", "أم حبيبة", "جويرية بنت الحارث"),
answer: 0,
info: "ميمونة بنت الحارث الهلالية رضي الله عنها هي آخر من تزوجهن النبي صلى الله عليه وسلم وذلك في سنة 7 هـ."
},
{
cat: "الفقه الإسلامي - متقدم",
q: "ما اسم البيع الذي يُشترط فيه تسليم رأس المال في مجلس العقد وتأجيل تسليم السلعة؟",
options: new Array("بيع المرابحة", "بيع السَّلَم", "بيع العينة", "بيع التولية"),
answer: 1,
info: "بيع السَّلَم هو بيع موصوف في الذمة بثمن معجّل يُدفع في مجلس العقد وسلعة مؤجلة إلى أجل معلوم، وقد رخص فيه الشرع تيسيراً على الناس."
},
{
cat: "القرآن الكريم - خبير",
q: "ما هي السورة التي انتهت باسم نبيين كريمين؟",
options: new Array("سورة الأعلى", "سورة الأنبياء", "سورة هود", "سورة الصافات"),
answer: 0,
info: "انتهت سورة الأعلى بقوله تعالى: (صحف إبراهيم وموسى)."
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
cat: "الصحابة - احتياطي",
q: "من هو الصحابي الجليل الملقب بـ (أمين هذه الأمة)؟",
options: new Array("أبو عبيدة بن الجراح", "معاذ بن جبل", "طلحة بن عبيد الله", "سعيد بن زيد"),
answer: 0,
info: "قال النبي صلى الله عليه وسلم: (لكل أمة أمين، وأمين هذه الأمة أبو عبيدة بن الجراح)."
},
{
cat: "القرآن الكريم - احتياطي",
q: "ما هي السورة التي تعدل ثلث القرآن الكريم في الأجر كما أخبر النبي صلى الله عليه وسلم؟",
options: new Array("سورة الفلق", "سورة الإخلاص", "سورة الكافرون", "سورة النصر"),
answer: 1,
info: "سورة الإخلاص (قل هو الله أحد) تعدل ثلث القرآن لأنها أخلصت الحديث عن توحيد الله وصفاته."
}
);
const letters = new Array("أ", "ب", "ج", "د");
const QUESTION_TIME = 30;
const HIGH_SCORE_KEY = "islamic_millionaire_highscore_v1";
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
let soundEnabled = true;
function speakArabic(text) {
if (!soundEnabled) return;
if ("speechSynthesis" in window) {
window.speechSynthesis.cancel();
const utterance = new SpeechSynthesisUtterance(text);
utterance.lang = "ar-SA";
utterance.rate = 0.95;
utterance.pitch = 1.05;
const voices = window.speechSynthesis.getVoices();
const arabicVoice = voices.find(function(v) {
return v.lang && v.lang.toLowerCase().includes("ar");
});
if (arabicVoice) {
utterance.voice = arabicVoice;
}
window.speechSynthesis.speak(utterance);
}
}
if ("speechSynthesis" in window) {
window.speechSynthesis.onvoiceschanged = function() {
window.speechSynthesis.getVoices();
};
}
function toggleSound() {
soundEnabled = !soundEnabled;
const btn = document.getElementById("btn-sound");
if (soundEnabled) {
btn.textContent = "🔊 الصوت: مفعل";
speakArabic("الصوت مفعل");
} else {
if ("speechSynthesis" in window) {
window.speechSynthesis.cancel();
}
btn.textContent = "🔇 الصوت: مكتوم";
}
}
function getSavedHighScore() {
try {
const saved = localStorage.getItem(HIGH_SCORE_KEY);
return saved ? parseInt(saved, 10) : 0;
} catch (e) {
return 0;
}
}
function updateHighScore(newScore) {
const currentHigh = getSavedHighScore();
if (newScore > currentHigh) {
try {
localStorage.setItem(HIGH_SCORE_KEY, String(newScore));
} catch (e) {}
}
renderHighScore();
}
function renderHighScore() {
const high = getSavedHighScore();
document.getElementById("highscore-badge").textContent =
"🏆 أعلى رصيد: " + high.toLocaleString("en-US") + " نقطة";
}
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
renderHighScore();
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
updateHighScore(1000000);
speakArabic("انتهت المسابقة");
showEndModal(
"مبروك! أتممت المسابقة بنجاح!",
"أجبت على جميع الأسئلة الـ 15 وحصلت على الجائزة الكبرى: " + prizes.at(currentIndex) + "."
);
} else if (pendingAction === "lose") {
const guaranteedText = getGuaranteedPrizeText();
updateHighScore(getGuaranteedPrizeNumeric());
speakArabic("انتهت المسابقة");
showEndModal(
"انتهت المسابقة",
"للأسف الإجابة غير صحيحة. رصيدك المضمون هو: " + guaranteedText + "."
);
} else if (pendingAction === "timeout") {
const guaranteedText = getGuaranteedPrizeText();
updateHighScore(getGuaranteedPrizeNumeric());
speakArabic("انتهت المسابقة");
showEndModal(
"انتهى الوقت!",
"انتهى العد التنازلي قبل اختيار الإجابة. رصيدك المضمون هو: " + guaranteedText + "."
);
}
}
function handleTimeOut() {
isLocked = true;
speakArabic("انتهت المسابقة");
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
speakArabic("أحسنت");
selectedBtn.classList.add("correct");
updateHighScore(prizeValues.at(currentIndex));
document.getElementById("status-banner").textContent = "أحسنت! إجابة صحيحة.";
const step = (currentIndex === prizes.length - 1) ? "win" : "next";
showExplanation(item, step);
} else {
speakArabic("إجابة خاطئة");
selectedBtn.classList.add("wrong");
correctBtn.classList.add("correct");
document.getElementById("status-banner").textContent = "إجابة خاطئة! راجع الشرح بالأسفل:";
showExplanation(item, "lose");
}
}, 650);
}
function getGuaranteedPrizeText() {
if (currentIndex > 9) return prizes.at(9);
if (currentIndex > 4) return prizes.at(4);
return "0 نقطة";
}
function getGuaranteedPrizeNumeric() {
if (currentIndex > 9) return prizeValues.at(9);
if (currentIndex > 4) return prizeValues.at(4);
return 0;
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
const earnedText = currentIndex === 0 ? "0 نقطة" : prizes.at(currentIndex - 1);
const earnedNum = currentIndex === 0 ? 0 : prizeValues.at(currentIndex - 1);
updateHighScore(earnedNum);
speakArabic("انتهت المسابقة");
showEndModal("تم الانسحاب بنجاح", "قررت الانسحاب والاحتفاظ برصيد: " + earnedText + ".");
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

</script>

</body>
</html>

