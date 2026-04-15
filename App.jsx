import { useState, useEffect } from "react";

// ─── Quote Data ───────────────────────────────────────────────────────────────
const QUOTES = [
  { id:1,  source:"當下的力量",     page:"p.149", text:"真正該為自己內在空間負責的人是你，不是其他人，因為過去的力量永遠不可能凌駕當下的力量。", themes:["present"] },
  { id:2,  source:"當下的力量",     page:"p.155", text:"快樂需要取決於正面的情境，內在平安則不需要。", themes:["present"] },
  { id:3,  source:"當下的力量",     page:"p.157", text:"你不需要「做」任何事，只要全然地「在」（being），保持強烈的臨在頻率，便足以瓦解一切混亂，療癒痛苦和驅散無意識狀態了。", themes:["present"] },
  { id:4,  source:"當下的力量",     page:"p.156", text:"你沒有在假裝任何事，你只是允許一切如其所是，只是這樣而已。允許一切發生的態度，會帶你超越心智的抗拒模式，不再創造出二元對立的思維，這是寬恕最基本的部分。", themes:["present"] },
  { id:5,  source:"當下的力量",     page:"p.156", text:"你也許還是會憂愁和流淚，但只要你不再抗拒，在憂愁底下便會浮現深深的寂靜及神聖的臨在。那是本體的流露，是一種內在的平安，是沒有對立面的「善」。", themes:["pain"] },
  { id:6,  source:"當下的力量",     page:"p.167", text:"每當你注意到，你裡面有某種形式的負面性出現了，不要認為自己又失敗了，而該視之為一個有利的訊號，提醒著你：「醒過來吧，跳脫你的心智，臨於當下。」", themes:["pain"] },
  { id:7,  source:"當下的力量",     page:"p.169", text:"寬恕你自己，寬恕內在不平安的自己。在你全然接受自己內在不平安的那一刻，那份不平安就已轉化成了平安。任何被你全然接受之物都會帶領你進入平安之境，這就是臣服的奇蹟。", themes:["present"] },
  { id:8,  source:"當下的力量",     page:"p.183", text:"承認自己仍在抗拒，每當有抗拒心理出現，就對它保持臨在，觀察心智怎樣製造它，怎樣為處境、你自己或他人貼上標籤？觀看其中所涉及的思維過程，感受情緒的能量狀態。當你在一旁觀看抗拒，必會看穿它的毫無用處。", themes:["ego"] },
  { id:9,  source:"當下的力量",     page:"p.180", text:"你不需要接受不喜歡的人生處境，不需要欺騙自己說，陷在泥淖中沒有什麼關係。你最需要充分認知到的，就是你想要脫離困境。你將會聚焦在當下這一刻，不對它貼標籤，不會去評斷當下。如此，抗拒心理消失了，負面情緒也不見了，你會接受當下的本然。", themes:["ego","present"] },
  { id:10, source:"當下的力量",     page:"p.193", text:"全然專注於你的痛苦感受，避免對它貼標籤。當你深入自己的痛苦感受時，記得要非常警醒。保持警醒，保持臨在，讓你整個本體保持臨在，讓你身上的每個細胞都保持臨在。如此，你就是將光明帶進黑暗，這就是你點亮的意識之火。", themes:["pain"] },
  { id:11, source:"當下的力量",     page:"p.184", text:"你讓自己持續不快樂，這提供了痛苦之身存活的時間，給了它所需的活血。沒有了時間，痛苦之身就會死亡。", themes:["pain"] },
  { id:12, source:"當下的力量",     page:"p.181", text:"你會經歷到什麼樣的未來，取決於你這一刻的意識本質。所以，若想帶來正面的改變，臣服是相當重要的，採取什麼行動本身反倒次要，沒有任何「正面行動」不是在臣服的意識狀態下產生的。", themes:["present"] },
  { id:13, source:"魅力學",         page:"p.60",  text:"在多數情況下，我們無法得知別人行為背後的確切動機，因此不妨選擇對自己最有利的解讀方式，編造一套故事，讓心裡好過點，並保持在這種富含魅力的心理狀態中。", themes:["ego"] },
  { id:14, source:"魅力學",         page:"p.74",  text:"一旦你懂得如何處理不快感受，任何處境都動搖不了你。無論是於公於私，任何情緒都不至於讓你舉白旗。", themes:["present"] },
  { id:15, source:"魅力學",         page:"p.79",  text:"每當我們用腦思考，就會活化裡頭某些特定的神經細胞連結；使用得越頻繁，連結就越強健。因此你可以創造一個你想要的心理模式，進而不斷強化。", themes:["ego"] },
  { id:16, source:"愛的奇蹟課程",   page:"p.67",  text:"期盼奇蹟發生，就是盼望著回歸內在的平安。我們尋求的，不是改變某個外境之物，而是改變我們內在的某些東西；我們尋求的，是一條生命的康莊大道。", themes:["present"] },
  { id:17, source:"愛的奇蹟課程",   page:"p.67",  text:"由於心念具有創造力，轉變心念遂成為我們最寶貴的一種能力。我們可以決定選擇愛，而不選擇恐懼，這將為生活帶來翻天覆地的改變。", themes:["present"] },
  { id:18, source:"愛的奇蹟課程",   page:"p.87",  text:"每一段關係中，每一個時刻裡，我們不是在教人愛，就是在教人恐懼。", themes:["ego","present"] },
  { id:19, source:"愛的奇蹟課程",   page:"p.96",  text:"黑暗，只是光明的不在；恐懼，只是愛的不在。用力揮舞球棒不可能驅走黑暗，因為根本沒有打擊的對象。想要擺脫黑暗，就要轉身迎向光明。我們沒辦法用對抗的方式擺脫恐懼，只能用愛取代恐懼。", themes:["present"] },
  { id:20, source:"愛的奇蹟課程",   page:"p.96",  text:"心情沮喪時，不用否定這個情緒，只要記著，這感受來自缺乏愛的思想，而我願意療癒它。成長，從來不是去論斷別人的人生課題，而是專注在自己的課題上。", themes:["pain"] },
  { id:21, source:"愛的奇蹟課程",   page:"p.105", text:"若企圖用一段關係來滿全自己，便會離愛越遠，因為那會強化了自己的幻相。在小我的慫恿下，我們不停在向外尋找愛的替代品，又在找到後，親手毀了它們。", themes:["ego"] },
  { id:22, source:"愛的奇蹟課程",   page:"p.110", text:"尋求一起定罪別人並不難，但真正對我們有益處的，是幫助彼此放下對某人過失的執著，放下批判，從而看見事件背後的愛。", themes:["pain"] },
  { id:23, source:"愛的奇蹟課程",   page:"p.111", text:"小我只不過是我們的恐懼。每個人都有小我，那並不表示我們就是壞人。小我並不是我們不好的地方，而是我們受傷的部分。", themes:["ego"] },
  { id:24, source:"愛的奇蹟課程",   page:"p.116", text:"你的任務不是去尋找愛，而是去清除使你感受不到愛的那些障礙。", themes:["present"] },
  { id:25, source:"愛的奇蹟課程",   page:"p.116", text:"尋找「對的人」只會讓我們絕望，因為世上並沒有所謂的「對的人」。「對的人」不存在，是因為根本沒有誰是「錯的人」。來到我們面前的不論是誰，身上都帶著我們需要學習的課題。", themes:["ego"] },
  { id:26, source:"愛的奇蹟課程",   page:"p.116", text:"對關係最有建設性的，不是把注意力放在對方的特殊性上，而是專注在自己的靈性上。在神聖關係中，我們會營造出一個空間，讓互動以最具建設性的方式進行。", themes:["present"] },
  { id:27, source:"愛的奇蹟課程",   page:"p.117", text:"為了準備好迎接一段深刻的關係，我們的任務之一，就是學習如何讓另一個人發揮他最大的潛能。", themes:["present"] },
  { id:28, source:"愛的奇蹟課程",   page:"p.117", text:"我們的痛苦，並非源自過去未能得到愛，而是源自當下未能給出愛。救贖只發生在當下，透過改變當下，我們能改變自己的過去和未來。", themes:["pain"] },
  { id:29, source:"愛的奇蹟課程",   page:"p.118", text:"唯有自己先成長到最佳狀態，才能幫助另一個人也成長到最佳狀態。成長來自專注在自己的生命課題上，而不是別人的課題上。", themes:["present"] },
  { id:30, source:"愛的奇蹟課程",   page:"p.118", text:"我們自以為瞭解他人，其實是想知道別人是否值得我們的愛。", themes:["ego"] },
  { id:31, source:"愛的奇蹟課程",   page:"p.119", text:"只要我們還在期盼別人做得更好，就註定會一直失望下去。但是，當我們帶著贊同和無條件的愛選擇支持他們時，奇蹟就會在雙方身上發生。", themes:["present"] },
  { id:32, source:"愛的奇蹟課程",   page:"p.130", text:"真正的問題是，我們的創傷之深，深到極度渴望聽到這些甜言蜜語。儘管我們內心深處對這些話有疑慮，但是一聽見別人這樣說的時候，還是會把一切理性拋諸腦後。當我們飢渴，自然會飢不擇食。", themes:["ego"] },
  { id:33, source:"愛的奇蹟課程",   page:"p.137", text:"唯有把自己的黑暗帶進光明中，並予以寬恕，我們才得以繼續向前走。", themes:["present"] },
  { id:34, source:"愛的奇蹟課程",   page:"p.138", text:"不停地分析黑暗，不能帶我們進光明；只有迎向光明，才能真正進入光明。光明意味著理解，而透過理解，我們才得到療癒。", themes:["present"] },
  { id:35, source:"愛的奇蹟課程",   page:"p.139", text:"自我成長就像是一趟旅程，我們必須從痛苦的情感模式裡跳脫出來，才能進入會帶來平安的模式。", themes:["present"] },
  { id:36, source:"愛的奇蹟課程",   page:"p.145", text:"寬恕並沒有讓我變成別人家門前的腳踏墊，而是教我如何在不動怒的情況下，做出帶著尊嚴和愛的選擇。", themes:["present"] },
  { id:37, source:"愛的奇蹟課程",   page:"p.158", text:"我還是常常緊抓怨尤不放，好像抓著怨尤比放掉怨尤更幸福。這整個世界都建築在恐懼之上，這恐懼的體系不可能一夕瓦解。但是每一刻，我們都可以精進自己生命。每一次，當一個慈愛的念頭出現，這個世界就多得到一分的療癒。", themes:["ego"] },
  { id:38, source:"情緒的驚人力量", page:"p.22",  text:"通常當你發現自己不想要什麼，你就會更清楚自己要什麼。然而不論你是否知道這些，每天時時刻刻，你都在這形形色色的生活中，產生新的願望。", themes:["present"] },
  { id:39, source:"情緒的驚人力量", page:"p.46",  text:"人們最常犯的錯誤就是：我必須立刻達到目的，而且愈快愈好。這錯誤的信念，只會阻礙你對狀況的控制、並失去自我平衡。", themes:["ego"] },
  { id:40, source:"情緒的驚人力量", page:"p.117", text:"只要改變認知就能發揮巨大的力量，這或許很難令人相信，但事情就是這麼簡單。如果你能夠與眼前交往的人相處愉快，就算他不是你的理想伴侶，你還是在順流的方向上，離你的理想伴侶越來越近。然而，倘若你因為覺得找到錯的人而感到痛苦，又擔心拒絕對方會傷害他，你就會處於逆流位置，逐漸遠離心中所求。", themes:["ego","pain"] },
  { id:41, source:"情緒的驚人力量", page:"p.121", text:"你此時此刻感受到的痛苦，永遠只和一項因素有關，那就是你現在的振動狀態，主宰振動狀態的力量，即是你當下的思惟，以及你與內在之間的振動關係。與內在的自己契合，讓自己充滿愛與尊重，這麼做並不是為了對方，而是為了自己。", themes:["pain"] },
  { id:42, source:"情緒的驚人力量", page:"p.128", text:"轉化心情和正面思考絕非難事，但試圖去影響他人的行為、情緒或契合狀態，卻困難重重。請專注在自己的振動平衡，其餘就交給吸引力法則來運作。", themes:["ego"] },
  { id:43, source:"情緒的驚人力量", page:"p.130", text:"你的痛苦來自內在振動頻率的不協調，而這是你可以解決的。", themes:["pain"] },
  { id:44, source:"情緒的驚人力量", page:"p.132", text:"相信自己的快樂取決於他人的行為，就是自找苦吃，因為不管別人怎麼努力，都做不到能夠讓你保持自我契合的程度。只有你自己能夠藉由順流思惟達到這個境界。", themes:["pain"] },
  { id:45, source:"情緒的驚人力量", page:"p.148", text:"你能透過順流思惟解決負面情緒，就能找到真正通往自由的途徑——不再為控制他人的意圖所囿，全心投入唯一的任務，那就是控制自己的振動頻率。", themes:["ego"] },
];

// ─── Color System (from image: blush + lavender + warm peach) ────────────────
const C = {
  // Backgrounds
  pageBg:   "linear-gradient(145deg, #F5EEF0 0%, #EDE4EC 30%, #F2E8E0 70%, #EFE0D8 100%)",
  cardBg:   "rgba(255,255,255,0.62)",
  cardBgWarm: "rgba(255,248,244,0.7)",
  glassStroke: "rgba(200,175,185,0.3)",

  // Text
  textPrimary:   "#4A3840",
  textSecondary: "#8A7278",
  textMuted:     "#B8A0A8",
  textFaint:     "rgba(140,110,120,0.4)",

  // Accents — muted, warm
  ego:     { main:"#C09AB8", soft:"rgba(192,154,184,0.15)", border:"rgba(192,154,184,0.35)", text:"#8A6880" },
  pain:    { main:"#D4937A", soft:"rgba(212,147,122,0.15)", border:"rgba(212,147,122,0.35)", text:"#9A6050" },
  present: { main:"#94B8A0", soft:"rgba(148,184,160,0.15)", border:"rgba(148,184,160,0.35)", text:"#507060" },

  // Source dots
  src: {
    "當下的力量":     "#B09AC0",
    "魅力學":        "#90B8C8",
    "愛的奇蹟課程":  "#C09AB8",
    "情緒的驚人力量": "#A0B890",
  },

  // Buttons
  btnPrimary: "linear-gradient(135deg, rgba(192,154,184,0.45), rgba(148,184,160,0.3))",
  btnBorder:  "rgba(192,154,184,0.4)",
};

const THEME_META = {
  ego:     { label:"關於小我",  color: C.ego.main,     icon:"🌀" },
  pain:    { label:"關於痛苦",  color: C.pain.main,    icon:"🔥" },
  present: { label:"關於臨在",  color: C.present.main, icon:"🌿" },
};

// ─── Diagnosis Data ───────────────────────────────────────────────────────────
const SITUATIONS = [
  { id:"replay",    emoji:"🔁", label:"腦中一直回放",   sub:"反覆想著分手的畫面或對話" },
  { id:"phone",     emoji:"📱", label:"忍不住想傳訊息", sub:"想聯絡他/她，或一直看對方動態" },
  { id:"empty",     emoji:"🌫️", label:"感覺空洞麻木",   sub:"什麼都感覺不到，或不想做任何事" },
  { id:"breakdown", emoji:"🌊", label:"情緒突然崩潰",   sub:"眼淚或憤怒突然湧上來，控制不住" },
  { id:"why",       emoji:"❓", label:"一直問為什麼",   sub:"不斷分析原因，想找到一個答案" },
  { id:"awake",     emoji:"✨", label:"有一瞬間清醒",   sub:"感覺到某種平靜，或看見自己的狀態" },
];
const EMOTIONS = {
  replay:    ["執念難放","自責懊悔","憤怒委屈","悲傷思念"],
  phone:     ["渴望連結","焦慮不安","嫉妒恐懼","控制衝動"],
  empty:     ["麻木無感","疲憊耗盡","失去方向","與世隔絕"],
  breakdown: ["悲痛欲絕","怒火中燒","委屈難言","崩潰失控"],
  why:       ["困惑迷茫","自我懷疑","尋找意義","無法接受"],
  awake:     ["片刻平靜","自我觀察","微小希望","接納當下"],
};
const STATE_MAP = {
  replay:    { "執念難放":"ego","自責懊悔":"pain","憤怒委屈":"pain","悲傷思念":"pain" },
  phone:     { "渴望連結":"ego","焦慮不安":"pain","嫉妒恐懼":"pain","控制衝動":"ego" },
  empty:     { "麻木無感":"pain","疲憊耗盡":"pain","失去方向":"ego","與世隔絕":"pain" },
  breakdown: { "悲痛欲絕":"pain","怒火中燒":"pain","委屈難言":"pain","崩潰失控":"pain" },
  why:       { "困惑迷茫":"ego","自我懷疑":"ego","尋找意義":"ego","無法接受":"ego" },
  awake:     { "片刻平靜":"present","自我觀察":"present","微小希望":"present","接納當下":"present" },
};
const STATES = {
  ego: {
    term:"小我", plain:"執念模式", th: C.ego, icon:"🌀",
    tagline:"你的心智正在抵抗「現在」",
    description:"小我活在過去的記憶或對未來的恐懼裡。此刻，你的思緒不斷製造關於「他/她」的故事，試圖找到意義或掌控感。這不是你的錯——這是所有人類共有的心智運作模式。",
    practice_title:"觀察練習｜2分鐘",
    practice:["找一個舒適的姿勢，輕輕閉上眼睛。","注意你的心智正在說什麼故事。不需要停止它，只是注意到：「啊，我的小我又在說故事了。」","把注意力帶到雙腳踩在地板上的感覺。感受重力。你在這裡。","每次心智漂走，就溫柔地把它帶回腳底的感受。"],
    quoteTheme:"ego",
  },
  pain: {
    term:"痛苦之身", plain:"情緒風暴", th: C.pain, icon:"🔥",
    tagline:"情緒正在穿越你，而不是摧毀你",
    description:"痛苦之身是身體裡積累的情緒能量，在失戀時會被強烈激活。你感受到的這一切——眼淚、憤怒、空洞——都是它在尋找出口。最重要的是：不要壓制它，也不要完全認同它。你可以觀察它。",
    practice_title:"情緒釋放練習｜3分鐘",
    practice:["把一隻手放在胸口，感受這個情緒在身體的哪個位置。","對自己說：「我注意到我的身體裡有一種感覺。」（不說「我很難過」，而是「有難過的感覺」）","深吸一口氣，呼氣時想像把這個感覺稍微鬆開一點點。不需要消除它，只是給它空間。","重複三次，然後輕輕睜開眼睛。"],
    quoteTheme:"pain",
  },
  present: {
    term:"臨在", plain:"清醒時刻", th: C.present, icon:"🌿",
    tagline:"你正在觸碰真實的自己",
    description:"臨在是超越小我的那個「覺知」。此刻你感受到的平靜或觀察力，不是因為問題消失了——而是因為你短暫地從故事裡出來了。這一刻非常珍貴，值得好好深化。",
    practice_title:"深化臨在練習｜3分鐘",
    practice:["注意到你現在能「觀察自己狀態」這件事本身。那個在觀察的，是誰？","感受一下這個「觀察者」的質感：它安靜、寬廣、不評判。","讓自己在這個空間多停留一會兒。不需要做什麼，只是存在。","可以問自己：「現在這一刻，除了思想和情緒，還有什麼？」"],
    quoteTheme:"present",
  },
};

function getRandQuote(theme, excludeId) {
  const pool = QUOTES.filter(q => q.themes.includes(theme) && q.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

// ─── Shared UI primitives ─────────────────────────────────────────────────────

const card = (extra={}) => ({
  background: C.cardBg,
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: `1px solid ${C.glassStroke}`,
  borderRadius: 18,
  boxShadow: "0 4px 24px rgba(160,120,130,0.1)",
  ...extra,
});

function BackBtn({ onClick }) {
  return (
    <button onClick={onClick} style={{ background:"none", border:"none", color:C.textMuted, fontSize:18, cursor:"pointer", padding:0, lineHeight:1 }}>←</button>
  );
}

function PrimaryBtn({ onClick, children, disabled }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width:"100%", padding:"15px", borderRadius:14,
      background: C.btnPrimary, border:`1.5px solid ${C.btnBorder}`,
      color: C.ego.text, fontSize:15, fontWeight:600,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily:"'Noto Serif TC',serif",
      opacity: disabled ? 0.5 : 1, transition:"all 0.2s ease",
      boxShadow:"0 2px 12px rgba(192,154,184,0.2)",
    }}>{children}</button>
  );
}

function SituationCard({ item, selected, onSelect }) {
  const active = selected === item.id;
  return (
    <button onClick={() => onSelect(item.id)} style={{
      ...card(),
      background: active ? "rgba(192,154,184,0.22)" : C.cardBg,
      border: `1.5px solid ${active ? "rgba(192,154,184,0.5)" : C.glassStroke}`,
      padding:"13px 15px", cursor:"pointer", textAlign:"left",
      transition:"all 0.22s ease", display:"flex", alignItems:"flex-start", gap:12,
    }}>
      <span style={{ fontSize:20, lineHeight:1, marginTop:2 }}>{item.emoji}</span>
      <div>
        <div style={{ color: active ? C.ego.text : C.textPrimary, fontSize:14, fontWeight:600, fontFamily:"'Noto Serif TC',serif" }}>{item.label}</div>
        <div style={{ color:C.textMuted, fontSize:12, marginTop:2, fontFamily:"'Noto Sans TC',sans-serif" }}>{item.sub}</div>
      </div>
    </button>
  );
}

function EmotionChip({ label, selected, onSelect }) {
  const active = selected === label;
  return (
    <button onClick={() => onSelect(label)} style={{
      background: active ? "rgba(192,154,184,0.25)" : "rgba(255,255,255,0.5)",
      border: `1.5px solid ${active ? "rgba(192,154,184,0.6)" : "rgba(200,175,185,0.3)"}`,
      borderRadius:30, padding:"8px 16px",
      color: active ? C.ego.text : C.textSecondary,
      fontSize:13, fontFamily:"'Noto Sans TC',sans-serif",
      cursor:"pointer", transition:"all 0.2s ease", whiteSpace:"nowrap",
      boxShadow: active ? "0 2px 10px rgba(192,154,184,0.2)" : "none",
    }}>{label}</button>
  );
}

// ─── Quote card (flip) ────────────────────────────────────────────────────────
function QuoteRevealCard({ quote, th }) {
  const [flipped, setFlipped] = useState(false);
  const [current, setCurrent] = useState(quote);
  const dot = C.src[current.source];

  return (
    <div>
      <div style={{ perspective:1000, width:"100%", height:300, cursor: flipped?"default":"pointer", marginBottom:10 }}
        onClick={!flipped ? () => setFlipped(true) : undefined}>
        <div style={{ position:"relative", width:"100%", height:"100%", transformStyle:"preserve-3d", transform: flipped?"rotateY(180deg)":"rotateY(0deg)", transition:"transform 0.65s cubic-bezier(0.4,0,0.2,1)" }}>

          {/* Back */}
          <div style={{ position:"absolute", inset:0, backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden",
            borderRadius:20, background:`linear-gradient(145deg, ${th.soft.replace("0.15","0.35")}, rgba(255,248,244,0.9))`,
            border:`1.5px solid ${th.border}`,
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:14,
            boxShadow:`0 8px 32px rgba(160,120,130,0.15), 0 0 0 1px ${th.border}`,
          }}>
            <div style={{ width:70, height:70, borderRadius:"50%", background:`${th.soft}`, border:`1px solid ${th.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>✦</div>
            <p style={{ color:th.text, fontSize:13, margin:0, fontFamily:"'Noto Serif TC',serif", letterSpacing:"0.1em" }}>你現在最需要的一段話</p>
            <p style={{ color:C.textMuted, fontSize:11, margin:0, fontFamily:"'Noto Sans TC',sans-serif", letterSpacing:"0.2em" }}>點擊翻牌</p>
          </div>

          {/* Front */}
          <div style={{ position:"absolute", inset:0, backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden",
            transform:"rotateY(180deg)", borderRadius:20,
            background:"rgba(255,252,250,0.88)",
            border:`1.5px solid ${th.border}`,
            padding:"22px",
            display:"flex", flexDirection:"column", justifyContent:"space-between",
            boxShadow:`0 8px 32px rgba(160,120,130,0.15)`,
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
              <span style={{ fontSize:10, letterSpacing:"0.12em", color:C.textMuted, fontFamily:"'Noto Sans TC',sans-serif", flexShrink:0 }}>《{current.source}》{current.page}</span>
              <div style={{ display:"flex", gap:4, flexWrap:"wrap", justifyContent:"flex-end" }}>
                {current.themes.map(t => (
                  <span key={t} style={{ fontSize:10, padding:"2px 8px", borderRadius:20, background:`${THEME_META[t].color}18`, border:`1px solid ${THEME_META[t].color}40`, color:THEME_META[t].color, fontFamily:"'Noto Sans TC',sans-serif" }}>
                    {THEME_META[t].icon}
                  </span>
                ))}
              </div>
            </div>
            <p style={{ color:C.textPrimary, fontSize:15, lineHeight:1.9, margin:"10px 0", fontFamily:"'Noto Serif TC',serif", letterSpacing:"0.03em", flex:1, display:"flex", alignItems:"center" }}>
              {current.text}
            </p>
            <div style={{ height:1, background:`linear-gradient(to right, transparent, ${dot}60, transparent)` }} />
          </div>
        </div>
      </div>

      {flipped && (
        <button onClick={() => { setCurrent(getRandQuote(quote.themes[0], current.id)); }} style={{
          width:"100%", padding:"10px", borderRadius:12,
          background:"rgba(255,255,255,0.5)", border:`1px solid ${C.glassStroke}`,
          color:C.textMuted, fontSize:12, cursor:"pointer", fontFamily:"'Noto Sans TC',sans-serif",
        }}>換一張 ↺</button>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [situation, setSituation] = useState(null);
  const [emotion, setEmotion] = useState(null);
  const [stateKey, setStateKey] = useState(null);
  const [matchedQuote, setMatchedQuote] = useState(null);
  const [showPractice, setShowPractice] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const diagnose = () => {
    const key = STATE_MAP[situation]?.[emotion] || "ego";
    setStateKey(key);
    setMatchedQuote(getRandQuote(STATES[key].quoteTheme));
    setShowPractice(false);
    setScreen("result");
  };

  const reset = () => { setSituation(null); setEmotion(null); setStateKey(null); setMatchedQuote(null); setShowPractice(false); setScreen("diagnose"); };

  const state = stateKey ? STATES[stateKey] : null;

  return (
    <div style={{ minHeight:"100vh", background:C.pageBg, display:"flex", justifyContent:"center", padding:"0 0 70px", fontFamily:"'Noto Sans TC',sans-serif" }}>
      {/* Soft orbs matching image palette */}
      <div style={{ position:"fixed", top:"-5%", left:"-8%", width:380, height:380, borderRadius:"50%", background:"radial-gradient(circle, rgba(210,185,215,0.35) 0%, transparent 65%)", pointerEvents:"none" }} />
      <div style={{ position:"fixed", bottom:"5%", right:"-5%", width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle, rgba(230,195,175,0.3) 0%, transparent 65%)", pointerEvents:"none" }} />
      <div style={{ position:"fixed", top:"45%", right:"10%", width:180, height:180, borderRadius:"50%", background:"radial-gradient(circle, rgba(200,220,200,0.2) 0%, transparent 65%)", pointerEvents:"none" }} />

      <div style={{ width:"100%", maxWidth:480, padding:"0 20px", opacity: mounted?1:0, transition:"opacity 0.5s ease" }}>

        {/* ── HOME ── */}
        {screen === "home" && (
          <div>
            <div style={{ textAlign:"center", padding:"52px 0 36px" }}>
              <div style={{ fontSize:11, letterSpacing:"0.22em", color:C.textFaint, marginBottom:12 }}>靈性診間 · 失戀戒斷</div>
              <h1 style={{ fontSize:27, fontWeight:700, margin:"0 0 12px", fontFamily:"'Noto Serif TC',serif", color:C.textPrimary, lineHeight:1.35 }}>
                失戀，是覺醒的入口
              </h1>
              <p style={{ color:C.textSecondary, fontSize:14, lineHeight:1.8, margin:0 }}>
                每一次心碎，都是一次看見自己的機會。<br/>選擇你現在需要的陪伴。
              </p>
            </div>

            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {[
                { icon:"🔍", title:"每日狀態診斷", sub:"辨別你現在是小我、痛苦之身還是臨在，找到最適合的練習", screen:"diagnose", accent: C.ego },
                { icon:"✦",  title:"佳句抽牌",     sub:"從四本智慧之書中，抽一張你現在需要的文字",           screen:"cards",   accent: C.pain },
              ].map(item => (
                <button key={item.screen} onClick={() => setScreen(item.screen)} style={{
                  ...card({ padding:"20px 22px", cursor:"pointer", textAlign:"left", display:"block", width:"100%", transition:"all 0.2s ease" }),
                  background: `linear-gradient(135deg, rgba(255,255,255,0.7), rgba(255,248,244,0.6))`,
                }}>
                  <div style={{ fontSize:22, marginBottom:6 }}>{item.icon}</div>
                  <div style={{ color:C.textPrimary, fontSize:16, fontWeight:600, fontFamily:"'Noto Serif TC',serif", marginBottom:4 }}>{item.title}</div>
                  <div style={{ color:C.textSecondary, fontSize:12 }}>{item.sub}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── DIAGNOSE ── */}
        {screen === "diagnose" && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:"32px 0 20px" }}>
              <BackBtn onClick={() => setScreen("home")} />
              <div>
                <h2 style={{ color:C.textPrimary, fontSize:18, fontWeight:700, margin:0, fontFamily:"'Noto Serif TC',serif" }}>每日狀態診斷</h2>
                <p style={{ color:C.textMuted, fontSize:12, margin:0 }}>此刻，你在哪裡？</p>
              </div>
            </div>

            <div style={{ display:"flex", gap:6, marginBottom:24 }}>
              {[1,2].map(i => <div key={i} style={{ height:3, flex:1, borderRadius:2, background: (i===1&&situation)||(i===2&&emotion) ? C.ego.main : "rgba(192,154,184,0.2)", transition:"all 0.3s ease" }} />)}
            </div>

            <h3 style={{ color:C.textPrimary, fontSize:15, fontWeight:600, margin:"0 0 13px", fontFamily:"'Noto Serif TC',serif" }}>此刻，最符合你狀態的是？</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:22 }}>
              {SITUATIONS.map(item => <SituationCard key={item.id} item={item} selected={situation} onSelect={id => { setSituation(id); setEmotion(null); }} />)}
            </div>

            {situation && (
              <div style={{ animation:"fadeUp 0.35s ease" }}>
                <h3 style={{ color:C.textPrimary, fontSize:15, fontWeight:600, margin:"0 0 12px", fontFamily:"'Noto Serif TC',serif" }}>這個感覺更接近哪個？</h3>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:20 }}>
                  {EMOTIONS[situation].map(e => <EmotionChip key={e} label={e} selected={emotion} onSelect={setEmotion} />)}
                </div>
                {emotion && <PrimaryBtn onClick={diagnose}>看診斷結果 →</PrimaryBtn>}
              </div>
            )}
          </div>
        )}

        {/* ── RESULT ── */}
        {screen === "result" && state && matchedQuote && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:"32px 0 20px" }}>
              <BackBtn onClick={reset} />
              <div>
                <h2 style={{ color:C.textPrimary, fontSize:18, fontWeight:700, margin:0, fontFamily:"'Noto Serif TC',serif" }}>診斷結果</h2>
                <p style={{ color:C.textMuted, fontSize:12, margin:0 }}>你現在的狀態</p>
              </div>
            </div>

            {/* State badge */}
            <div style={{ ...card({ padding:"22px", marginBottom:12, textAlign:"center" }), background: `linear-gradient(135deg, ${state.th.soft.replace("0.15","0.3")}, rgba(255,252,250,0.8))`, border:`1.5px solid ${state.th.border}` }}>
              <div style={{ fontSize:30, marginBottom:6 }}>{state.icon}</div>
              <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:10, marginBottom:6 }}>
                <span style={{ color:state.th.text, fontSize:20, fontWeight:700, fontFamily:"'Noto Serif TC',serif" }}>{state.term}</span>
                <span style={{ color:C.textMuted }}>·</span>
                <span style={{ color:C.textSecondary, fontSize:14, fontFamily:"'Noto Serif TC',serif" }}>{state.plain}</span>
              </div>
              <p style={{ color:C.textSecondary, fontSize:12, margin:0, fontStyle:"italic" }}>{state.tagline}</p>
            </div>

            {/* Description */}
            <div style={{ ...card({ padding:"18px", marginBottom:12 }) }}>
              <p style={{ color:C.textSecondary, fontSize:14, lineHeight:1.8, margin:0 }}>{state.description}</p>
            </div>

            {/* Practice toggle */}
            <button onClick={() => setShowPractice(!showPractice)} style={{
              width:"100%", padding:"13px", borderRadius:13,
              background: showPractice ? state.th.soft : "rgba(255,255,255,0.55)",
              border:`1.5px solid ${showPractice ? state.th.border : C.glassStroke}`,
              color: showPractice ? state.th.text : C.textSecondary,
              fontSize:13, fontWeight:600, cursor:"pointer", marginBottom:12,
              fontFamily:"'Noto Serif TC',serif", transition:"all 0.22s ease",
            }}>
              {showPractice ? "▾ " : "▸ "}{state.practice_title}
            </button>

            {showPractice && (
              <div style={{ ...card({ padding:"18px", marginBottom:12, border:`1px solid ${state.th.border}` }), animation:"fadeUp 0.35s ease" }}>
                {state.practice.map((text, i) => (
                  <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:10 }}>
                    <div style={{ width:22, height:22, borderRadius:"50%", background:state.th.soft, border:`1px solid ${state.th.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:state.th.text, flexShrink:0, marginTop:1 }}>{i+1}</div>
                    <p style={{ color:C.textSecondary, fontSize:13, lineHeight:1.75, margin:0 }}>{text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Divider */}
            <div style={{ display:"flex", alignItems:"center", gap:10, margin:"18px 0 14px" }}>
              <div style={{ flex:1, height:1, background:"rgba(192,154,184,0.2)" }} />
              <span style={{ color:C.textMuted, fontSize:11, letterSpacing:"0.15em", fontFamily:"'Noto Sans TC',sans-serif", whiteSpace:"nowrap" }}>✦ 宇宙給你的一段話</span>
              <div style={{ flex:1, height:1, background:"rgba(192,154,184,0.2)" }} />
            </div>

            <QuoteRevealCard quote={matchedQuote} th={state.th} />

            {/* CTA */}
            <div style={{ ...card({ padding:"15px 18px", marginTop:12, cursor:"pointer" }), background:"linear-gradient(135deg,rgba(192,154,184,0.15),rgba(148,184,160,0.1))" }}>
              <p style={{ color:C.textSecondary, fontSize:12, margin:0, lineHeight:1.6 }}>✦ 深入探索「{state.term}」的28天覺醒課程 →</p>
            </div>

            <button onClick={() => setScreen("home")} style={{ width:"100%", padding:"12px", borderRadius:12, background:"transparent", border:`1px solid ${C.glassStroke}`, color:C.textMuted, fontSize:12, cursor:"pointer", marginTop:10, fontFamily:"'Noto Sans TC',sans-serif" }}>回首頁</button>
          </div>
        )}

        {/* ── CARDS ── */}
        {screen === "cards" && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:"32px 0 20px" }}>
              <BackBtn onClick={() => setScreen("home")} />
              <div>
                <h2 style={{ color:C.textPrimary, fontSize:18, fontWeight:700, margin:0, fontFamily:"'Noto Serif TC',serif" }}>佳句抽牌</h2>
                <p style={{ color:C.textMuted, fontSize:12, margin:0 }}>今天，宇宙想說什麼？</p>
              </div>
            </div>
            <FreeCardDeck onGoDiagnose={() => setScreen("diagnose")} />
          </div>
        )}

        <div style={{ textAlign:"center", marginTop:36 }}>
          <p style={{ color:C.textFaint, fontSize:11, letterSpacing:"0.1em" }}>靈性診間 · 失戀戒斷</p>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@400;600;700&family=Noto+Sans+TC:wght@300;400;600&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse  { 0%,100%{opacity:.4;transform:translateY(0)} 50%{opacity:.7;transform:translateY(-3px)} }
        button:hover { opacity:0.84; }
        *{box-sizing:border-box}
      `}</style>
    </div>
  );
}

// ─── Free Card Deck ───────────────────────────────────────────────────────────
function FreeCardDeck({ onGoDiagnose }) {
  const FILTERS = [
    { key:"all",     label:"全部",    color:"#B094C0" },
    { key:"ego",     label:"關於小我", color: C.ego.main },
    { key:"pain",    label:"關於痛苦", color: C.pain.main },
    { key:"present", label:"關於臨在", color: C.present.main },
  ];

  const [filter, setFilter] = useState("all");
  const [quote, setQuote] = useState(() => QUOTES[Math.floor(Math.random()*QUOTES.length)]);
  const [flipped, setFlipped] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [count, setCount] = useState(0);

  const getPool = f => f==="all" ? QUOTES : QUOTES.filter(q=>q.themes.includes(f));

  const draw = (f) => {
    const af = f!==undefined ? f : filter;
    if (animating) return;
    setAnimating(true); setFlipped(false);
    setTimeout(() => {
      const pool = getPool(af).filter(q=>q.id!==quote.id);
      setQuote(pool[Math.floor(Math.random()*pool.length)]);
      setCount(c=>c+1); setAnimating(false);
    }, 380);
  };

  const dot = C.src[quote.source];

  return (
    <div>
      {/* Filter pills */}
      <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:20 }}>
        {FILTERS.map(f => (
          <button key={f.key} onClick={() => { setFilter(f.key); draw(f.key); }} style={{
            padding:"7px 14px", borderRadius:30, fontSize:12,
            background: filter===f.key ? `${f.color}20` : "rgba(255,255,255,0.55)",
            border:`1.5px solid ${filter===f.key ? f.color+"55" : "rgba(200,175,185,0.3)"}`,
            color: filter===f.key ? f.color : C.textSecondary,
            cursor:"pointer", transition:"all 0.2s ease", fontFamily:"'Noto Sans TC',sans-serif",
          }}>{f.label}</button>
        ))}
      </div>

      {/* Card */}
      <div style={{ perspective:1000, width:"100%", height:340, cursor:flipped?"default":"pointer", marginBottom:14 }}
        onClick={!flipped ? () => setFlipped(true) : undefined}>
        <div style={{ position:"relative", width:"100%", height:"100%", transformStyle:"preserve-3d", transform:flipped?"rotateY(180deg)":"rotateY(0deg)", transition:"transform 0.65s cubic-bezier(0.4,0,0.2,1)" }}>

          {/* Back */}
          <div style={{ position:"absolute", inset:0, backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden",
            borderRadius:22, background:"linear-gradient(145deg, rgba(225,205,220,0.6), rgba(240,225,215,0.7))",
            border:`1.5px solid rgba(200,175,185,0.4)`,
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18,
            boxShadow:"0 8px 32px rgba(160,120,130,0.15)",
          }}>
            <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.5)", border:"1px solid rgba(200,175,185,0.4)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ width:54, height:54, borderRadius:"50%", background:"linear-gradient(135deg,rgba(192,154,184,0.3),rgba(148,184,160,0.2))", border:"1px solid rgba(200,175,185,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, color:C.textSecondary }}>✦</div>
            </div>
            <p style={{ color:C.textSecondary, fontSize:12, letterSpacing:"0.22em", margin:0, fontFamily:"'Noto Sans TC',sans-serif" }}>點擊翻牌</p>
            <div style={{ display:"flex", gap:7 }}>
              {Object.values(C.src).map((c,i)=><div key={i} style={{ width:6,height:6,borderRadius:"50%",background:c,opacity:0.6 }} />)}
            </div>
          </div>

          {/* Front */}
          <div style={{ position:"absolute", inset:0, backfaceVisibility:"hidden", WebkitBackfaceVisibility:"hidden",
            transform:"rotateY(180deg)", borderRadius:22,
            background:"rgba(255,252,250,0.9)", border:`1.5px solid ${dot}40`,
            padding:"22px", display:"flex", flexDirection:"column", justifyContent:"space-between",
            boxShadow:`0 8px 32px rgba(160,120,130,0.15), 0 0 0 1px ${dot}20`,
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }}>
              <span style={{ fontSize:10, letterSpacing:"0.12em", color:C.textMuted, fontFamily:"'Noto Sans TC',sans-serif", flexShrink:0 }}>《{quote.source}》{quote.page}</span>
              <div style={{ display:"flex", gap:4, flexWrap:"wrap", justifyContent:"flex-end" }}>
                {quote.themes.map(t=>(
                  <span key={t} style={{ fontSize:10, padding:"2px 8px", borderRadius:20, background:`${THEME_META[t].color}18`, border:`1px solid ${THEME_META[t].color}40`, color:THEME_META[t].color, fontFamily:"'Noto Sans TC',sans-serif" }}>{THEME_META[t].icon} {THEME_META[t].label}</span>
                ))}
              </div>
            </div>
            <p style={{ color:C.textPrimary, fontSize:15.5, lineHeight:1.9, margin:"10px 0", fontFamily:"'Noto Serif TC',serif", letterSpacing:"0.03em", flex:1, display:"flex", alignItems:"center" }}>{quote.text}</p>
            <div style={{ height:1, background:`linear-gradient(to right,transparent,${dot}55,transparent)` }} />
          </div>
        </div>
      </div>

      {count > 0 && <p style={{ textAlign:"center", color:C.textFaint, fontSize:11, margin:"0 0 12px", fontFamily:"'Noto Sans TC',sans-serif" }}>今日已抽 {count} 張</p>}

      {!flipped
        ? <div style={{ textAlign:"center", color:C.textMuted, fontSize:12, padding:"6px 0", animation:"pulse 2.5s ease-in-out infinite" }}>↑ 點擊牌面翻牌</div>
        : (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <PrimaryBtn onClick={() => draw()} disabled={animating}>再抽一張 ✦</PrimaryBtn>
            <div style={{ ...card({ padding:"13px 16px", cursor:"pointer" }), background:"linear-gradient(135deg,rgba(192,154,184,0.12),rgba(148,184,160,0.08))" }}>
              <p style={{ color:C.textSecondary, fontSize:12, margin:0, lineHeight:1.6 }}>✦ 想深入探索這句話背後的練習？解鎖28天覺醒課程 →</p>
            </div>
          </div>
        )
      }

      <div style={{ marginTop:20, ...card({ padding:"14px 16px", textAlign:"center" }) }}>
        <p style={{ color:C.textSecondary, fontSize:12, margin:0, lineHeight:1.7, fontFamily:"'Noto Serif TC',serif" }}>
          想讓牌卡更精準找到你？<br/>
          <span onClick={onGoDiagnose} style={{ color:C.ego.text, cursor:"pointer", textDecoration:"underline", textDecorationColor:"rgba(192,154,184,0.4)" }}>先做「每日狀態診斷」，讓宇宙給你專屬的一句話 ✦</span>
        </p>
      </div>
    </div>
  );
}
