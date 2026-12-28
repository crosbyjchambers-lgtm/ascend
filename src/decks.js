import kanji from "./kanji.json" with { type: "json" };
const kana =
  `あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo きゃkya きゅkyu きょkyo しゃsha しゅshu しょsho ちゃcha ちゅchu ちょcho にゃnya にゅnyu にょnyo ひゃhya ひゅhyu ひょhyo みゃmya みゅmyu みょmyo りゃrya りゅryu りょryo ぎゃgya ぎゅgyu ぎょgyo じゃja じゅju じょjo びゃbya びゅbyu びょbyo ぴゃpya ぴゅpyu ぴょpyo`
    .split(" ")
    .map((pair) => pair.match(/[^a-z]+|[a-z]+/g));
const words = `私 わたし I
あなた あなた you
人 ひと person
友達 ともだち friend
先生 せんせい teacher
学生 がくせい student
家族 かぞく family
父 ちち my father
母 はは my mother
名前 なまえ name
日本 にほん Japan
日本語 にほんご Japanese language
英語 えいご English
本 ほん book
学校 がっこう school
図書館 としょかん library
駅 えき station
電車 でんしゃ train
家 いえ house
部屋 へや room
町 まち town
店 みせ shop
水 みず water
お茶 おちゃ tea
ご飯 ごはん rice or meal
魚 さかな fish
野菜 やさい vegetables
果物 くだもの fruit
猫 ねこ cat
犬 いぬ dog
山 やま mountain
川 かわ river
海 うみ sea
空 そら sky
雨 あめ rain
雪 ゆき snow
今日 きょう today
明日 あした tomorrow
昨日 きのう yesterday
朝 あさ morning
昼 ひる noon
夜 よる night
今 いま now
毎日 まいにち every day
時間 じかん time
一 いち one
二 に two
三 さん three
四 よん four
五 ご five
六 ろく six
七 なな seven
八 はち eight
九 きゅう nine
十 じゅう ten
百 ひゃく hundred
千 せん thousand
万 まん ten thousand
月曜日 げつようび Monday
火曜日 かようび Tuesday
水曜日 すいようび Wednesday
木曜日 もくようび Thursday
金曜日 きんようび Friday
土曜日 どようび Saturday
日曜日 にちようび Sunday
何 なに what
誰 だれ who
どこ どこ where
いつ いつ when
なぜ なぜ why
どう どう how
これ これ this
それ それ that
あれ あれ that over there
右 みぎ right
左 ひだり left
上 うえ above
下 した below
前 まえ front
後ろ うしろ behind
食べる たべる eat
飲む のむ drink
読む よむ read
書く かく write
聞く きく listen or ask
話す はなす speak
見る みる see
来る くる come
行く いく go
帰る かえる return home
会う あう meet
買う かう buy
待つ まつ wait
歩く あるく walk
走る はしる run
寝る ねる sleep
起きる おきる get up
勉強する べんきょうする study
分かる わかる understand
教える おしえる teach
覚える おぼえる memorize
忘れる わすれる forget
大きい おおきい big
小さい ちいさい small
良い いい good
悪い わるい bad
新しい あたらしい new
古い ふるい old
面白い おもしろい interesting
美味しい おいしい delicious
楽しい たのしい enjoyable
難しい むずかしい difficult
易しい やさしい easy
好き すき liked
静か しずか quiet
元気 げんき well or energetic
大丈夫 だいじょうぶ all right
ありがとう ありがとう thank you
すみません すみません excuse me
お願いします おねがいします please
経験 けいけん experience
機会 きかい opportunity
準備 じゅんび preparation
約束 やくそく promise
目的 もくてき purpose
意見 いけん opinion
理由 りゆう reason
説明 せつめい explanation
比較 ひかく comparison
判断 はんだん judgment
選択肢 せんたくし option
研究 けんきゅう research
仮説 かせつ hypothesis
証拠 しょうこ evidence
記憶 きおく memory
脳 のう brain
心理学 しんりがく psychology
神経 しんけい nerve
傾向 けいこう tendency
分析 ぶんせき analysis
結果 けっか result
結論 けつろん conclusion
根拠 こんきょ grounds
妥当性 だとうせい validity
因果関係 いんがかんけい causal relationship`
  .split("\n")
  .map((r) => {
    const [front, sound, ...rest] = r.split(" ");
    return [front, rest.join(" "), sound];
  });
export const decks = {
  Hiragana: kana,
  Katakana: kana.map(([k, r]) => [
    Array.from(k, (c) => String.fromCodePoint(c.charCodeAt(0) + 96)).join(""),
    r,
  ]),
  Vocabulary: words,
  Kanji: kanji.map(([k, m, on, kun, grade, strokes]) => [
    k,
    m,
    [on && "On: " + on, kun && "Kun: " + kun, strokes + " strokes"]
      .filter(Boolean)
      .join(" · "),
    (kun || on).split("、")[0].replace(/[.\-]/g, ""),
  ]),
};
