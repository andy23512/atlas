import type { RoadmapSection } from "./roadmap.types";

export const roadmapJp: RoadmapSection[] = [
  {
    title: "1. デバイスが届く前に",
    description:
      "CharaChorder が届く前に、レイアウトを先に覚えておきましょう。",
    items: [
      {
        title: "デバイスなしでデバイスのレイアウトを覚える",
        description:
          "ハードウェアに触れる前に、フラッシュカードと「エアタイピング」でキーの位置を筋肉の記憶にします。",
        details: [
          {
            paragraphs: [
              "待ち時間（たとえば配送中）を使って、すべてのキーの位置を覚えましょう。目標は、視覚的な補助なしにどのキーの位置も思い出せることです。",
            ],
          },
          {
            heading: "フラッシュカード",
            bullets: [
              "デフォルトレイアウトの文字キーの Anki デッキ。イメージオクルージョンのカードが、レイアウト画像の一部を隠します。",
            ],
          },
          {
            heading: "エアタイピング",
            bullets: [
              "空中や机の上、あるいは手や脚の上で、タイピングするように指を動かします。",
              "Alnitak のエアモードでは、設定した速度でレッスンが自動的に進みます。",
              "Alnitak には、覚えやすくするための AI 生成のレイアウトソングもあります。",
            ],
          },
        ],
        links: [
          {
            label: "Anki デッキ（文字キー、デフォルトレイアウト）",
            url: "https://drive.google.com/drive/folders/1JPRS0mbXw095RJwyFwgCyDRM8DuNusnb?usp=drive_link",
          },
          {
            label: "Alnitak — レイアウトソング",
            url: "https://andy23512.github.io/alnitak/layout-song",
          },
        ],
      },
      {
        title: "公式ドキュメントを読む",
        description:
          "CharaChorder の公式ドキュメントに目を通して、お使いのデバイスのレイアウトや用語を確認しましょう。",
        links: [
          {
            label: "CharaChorder ドキュメント",
            url: "https://docs.charachorder.com/",
          },
        ],
      },
    ],
  },
  {
    title: "2. 最初のガイド付きチュートリアル",
    description: "デバイスが届いたら、基本を一歩ずつ確認していきましょう。",
    items: [
      {
        title: "Capella",
        description:
          "ハードウェアの仕組みと使い方を、短い章ごとに順番に紹介する非公式のチュートリアルサイトです。",
        links: [
          { label: "Capella", url: "https://andy23512.github.io/capella/" },
        ],
      },
    ],
  },
  {
    title: "3. 文字入力を練習する",
    description:
      "Tangent のおすすめの進め方に沿って、一文字ずつ入力速度を上げていきます。",
    items: [
      {
        title: "Tangent による文字入力のおすすめを読む",
        description:
          "この進め方の背景にある詳しい解説です。レイアウトの暗記から始めて、レイアウト、文字、トライグラム、単語の順に進みます。",
        links: [
          {
            label:
              "ブログ：Tangent による CharaChorder 3D 入力デバイスでの英語の文字入力の学習に関するおすすめ",
            url: "https://andy23512.github.io/blog-ja/tangent-による-charachorder-3d-入力デバイスでの英語の文字入力の学習に関するおすすめ/",
          },
        ],
      },
      {
        title: "デバイスのレイアウトを練習する",
        note: "推奨 WPM：0–13",
        description: "見なくてもすべてのキーを見つけられるようになりましょう。",
        details: [
          {
            paragraphs: [
              "視覚的なガイドが不要になるまで、キーの位置に慣れましょう。デバイスにはキーの表示がないため、タッチタイピングが欠かせません。",
            ],
          },
          {
            heading: "目標",
            bullets: [
              "dot i/o の Letters または LaunchPad の Alphabetic で 13 WPM。",
              "Alnitak の復習以外のレッスンで 100 コンボ・100 CPM。",
              "Keybr ですべての文字が緑になる（目標速度を 15 に設定）。",
              "Monkeytype の English セットで 13 WPM。",
            ],
          },
          {
            heading: "ヒント",
            bullets: [
              "dot i/o では「Show Device」で「CharaChorder One」を選ぶと、ガイドが表示されます。dot i/o と LaunchPad がプレビューするのは CC1/CCL だけですが、CC2/CCU/M4G も同じデフォルトの英文字レイアウトなので、そのまま使えます。",
              "Alnitak のガイドは 20 コンボで薄くなり、ミスをすると再び表示されるので、ガイドをなぞるだけでは進めません。",
              "Keybr と Monkeytype にはレイアウトの表示機能がありませんが、CC 拡張機能（Keybr CC Extension、Monkeytype CC Extension）を使うと表示できます。",
              "Keybr では、文字にはガイドレッスン、記号にはソースコード、数字には数字レッスンを使います。",
              "Monkeytype のデフォルトの English セットには「j」を含む単語が 1 つしかなく、q、x、z を含む単語はありません。これらの文字には別のセットやカスタムの単語を使いましょう。",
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
        title: "文字を深く練習する",
        note: "推奨 WPM：13–30",
        description:
          "意識しなくても打てるようになるまで、一文字ずつ繰り返し練習します。",
        details: [
          {
            paragraphs: [
              "文字の筋肉の記憶をつくります。今回は視覚的なガイドなしで行います。",
            ],
          },
          {
            heading: "目標",
            bullets: [
              "CCIO Constitution Test の Novice クラスで S または S+ ランク。",
              "Keybr の Guided Lessons ですべての文字が緑になる（目標速度を 30 に設定）。",
            ],
          },
          {
            heading: "ヒント",
            bullets: [
              "CCIO は、レイアウトを覚えてから始めましょう。リファレンスには現在のキーの位置が表示されません。",
              "Keybr のデフォルトの目標は 35 WPM で、7 文字目の解放に数週間、すべて終えるのに数か月かかることがあります。必要なら低めから始めて、徐々に 30 まで上げましょう。",
            ],
          },
        ],
        links: [
          {
            label: "CCIO — Constitution トレーニング／テストモジュール",
            url: "https://adventure.charachorder.io/",
          },
          { label: "Keybr", url: "https://www.keybr.com/" },
        ],
      },
      {
        title: "トライグラムを練習する",
        note: "推奨 WPM：13–27",
        description: "よく使われる 3 文字の並びに進みます。",
        details: [
          {
            paragraphs: [
              "よく使われる文字のまとまりを繰り返し練習します。多くの単語にこれらのトライグラムが含まれているため、全般的な入力速度が上がります。",
            ],
          },
          {
            heading: "目標",
            bullets: [
              "dot i/o の Trigram ティアと LaunchPad の Amalgamate ティアで 27 WPM。",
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
        title: "単語を練習する",
        note: "推奨 WPM：20–40",
        description: "単語まるごとの練習で、すべてを組み合わせます。",
        details: [
          {
            paragraphs: [
              "よく使われる単語をまるごと練習し、すべてを組み合わせます。",
            ],
          },
          {
            heading: "目標",
            bullets: [
              "CCIO Dexterity Test の Medium クラスで S または S+。",
              "dot i/o の Words ティアと LaunchPad の Lexical ティアで 40 WPM。",
              "Monkeytype の English セットで 40 WPM。",
            ],
          },
          {
            heading: "そして実際に使う",
            paragraphs: [
              "20 WPM あたりから、自分の作業にデバイスを使い始められます。短い記事や小さなプログラムなど、小さな作業から始めましょう。変更したいキーや設定が見つかるはずです。",
            ],
          },
        ],
        links: [
          {
            label: "CCIO — Dexterity モジュール",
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
    title: "4. 和音入力を練習する",
    description:
      "1 文字ずつの入力から和音まるごとの入力へ。CHARA サイクルに沿って進めます。",
    items: [
      {
        title: "Tangent による和音入力のおすすめを読む",
        description:
          "Chara の土台になっている CHARA サイクル（Adapt、Realize、Accumulate）の詳しい解説です。",
        details: [
          {
            paragraphs: [
              "和音入力とは、複数のキーを同時に押して単語やフレーズを出力することです。始めどきは、文字入力で 40 WPM に達したころです。すべてを和音で入力したくて、キーの位置をすでに覚えている場合は、もっと早くても構いません。",
            ],
          },
          {
            heading: "最初に目標を決める",
            bullets: [
              "速度の目標（Monkeytype で 60/100/150/250 WPM など）には、単語セットを幅広くカバーすることと、速度に重点を置いた練習が必要です。",
              "ニッチな目標（自分の仕事で出てくる難しい単語）には、カスタムのライブラリと、もう少し気軽な練習が向いています。",
            ],
          },
          {
            heading: "和音ライブラリをつくる",
            bullets: [
              '有調ルール：出力する単語から入力キーを取ります（"annotation" なら a+n+o）。思い出しやすい一方、ライブラリが大きくなると競合が増えます。',
              "無調ルール：入力と出力に関連がありません。競合は起きませんが、筋肉の記憶が定着するまで時間がかかります。",
              "頻度の高い単語から先に割り当てて、短くて良い入力キーを使えるようにします。まずダイアトニックを試し、必要なら関係のないキーを足しましょう。",
              "すでに身につけた和音は残し、競合したときは新しい和音のほうに別の入力キーを割り当てます。",
            ],
          },
        ],
        links: [
          {
            label:
              "ブログ：Tangent による CharaChorder デバイスでの英語和音入力学習に関するおすすめ",
            url: "https://andy23512.github.io/blog-ja/tangent-による-charachorder-デバイスでの英語和音入力学習に関するおすすめ/",
          },
        ],
      },
      {
        title: "Chara",
        description:
          "CHARA サイクルを土台にした非公式の和音練習ツールです。Adapt、Realize、Accumulate の各フェーズを通して、和音ライブラリを管理します。",
        details: [
          {
            paragraphs: [
              "和音の数は多く、しかも増え続けるため、少しずつ学びます。CHARA は CHoose CHords（和音を選ぶ）、Adapt（適応する）、Realize（実現する）、Accumulate（蓄積する）の頭文字です。",
            ],
          },
          {
            heading: "CH：和音を選ぶ",
            bullets: [
              "3〜5 個の和音を一括りで選びます。ライブラリの中で最も頻度の高い単語から始めましょう。",
              "頻度の参考：Google の上位 2 万語の英単語リストと、Monkeytype の上位 1,000 語の英単語リスト。",
            ],
          },
          {
            heading: "A：Adapt（適応する、目標 30 ChPM）",
            bullets: [
              "各和音の入力キーと出力を示すガイドを用意します（付箋や、視覚的なガイドのある練習ツールなど）。",
              "正しく入力することと、指の動きに慣れることに集中します。",
            ],
          },
          {
            heading: "R：Realize（実現する、目標 50 ChPM）",
            bullets: [
              "ガイドは手の届くところに置いておき、本当に忘れたときだけちらっと見ます。",
              "単語と指の動きを結びつけることに集中します。",
            ],
          },
          {
            heading: "A：Accumulate（蓄積する、目標 60 ChPM 以上）",
            bullets: [
              "学んだすべての和音が最後に到達するフェーズです。新しく実現した和音が 15 個ほどたまったら行います。",
              "学んだすべての和音をまとめて練習し、次の 1〜2 個の動作を先読みして、和音をなめらかにつなぎます。",
              "苦手な和音を集めて、集中的に練習します。",
            ],
          },
        ],
        links: [{ label: "Chara", url: "https://andy23512.github.io/chara/" }],
      },
    ],
  },
  {
    title: "5. その他のツール",
    description:
      "使いこなせるようになってから知っておくと役立つ、非公式ツールです。",
    items: [
      {
        title: "Mira",
        description:
          "CharaChorder デバイスのパーセンタイル学習曲線を調べられる非公式のツールです。",
        links: [{ label: "Mira", url: "https://andy23512.github.io/mira/" }],
      },
      {
        title: "Sirius",
        description:
          "押したキーをリアルタイムで光らせる、非公式のクロスプラットフォーム対応デスクトップ用レイアウトビューアー兼キーテスターです。",
        links: [
          {
            label: "Sirius（ダウンロード）",
            url: "https://github.com/andy23512/sirius/releases",
          },
        ],
      },
      {
        title: "Alnasl",
        description:
          "CharaChorder 3D 入力デバイスに内蔵されたマウス機能を練習するための非公式ツールです。",
        links: [
          { label: "Alnasl", url: "https://andy23512.github.io/alnasl/" },
        ],
      },
      {
        title: "Arcturus",
        description:
          "「人生の週数」スタイルの非公式のチャートで、人生のうちどれだけの時間を CharaChorder でのタイピングに費やしたかを表示します。",
        links: [
          { label: "Arcturus", url: "https://andy23512.github.io/arcturus/" },
        ],
      },
    ],
  },
];
