const translations={
  "en": [
    "Films",
    "Extras",
    "Different universes. Different stories. Always them.",
    "Christmas Special · Romantic Comedy",
    "In my universe, perhaps this is how they finally confessed their feelings to each other.",
    "Watch on X",
    "Music Video",
    "Solo cut from All Natural",
    "Outtakes from All Natural",
    "RBMK fan films by Yi",
    "Language",
    "Extras",
    "Original work by",
    "X",
    "Douyin",
    "Bilibili",
    "Xiaohongshu"
  ],
  "zh-CN": [
    "正片",
    "花絮",
    "不同的世界，不同的故事，永远是他们。",
    "圣诞告白篇 · 浪漫喜剧",
    "在我的世界里，也许他们就是这样向彼此告白的。",
    "在 X 观看",
    "音乐短片",
    "《All Natural》单人剪辑",
    "《All Natural》花絮",
    "Yi 的 RBMK 同人短片",
    "语言",
    "特别剪辑与花絮",
    "原作",
    "X",
    "抖音",
    "哔哩哔哩",
    "小红书"
  ],
  "ko": [
    "본편",
    "보너스",
    "다른 세계, 다른 이야기. 언제나 그 두 사람.",
    "크리스마스 특집 · 로맨틱 코미디",
    "내가 그려 본 세계에서 두 사람은 아마 이렇게 서로에게 마음을 고백했을 거예요.",
    "X에서 보기",
    "뮤직비디오",
    "〈All Natural〉 솔로 편집본",
    "〈All Natural〉 NG 모음",
    "Yi의 RBMK 팬 필름",
    "언어",
    "스페셜 영상과 NG 모음",
    "원작",
    "엑스",
    "더우인",
    "빌리빌리",
    "샤오훙수"
  ],
  "ja": [
    "本編",
    "特典",
    "違う世界、違う物語。いつだって、このふたり。",
    "クリスマス特別編 · ラブコメディ",
    "私の描く世界では、ふたりはきっとこんなふうに、お互いの気持ちを打ち明けたんだと思います。",
    "Xで見る",
    "ミュージックビデオ",
    "『All Natural』のソロ映像",
    "『All Natural』のNG集",
    "Yi の RBMK ファンムービー",
    "言語",
    "特別映像とNG集",
    "原作",
    "エックス",
    "抖音（ドウイン）",
    "ビリビリ",
    "小紅書（シャオホンシュー）"
  ],
  "es": [
    "Películas",
    "Extras",
    "Distintos universos. Distintas historias. Siempre ellos.",
    "Especial de Navidad · Comedia romántica",
    "En mi universo, quizá fue así como por fin se confesaron lo que sentían el uno por el otro.",
    "Ver en X",
    "Videoclip",
    "Edición en solitario de All Natural",
    "Tomas falsas de All Natural",
    "Cortos de fans de RBMK por Yi",
    "Idioma",
    "Extras",
    "Obra original de",
    "X",
    "Douyin",
    "Bilibili",
    "Xiaohongshu"
  ],
  "id": [
    "Film",
    "Ekstra",
    "Semesta berbeda. Cerita berbeda. Selalu mereka berdua.",
    "Spesial Natal · Komedi romantis",
    "Di semestaku, mungkin beginilah akhirnya mereka saling mengungkapkan perasaan.",
    "Tonton di X",
    "Video musik",
    "Klip solo dari All Natural",
    "Cuplikan lucu dari All Natural",
    "Film penggemar RBMK karya Yi",
    "Bahasa",
    "Klip spesial dan cuplikan lucu",
    "Karya asli oleh",
    "X",
    "Douyin",
    "Bilibili",
    "Xiaohongshu"
  ]
};
const menu=document.querySelector('#lang');
function switchLanguage(code){
 if(!Object.hasOwn(translations,code))code='en';
 const t=translations[code];
 document.documentElement.lang=menu.value=code;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t[el.dataset.t]);
 menu.setAttribute('aria-label',t[10]);
 try{localStorage.setItem('archiveLanguage',code)}catch{}
}
menu.addEventListener('change',()=>switchLanguage(menu.value));
let choice='en';try{choice=localStorage.getItem('archiveLanguage')||'en'}catch{}
switchLanguage(choice);
