import type { RoadmapSection } from "./roadmap.types";

export const roadmapZhTw: RoadmapSection[] = [
  {
    title: "1. 還沒拿到裝置之前",
    description: "在 CharaChorder 送達之前，先熟悉佈局。",
    items: [
      {
        title: "在沒有裝置的情況下記住裝置佈局",
        description:
          "在實際摸到硬體之前，利用字卡和「隔空打字」把按鍵位置練成肌肉記憶。",
        details: [
          {
            paragraphs: [
              "利用等待的時間（例如運送期間）學習每個按鍵的位置。目標是在沒有任何視覺輔助的情況下，也能回想出任何一個按鍵的位置。",
            ],
          },
          {
            heading: "字卡",
            bullets: [
              "預設佈局字母鍵的 Anki 牌組。其中的圖片遮蓋（Image Occlusion）卡片會遮住佈局圖的一部分。",
            ],
          },
          {
            heading: "隔空打字",
            bullets: [
              "在空中、桌上，或在手或腿上移動手指，像在打字一樣。",
              "Alnitak 的隔空模式會依你設定的速度自動推進課程。",
              "Alnitak 還有一首 AI 生成的佈局歌，幫助你記住佈局。",
            ],
          },
        ],
        links: [
          {
            label: "Anki 牌組（字母鍵，預設佈局）",
            url: "https://drive.google.com/drive/folders/1JPRS0mbXw095RJwyFwgCyDRM8DuNusnb?usp=drive_link",
          },
          {
            label: "Alnitak — 佈局歌",
            url: "https://andy23512.github.io/alnitak/layout-song",
          },
        ],
      },
      {
        title: "閱讀官方文件",
        description:
          "快速瀏覽 CharaChorder 官方文件，了解你的裝置的佈局與術語。",
        links: [
          { label: "CharaChorder 文件", url: "https://docs.charachorder.com/" },
        ],
      },
    ],
  },
  {
    title: "2. 第一個引導式教學",
    description: "裝置到手之後，一步一步學會基本操作。",
    items: [
      {
        title: "Capella",
        description:
          "一個非官方的教學網站，一次一個短章節，介紹硬體如何運作以及如何使用。",
        links: [
          { label: "Capella", url: "https://andy23512.github.io/capella/" },
        ],
      },
    ],
  },
  {
    title: "3. 練習逐字輸入",
    description: "依照 Tangent 建議的進程，一個字母一個字母地提升打字速度。",
    items: [
      {
        title: "閱讀 Tangent 對逐字輸入的建議",
        description:
          "這個進程背後的完整說明：先記住佈局，接著依序練習佈局、字母、三元組（trigram）與單字。",
        links: [
          {
            label:
              "部落格：Tangent 對學習使用 CharaChorder 3D 輸入裝置英打（逐字輸入）的建議",
            url: "https://andy23512.github.io/blog-zh-tw/tangent-對學習使用-charachorder-3d-輸入裝置英打（逐字輸入）的建議/",
          },
        ],
      },
      {
        title: "練習裝置佈局",
        note: "建議 WPM：0–13",
        description: "熟練到不用看就能找到每個按鍵。",
        details: [
          {
            paragraphs: [
              "熟悉按鍵位置，直到不再需要視覺輔助。這些裝置沒有按鍵標示，所以盲打是必要的。",
            ],
          },
          {
            heading: "目標",
            bullets: [
              "在 dot i/o 的 Letters 或 LaunchPad 的 Alphabetic 達到 13 WPM。",
              "在 Alnitak 的非複習課程中達到 100 連擊（combo）與 100 CPM。",
              "在 Keybr 上所有字母都變成綠色（目標速度設為 15）。",
              "在 Monkeytype 的英文字集上達到 13 WPM。",
            ],
          },
          {
            heading: "提示",
            bullets: [
              "在 dot i/o 中，於「Show Device」下選擇「CharaChorder One」即可看到引導。dot i/o 和 LaunchPad 只預覽 CC1/CCL，但 CC2/CCU/M4G 的預設英文字母佈局與它們相同，所以仍然可以使用。",
              "Alnitak 的引導會在 20 次連擊後淡出，並在出錯後重新出現，所以你不能只是跟著引導打。",
              "Keybr 和 Monkeytype 沒有內建的佈局顯示，但它們的 CC 擴充功能（Keybr CC Extension、Monkeytype CC Extension）可以幫你顯示佈局。",
              "在 Keybr 中，字母用引導課程，符號用原始碼課程，數字用數字課程。",
              "Monkeytype 預設的英文字集裡只有一個含「j」的單字，也沒有含 q、x 或 z 的單字；這些字母請改用其他字集或自訂單字。",
            ],
          },
        ],
        links: [
          { label: "dot i/o", url: "https://www.iq-eq.io/#/" },
          {
            label: "CharaChorder LaunchPad",
            url: "https://launchpad.charachorder.com/#/",
          },
          { label: "Alnitak", url: "https://andy23512.github.io/alnitak/" },
          { label: "Keybr", url: "https://www.keybr.com/" },
          {
            label: "Keybr CC Extension（Chrome）",
            url: "https://chromewebstore.google.com/detail/keybr-cc-extension/fdofhfbipdhkkhhdjlfjnjfnkibpbdpg",
          },
          {
            label: "Keybr CC Extension（Firefox）",
            url: "https://addons.mozilla.org/en-US/firefox/addon/keybr-cc-extension/",
          },
          { label: "Monkeytype", url: "https://monkeytype.com/" },
          {
            label: "Monkeytype CC Extension（Chrome）",
            url: "https://chromewebstore.google.com/detail/monkeytype-cc-extension/mhfjhmegecimjbohhdbflkhdfnaadple",
          },
          {
            label: "Monkeytype CC Extension（Firefox）",
            url: "https://addons.mozilla.org/en-US/firefox/addon/monkeytype-cc-extension/",
          },
        ],
      },
      {
        title: "深入練習字母",
        note: "建議 WPM：13–30",
        description: "反覆練習個別字母，直到不再需要特別想起它們的按鍵位置。",
        details: [
          {
            paragraphs: ["為字母建立肌肉記憶，這次不使用視覺引導。"],
          },
          {
            heading: "目標",
            bullets: [
              "在 CCIO Constitution Test 的 Novice 等級達到 S 或 S+ 評等。",
              "在 Keybr 的 Guided Lessons 中所有字母都變成綠色，目標速度設為 30。",
            ],
          },
          {
            heading: "提示",
            bullets: [
              "請在學會佈局之後才開始使用 CCIO；它的參考圖不會顯示目前的按鍵位置。",
              "Keybr 預設的目標是 35 WPM，可能需要數週才能解鎖第 7 個字母，要花數個月才能全部完成。需要的話可以從較低的速度開始，再逐步提高到 30。",
            ],
          },
        ],
        links: [
          {
            label: "CCIO — Constitution 訓練／測驗模組",
            url: "https://adventure.charachorder.io/",
          },
          { label: "Keybr", url: "https://www.keybr.com/" },
        ],
      },
      {
        title: "練習三元組",
        note: "建議 WPM：13–27",
        description: "接著練習常見的三字母組合。",
        details: [
          {
            paragraphs: [
              "反覆練習常見的字母組合。許多單字都包含這些三元組，所以這能整體加快你的打字速度。",
            ],
          },
          {
            heading: "目標",
            bullets: [
              "在 dot i/o 的 Trigram 級別與 LaunchPad 的 Amalgamate 級別達到 27 WPM。",
            ],
          },
        ],
        links: [
          { label: "dot i/o", url: "https://www.iq-eq.io/#/" },
          {
            label: "CharaChorder LaunchPad",
            url: "https://launchpad.charachorder.com/#/",
          },
        ],
      },
      {
        title: "練習單字",
        note: "建議 WPM：20–40",
        description: "用整個單字的練習，把所有學過的東西整合起來。",
        details: [
          {
            paragraphs: ["練習常見的完整單字，把一切整合在一起。"],
          },
          {
            heading: "目標",
            bullets: [
              "在 CCIO Dexterity Test 的 Medium 等級達到 S 或 S+。",
              "在 dot i/o 的 Words 級別與 LaunchPad 的 Lexical 級別達到 40 WPM。",
              "在 Monkeytype 的英文字集上達到 40 WPM。",
            ],
          },
          {
            heading: "接著實際使用",
            paragraphs: [
              "從大約 20 WPM 開始，你就可以用這個裝置處理自己的工作了。先從小任務開始，例如短文章或小程式，並預期會發現一些想更改的按鍵或設定。",
            ],
          },
        ],
        links: [
          {
            label: "CCIO — Dexterity 模組",
            url: "https://adventure.charachorder.io/",
          },
          { label: "dot i/o", url: "https://www.iq-eq.io/#/" },
          {
            label: "CharaChorder LaunchPad",
            url: "https://launchpad.charachorder.com/#/",
          },
          { label: "Monkeytype", url: "https://monkeytype.com/" },
        ],
      },
    ],
  },
  {
    title: "4. 練習和弦輸入",
    description: "從單一字元進展到完整的和弦，依照 CHARA 循環進行。",
    items: [
      {
        title: "閱讀 Tangent 對和弦輸入的建議",
        description:
          "CHARA 循環（Adapt、Realize、Accumulate）背後的完整說明，Chara 就是圍繞它打造的。",
        details: [
          {
            paragraphs: [
              "和弦輸入是同時按下多個按鍵，輸出一個單字或片語。比較好的起步時機是逐字輸入達到約 40 WPM 時；如果你想所有東西都用和弦輸入，而且已經熟悉按鍵位置，也可以更早開始。",
            ],
          },
          {
            heading: "先設定目標",
            bullets: [
              "速度目標（例如在 Monkeytype 上達到 60/100/150/250 WPM）需要廣泛涵蓋某個字集，並進行以速度為重點的練習。",
              "小眾目標（你自己工作中的困難單字）需要自訂和弦庫，練習也可以比較隨性。",
            ],
          },
          {
            heading: "建立你的和弦庫",
            bullets: [
              "有調（Diatonic）：從輸出的單字取出輸入的按鍵（例如用 a+n+o 輸出「annotation」）。比較容易回想，但和弦庫變大後衝突會越來越多。",
              "無調（Chromatic）：輸入和輸出的單字沒有關聯。沒有衝突，但需要更長的時間形成肌肉記憶。",
              "先替常用字指定和弦，讓它們拿到短而好的輸入；先嘗試有調，必要時再加入無關聯的按鍵。",
              "保留你已經熟練的和弦；發生衝突時，替新的和弦選擇不同的輸入。",
            ],
          },
        ],
        links: [
          {
            label:
              "部落格：Tangent 對學習使用 CharaChorder 輸入裝置英文和弦輸入的建議",
            url: "https://andy23512.github.io/blog-zh-tw/tangent-對學習使用-charachorder-輸入裝置英文和弦輸入的建議/",
          },
        ],
      },
      {
        title: "Chara",
        description:
          "一個非官方的和弦練習工具，圍繞 CHARA 循環打造，並透過 Adapt、Realize 和 Accumulate 階段追蹤你的和弦庫。",
        details: [
          {
            paragraphs: [
              "分小批次學習，因為和弦的數量很多，而且還會持續增加。CHARA 代表 CHoose CHords（選擇和弦）、Adapt（適應）、Realize（實現）、Accumulate（累積）。",
            ],
          },
          {
            heading: "CH：選擇和弦",
            bullets: [
              "選擇一批 3–5 個和弦，從你的和弦庫中最常用的單字開始。",
              "詞頻參考：Google 的前 2 萬個英文單字，以及 Monkeytype 的前 1000 個英文單字清單。",
            ],
          },
          {
            heading: "A：Adapt（適應，目標 30 ChPM）",
            bullets: [
              "準備一份顯示每個和弦的輸入與輸出的引導（便利貼，或是有視覺引導的練習工具）。",
              "專注於正確執行，並熟悉手指的動作。",
            ],
          },
          {
            heading: "R：Realize（實現，目標 50 ChPM）",
            bullets: [
              "把引導放在伸手可及的地方，但只在真的忘記時才偷看。",
              "專注於把單字和手指動作連結在一起。",
            ],
          },
          {
            heading: "A：Accumulate（累積，目標 60 ChPM 以上）",
            bullets: [
              "每個學過的和弦最後都會到達的階段；在大約累積 15 個以上新實現的和弦後進行。",
              "把所有學過的和弦放在一起練習，規劃接下來的 1–2 個動作，並讓和弦之間順暢地銜接。",
              "把比較弱的和弦集中起來，進行專項練習。",
            ],
          },
        ],
        links: [{ label: "Chara", url: "https://andy23512.github.io/chara/" }],
      },
    ],
  },
  {
    title: "5. 其他工具",
    description: "當你已經上手之後，值得認識的其他非官方工具。",
    items: [
      {
        title: "Mira",
        description:
          "一個非官方的工具，用來檢視 CharaChorder 裝置的百分位學習曲線。",
        links: [{ label: "Mira", url: "https://andy23512.github.io/mira/" }],
      },
      {
        title: "Sirius",
        description:
          "一個非官方的跨平台桌面佈局檢視器與按鍵測試器，會即時點亮你按下的按鍵。",
        links: [
          {
            label: "Sirius（下載）",
            url: "https://github.com/andy23512/sirius/releases",
          },
        ],
      },
      {
        title: "Alnasl",
        description:
          "一個非官方的練習工具，用來練習 CharaChorder 3D 輸入裝置內建的滑鼠功能。",
        links: [
          { label: "Alnasl", url: "https://andy23512.github.io/alnasl/" },
        ],
      },
      {
        title: "Arcturus",
        description:
          "一張非官方的「人生週數」風格圖表，標出你有多少人生是用 CharaChorder 打字度過的。",
        links: [
          { label: "Arcturus", url: "https://andy23512.github.io/arcturus/" },
        ],
      },
    ],
  },
];
