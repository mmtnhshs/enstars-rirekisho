/* ES履歴書メーカー 収録データ
   更新するときは Notion「ES履歴書メーカー 収録データ一覧」と合わせてください。 */

/* アイドル：[ユニット名, "フルネーム:キー,..."] */
const CHG = [
  ["fine", "天祥院 英智:英智,日々樹 渉:渉,姫宮 桃李:桃李,伏見 弓弦:弓弦"],
  ["Trickstar", "氷鷹 北斗:北斗,明星 スバル:スバル,遊木 真:真,衣更 真緒:真緒"],
  ["流星隊", "守沢 千秋:千秋,深海 奏汰:奏汰,南雲 鉄虎:鉄虎,高峯 翠:翠,仙石 忍:忍"],
  ["ALKALOID", "天城 一彩:一彩,白鳥 藍良:藍良,礼瀬 マヨイ:マヨイ,風早 巽:巽"],
  ["Eden", "乱 凪砂:凪砂,巴 日和:日和,七種 茨:茨,漣 ジュン:ジュン"],
  ["Valkyrie", "斎宮 宗:宗,影片 みか:みか"],
  ["2wink", "葵 ひなた:ひなた,葵 ゆうた:ゆうた"],
  ["Crazy:B", "天城 燐音:燐音,HiMERU:HiMERU,桜河 こはく:こはく,椎名 ニキ:ニキ"],
  ["UNDEAD", "朔間 零:零,羽風 薫:薫,大神 晃牙:晃牙,乙狩 アドニス:アドニス"],
  ["Ra*bits", "仁兎 なずな:なずな,真白 友也:友也,天満 光:光,紫之 創:創"],
  ["紅月", "蓮巳 敬人:敬人,鬼龍 紅郎:紅郎,神崎 颯馬:颯馬,滝 維吹:維吹"],
  ["MELLOW DEAR US", "小鹿 ジュイス:ジュイス,円果 望見:望見,久遠 舞珠:舞珠,甘楽 チトセ:チトセ"],
  ["Knights", "朱桜 司:司,月永 レオ:レオ,瀬名 泉:泉,朔間 凛月:凛月,鳴上 嵐:嵐"],
  ["Switch", "逆先 夏目:夏目,青葉 つむぎ:つむぎ,春川 宙:宙"],
  ["MaM", "三毛縞 斑:斑"],
  ["Special for Princess!", "エス:エス,カンナ:カンナ,ユメ:ユメ,ライカ:ライカ"],
  ["サンダーボルト", "ナイス・アルネブ・サンダー:ナイス"],
  ["先生ほか", "佐賀美 陣:陣,椚 章臣:章臣"],
];

/* ユニットの並び（公式サイト順） */
const UNITS = [
  "fine",
  "Trickstar",
  "流星隊",
  "ALKALOID",
  "Eden",
  "Valkyrie",
  "2wink",
  "Crazy:B",
  "UNDEAD",
  "Ra*bits",
  "紅月",
  "MELLOW DEAR US",
  "Knights",
  "Switch",
  "MaM",
  "Double Face",
  "Special for Princess!",
];

/* 公演：[id, カテゴリ, 公演名, "YYYY-MM", 中止フラグ] */
const LIVE_RAW = [
  ["sl1", "スタライ", '1st Tour "Morning Star!"', "2017-10"],
  ["sl2", "スタライ", '2nd Tour "Bright Star!"', "2018-07"],
  ["sl3", "スタライ", '3rd Tour "Double Star!"', "2019-03"],
  ["sl4", "スタライ", '4th Tour "Prism Star!"', "2019-11"],
  ["sl5", "スタライ", '5th Tour "Stargazer"', "2020-12"],
  ["slb", "スタライ", "特別公演 -BRAND NEW STARS!!-", "2021-09"],
  ["sl6", "スタライ", '6th Tour "Synchronic Spheres"', "2022-05"],
  ["sl7", "スタライ", '7th Tour "Allied Worlds"', "2022-11"],
  ["sl8", "スタライ", '8th Tour "Praesepe #Cancer"', "2024-04"],
  ["sl9", "スタライ", '9th Tour "Trapezium #Orion"', "2024-11"],
  ["sl10", "スタライ", "Tour 10th 𝄪ALL STARS!!", "2026-03"],
  ["st1", "あんステ", "On Stage（初演）", "2016-06"],
  ["st2", "あんステ", "On Stage ～Take your marks!～", "2017-01"],
  ["st3", "あんステ", "エクストラ・ステージ ～Judge of Knights～", "2017-09"],
  ["st4", "あんステ", "On Stage ～To the shining future～", "2018-01"],
  ["stf", "あんステ", "あんステフェスティバル", "2018-09"],
  ["st5", "あんステ", "エクストラ・ステージ ～Memory of Marionette～", "2018-12"],
  ["st6", "あんステ", "エクストラ・ステージ ～Destruction × Road～", "2019-08"],
  ["st7", "あんステ", "エクストラ・ステージ ～Night of Blossoming Stars～", "2019-12"],
  ["st8", "あんステ", "エクストラ・ステージ ～Meteor Lights～", "2021-04"],
  ["dr1", "ドラマティカ", "劇団『ドラマティカ』ACT1／西遊記悠久奇譚", "2021-10"],
  ["ts1", "あんステ", "THE STAGE -Track to Miracle-", "2022-02"],
  ["dr2", "ドラマティカ", "劇団『ドラマティカ』ACT2／Phantom and Invisible Resonance", "2022-06"],
  ["ts2", "あんステ", "THE STAGE -Witness of Miracle-", "2022-10"],
  ["ts3", "あんステ", "THE STAGE -Party Live-", "2023-03"],
  ["dr3", "ドラマティカ", "劇団『ドラマティカ』ACT3／カラ降るワンダフル！", "2023-10"],
  ["dr4", "ドラマティカ", "劇団『ドラマティカ』ACT4／魔女とお菓子の家", "2024-08"],
  ["ts4", "あんステ", "THE STAGE -Desperate Checkmate-", "2025-05"],
  ["ts5", "あんステ", "THE STAGE -Blessing Moment-", "2025-10"],
  ["ts6", "あんステ", "THE STAGE -Our First Fight-", "2026-01"],
  ["drs", "ドラマティカ", "劇団『ドラマティカ』SPECIAL ACT", "2026-03"],
  ["tsk", "あんステ", "THE STAGE -Requiem from Knights-", "2026-06"],
  ["ts7", "あんステ", "THE STAGE -10th Anniversary LIVE-", "2026-08"],
  ["ts8", "あんステ", "THE STAGE -DEBUT SHOWCASE-", "2026-12"],
  ["ss1", "スタステ", "Starry Stage 1st ～in 幕張メッセ～", "2018-04"],
  ["ss2", "スタステ", "Starry Stage 2nd ～in 日本武道館～", "2019-01"],
  ["ss4", "スタステ", "Starry Stage 4th -Star's Parade-", "2021-07"],
  ["sy1", "スタフォニ", "Starry Symphony -the first light-", "2023-09"],
  ["sy2", "スタフォニ", "Starry Symphony -the dead of night-", "2024-02"],
  ["sy3", "スタフォニ", "Starry Symphony -the midnight sun-", "2024-06"],
  ["sy4", "スタフォニ", "Starry Symphony -Superbloom-", "2025-11"],
  ["kf1", "展示会", "1周年記念 Welcome to Festa!", "2016-07"],
  ["kf2", "感謝祭", "2nd Anniversary 感謝祭", "2017-04"],
  ["kf3", "感謝祭", "3rd Anniversary 感謝祭", "2018-05"],
  ["kf4", "感謝祭", "4th Anniversary ファン感謝祭", "2019-04"],
  ["ex5", "展示会", "5周年展示会 - ring for SMILE -", "2020-12"],
  ["ex10", "展示会", "10周年展示会 Bright me up!!", "2026-03"],
  ["ev7", "声優・ほか", "Special for Princess! デビューライブ -Stream to You-", "2025-05"],
  ["ev8", "声優・ほか", "MELLOW DEAR US 1st JAPAN Tour Final「NICE to meet YOU !!」", "2026-07"],
  ["ev6", "声優・ほか", "Knights単独イベントミニライブ", "2017-08"],
  ["ev5", "声優・ほか", "ALKALOID & Crazy:B リリースライブ ～Kiss of Party～", "2020-10"],
  ["ev1", "声優・ほか", "大発表会 ～BRAND NEW STARS!!～", "2020-01"],
  ["ev3", "声優・ほか", "TVアニメ Fan Meeting Tour 振替公演（大阪）", "2021-09"],
  ["ev3k", "声優・ほか", "TVアニメ Fan Meeting Tour 振替公演（神奈川）", "2021-10"],
  ["ev3f", "声優・ほか", "TVアニメ Fan Meeting Tour 振替公演（福岡）", "2021-11"],
];

/* 公演カテゴリの並び */
const CATS = ["スタライ", "あんステ", "ドラマティカ", "スタステ", "スタフォニ", "感謝祭", "声優・ほか", "展示会"];

/* アプリイベント：開始日|イベント名|☆5アイドル（空白区切り）|ユニット（カンマ区切り） */
const EVRAW = `2020-03-31|新星団★輝きのBIGBANG！|スバル|
2020-04-15|SHUFFLE×恋の√はAtoZ|薫|
2020-04-30|交差する／モーターショウ|鉄虎 一彩|
2020-05-15|春雷＊謳歌のテンペスト|渉|
2020-05-31|軋轢◆内なるコンクエスト|日和|
2020-06-15|召しませ／ナイトクラブ|ゆうた 燐音|
2020-06-30|再開＊成長見せてハイタッチ！|なずな|
2020-07-15|温故知新／継承の御前試合|敬人 零|
2020-07-31|新参！目覚めの暗夜行路|斑|
2020-08-15|踏み出す行き先／ネクストドア|つむぎ レオ|
2020-08-31|降臨！紡ぎ始めるネヴァーランド|宗|
2020-09-15|陽炎◆夏の名残とホットリミット|ニキ|
2020-09-30|銀幕死闘の／桃源郷偶像拳|真 弓弦|
2020-10-15|羨望♦小さな翼のフェザータッチ|藍良|
2020-10-31|Howl！魂を燃やす不夜城|晃牙|
2020-11-15|バラエティとタッグ／ボギータイム！|茨 創|
2020-11-30|SHUFFLE×夜の帳とバトラー|泉|
2020-12-15|SHUFFLE×白雪たちのMerryXmas|桃李|
2020-12-31|変身！星々を繋ぐコメットショウ|千秋|
2021-01-15|Beyond！共鳴するツインピークス|ひなた|
2021-01-31|秘宝紐解く／骨董綺譚|みか こはく|
2021-02-15|一戦！矜持示す天下布武|紅郎|
2021-02-28|白昼夢＊微睡みのユーサネイジア|凛月|
2021-03-15|投影★心を映す幻灯機|宙|
2021-03-31|ショコラ♥甘風そよぐプリマヴェーラ|英智|
2021-04-15|『SS』編／1st Stageサテライト|北斗 巽|
2021-04-30|Wander！ブラックバニー in UNDERLAND|光|
2021-05-15|攻略！迷宮結ぶアリアドネの糸|HiMERU|
2021-05-31|『SS』編／2nd Stageサブマリン|奏汰 颯馬|
2021-06-15|SHUFFLE×Ringが誘う鐘の音|翠|
2021-06-30|『SS』編／3rd Stageシークレットサービス|凪砂 斑|
2021-07-15|芳香＊忍ばせたフレグランス|嵐|
2021-07-31|『SS』編／4th Stageシンセカイ|宗 夏目|
2021-08-15|『SS』編／5th Stageサンドストーム|ひなた 薫|
2021-08-31|SHUFFLE×月光ミラーボール|日和|
2021-09-15|『SS』編／6th Stageサンクチュアリ|渉 友也|
2021-09-30|羽撃き◆雲散らすソリッドステージ|ジュン|
2021-10-15|『SS』編／7th Stageサドンデス|こはく 司|
2021-10-31|悠久の鬼◆スカーレットハロウィン|敬人|
2021-11-15|深層＊裏腹に潜んだBeast|アドニス|
2021-11-30|ピンチ！？ズバッと両断！忍者団|忍|
2021-12-15|SHUFFLE×静寂の黒雪|凛月|
2021-12-31|『SS』編／Final Stage『SS』|英智 桃李 凪砂 日和|
2022-01-15|Focus＊ファインダー越しの四季|真緒|
2022-01-31|航海◆心を渡る幻影飛行船|マヨイ|
2022-02-15|ショコラ♥ハートで彩るLove Letter|ゆうた|
2022-02-28|Shine▲多面体のトライライツ|つむぎ|
2022-03-15|萌芽＊うつろいゆくエルミタージュ|みか|
2022-03-31|咲き初め＊つかの間の春宵一刻|こはく|
2022-04-15|SHUFFLE×Easter to you☆|渉|
2022-04-30|追憶＊遊色が奏でるオブリガート|巽 HiMERU|
2022-05-15|Attack！孤軍奮闘のVS GAME|真|
2022-05-31|祝辞＊爪弾くブライドライト|薫|
2022-06-15|光明◆大空を仰ぐ三光鳥|颯馬|
2022-06-30|分断夢ノ咲／希望を架ける七夕祭|アドニス 嵐|
2022-07-15|船旅！海と出会うクルーズ|夏目|
2022-07-31|夏風！異国で煌めくサンシャイン|レオ|
2022-08-15|激闘夢ノ咲／存在示す体育祭！|藍良 友也|
2022-08-31|SHUFFLE×烈火の舞闘祭|紅郎|
2022-09-15|Fantasy♠トランプ in UNDERLAND|一彩|
2022-09-30|放浪夢ノ咲／大陸へ修学旅行！|翠 光|
2022-10-15|朧な影＊ゴースティックハロウィン|弓弦|
2022-10-31|悪戯心◆スパイダーハロウィン|こはく|
2022-11-15|SHUFFLE×憩う一杯とカフェテリア|つむぎ|
2022-11-30|誓願夢ノ咲／最後の七不思議とスタフェス|忍 マヨイ|
2022-12-15|SHUFFLE×未知の聖夜とナイトヘッド！|燐音|
2022-12-31|Vision＊新たな景色を描くNEW COLOR|斑|
2023-01-15|社会人☆門出を出発新GO！|創|
2023-01-31|彩星！全てを包むthe Universe|鉄虎|
2023-02-15|ショコラ◆格別な一粒Rouge&Ruby|茨|
2023-02-28|独創◆先行くマキナの回廊|みか|
2023-03-15|波乱の夢の先／君と立つグラデュエーション|北斗 スバル|
2023-03-31|謝儀！寄せては返すBig Ocean|ひなた|
2023-04-15|Origin★星空を歌うAltered|零 英智|
2023-04-30|ひと雫＊特別を選んだMad Party in UNDERLAND|泉|
2023-05-15|花婿修行？／ウェディングマーチ！|千秋 ジュン|
2023-05-31|スゴロク旅！BGMはナンバーエイト|燐音|
2023-06-15|無限大★僕らの可能性パラレルワールド|友也|
2023-06-30|ぎゅっと☆好きを詰めたトロピカルパラダイス|翠|
2023-07-15|料理対決／漂流？アイランド|ニキ なずな|
2023-07-31|ガーディアンズ◆アイとラストミッション|斑|
2023-08-15|蒼海＊輝く真実のアトランティス|桃李|
2023-08-31|Remplacer＊語る人形とレゾンデートル|宗|
2023-09-15|謎・解／エスケープマンション|晃牙 司|
2023-09-30|表裏◆LiesアンドTruthの2×2|ゆうた|
2023-10-15|明ける夜＊ホリスティックハロウィン|巽|
2023-10-31|シンケン勝負／チャンバラナイト|真緒 凛月|
2023-11-15|分かれ道＊憧れた姿とフラッシュバック|零|
2023-11-30|昇華＊天地鳴動の晴レ舞台|敬人|
2023-12-15|贈り物★子供たちのためのXday！|北斗|
2023-12-31|探り合いの出目／双六盤上戦|茨 夏目|
2024-01-15|Reverb★水平線を渡るステラマリス|奏汰|
2024-01-31|ショコラ△瞳の中のキャンディーハウス|宙|
2024-02-15|応えたい想い／つぶらな梅花雪花|マヨイ 創|
2024-02-29|楽園へ＊無垢なる望みのアブソリュート|凪砂|
2024-03-15|戴く冠◆決意のギャンビット|司|
2024-03-31|双頭×流儀／ドラゴンズヘッド|鉄虎 紅郎|
2024-04-15|Answer★星と惹かれ合うマトリックス|一彩 燐音|
2024-04-30|SHUFFLE×囁くイービルTELEPHONE|夏目|
2024-05-15|オーディション VS PRINCESS -First piece-|真緒 レオ|
2024-05-31|ロマンス★歌に乗せるSWING NIGHT|アドニス|
2024-06-15|ココロネ＊ふたりを繋ぐ天音色|ひなた|
2024-06-30|オーディション VS GOURMET -Second piece-|千秋 光|
2024-07-15|夏香る！黄色いサマースパークル|藍良|
2024-07-31|SHUFFLE×永久の迷い子バラッド|弓弦|
2024-08-15|オーディション VS AUDIENCE -Third piece-|渉 泉|
2024-08-31|夜遊び★ウタカタらう瞬祭礼|HiMERU|
2024-09-15|激走◆チェイス・チェシャ in WILDLAND|鉄虎|
2024-09-30|オーディション VS GLADIATOR -Fourth piece-|ジュン 宙|
2024-10-15|forgotten＊読みかけのフェアリーテイル|英智|
2024-10-31|遠吠えの森★ルーピンハロウィン|斑|
2024-11-15|Build！理想を詰め込んだFREEDOM！|真|
2024-11-30|溶けた心＊思い出のスノーホワイト|ユメ|
2024-12-15|OVER★飛び越せHRCN!|なずな|
2024-12-31|浮雲＊照らす翔装の華月伝|敬人|
2025-01-15|進化の時！宇宙かける星の鳴動|みか|
2025-01-31|試恋◆ステップで踊るラブコレクター|嵐|
2025-02-15|カラフル★世界で輝く星たち|千秋|
2025-02-28|叶えて＊二度目に込めたWish|つむぎ|
2025-03-15|SHUFFLE×堕天使の晩餐会|忍|
2025-03-31|Slither◆ウロボロスと地底の住処|茨|
2025-04-15|【メガストリーム】編／PREQUEL：メタモルフォーゼ|桃李 零|
2025-04-30|感謝祭★君と出会ったHAPPY ANNIVERSARY|北斗|Trickstar
2025-05-15|【メガストリーム】編／STREAM1：Sailing Ceremony|スバル エス|
2025-05-31|感謝祭＊縁を紡ぐWorld Switching|夏目|Switch
2025-06-15|感謝祭！最高を交わすペアリング|ニキ|Crazy:B
2025-06-30|感謝祭★見つめてうぃんくウィンク|ゆうた|2wink
2025-07-15|感謝祭！幻に眠るVelvet Ship|薫|UNDEAD
2025-07-31|SHUFFLE×ナツコイユレテ|奏汰|
2025-08-15|【メガストリーム】編／STREAM2：Athletic Atmos|宗 凛月|
2025-08-31|感謝祭！届けたいRaRaRa＊Station|友也|Ra*bits
2025-09-15|感謝祭♥マジカルユニはハートちゃんに会って|カンナ|Special for Princess!
2025-09-30|感謝祭◇バタリオン・バタフライin WILDLAND|颯馬|
2025-10-15|【メガストリーム】編／STREAM3：Inferno Influence|茨 ライカ|
2025-10-31|感謝祭＊愛を語らうヴェリテ|日和|
2025-11-15|SHUFFLE×クマクマレスQ！|なずな|
2025-11-30|感謝祭☆胸に灯すOVERFLOW！|千秋|
2025-12-15|感謝祭◇針先が紡ぐRewinds|宗|
2025-12-31|【メガストリーム】編／STREAM4：Dynamic Diamond|真 晃牙|
2026-01-15|感謝祭♪奏であいたい空のMusica|弓弦|
2026-01-31|感謝祭＊書き記すコトノハ|マヨイ|
2026-02-15|【メガストリーム】編／STREAM LAST：Mainstream Megasphere|北斗 燐音|MELLOW DEAR US
2026-02-28|感謝祭☆巡り巡るOrbit|斑|
2026-03-15|Chewing◆噛み跡残すBUBBLE GUM DANCE|ジュイス|
2026-03-31|感謝祭◆仮面が覆うMASQUERADE NIGHT|司|
2026-04-15|【メガストリーム】編／STREAM EX：ONLY YOUR STARS|スバル 一彩|
2026-04-30|ワールドツアー編／AREA01 紅月 VS Crazy:B|維吹|紅月,Crazy:B
2026-05-15|陶酔◆ルアー×ルーラー in WILDLAND|渉|
2026-05-31|ワールドツアー編／AREA02 Knights VS Trickstar|レオ|Knights,Trickstar
2026-06-15|試練！己のためのGolden Dream|ジュン|
2026-06-30|ワールドツアー編／AREA03 Special for Princess! VS Ra*bits|創|Special for Princess!,Ra*bits
2026-07-15|渦旋★飛び込むワールプール|ひなた|
2026-07-31|ワールドツアー編／AREA04 MELLOW DEAR US VS Valkyrie|みか|MELLOW DEAR US,Valkyrie
2026-08-15|Coolside▼飾らない閃光ネイキッド|忍|
2026-08-31|ワールドツアー編／AREA05 ALKALOID VS Switch|つむぎ|ALKALOID,Switch
2026-09-15|鎮魂◆筆跡、追いかけ、ランブリング|晃牙|
2026-09-30|ワールドツアー編／AREA06 MaM VS fine|斑|MaM,fine
2026-10-15|悪夢★暗闇とらいむLIEト|ライカ|
2026-10-31|ワールドツアー編／AREA07 2wink VS 流星隊|翠|2wink,流星隊
2026-11-15|奥義修得☆それゆけ、HAOHAOらび！|光|
2026-11-30|ワールドツアー編／AREA08 Eden VS UNDEAD|凪砂|Eden,UNDEAD
2026-12-15|漢物語＊飾り立てて、咲残華！|紅郎|
2026-12-31|ワールドツアー編／FINAL ROUND Knights VS MELLOW DEAR US|ジュイス 嵐|Knights,MELLOW DEAR US`;

/* 楽曲：ユニット>曲名|曲名|... */
const SGRAW = `Trickstar>CHERRY HAPPY STREAM|Welcome to the Trickstar Night☆|Infinite Star|1st SING-ALONG☆|ONLY YOUR STARS！（Trickstar Ver.）|HEART→BEATER!!!!|BIGBANG REFLECTION!!|BREAKTHROUGH!|虹色のSeasons|Daydream×Reality|Rebellion Star|Finder Girl|Romantic Xday!|Unstoppable Love!|幸せの歌|ワチャガナドゥ？|ONLY YOUR STARS!|CELEBRATE!!
fine>Miracle Dream Traveler|RAINBOW CIRCUS|恋はプリマヴェーラ！|Holy Angel's Carol|羽ばたきのフォルティシモ|Neo Sanctuary|始まりのファンタジア|The Tempest Night|Angelic Grace|Never-ending Stage!!!!|Musica Vita! -ムジカ・ヴィータ-|終わらないシンフォニア|Feathers of Ark|Dreaming Ocean|Ghostic Treat House|Fairy Tale Library|RED GARDEN
流星隊>流星花火|GROWING STARRY DAYS|アンリミテッド☆パワー!!!!!|SUPER NOVA REVOLU5TAR|彗星HALATION|WILDLAND SURVIVOR|夢ノ咲流星隊歌|天下無敵☆メテオレンジャー！|OVERFLOW LIGHT UP!!!!!|メテオ・スクランブル☆流星隊!|熱血☆流星忍法帖|Colors Arise|Heart Heat Beat|RELAX PARADISE|NEW DAYBREAK|僕らのステラ|BREAK THE NORM
ALKALOID>Living on the edge|Kiss of Life|翼モラトリアム|You're Speculation|コトノハカンタービレ|Distorted Heart|Black Out See Saw|Hysteric Humanoid|Believe 4 leaves|UNDYING HOLY LOVE|SunnyTrip Summer|Across the universe|VERMILION
Eden>Dance in the Apocalypse|楽園追放 -Faith Conquest-|Awakening Myth|THE GENESIS|EXCEED|Psyche's Butterfly|Absolute Perfection|大いなる愛の前に全ては巡り来る|Deep Eclipse|円環のRefraction|KEEP OUT|EMBRACE
Adam（Eden）>The Beast of the End|Ruler's Truth|Melting Rouge Soul
Eve（Eden）>Sunlit Smile!|Trap For You|Ruby Love
Valkyrie>魅惑劇|Mémoire Antique|Eternal Weaving|Last Lament|今宵月の館にて|礼賛歌|凱旋歌|Acanthe|祝福のLibrary|麗しのナイチンゲール|Le temps des fleurs|星の鳴動響きし時に|幸福論|迷宮電子回廊
2wink>歓迎☆トゥ・ウィンク雑技団|来来☆2winkイリュージョン|Play "Tag"|Twin Wedding Vows|POLYPHONIC WORLD|トゥウィンクル空中戦|2winkle Star Beat☆|Fighting Dreamer|Mischievous Party Time!!|シュガー・スパイス方程式|Love×me⇄monsteR|Swee2wink Love Letter|ハートプリズム・シンメトリー|TRICK with TREAT!! with UNDEAD|Turbulent Storm|SPLASHING WHIRLPOOL!!
Crazy:B>RISKY VENUS|Be The Party Bee!|PARANOIA STREET|Helter-Spider|Foolish Alien|Noisy：Beep|Honeycomb Summer|UTAKATA DANCE FLOOR|Crazy Roulette|Crazy Anthem|ハニートラップ・マリアージュ|NA NA NA SUMMER NIGHT BeeAT|指先のアリアドネ
UNDEAD>IMMORAL WORLD|Nightless World|Darkness 4|FORBIDDEN RAIN|DESTRUCTION ROAD|Wanderlust Sailing|Savage Love Affair|SWINGIN' PARONIRIA|Gate of the Abyss|Valentine Eve's Nightmare|Melody in the Dark|ハニーミルクはお好みで|罪の底|Resurrection of Soul|Sustain Memories|RAMBLING MOON
Ra*bits>Dream Collection|野うさぎマーチ♪|メルティ♡キッチン|Love Ra*bits Party!!|Joyful×Box*|Milky Starry Charm|メイド・イン・トキメキ♪|ハレノヒSugar Wave|うさぎの森の音楽会|JUMPIN' LUCK BEAT|RaRaRa＊Station!|ヒカリスペクトル|FALLIN' LOVE=IT'S WONDERLAND|Love it Love it|パラレルメイズ|HAO♡RABI
紅月>紅月いろは唄|夜空、然りとて鵲は|剣戟の舞|祭夜絵巻|百花繚乱、紅月夜|薄紅色の約束|LOUDEST BUGS|月下無双、紅の舞|斬 ―決意ノ刃―|夏鳥の詩 ―サマーバード―|金色千夜夢舞台|絲|月光奇譚|百花繚乱、紅月夜（2025 ver.）|炎纏焰踊千変万火|白銀の誓願
MELLOW DEAR US>BUBBLE GUM DANCE|Dear World|Mellow Addiction|Spin
Knights>Silent Oath|Grateful allegiance|Mystic Fragrance|Knights the Phantom Thief|Article of Faith|Fight for Judge|Voice of Sword|Secret Masquerade|Luminous Crown|Heart Collector|Or the Beautiful Golden Drop|Wonderful Happiness|Promise Swords|Castle of my Heart|Coruscate Breeze|Little Romance|Gratitude Resonance
Switch>オモイノカケラ|Knockin' Fantasy|Galaxy Destiny|Temptation Magic|エメラルドプラネット|I "Witch" You A Happy Halloween!|イースター・カーニバル|Magic for your "Switch"|Romancing Cruise|Chocola-Tic After School|Brilliant Smile|A little bit UP!!|Wish upon a MUSIC!!|Switching Journey|Seven Days "Prismagic"
MaM>Blooming World|君印 Be Ambitious!!|Festive!|愉快痛快 That's alright!|ハロウィン・ランデブー|ハンズクラフト|Light on the Orbit|HELLO, NEW YEAR!|ラスト・ページ
Double Face>Stippling|=EYE=|No name yet|Bye-Bye Buddy|ネビュラ|Secret of Metropolis
Special for Princess!>ベリイ・ベリイ・スイート・ホワイト♡|メランコリーを駆け抜けろ♥|Be My Princess♡|しょーがいゼッタイそーあい宣言♥|スキスキハンター♡|Nightmare Syndrome♡|きみはおんりぃ、わんっ♡|聖夜のギフトは欲張りに♥|ハピ・ム・CHU♡
全員曲>Walk with your smile|BRAND NEW STARS!!|BRIGHTEST STARS!!|Surprising Thanks!!|ONLY YOUR STARS!（10th Anniversary Mix）|FUSIONIC STARS!!|CALL YOUR NAME!!|One with One|LIMIT BREAK DREAMERS`;

/* 楽曲（シャッフル・コラボほか）：曲名>歌唱|... */
const SGX = `Midnight Butlers>XXVeil|LOCK YOUR GAZE>MODE／D|Sweet Sweet White Song>Branco|朧>みか・創・凛月・つむぎ|Genuine Revelation>旧fine|聖少年遊戯>旧Valkyrie|ムーンライトディスコ>月都スペクタクル|ハム太郎とっとこうた>Ra*bits × 流星隊|LEMON SQUASH CHEERS!>Crazy:B × 2wink|ハナニナレ！>Jin & Akiomi|Rainbow Stairway>Jin & Akiomi|プロローグのそのあとへ>Dream Diary|Crush of Judgment>ナイトキラーズ|Have you been naughty or nice？>Flambé|セイクリッド ルイン>鉄虎・敬人・斑・カンナ|フュージョン>DI:Verse|Deep into you>Neptu|辻風に吹かれて>MaM with team 牛若丸|Eccentric Party Night!!>五奇人|両片思いの交差点で、君にまた逢いたくて>Love∞Scramble|B100d Hunter>真・マヨイ・茨・燐音|Graceful Punishment>Cascade of…|パラダイム・リバーシ！>Puffy☆Bunny|（RE）PLAY>Eden × Trickstar|デートプランA to Z>√AtoZ|僕のウィーク・ポイント>SPRINT・ING!|Death Game Holic>デッドマンズ|ROCK ROAR>デッドマンズ|エンドレスヴィーデ>フラタニティ|スターライトパレード>fine × Knights|夜に駆ける>ALKALOID × Double Face|セツナDrops>TearS|Ai☆$!!>GODASH|喪失寓意 -LOST BALLADE->M∀N∀|堕天使たちの晩餐会>Ha/Lo|キセキ>Trickstar × Eden|PERFECTLY-IMPERFECT>UNDEAD × 紅月|ペルソナアビス>海底クイーンラビリンス|ポケットに宇宙>Ra*bits × Double Face|クマクマレスＱ>レスQベアズ|催花雨の片道切符>Lancetta|Stars' Ensemble!>夢ノ咲ドリームスターズ|Aisle, be with you>Ring.A.Bell|それは残像の消失点>null|青春Emergency>流星隊 × Knights|Fight Is Only Fate>下天衆|U.S.A.>Crazy:B × UNDEAD|瞬きSign☆>PIKAPIKA|勇侠青春謳>Valkyrie × 紅月|Ringing evil phone>EVIL NUM+|あんさんぶるトレーニング>STAR TRAINER|Twilight Pentagram>オルタード|Crossing×Heart>Trickstar × fine|君恋志願>瑠璃茉莉|らびゅ&ピース伝説>PM6:∞|SAKE OF LOVE>ALKALOID × Crazy:B|Noir Neige>La Mort|Artistic Partisan>ALKALOID × Valkyrie|Dawning Angels>fine-O|Life is so Dramatic!!>SCREEN10|Tell Your World>Switch × 2wink with 初音ミク＆鏡音リン・レン|フラジール>ALKALOID with 東雲彰人＆青柳冬弥|KING>Crazy:B with 天馬司＆神代類|CIVIL WAR>紅月 VS Crazy:B|Unbalanced Triangle>Knights VS Trickstar|The・プリティカルパレード♪>Special for Princess! VS Ra*bits|Stranger's Sun>MELLOW DEAR US VS Valkyrie|E.V.O.L.U.T.I.O.N.>ALKALOID VS Switch|狂怪ノ怨黙-キョウカイノエンモク->MaM VS fine|GET THE WIN>2wink VS 流星隊|Ludus Purgatorii>Eden VS UNDEAD|Majestic Magic>Switch × Eden|FIST OF SOUL>舞闘会|Heart aid Cafeteria>BLEND+|It's (k)not lov?>B・O・W|BUKUBU NEW STARS!!>バンド『BkuB』|あんさんぶる体操!!>Jin & Akiomi|天翔KAGETSU>紅月（with 滝維吹）|We'll be "Knights">Knights（レオ・泉）with 凛月・嵐|RevolTrad～維新伝心～>MaM with 紅月`;

/* MV：曲名>歌唱 */
const MVRAW = `BRAND NEW STARS!!>ESオールスターズ
Walk with your smile>ESオールスターズ
FUSIONIC STARS!!>ESオールスターズ
Surprising Thanks!!>ESオールスターズ
One with One>ESオールスターズ
LIMIT BREAK DREAMERS>ESオールスターズ
BRIGHTEST STARS!!>ESオールスターズ
CALL YOUR NAME!!>ESオールスターズ
ONLY YOUR STARS!（10th Anniversary Mix）>ESオールスターズ
Stars' Ensemble!>夢ノ咲ドリームスターズ
Rebellion Star>Trickstar
CHERRY HAPPY STREAM>Trickstar
HEART→BEATER!!!!>Trickstar
虹色のSeasons>Trickstar
BREAKTHROUGH!>Trickstar
Welcome to the Trickstar Night☆>Trickstar
Infinite Star>Trickstar
ONLY YOUR STARS!>Trickstar
1st SING-ALONG☆>Trickstar
BIGBANG REFLECTION!!>Trickstar
Finder Girl>Trickstar
Unstoppable Love!>Trickstar
Daydream×Reality>Trickstar
幸せの歌>Trickstar
Romantic Xday!>Trickstar
ワチャガナドゥ？>Trickstar
CELEBRATE!!>Trickstar
終わらないシンフォニア>fine
RAINBOW CIRCUS>fine
羽ばたきのフォルティシモ>fine
Neo Sanctuary>fine
Miracle Dream Traveler>fine
Holy Angel's Carol>fine
始まりのファンタジア>fine
The Tempest Night>fine
恋はプリマヴェーラ！>fine
Never-ending Stage!!!!>fine
Feathers of Ark>fine
Ghostic Treat House>fine
Dreaming Ocean>fine
Angelic Grace>fine
Fairy Tale Library>fine
Musica Vita! -ムジカ・ヴィータ->fine
RED GARDEN>fine
夢ノ咲流星隊歌>流星隊
天下無敵☆メテオレンジャー！>流星隊
流星花火>流星隊
SUPER NOVA REVOLU5TAR>流星隊
GROWING STARRY DAYS>流星隊
アンリミテッド☆パワー!!!!!>流星隊
メテオ・スクランブル☆流星隊!>流星隊
彗星HALATION>流星隊
熱血☆流星忍法帖>流星隊
Heart Heat Beat>流星隊
Colors Arise>流星隊
RELAX PARADISE>流星隊
NEW DAYBREAK>流星隊
僕らのステラ>流星隊
WILDLAND SURVIVOR>流星隊
OVERFLOW LIGHT UP!!!!!>流星隊
BREAK THE NORM>流星隊
Kiss of Life>ALKALOID
翼モラトリアム>ALKALOID
You're Speculation>ALKALOID
Living on the edge>ALKALOID
Distorted Heart>ALKALOID
Believe 4 leaves>ALKALOID
Hysteric Humanoid>ALKALOID
VERMILION>ALKALOID
Black Out See Saw>ALKALOID
UNDYING HOLY LOVE>ALKALOID
Across the universe>ALKALOID
SunnyTrip Summer>ALKALOID
コトノハカンタービレ>ALKALOID
THE GENESIS>Eden
Dance in the Apocalypse>Eden
Awakening Myth>Eden
楽園追放 -Faith Conquest->Eden
EXCEED>Eden
Deep Eclipse>Eden
KEEP OUT>Eden
Absolute Perfection>Eden
円環のRefraction>Eden
大いなる愛の前に全ては巡り来る>Eden
EMBRACE>Eden
Psyche's Butterfly>Eden
Ruler's Truth>Adam（Eden）
The Beast of the End>Adam（Eden）
Melting Rouge Soul>Adam（Eden）
Trap For You>Eve（Eden）
Sunlit Smile!>Eve（Eden）
Ruby Love>Eve（Eden）
魅惑劇>Valkyrie
礼賛歌>Valkyrie
Last Lament>Valkyrie
Mémoire Antique>Valkyrie
今宵月の館にて>Valkyrie
凱旋歌>Valkyrie
Eternal Weaving>Valkyrie
Acanthe>Valkyrie
麗しのナイチンゲール>Valkyrie
迷宮電子回廊>Valkyrie
祝福のLibrary>Valkyrie
Le temps des fleurs>Valkyrie
星の鳴動響きし時に>Valkyrie
幸福論>Valkyrie
シュガー・スパイス方程式>2wink
歓迎☆トゥ・ウィンク雑技団>2wink
ハートプリズム・シンメトリー>2wink
2winkle Star Beat☆>2wink
TRICK with TREAT!! with UNDEAD>2wink
Play "Tag">2wink
Mischievous Party Time!!>2wink
Fighting Dreamer>2wink
Swee2wink Love Letter>2wink
POLYPHONIC WORLD>2wink
Turbulent Storm>2wink
トゥウィンクル空中戦>2wink
Love×me⇄monsteR>2wink
Twin Wedding Vows>2wink
来来☆2winkイリュージョン>2wink
SPLASHING WHIRLPOOL!!>2wink
Crazy Roulette>Crazy:B
Be The Party Bee!>Crazy:B
RISKY VENUS>Crazy:B
Honeycomb Summer>Crazy:B
PARANOIA STREET>Crazy:B
指先のアリアドネ>Crazy:B
Noisy：Beep>Crazy:B
Helter-Spider>Crazy:B
Crazy Anthem>Crazy:B
NA NA NA SUMMER NIGHT BeeAT>Crazy:B
Foolish Alien>Crazy:B
UTAKATA DANCE FLOOR>Crazy:B
ハニートラップ・マリアージュ>Crazy:B
Melody in the Dark>UNDEAD
ハニーミルクはお好みで>UNDEAD
DESTRUCTION ROAD>UNDEAD
Darkness 4>UNDEAD
Gate of the Abyss>UNDEAD
Valentine Eve's Nightmare>UNDEAD
IMMORAL WORLD>UNDEAD
Nightless World>UNDEAD
FORBIDDEN RAIN>UNDEAD
Savage Love Affair>UNDEAD
Sustain Memories>UNDEAD
罪の底>UNDEAD
Resurrection of Soul>UNDEAD
SWINGIN' PARONIRIA>UNDEAD
Wanderlust Sailing>UNDEAD
RAMBLING MOON>UNDEAD
Joyful×Box*>Ra*bits
野うさぎマーチ♪>Ra*bits
Love Ra*bits Party!!>Ra*bits
Milky Starry Charm>Ra*bits
Dream Collection>Ra*bits
メルティ♡キッチン>Ra*bits
メイド・イン・トキメキ♪>Ra*bits
Love it Love it>Ra*bits
FALLIN' LOVE=IT'S WONDERLAND>Ra*bits
うさぎの森の音楽会>Ra*bits
ハレノヒSugar Wave>Ra*bits
パラレルメイズ>Ra*bits
ヒカリスペクトル>Ra*bits
JUMPIN' LUCK BEAT>Ra*bits
RaRaRa＊Station!>Ra*bits
HAO♡RABI>Ra*bits
百花繚乱、紅月夜>紅月
百花繚乱、紅月夜（2025 ver.）>紅月
斬 ―決意ノ刃―>紅月
剣戟の舞>紅月
祭夜絵巻>紅月
薄紅色の約束>紅月
月下無双、紅の舞>紅月
紅月いろは唄>紅月
月光奇譚>紅月
夜空、然りとて鵲は>紅月
夏鳥の詩 ―サマーバード―>紅月
絲>紅月
金色千夜夢舞台>紅月
天翔KAGETSU>紅月（with 滝維吹）
LOUDEST BUGS>紅月
炎纏焰踊千変万火>紅月
Dear World>MELLOW DEAR US
Mellow Addiction>MELLOW DEAR US
BUBBLE GUM DANCE>MELLOW DEAR US
Voice of Sword>Knights
Silent Oath>Knights
Fight for Judge>Knights
Article of Faith>Knights
Knights the Phantom Thief>Knights
Grateful allegiance>Knights
Promise Swords>Knights
Little Romance>Knights
Mystic Fragrance>Knights
Castle of my Heart>Knights
Coruscate Breeze>Knights
Or the Beautiful Golden Drop>Knights
Wonderful Happiness>Knights
We'll be "Knights">Knights（レオ・泉）with 凛月・嵐
Luminous Crown>Knights
Heart Collector>Knights
Secret Masquerade>Knights
Temptation Magic>Switch
Knockin' Fantasy>Switch
イースター・カーニバル>Switch
Galaxy Destiny>Switch
エメラルドプラネット>Switch
I "Witch" You A Happy Halloween!>Switch
Magic for your "Switch">Switch
オモイノカケラ>Switch
Brilliant Smile>Switch
A little bit UP!!>Switch
Romancing Cruise>Switch
Seven Days "Prismagic">Switch
Chocola-Tic After School>Switch
Wish upon a MUSIC!!>Switch
Switching Journey>Switch
Blooming World>MaM
Festive!>MaM
君印 Be Ambitious!!>MaM
愉快痛快 That's alright!>MaM
HELLO, NEW YEAR!>MaM
ハンズクラフト>MaM
ハロウィン・ランデブー>MaM
Light on the Orbit>MaM
ラスト・ページ>MaM
=EYE=>Double Face
Stippling>Double Face
Secret of Metropolis>Double Face
No name yet>Double Face
Bye-Bye Buddy>Double Face
ネビュラ>Double Face
しょーがいゼッタイそーあい宣言♥>Special for Princess!
スキスキハンター♡>Special for Princess!
ベリイ・ベリイ・スイート・ホワイト♡>Special for Princess!
Be My Princess♡>Special for Princess!
メランコリーを駆け抜けろ♥>Special for Princess!
Nightmare Syndrome♡>Special for Princess!
CIVIL WAR>紅月 VS Crazy:B
Unbalanced Triangle>Knights VS Trickstar
The・プリティカルパレード♪>Special for Princess! VS Ra*bits
Stranger's Sun>MELLOW DEAR US VS Valkyrie
E.V.O.L.U.T.I.O.N.>ALKALOID VS Switch
狂怪ノ怨黙-キョウカイノエンモク->MaM VS fine
GET THE WIN>2wink VS 流星隊
Ludus Purgatorii>Eden VS UNDEAD
キセキ>Trickstar × Eden
Majestic Magic>Switch × Eden
Artistic Partisan>ALKALOID × Valkyrie
Crossing×Heart>Trickstar × fine
PERFECTLY-IMPERFECT>UNDEAD × 紅月
青春Emergency>流星隊 × Knights
LEMON SQUASH CHEERS!>Crazy:B × 2wink
ポケットに宇宙>Ra*bits × Double Face
SAKE OF LOVE>ALKALOID × Crazy:B
Death Game Holic>デッドマンズ
ROCK ROAR>デッドマンズ
Crush of Judgment>ナイトキラーズ
Genuine Revelation>旧fine
聖少年遊戯>旧Valkyrie
辻風に吹かれて>MaM with team 牛若丸
Eccentric Party Night!!>五奇人
デートプランA to Z>√AtoZ
Midnight Butlers>XXVeil
Sweet Sweet White Song>Branco
エンドレスヴィーデ>フラタニティ
Aisle, be with you>Ring.A.Bell
ムーンライトディスコ>月都スペクタクル
Noir Neige>La Mort
Life is so Dramatic!!>SCREEN10
パラダイム・リバーシ！>Puffy☆Bunny
FIST OF SOUL>舞闘会
Heart aid Cafeteria>BLEND+
Have you been naughty or nice？>Flambé
あんさんぶるトレーニング>STAR TRAINER
Twilight Pentagram>オルタード
Dawning Angels>fine-O
両片思いの交差点で、君にまた逢いたくて>Love∞Scramble
Ringing evil phone>EVIL NUM+
喪失寓意 -LOST BALLADE->M∀N∀
瞬きSign☆>PIKAPIKA
セツナDrops>TearS
堕天使たちの晩餐会>Ha/Lo
LOCK YOUR GAZE>MODE／D
僕のウィーク・ポイント>SPRINT・ING!
Graceful Punishment>Cascade of…
Deep into you>Neptu
君恋志願>瑠璃茉莉
らびゅ&ピース伝説>PM6:∞
Ai☆$!!>GODASH
It's (k)not lov?>B・O・W
それは残像の消失点>null
クマクマレスＱ>レスQベアズ
催花雨の片道切符>Lancetta
Fight Is Only Fate>下天衆
プロローグのそのあとへ>Dream Diary
ペルソナアビス>海底クイーンラビリンス
BUKUBU NEW STARS!!>バンド『BkuB』
Rainbow Stairway>Jin & Akiomi
あんさんぶる体操!!>Jin & Akiomi
ハナニナレ！>Jin & Akiomi
SCAB>大神 晃牙
ESCAPE>伏見 弓弦
桜色のクレーム>桜河 こはく
ステップアップ進化論>仙石 忍
Smiling Flower's Season!>春川 宙
I believe "My Confidence">衣更 真緒
Far Away Song>乙狩 アドニス
ポラリスになりたい>葵 ゆうた
世界の片隅から君へ>風早 巽
STILL FLAME>朔間 零
旅するユリシス>深海 奏汰
Noble Breath>巴 日和
Poison Ribbon>ユメ
Spicy Smoothie>椎名 ニキ
ボクはキャンディポット>ライカ
エヴリシング・エヴリウェア！>天満 光
白銀の誓願>紅月`;

/* ストーリー（メイン・追憶）：タイトル|種別 */
const STRAW = `メインストーリー第一部（!）|メインストーリー
キセキシリーズ（輝石・軌跡・奇跡）|メインストーリー
Sagaシリーズ（!）|メインストーリー
メインストーリー「ES」編 第一部|メインストーリー
メインストーリー「ES」編 第二部『SS』編|メインストーリー
メインストーリー第1.5部「夢ノ咲七不思議編」|メインストーリー
メインストーリー第三部「オーディション編」|メインストーリー
メインストーリー【メガストリーム】編|メインストーリー
メインストーリー「ワールドツアー編」|メインストーリー
追憶＊マリオネットの糸の先|追憶
追憶＊春待ち桜と出会いの夜|追憶
追憶＊モノクロのチェックメイト|追憶
追憶＊それぞれのクロスロード|追憶
追憶＊集いし三人の魔法使い|追憶
追憶＊流星の篝火|追憶`;

/* ☆5カード：YYMMDD|カード名|アイドル */
const CARDRAW = `200315|天上のリーダー|天祥院 英智
200315|綺羅星のリーダー|氷鷹 北斗
200315|正義のリーダー|守沢 千秋
200315|手札のリーダー|天城 一彩
200315|楽園のリーダー|乱 凪砂
200315|芸術のリーダー|斎宮 宗
200315|双星のリーダー|葵 ひなた
200315|蜜蜂のリーダー|天城 燐音
200315|魔物のリーダー|朔間 零
200315|兎群のリーダー|真白 友也
200315|紅のリーダー|蓮巳 敬人
200315|忠誠のリーダー|朱桜 司
200315|魔術のリーダー|逆先 夏目
200315|祭のリーダー|三毛縞 斑
200325|暗闇の君|影片 みか
200330|猫と騎士|朔間 凛月
200331|新星の舞台|明星 スバル
200410|静謐の祈り|風早 巽
200414|前向きAtoZ|守沢 千秋
200415|戸惑うAtoZ|羽風 薫
200425|偽りの指揮官|七種 茨
200429|勤労ハニービー|桜河 こはく
200430|正義のモーターショウ|南雲 鉄虎
200430|前進のモーターショウ|天城 一彩
200510|閃光の狂奏狼|大神 晃牙
200514|在りし日の風来坊|鬼龍 紅郎
200515|賑やかな春の嵐|日々樹 渉
200525|朝靄の妖精|瀬名 泉
200530|迷子のグレーテル|紫之 創
200531|太陽の翳り|巴 日和
200610|憧れる姫王子|姫宮 桃李
200614|義勇の盗賊|春川 宙
200615|迷いと夜遊び|葵 ゆうた
200615|大人の夜遊び|天城 燐音
200625|ありふれた特別|衣更 真緒
200629|シマハイエナの狩り|漣 ジュン
200630|ラブ・ラビッツ|仁兎 なずな
200710|目標のオンリーワン|氷鷹 北斗
200714|妄想ドールハウス|高峯 翠
200715|挑戦の試合|蓮巳 敬人
200715|継承の試合|朔間 零
200725|最速で届ける光|天満 光
200730|臆病者のデッドエンド|礼瀬 マヨイ
200731|緑眼の仕置き人|三毛縞 斑
200810|胸の内に秘めて|HiMERU
200814|きょうとう『さまぁ』|深海 奏汰
200815|進む先、幸せの道|青葉 つむぎ
200815|歩んだ先、世界の未知|月永 レオ
200825|天地神明の誓い|神崎 颯馬
200830|荒野の夢|乱 凪砂
200831|永遠への芸術|斎宮 宗
200910|闇より出づる光|仙石 忍
200911|もっとキラキラ！|明星 スバル
200914|月見と思い出|乙狩 アドニス
200915|ホットな夏と記憶|椎名 ニキ
200925|最高の自分|鳴上 嵐
200929|ウソツキゲーム|逆先 夏目
200930|桃源郷の経験|遊木 真
200930|偶像の中の激情|伏見 弓弦
201010|王道ど真ん中|真白 友也
201014|大胆なスパイ|天祥院 英智
201015|触れられる距離で|白鳥 藍良
201025|王に至るため|朱桜 司
201030|甘くないスイーツ|葵 ひなた
201031|オオカミロック|大神 晃牙
201110|瞳に映る姿|日々樹 渉
201114|生存と気概|南雲 鉄虎
201115|我慢ヘンソクタイム|七種 茨
201115|天然フントウタイム|紫之 創
201125|妥協なき一着|斎宮 宗
201129|零時のニュイ|遊木 真
201130|六時のマタン|瀬名 泉
201210|はぐれものの価値|天城 燐音
201214|藍色の結晶|白鳥 藍良
201215|桃色の結晶|姫宮 桃李
201225|魔法の翼|青葉 つむぎ
201230|緑黒の門番|蓮巳 敬人
201231|流星と赤き決意|守沢 千秋
210110|浮かぶ色とりどり|月永 レオ
210114|赤炎の審判|伏見 弓弦
210115|双つの連なる頂|葵 ひなた
210125|未来の道案内|仁兎 なずな
210130|清純王子さま|天城 一彩
210131|成し遂げる綺譚|影片 みか
210131|連れ添う綺譚|桜河 こはく
210210|最高に輝く日々|巴 日和
210214|スイーツハンター|椎名 ニキ
210215|迷いながらの一歩|鬼龍 紅郎
210225|個性と可能性|葵 ゆうた
210227|コランダム.K|羽風 薫
210228|幸せな夢を見て|朔間 凛月
210310|万雷の宴会場|三毛縞 斑
210314|爛漫スプリング|明星 スバル
210315|幻の向こう側|春川 宙
210315|先輩とチャレンジ|天城 一彩
210325|混沌と愛の先導者|朔間 零
210330|絶体絶命の一撃|真白 友也
210331|春の息吹|天祥院 英智
210410|抗って歩む道|漣 ジュン
210414|変わらぬ子供心|仙石 忍
210415|サテライトの北極星|氷鷹 北斗
210415|サテライトの革命星|風早 巽
210425|故郷の風を纏う者|乙狩 アドニス
210429|木漏れ日煌めく生徒|鳴上 嵐
210430|白い世界のブラック|天満 光
210510|願い宿す先導者|逆先 夏目
210514|ルーキースケーター|朱桜 司
210515|結ぶアリアドネ|HiMERU
210525|部屋の隅の臆病な|礼瀬 マヨイ
210530|咲く花を描いて|青葉 つむぎ
210531|さぶまりんとかみさま|深海 奏汰
210531|サブマリンとお役目|神崎 颯馬
210610|発展途上の愛らしさ|白鳥 藍良
210614|想いのブーケ|衣更 真緒
210615|願いのブーケ|高峯 翠
210625|いくつもの自分|遊木 真
210629|蒼き神秘のスフィア|仁兎 なずな
210630|零の地とシークレット|乱 凪砂
210630|義理人情とシークレット|三毛縞 斑
210710|重ねて纏う自分|春川 宙
210714|常識ブレイカー|大神 晃牙
210715|清雅フレグランス|鳴上 嵐
210725|希望の光|守沢 千秋
210730|前線の番犬|七種 茨
210731|シンセカイの先|斎宮 宗
210731|シンセカイの神|逆先 夏目
210810|交差していく道|天城 一彩
210814|潮騒の波打つ心|瀬名 泉
210815|協力サンドストーム|葵 ひなた
210815|条件サンドストーム|羽風 薫
210825|琥珀色に咲く蕾|桜河 こはく
210830|月都ナイト|風早 巽
210831|月都メモリー|巴 日和
210910|誰かへ光る星|明星 スバル
210914|猛き武将|神崎 颯馬
210915|秘匿サンクチュアリ|日々樹 渉
210915|飛躍サンクチュアリ|真白 友也
210925|成長期の子虎|南雲 鉄虎
210929|実りの日を待ちて|葵 ゆうた
210930|雲の向こう側へ|漣 ジュン
211010|気楽でいられる自分|高峯 翠
211014|自分流の悟空|氷鷹 北斗
211015|因縁と相反のサドンデス|桜河 こはく
211015|立場と葛藤のサドンデス|朱桜 司
211030|満ちる太陽|天満 光
211031|鮮血の月|蓮巳 敬人
211110|つながるうみ|深海 奏汰
211114|繊細高校生刑事|影片 みか
211115|獣と外交官|乙狩 アドニス
211125|尽くす執務者|伏見 弓弦
211129|冬を照らす光|日々樹 渉
211130|忍法・現代ナイズ|仙石 忍
211214|断罪の死神|朔間 零
211215|悠久の死神|朔間 凛月
211225|胸に届ける調べ|椎名 ニキ
211230|自由の寅|月永 レオ
211231|朝の訪れを歌う紅|天祥院 英智
211231|暗雲に差し込む紅|姫宮 桃李
211231|夜明けを歌う白|乱 凪砂
211231|暗闇を照らす白|巴 日和
220110|混ぜて重ねる色彩|葵 ひなた
220114|静寂と白虎|天城 燐音
220115|振り返る四季|衣更 真緒
220125|最高のおもてなし|紫之 創
220130|練成のアストレア|斎宮 宗
220131|希望のファントムシップ|礼瀬 マヨイ
220210|青春が紡ぐ硬い糸|鬼龍 紅郎
220214|甘くない言葉|HiMERU
220215|本音のラブレター|葵 ゆうた
220225|期待に応える薫風|羽風 薫
220227|混成の色彩|三毛縞 斑
220228|クギヅケカラット|青葉 つむぎ
220310|染まらぬ心の花|蓮巳 敬人
220314|純白のブリム|姫宮 桃李
220315|閉ざされた標本箱|影片 みか
220315|タッグでチャレンジ|葵 ゆうた
220325|眠りから覚める者|朔間 凛月
220330|マインシティ|巴 日和
220331|桜色の宵|桜河 こはく
220410|燃ゆる望みの星|天祥院 英智
220414|サニーバニー|葵 ひなた
220415|ライブリーバニー|日々樹 渉
220425|時を越え知る者|乱 凪砂
220429|吠えるギタリスト|大神 晃牙
220430|掲げた輝きの欠片|風早 巽
220430|求めた輝きの欠片|HiMERU
220510|曲げない信念|瀬名 泉
220514|旅立つOrient|高峯 翠
220515|ゲームとリアル|遊木 真
220525|跳ね飛びテンション|仁兎 なずな
220530|幻影ハングリー|椎名 ニキ
220531|祝福のブライド|羽風 薫
220610|ほの甘い午後|朱桜 司
220614|バンカラな青春|漣 ジュン
220615|目指す次の星|神崎 颯馬
220625|さかなとうたう|深海 奏汰
220629|興味と挑戦|天城 一彩
220630|七夕と見上げる空|乙狩 アドニス
220630|七夕と祈る空|鳴上 嵐
220710|緑と日差しの中で|紫之 創
220714|みずたまの思い出|南雲 鉄虎
220715|出会いのクルーズ|逆先 夏目
220725|静かなひとり舞台|礼瀬 マヨイ
220730|元気なアニマルズ|明星 スバル
220731|異国のサンシャイン|月永 レオ
220810|誘い試す一手|七種 茨
220814|レッドホットな夏|守沢 千秋
220815|戸惑い体育祭|白鳥 藍良
220815|前向き体育祭|真白 友也
220825|自然と視線クロス|衣更 真緒
220830|楽しげに舞う炎|三毛縞 斑
220831|拳に宿る炎|鬼龍 紅郎
220910|誰かの目標点|姫宮 桃李
220914|幻のような姿|葵 ゆうた
220915|決意するカード|天城 一彩
220925|夜空に近い場所|朔間 零
220929|Chill Yellow|氷鷹 北斗
220930|大地と大陸|高峯 翠
220930|大地と太陽|天満 光
221010|心躍る街明かり|天城 燐音
221014|幼いPORTRAIT|遊木 真
221015|ゴースティックな現象|伏見 弓弦
221025|そっと触れあい|春川 宙
221030|ドールと思い出|乙狩 アドニス
221031|恐慌スパイダー|桜河 こはく
221110|未体験と新発見|乱 凪砂
221114|こだわりブレンド|斎宮 宗
221115|親しみブレンド|青葉 つむぎ
221125|魅力香る花|鳴上 嵐
221129|欲望の宝石商|鬼龍 紅郎
221130|絆のスタフェス|仙石 忍
221130|神秘のスタフェス|礼瀬 マヨイ
221210|縛られない存在|日々樹 渉
221214|情熱に火を付けて|真白 友也
221215|やる気に火を付けて|天城 燐音
221225|縫い留めた心|影片 みか
221230|ラッキーバニー|HiMERU
221231|新しい色の景色|三毛縞 斑
230110|生真面目な優しさ|蓮巳 敬人
230114|アンラッキーバニー|白鳥 藍良
230115|未来の自分へ出発！|紫之 創
230125|陽だまりの眼差し|巴 日和
230130|ワルツの思惑|天祥院 英智
230131|闘争アンリミテッド|南雲 鉄虎
230210|爽やかな風の温もり|風早 巽
230214|巧妙なモンスター|朔間 凛月
230215|狙い定めた一粒|七種 茨
230225|曇りなき姿勢|神崎 颯馬
230227|もどかしい想い|仙石 忍
230228|マキナの創造主|影片 みか
230310|ありのまま光って|天満 光
230314|輝く友と進む先|伏見 弓弦
230315|夢の先の情熱|氷鷹 北斗
230315|夢の先の輝き|明星 スバル
230315|ウェルカム祭|三毛縞 斑
230325|純粋な音色の束|月永 レオ
230330|スコルピオの怪人|羽風 薫
230331|挑むBig Ocean|葵 ひなた
230410|満腹になる料理|椎名 ニキ
230414|風変わりな配役|逆先 夏目
230414|風変わりな役儀|青葉 つむぎ
230415|願望の原点|朔間 零
230415|物語の原点|天祥院 英智
230425|輝きの見つけかた|天城 一彩
230429|×××・プリティ|仁兎 なずな
230430|夢叶うMad Party|瀬名 泉
230510|雨音弾く調べ|仙石 忍
230514|漫画との思い出|衣更 真緒
230515|燃える花婿修行|守沢 千秋
230515|覚悟決める花婿修行|漣 ジュン
230525|不変のスリー・コード|大神 晃牙
230530|執筆ビブリオン|朱桜 司
230531|夢載せるナンバー|天城 燐音
230610|愛が伝わる方法|白鳥 藍良
230614|雨垂れる飾り窓|神崎 颯馬
230615|本物の可能性|真白 友也
230625|秘密めく眠花|伏見 弓弦
230629|挑戦SUMMER|春川 宙
230630|ゆる星パラダイス|高峯 翠
230710|燃えあがる思い|乙狩 アドニス
230714|夕焼けのパドル|瀬名 泉
230715|探求アイランド|椎名 ニキ
230715|獲得アイランド|仁兎 なずな
230725|煌めく一欠片|遊木 真
230730|宵夜の幻|礼瀬 マヨイ
230731|夜明けの守護者|三毛縞 斑
230810|着地点の向こう側|南雲 鉄虎
230814|魔王城への入場|月永 レオ
230815|蒼海の王冠|姫宮 桃李
230825|ほどける言の葉|逆先 夏目
230830|ひみつのうみ|深海 奏汰
230831|語る恋物語|斎宮 宗
230910|研ぎ澄まされる視線|漣 ジュン
230914|運拾うサバイバー|天満 光
230915|月光エスケープ|大神 晃牙
230915|勝利エスケープ|朱桜 司
230925|願い込める時間|明星 スバル
230929|過ごすプライベート|七種 茨
230930|表舞台への裏道|葵 ゆうた
231010|明日へ繋ぐ瘢痕|鬼龍 紅郎
231014|幸先広がる宴|天城 燐音
231015|永遠ホリスティック|風早 巽
231025|甘美な幸福|青葉 つむぎ
231030|踏み出す依代|乱 凪砂
231031|真剣チャンバラナイト|衣更 真緒
231031|月光チャンバラナイト|朔間 凛月
231110|彩られる心|守沢 千秋
231114|メイド・ムード|鳴上 嵐
231115|見極める道|朔間 零
231125|夜空焦がす戯れ|天祥院 英智
231129|笑顔になれる色|紫之 創
231130|天下の晴レ舞台|蓮巳 敬人
231210|咲き続ける時間|HiMERU
231214|ぬくもりベア|巴 日和
231215|決行のXday|氷鷹 北斗
231225|期待される証|羽風 薫
231230|伝説の黄金天|影片 みか
231231|戦略の盤上|七種 茨
231231|計略の盤上|逆先 夏目
240110|舞台のステップアップ|真白 友也
240114|鶴と宝|風早 巽
240115|かなうゆめのすてら|深海 奏汰
240125|薔薇色の休息|朔間 凛月
240130|蜜月喫茶|姫宮 桃李
240131|電脳キャンディー|春川 宙
240210|冒険のポップスター|葵 ひなた
240214|主役になる香り|蓮巳 敬人
240215|春色包む梅花|礼瀬 マヨイ
240215|咲きこぼれる梅花|紫之 創
240225|星が刻む淵|氷鷹 北斗
240228|愛に満ちた刹那|日々樹 渉
240229|楽園の導き|乱 凪砂
240310|柔らかな調べ|斎宮 宗
240314|神秘と展覧会|朔間 零
240315|金色の冠|朱桜 司
240315|ウェルカム祭|紫之 創
240325|胸踊る行き先|桜河 こはく
240330|花候の気配|三毛縞 斑
240331|熱血ドラゴン|南雲 鉄虎
240331|剛勇ドラゴン|鬼龍 紅郎
240410|光明バイブレーション|葵 ゆうた
240414|繋いでいく星|白鳥 藍良
240414|変わりゆく星|HiMERU
240415|目指していく星|天城 一彩
240415|導いていく星|天城 燐音
240425|見つける自分らしさ|高峯 翠
240429|契約EVIL|氷鷹 北斗
240430|黎明EVIL|逆先 夏目
240510|賢察インテリジェンス|羽風 薫
240514|誘引インテリジェンス|伏見 弓弦
240515|ステップ踏む舞踏会|衣更 真緒
240515|音色彩る舞踏会|月永 レオ
240525|振るう一滴|神崎 颯馬
240530|冷厳な一滴|風早 巽
240531|手を取るNIGHT|乙狩 アドニス
240610|純真プロメッサ|紫之 創
240614|熱心プロメッサ|朱桜 司
240615|ふたりを繋ぐ想い|葵 ひなた
240625|ハッピーパレード|明星 スバル
240629|ハッピーバルーン|天祥院 英智
240630|熱意の美食街|守沢 千秋
240630|伸び盛り美食街|天満 光
240710|惑わす舌先|七種 茨
240714|惑わす視線|葵 ゆうた
240715|愛情スパークル|白鳥 藍良
240725|弾ける星しずく|エス
240730|暁光の迷い子|椎名 ニキ
240731|深奥の迷い子|伏見 弓弦
240810|堅実ドミナント|蓮巳 敬人
240814|策謀ドミナント|三毛縞 斑
240815|発揚の双鶏塔|日々樹 渉
240815|高吟の双鶏塔|瀬名 泉
240825|体験プリンス|真白 友也
240830|発見プリンス|氷鷹 北斗
240831|ウタカタの眩惑|HiMERU
240910|導く夢世界|ユメ
240913|天使の翼|天祥院 英智
240913|ダンスフロア|日々樹 渉
240913|プリティパーティ|姫宮 桃李
240913|夕闇館の主人|伏見 弓弦
240913|愛情とサイエンス|氷鷹 北斗
240913|橙色の赤鬼|明星 スバル
240913|朝顔の君|遊木 真
240913|エースエージェント|衣更 真緒
240913|クッキングアイドル|南雲 鉄虎
240913|彩りペインター|高峯 翠
240913|封印のナイトレイド|仙石 忍
240913|太陽のシューター|守沢 千秋
240913|しれんのもんばん|深海 奏汰
240913|スノウドーム|斎宮 宗
240913|ビッグベア|影片 みか
240913|橙の昇り竜|葵 ひなた
240913|ラビリンスレーサー|葵 ゆうた
240913|紫陽花の頃|朔間 零
240913|ブライダルフラワー|羽風 薫
240913|フィールドの勝負師|大神 晃牙
240913|扇の初舞|乙狩 アドニス
240913|姫と騎士|真白 友也
240913|複雑マーブルアイス|仁兎 なずな
240913|いけない少年|天満 光
240913|ジャスミンティー|紫之 創
240913|チャイナタウンの首領|蓮巳 敬人
240913|アンダードクトア|鬼龍 紅郎
240913|花の色札|神崎 颯馬
240913|甘味の王さま|朱桜 司
240913|青の境界|月永 レオ
240913|夢と現の蝶|瀬名 泉
240913|アールグレイ|朔間 凛月
240913|乙女の花園|鳴上 嵐
240913|ジュエル・ルビー|逆先 夏目
240913|ビブリオフィリア|青葉 つむぎ
240913|ショウタイム|春川 宙
240913|テンボール|三毛縞 斑
240914|繋がる月の歌|朔間 凛月
240915|ワイルド・ブレイブ|南雲 鉄虎
240925|到達VANQUISH|斎宮 宗
240929|成長VANQUISH|鬼龍 紅郎
240930|決断の闘技場|漣 ジュン
240930|本音の闘技場|春川 宙
241010|もてなし＠ほーむ|深海 奏汰
241014|気づかい＠ホーム|鳴上 嵐
241015|寓言フェアリーテイル|天祥院 英智
241025|キラーの疑心|逆先 夏目
241030|キラーの真実|仙石 忍
241031|ルーピンの本心|三毛縞 斑
241109|二面性リーダー|エス
241110|シーカーの意地|乙狩 アドニス
241114|シーカーの気概|瀬名 泉
241115|FREEDOMの頂点|遊木 真
241125|体験エゴイスト|姫宮 桃李
241129|先取りエゴイスト|天城 燐音
241130|メルヘン・ホワイト|ユメ
241210|願望イルミネイト|春川 宙
241214|責任イルミネイト|高峯 翠
241215|挑戦ハードロック|仁兎 なずな
241225|天下の夢|乱 凪砂
241230|天下の志|朔間 零
241231|革命の華月伝|蓮巳 敬人
250110|囲い込む華|礼瀬 マヨイ
250114|乱れ咲く華|巴 日和
250115|夢見る鳴動|影片 みか
250125|捧げる覚悟|大神 晃牙
250130|捧げる情熱|天城 一彩
250131|ラブコレクター|鳴上 嵐
250210|ポッピン・メイリリー|ライカ
250215|交わる個性と音色|月永 レオ
250215|高みに挑み進む星|漣 ジュン
250215|太陽へと翔ける星|守沢 千秋
250225|変わらないトーク|桜河 こはく
250227|気遣いトーク|仁兎 なずな
250228|願いが叶う瞬間|青葉 つむぎ
250310|遊色ラフファセット|カンナ
250314|堕天使の警告|朱桜 司
250315|堕天使の翻弄|仙石 忍
250315|ウェルカム祭|斎宮 宗
250325|危険な実験|椎名 ニキ
250330|危険な作戦|朔間 凛月
250331|無限の欲望|七種 茨
250410|エースの風格|遊木 真
250414|エースへの道|白鳥 藍良
250415|四天王の魅力|姫宮 桃李
250415|四天王の未来|朔間 零
250425|裏表アンビバレンス|HiMERU
250429|感謝して次へ！|明星 スバル
250429|感謝を味わう瞬間|朔間 零
250429|感謝は身近なひとへ|月永 レオ
250429|攻防アンビバレンス|守沢 千秋
250430|突き進む記念日|氷鷹 北斗
250503|感謝はみんなと揃って|衣更 真緒
250503|感謝の空気を楽しんで|巴 日和
250503|感謝は時に素直に|瀬名 泉
250507|感謝は手堅く手短に|七種 茨
250507|感謝は言葉より音楽で|大神 晃牙
250507|感謝の気持ちを込めて|朔間 凛月
250510|勇断クライシス|葵 ひなた
250511|感謝に終わりはなく|氷鷹 北斗
250511|感謝は信頼と親愛|乱 凪砂
250511|感謝の気持ちを常に|羽風 薫
250514|対決クライシス|漣 ジュン
250515|輝きの出航式|明星 スバル
250515|運命の出航式|エス
250515|感謝しながらの挑戦|漣 ジュン
250515|感謝の歌を捧げて|乙狩 アドニス
250515|感謝の心はいつも胸に|朱桜 司
250519|感謝は成長の度に|遊木 真
250519|感謝はあなたと一緒に|鳴上 嵐
250525|弾丸カウボーイ|日々樹 渉
250530|相棒カウボーイ|影片 みか
250531|繋がる次元と世界|逆先 夏目
250610|妖精の悪戯|青葉 つむぎ
250614|妖精の手助け|月永 レオ
250615|揃いのペアリング|椎名 ニキ
250625|万屋の注目株|天満 光
250629|万屋の大黒柱|南雲 鉄虎
250630|感謝のウィンク|葵 ゆうた
250710|万屋の救世主|衣更 真緒
250714|逸らせない視線|紫之 創
250715|幽霊船のキャプテン|羽風 薫
250725|衝動デイブレイク|滝 維吹
250730|あなたと過ごす夏|礼瀬 マヨイ
250731|おもいでにのこるなつ|深海 奏汰
250801|感謝を積み重ねて|天祥院 英智
250801|感謝という変化を|斎宮 宗
250801|感謝を未来に繋げて|仁兎 なずな
250805|感謝に喜びを感じて|姫宮 桃李
250805|感謝をめいっぱい|影片 みか
250805|感謝を噛みしめながら|真白 友也
250809|感謝という楽しみと|日々樹 渉
250809|感謝は猛ダッシュで|天満 光
250809|感謝の声を届けて|三毛縞 斑
250810|自分を呼ぶ声|大神 晃牙
250813|感謝を心より|伏見 弓弦
250813|感謝の日々を駆け抜けて|紫之 創
250814|鬼夜叉の業|鬼龍 紅郎
250815|PARADOX BUNNY|斎宮 宗
250815|FEARLESS BUNNY|朔間 凛月
250825|広げる道|伏見 弓弦
250830|神話の始まり|乱 凪砂
250831|RaRaRa＊Realization|真白 友也
250901|心地良い時間|紫之 創
250910|自分のディスタンス|桜河 こはく
250914|試す駆け引き|天城 燐音
250915|ユニコーンの笑顔|カンナ
250925|諦めない魅力|仙石 忍
250929|サーチ・ウィッチ|鳴上 嵐
250930|自由を求める蝶|神崎 颯馬
251010|笑顔の足し算|春川 宙
251014|交霊会の主役|瀬名 泉
251015|離れ技パフォーマー|七種 茨
251015|怪物的パフォーマー|ライカ
251025|期待の先へ|衣更 真緒
251030|平和の守り人|高峯 翠
251031|隠せない真実|巴 日和
251101|感謝は大いなる愛|風早 巽
251101|感謝は飛び出すように|葵 ゆうた
251101|感謝はその身に沁みて|鬼龍 紅郎
251105|感謝と溢れるLOVE|白鳥 藍良
251105|感謝は弾けるように|葵 ひなた
251105|感謝を原動力として|蓮巳 敬人
251109|感謝を胸に抱いて|天城 一彩
251109|感謝の念を掲げる|神崎 颯馬
251110|夢の周りにあるもの|乙狩 アドニス
251113|感謝を込めた言葉で|礼瀬 マヨイ
251113|感謝は軽やかに|滝 維吹
251114|ゴーファイレスQ|月永 レオ
251115|フレフレレスQ|仁兎 なずな
251125|焦がれるスター|葵 ゆうた
251129|はじめての世界|エス
251130|灯す正義の光|守沢 千秋
251210|舞い込む幸運|風早 巽
251214|フェイク・デッド|蓮巳 敬人
251215|情熱の針先|斎宮 宗
251225|嵐の前の静けさ|朔間 零
251230|天に通ず想い|天城 一彩
251231|ダイヤモンドの希望|遊木 真
251231|ダイヤモンドの野望|大神 晃牙
260110|じゆうなたび|深海 奏汰
260114|駆ける舞台|真白 友也
260115|高鳴るMusica|伏見 弓弦
260125|貴公子の装い|巴 日和
260130|Perfect Shot|羽風 薫
260131|伝えたいコトノハ|礼瀬 マヨイ
260201|かんしゃにあふれて|深海 奏汰
260201|感謝の分だけ勝負|天城 燐音
260201|感謝の歌を歌って|ライカ
260206|感謝は拳と胸に|南雲 鉄虎
260206|感謝と励みを感じて|青葉 つむぎ
260206|感謝は自分らしく|ユメ
260209|感謝と笑顔の術|仙石 忍
260209|感謝は仕事で返して|桜河 こはく
260209|感謝をみんなと|エス
260213|感謝は実感と共に|高峯 翠
260213|感謝と言う誠実さを|HiMERU
260213|感謝の輪を広げに|春川 宙
260214|現実を変える絆|天祥院 英智
260214|障害を乗り越える絆|南雲 鉄虎
260215|世界を染める絆|氷鷹 北斗
260215|自由を感じる絆|天城 燐音
260217|感謝で満たして|椎名 ニキ
260217|感謝は手短に|カンナ
260221|感謝に燃える心|守沢 千秋
260221|感謝をパワーへ|逆先 夏目
260225|いつでも強気|ユメ
260227|オルゴールの番人|影片 みか
260228|巡り来る未来|三毛縞 斑
260314|デートは秘密裏に|七種 茨
260315|柔軟トルテのリーダー|小鹿 ジュイス
260315|感謝は常識的な温度で|小鹿 ジュイス
260315|感謝されるべき舞台を|円果 望見
260315|感謝という言葉を飾り|久遠 舞珠
260315|感謝したくなる幸運|甘楽 チトセ
260315|弾けるBUBBLE GUM|小鹿 ジュイス
260325|じっくり準備時間|椎名 ニキ
260330|思い出デコレート|姫宮 桃李
260331|お姫さまに触れる指先|朱桜 司
260414|次世代の任務|守沢 千秋
260415|ONLY STAR|明星 スバル
260415|ONLY SHINE|天城 一彩
260425|魅力の詰め合わせ|ライカ
260429|変わる飛行蜂|HiMERU
260430|赤き月夜の決意|滝 維吹
260510|追い越す未来|天満 光
260514|ロジック・アイ|カンナ
260515|薔薇園のRuler|日々樹 渉
260525|彩られる道筋|神崎 颯馬
260530|星の駆け引き|遊木 真
260531|騎士の本気|月永 レオ
260610|語りかける熱|青葉 つむぎ
260614|一緒に過ごす夏|逆先 夏目
260615|覚醒の試練|漣 ジュン
260625|ノワール・クチュール|斎宮 宗
260629|王子が見る夢|ユメ
260630|ウサギの優しさ|紫之 創
260710|理想へのルート|白鳥 藍良
260714|涼風BEATS|漣 ジュン
260715|逃せないスプラッシュ|葵 ひなた
260725|まだ知らない自分|蓮巳 敬人
260730|道化の親愛|久遠 舞珠
260731|戦乙女の鼓動|影片 みか
260810|自分らしいペース|朔間 凛月
260814|Trail Spirit|滝 維吹
260815|切り裂く閃光|仙石 忍
260825|Party Vibe|三毛縞 斑
260830|兵隊の逆境|白鳥 藍良
260831|魔法使いの願望|青葉 つむぎ
260910|増していく輝き|明星 スバル
260911|メイドのおもてなし|桜河 こはく
260915|追いかける魂|大神 晃牙
260925|注がれる熱|HiMERU
260929|運命の演奏者|天祥院 英智
260930|母なる信念|三毛縞 斑
261010|自信を武器に|朱桜 司
261014|食への探求|衣更 真緒
261015|SWEET LIE|ライカ
261025|追いかける熱|乱 凪砂
261030|勝ち気な双星|葵 ゆうた
261031|流れ星の奮起|高峯 翠
261110|花びらに願いを|鳴上 嵐
261114|夢中のスポーツ|春川 宙
261115|好好・ファイト|天満 光
261125|Sweet Reverie|瀬名 泉
261129|魔群の饗宴|乙狩 アドニス
261130|神々の啓示|乱 凪砂
261210|誰かに刺さる魅力|エス
261214|ドラマチック・タイム|甘楽 チトセ
261215|咲残華に誓う愛|鬼龍 紅郎
261230|揺るがない愛の定義|円果 望見
261230|気高き騎士の志|朱桜 司
261231|湧き立つ心と理想|小鹿 ジュイス
261231|志を咲かせる花|鳴上 嵐`;

/* 衣装（☆5カードのMV衣装）：衣装名|着られるアイドル（空白区切り、ALL=全員） */
const COSRAW = `Double Face衣装|こはく 斑
BIGBANG衣装|北斗 スバル 真 真緒
√AtoZ衣装|千秋 ニキ 薫 光 夏目
モーターショウ衣装|千秋 奏汰 鉄虎 翠 忍 一彩 藍良 マヨイ 巽
テンペスト衣装|英智 渉 桃李 弓弦
コンクエスト衣装|凪砂 日和 茨 ジュン
ナイトクラブ衣装|ひなた ゆうた 燐音 HiMERU こはく ニキ
ポップンパーティ衣装|友也 なずな 光 創
御前試合衣装|零 薫 晃牙 アドニス 敬人 紅郎 颯馬 斑
ネクストドア衣装|司 レオ 泉 凛月 嵐 夏目 つむぎ 宙
ネヴァーランド衣装|宗 みか
ホットリミット衣装|燐音 HiMERU こはく ニキ
桃源郷偶像拳衣装|英智 渉 桃李 弓弦 北斗 スバル 真 真緒
フェザータッチ衣装|一彩 藍良 マヨイ 巽
不夜城ライブ衣装|零 薫 晃牙 アドニス
ボギータイム衣装|凪砂 日和 茨 ジュン 友也 なずな 光 創
バトラー衣装|真 HiMERU なずな 颯馬 泉
Branco衣装|桃李 藍良 創 宙
コメットショウ衣装|千秋 奏汰 鉄虎 翠 忍
ボルケーノアイランド衣装|ひなた ゆうた
骨董綺譚衣装|宗 みか こはく 斑
天下布武衣装|敬人 紅郎 颯馬
ユーサネイジア衣装|司 レオ 泉 凛月 嵐
幻灯機衣装|夏目 つむぎ 宙
プリマヴェーラ衣装|英智 渉 桃李 弓弦
サテライト衣装|北斗 スバル 真 真緒 一彩 藍良 マヨイ 巽
ブラックバニー衣装|友也 なずな 光 創
アリアドネ衣装|燐音 HiMERU こはく ニキ
サブマリン衣装|千秋 奏汰 鉄虎 翠 忍 敬人 紅郎 颯馬
Ring.A.Bell衣装|英智 真緒 翠 敬人 レオ
シークレットサービス衣装|凪砂 日和 茨 ジュン 斑 こはく
フレグランス衣装|司 レオ 泉 凛月 嵐
シンセカイ衣装|宗 みか 夏目 つむぎ 宙
サンドストーム衣装|ひなた ゆうた 零 薫 晃牙 アドニス
月都スペクタクル衣装|北斗 奏汰 巽 日和 嵐
サンクチュアリ衣装|英智 渉 桃李 弓弦 友也 なずな 光 創
ソリッド衣装|凪砂 日和 茨 ジュン
サドンデス衣装|燐音 HiMERU こはく ニキ 司 レオ 泉 凛月 嵐
スカーレットハロウィン衣装|敬人 紅郎 颯馬
ビースト衣装|零 薫 晃牙 アドニス
忍者団衣装|千秋 奏汰 鉄虎 翠 忍
La Mort衣装|マヨイ 凪砂 こはく 零 凛月
『SS』衣装（fine）|英智 渉 桃李 弓弦
『SS』衣装（Eden）|凪砂 日和 茨 ジュン
『SS』紅白衣装（紅組）|英智 渉 桃李 弓弦 北斗 スバル 真 真緒 千秋 奏汰 鉄虎 翠 忍 一彩 藍良 マヨイ 巽 友也 なずな 光 創 敬人 紅郎 颯馬 夏目 つむぎ 宙
『SS』紅白衣装（白組）|凪砂 日和 茨 ジュン 宗 みか ひなた ゆうた 燐音 HiMERU こはく ニキ 零 薫 晃牙 アドニス 司 レオ 泉 凛月 嵐 斑
フォーシーズン衣装|北斗 スバル 真 真緒
幻影飛行船衣装|一彩 藍良 マヨイ 巽
ラブレター衣装|ひなた ゆうた
トライライツ衣装|夏目 つむぎ 宙
エルミタージュ衣装|宗 みか
春宵一刻衣装|斑 こはく
Puffy☆Bunny衣装|渉 忍 一彩 みか ひなた
COMPライブ衣装|巽 凪砂 日和 茨 ジュン HiMERU
VS GAME衣装|北斗 スバル 真 真緒
ブライドライト衣装|零 薫 晃牙 アドニス
三光鳥衣装|敬人 紅郎 颯馬
七夕祭衣装|晃牙 アドニス 司 凛月 嵐
クルーズ衣装|夏目 つむぎ 宙
サンシャイン衣装|司 レオ 泉 凛月 嵐
グランドスラム衣装|スバル 真 一彩 藍良 マヨイ ゆうた 友也 宙
舞闘会衣装|鉄虎 ジュン アドニス 紅郎 斑
トランプ衣装|一彩 藍良 マヨイ 巽
ハイアンドロー衣装|桃李 鉄虎 翠 ひなた 友也 光 創 宙
ゴースティック衣装|英智 渉 桃李 弓弦
スパイダー衣装|燐音 HiMERU こはく ニキ
BLEND+衣装|宗 ゆうた 晃牙 司 つむぎ
スタフェス衣装|弓弦 鉄虎 忍 マヨイ みか 颯馬 嵐 夏目
Flambé！衣装|弓弦 スバル 茨 燐音 友也
NEW COLOR衣装|嵐 夏目 つむぎ 斑
出発新GO衣装|友也 なずな 光 創
スーパーヴィランズ衣装|千秋 奏汰 鉄虎 翠 忍
ショコラフェス衣装|凪砂 日和 茨 ジュン
マキナ衣装|宗 みか
グラデュエーション衣装|弓弦 北斗 スバル 真 真緒 マヨイ みか 晃牙 アドニス 颯馬 凛月 嵐 夏目
Big Ocean衣装|ひなた ゆうた
『オルタード』衣装|渉 奏汰 宗 零 夏目
『fine-O』衣装|英智 凪砂 日和 つむぎ
Mad Party衣装|司 レオ 泉 凛月 嵐
ウェディングマーチ衣装|弓弦 真 千秋 巽 凪砂 ジュン 宗
ナンバーエイト衣装|燐音 HiMERU こはく ニキ
パラレルワールド衣装|なずな 光 友也 創
トロピカル衣装|鉄虎 翠 忍 千秋 奏汰
ドリフトアイランド衣装|スバル 真緒 ひなた ニキ 零 なずな 斑
ラストミッション衣装|斑 こはく
『ATLANTIS』衣装|英智 渉 桃李 弓弦
レゾンデートル衣装|宗 みか
エスケープマンション衣装|翠 薫 晃牙 光 創 敬人 司
2×2衣装|ひなた ゆうた
ホリスティックハロウィン衣装|一彩 藍良 マヨイ 巽
チャンバラナイト衣装|桃李 弓弦 真緒 みか 創 凛月 嵐
フラッシュバック衣装|零 薫 晃牙 アドニス
【天地鳴動】衣装|敬人 紅郎 颯馬
Xday衣装|北斗 スバル 真 真緒
双六盤上戦衣装|茨 ゆうた 燐音 嵐 夏目 つむぎ 斑
ステラマリス衣装|鉄虎 翠 忍 千秋 奏汰
キャンディーハウス衣装|夏目 つむぎ 宙
梅花雪花衣装|北斗 真 藍良 マヨイ アドニス 友也 創
アブソリュート衣装|凪砂 日和 茨 ジュン
ギャンビット衣装|司 レオ 泉 凛月 嵐
ドラゴンズヘッド衣装|英智 鉄虎 一彩 晃牙 アドニス 友也 紅郎
マトリックス衣装|一彩 藍良 マヨイ 巽 燐音 HiMERU こはく ニキ
イービルTELEPHONE衣装|北斗 ひなた 創 凛月 夏目
舞踏会の衣装|スバル 真緒 司 レオ エス ユメ
SWING NIGHT衣装|零 薫 晃牙 アドニス
天音色衣装|ひなた ゆうた
美食街の衣装|千秋 マヨイ 日和 光 凛月 ライカ
スパークル衣装|一彩 藍良 マヨイ 巽
迷い子バラッド衣装|弓弦 ニキ 零 つむぎ 斑
双鶏塔の衣装|渉 一彩 なずな 敬人 泉 維吹
瞬祭礼衣装|燐音 HiMERU こはく ニキ
チェイス・チェシャ衣装|鉄虎 翠 忍 千秋 奏汰
闘技場の衣装|茨 ジュン ひなた ゆうた 宙 カンナ
フェアリーテイル衣装|英智 渉 桃李 弓弦
ルーピンハロウィン衣装|千秋 薫 颯馬 斑
FREEDOM衣装|北斗 スバル 真 真緒
スノーホワイト衣装|エス カンナ ユメ ライカ
HRCN!衣装|友也 なずな 光 創
翔装の華月伝衣装|敬人 紅郎 颯馬 維吹
星の鳴動衣装|宗 みか
ラブコレクター衣装|司 レオ 泉 凛月 嵐
フュージョンスタイル|千秋 ジュン 泉 夏目
Wish衣装|夏目 つむぎ 宙
堕天使の晩餐会衣装|忍 友也 司 ユメ
ウロボロス衣装|凪砂 日和 茨 ジュン
メタモルフォーゼ衣装|桃李 燐音 零 斑
HAPPY ANNIVERSARY衣装|北斗 スバル 真 真緒
Sailing Ceremony衣装|スバル 千秋 薫 なずな 敬人 エス
World Switching衣装|夏目 つむぎ 宙
ペアリング衣装|燐音 HiMERU こはく ニキ
うぃんくウィンク衣装|ひなた ゆうた
Velvet Ship衣装|零 薫 晃牙 アドニス
ナツコイ衣装|スバル 奏汰 マヨイ ゆうた 泉
Athletic Atmos衣装|真緒 奏汰 宗 みか ニキ 凛月
RaRaRa＊Station衣装|友也 なずな 光 創
マジカルユニ衣装|エス カンナ ユメ ライカ
バタリオン・バタフライ衣装|敬人 紅郎 颯馬 維吹
Inferno Influence衣装|弓弦 藍良 茨 レオ ユメ ライカ
ヴェリテ衣装|凪砂 日和 茨 ジュン
クマクマレスQ衣装|桃李 真 なずな レオ カンナ
OVERFLOW！衣装|鉄虎 翠 忍 千秋 奏汰
Rewinds衣装|宗 みか
Dynamic Diamond衣装|真 マヨイ HiMERU 晃牙 維吹 泉
PIKAPIKA衣装|渉 ひなた 光 宙
TearS衣装|一彩 ジュン 泉
MODE／D衣装|真緒 千秋 日和 レオ
Musica衣装|英智 渉 桃李 弓弦
コトノハ衣装|一彩 藍良 マヨイ 巽
Mainstream Megasphere衣装|英智 北斗 鉄虎 凪砂 ゆうた 燐音 紅郎 嵐
Orbit衣装|斑
BUBBLE GUM DANCE衣装|ジュイス 望見 舞珠 チトセ
MASQUERADE NIGHT衣装|司 レオ 泉 凛月 嵐
Shining Star衣装|英智 スバル 一彩 零 ジュイス エス
ルアー・ルーラー衣装|英智 渉 桃李 弓弦
Golden Dream衣装|凪砂 日和 茨 ジュン
ワールプール衣装|ひなた ゆうた
ネイキッド衣装|鉄虎 翠 忍 千秋 奏汰
ランブリング衣装|零 薫 晃牙 アドニス
『スイートナイトメア』衣装|エス カンナ ユメ ライカ
Haohaorabi衣装|友也 なずな 光 創
スパイ衣装|英智
スターリーナイト|英智
ハッピーチャーム衣装|英智 スバル
絢爛遊戯|英智
フェアなワルツ衣装|英智
荒地の翅衣装|渉 みか
刹那の白衣装|渉
Migratory Bird|渉
ホットウィンター衣装|渉
フラッシュクラウン|渉
プリンセスプリンス|桃李
デコレート衣装|桃李 鉄虎
ホワイトブリム衣装|桃李
ハッピーステップ|桃李
エゴイスト衣装|桃李 燐音
恋こい喫茶衣装|桃李
ROUTE|弓弦
赤の丑衣装|弓弦
ディープブルー・ヴァレット|弓弦
インテリジェンス衣装|弓弦 薫
朝霧の水面|弓弦
イノセントローズ|北斗
西遊記悟空衣装|北斗
Chill Yellow衣装|北斗
Faraway|北斗
ブリリアンスプリンス衣装|北斗 友也
Dazz|スバル
wishes in flowers|スバル
アニマルズ衣装|スバル
綺羅☆KIRA☆星|スバル
スプリングベッド衣装|スバル
光るTrickstar衣装|スバル
XXVeil衣装|真 HiMERU なずな 颯馬 泉
ホリデイタウン|真
全能ACE衣装|真 藍良
PORTRAIT衣装|真
ラスターピース|真
漫画会衣装|真緒
ショクドウラク衣装|真緒
Select|真緒
万華ソリダリティー衣装|真緒 鉄虎 光
センセーションロック|真緒
オーバーグラウンド|真緒
TEN-CODE衣装|千秋
アンビバレンス衣装|千秋 HiMERU
ASTRO FES衣装|千秋 ジュン 泉 夏目
Color your heart|千秋
レッドホットアイランド衣装|千秋
アルティマヒーロー|千秋
サマースノー衣装|奏汰
ユリシス|奏汰
鱗海|奏汰
アットホーム衣装|奏汰 嵐
SaKaNa☆Mode|奏汰
海の鼓動衣装|奏汰
世紀末ウォーズ衣装|鉄虎
タイガースピリット|鉄虎
みずたま模様衣装|鉄虎
NEVER OVER|鉄虎
ドールハウス衣装|翠
エバーグリーン|翠
Arcadian衣装|翠
Orient衣装|翠
イルミネイト衣装|翠 宙
フローライト|翠
疾風迅雷光衣装|忍
RUN&RUN|忍
ウィンクキラー衣装|忍 夏目
かじかむじか|忍
赤面フラッシュ衣装|忍
外あそび衣装|忍
一念通天衣装|一彩
ホワイトリリー衣装|一彩
郷想ウ緋ノ衣|一彩
敬人塾衣装|一彩
devoted to you衣装|一彩 晃牙
モード・ノクト|一彩
ピュアメソッド|藍良
Prim Hour|藍良
乱雲FUMBLE衣装|藍良
ラブ・アイドル|藍良
デッドエンドランド衣装|マヨイ
傾慕の華衣装|マヨイ 日和
幻想夜光衣装|マヨイ
アンダーストライク|マヨイ
スケアードダスク|マヨイ
ブレッシングブラック|巽
Phalaenopsis|巽
華一滴衣装|巽 颯馬
宝相華衣装|巽
Chaleur:T|巽
Wind flower|凪砂
荒野の花衣装|凪砂
Mythos衣装|凪砂
時の境界|凪砂
天下の春衣装|凪砂 零
シークレットスカイ|凪砂
君の依代衣装|凪砂
Fold|日和
ホワイトベア衣装|日和
Blessed Rose|日和
きまぐれシティライダー衣装|日和
エクセレントサニー|日和
タクティシャンコート|茨
前線の番犬衣装|茨
Day to Day衣装|茨
Smart Waltz|茨
パープレックス衣装|茨 ゆうた
プライベートルーム衣装|茨
keen eyed|ジュン
Lo-Fi BEATS衣装|ジュン
夜雨クライシス衣装|ジュン ひなた
バンカラグラフィティ衣装|ジュン
ワイルドレジスト|ジュン
ケモノサバイバル衣装|ジュン
燃える黒百合|宗
VANQUISH衣装|宗 紅郎
douce mélodie|宗
アストレアの工房衣装|宗
スカーレットエンペラー|宗
ダークロマンス|みか
オルゴール衣装|みか
黄金天衣装|みか
シャルム|みか
刑事DANCE衣装|みか
スイーツボックス衣装|ひなた
SEEK SIG|ひなた
MIXスプーキー|ひなた
talk to me衣装|ひなた こはく なずな
MIXストリート|ゆうた
実りのOCTOBER衣装|ゆうた
CHILL OUT|ゆうた
MIRAGE衣装|ゆうた
閃光|ゆうた
ロイヤルフラッシュ衣装|燐音
ラッキーチェイン|燐音
白虎舞衣装|燐音
月隠れの宴衣装|燐音
夜風街|燐音
ミスティシークレット|HiMERU
陽炎|HiMERU
プリムラミラー|HiMERU
強運SCRAMBLE衣装|HiMERU
ロマンチック？デイト衣装|HiMERU
ハニービー衣装|こはく
MEMEID衣装|こはく
Doodle|こはく
RED THORN|こはく
SAKURAアンバー|こはく
スローライフ|ニキ
スイートハント衣装|ニキ
クックロマン|ニキ
甜々ハングリー衣装|ニキ
unsafe衣装|ニキ 凛月
ヤミー・トレジャー|ニキ
Stillness|零
ノクターンヴァンプ|零
ホワイトムーン|零
瞬ぎと展覧会衣装|零
怪盗団衣装|薫
シー・ウィンド|薫
Perfect Sundae衣装|薫
スコルピオの毒衣装|薫
焦がれの章|薫
レガシーコード|晃牙
SCAB|晃牙
バンドBB衣装|晃牙
プリズンブレイカーズ衣装|晃牙
デンジャラスロック|晃牙
月見語り衣装|アドニス
ビヨンド・ザ・ボーダー|アドニス
影に光る|アドニス
シーカー衣装|アドニス 泉
ドーリーナイト衣装|アドニス
ブレイジング|アドニス
天馬行空衣装|友也
ナチュラルスタンダード|友也
終末の警官衣装|友也
Pure White|友也
バツ×バッテン衣装|なずな
POP・IN・TO|なずな
ジェムスフィア衣装|なずな
ユニバースガイド|なずな
シャイニーサンライズ|光
ソレイユ衣装|光
Teenage Monster|光
ブライト・スタート|光
スポーツサバイバー衣装|光
スイートハウス衣装|創
熱視線衣装|創
プロメッサ衣装|創 司
オーダー・メイド|創
スイートペタル|創
カラーコード衣装|創
DIVERSE|敬人
アルセーヌ衣装|敬人
ドミナント衣装|敬人 斑
グルマンの香り衣装|敬人
デリジェント・グレイ|敬人
清蓮花|敬人
黒の丑衣装|敬人
風来坊衣装|紅郎
鬼夜叉衣装|紅郎
SCAR|紅郎
秘密の宝石商衣装|紅郎
赤鬼番長|紅郎
雨垂れショーウィンドウ衣装|颯馬
多色彩|颯馬
風雅の景|颯馬
一騎当千衣装|颯馬
鉄火桔梗|颯馬
夜明けECHO|維吹
ペトラルカ衣装|維吹
ロイヤルナイト|司
Crescendo|司
ビブリオン衣装|司
紫丁香花|司
ハルサキスケーター衣装|司
カラフルメロディ|レオ
眩惑モジュレーション衣装|レオ つむぎ
灰燼ナイトキラーズ衣装|レオ
Tasto bianco|レオ
五黄の寅衣装|レオ
夕立のパドル衣装|泉
Delicate Style|泉
宵の交霊会衣装|泉
エッジ・マイスタイル|泉
潮騒マリーナ衣装|泉
ブルーシルフィード|泉
ニャン銃士衣装|凛月
Homie|凛月
いざよう月の歌衣装|凛月
赤い鼓動|凛月
クラフトモンスター衣装|凛月
眠れる森|凛月
ドリーミングレディ|嵐
Confidence wing|嵐
Witchcraft衣装|嵐
Made Me衣装|嵐
黒豹香|嵐
ミッション風制服|嵐
夏至夜風衣装|夏目
ライト・ウィンド|夏目
ジンロウ衣装|夏目
フォーチュンマジック|夏目
Reinvent|つむぎ
微睡みの夜|つむぎ
ツツジ燃ゆる衣装|つむぎ
ハッピースカイ|つむぎ
Spopo衣装|宙
Free Step|宙
サンタンSUMMER衣装|宙
MOFU|宙
ミラクルマーブル|宙
盗賊衣装|宙
パラダイス|斑
bud|斑
色彩百花衣装|斑
御祭囃子|斑
銀世界衣装|エス
Glimmer|カンナ
アイフィッティング衣装|カンナ
Poison Ribbon|ユメ
プレナイトチェック|ライカ
Paints|ライカ
BOUKEN BLUE|エス
アメジストドリーム|ユメ
Sweet&Cool|エス
カウントダウン衣装|チトセ
咲残華衣装|敬人 紅郎 颯馬 維吹
MM MELLOW DEAR US決勝衣装|ジュイス 望見 舞珠 チトセ
MM Knights決勝衣装|司 レオ 泉 凛月 嵐`;

/* ユニットカラー（朱肉の色） */
const UCOL = {
  fine: ["#dca574"],
  Trickstar: ["#ff8b0d"],
  流星隊: ["#24004D"],
  ALKALOID: ["#2bb7ca"],
  Eden: ["#5f5b5d"],
  Valkyrie: ["#8c2346"],
  "2wink": ["#ff3b9a", "#1aafff"],
  "Crazy:B": ["#eab800"],
  UNDEAD: ["#64368f"],
  "Ra*bits": ["#68c0f4"],
  紅月: ["#962828"],
  "MELLOW DEAR US": ["#4d2118"],
  Knights: ["#305daa"],
  Switch: ["#7cb620"],
  MaM: ["#5a6964"],
  "Special for Princess!": ["#e6b8d2", "#bda1e6"],
};

/* 区分の手動指定（歌唱に with などが付いていても、このユニットとして並べる。"シャッフル" はシャッフル・コラボ・その他へ） */
const CATFIX = {
  mv: {"天翔KAGETSU": "紅月", "辻風に吹かれて": "MaM", "We'll be \"Knights\"": "Knights"},
  song: {"辻風に吹かれて": "MaM", "天翔KAGETSU": "紅月", "We'll be \"Knights\"": "Knights", "RevolTrad～維新伝心～": "MaM"},
};
