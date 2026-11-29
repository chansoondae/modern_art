import type { Lang } from "./types";

/* 해설 아래 ‘함께 보기’ — 해설이 언급하는 다른 작품·자료
   - work:  전시 안의 다른 작품 (썸네일 + 그 작품으로 이동)
   - image: 전시에 없는 작품·자료. public/related/{id}.jpg (큰 이미지), public/related/thumbs/{id}.jpg (썸네일)
            모두 Wikimedia Commons의 퍼블릭 도메인 또는 공개 라이선스 파일. CC BY-SA는 사진가를 credit에 밝힘
   - link:  저작권이 남아 있어 이미지를 싣지 않는 대상 → 외부 페이지로만 연결 */
type L = Record<Lang, string>;

export type Related =
  | { kind: "work"; no: number; why: L }
  | { kind: "image"; id: string; title: L; credit: L; license: string; source?: string; why: L }
  | { kind: "link"; href: string; title: L; why: L };

const w = (no: number, ko: string, en: string): Related => ({ kind: "work", no, why: { ko, en } });
const cm = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

export const RELATED: Record<number, Related[]> = {
  1: [
    w(15, "같은 템스강, 워털루 다리", "The same Thames: Waterloo Bridge"),
  ],
  2: [
    {
      kind: "image",
      id: "rhone-stats",
      title: { ko: "론 빙하 길이 변화 (1880년 이후)", en: "Change in length of the Rhone Glacier since 1880" },
      credit: { ko: "그래프: Dake / Wikimedia Commons", en: "Graph: Dake / Wikimedia Commons" },
      license: "CC BY-SA 3.0",
      source: cm("Rhone glacier stats.svg"),
      why: { ko: "빙하가 얼마나 물러났는지", en: "How far the glacier has retreated" },
    },
    w(28, "150년 뒤 발로통이 그린 알프스의 얼음", "Alpine ice painted by Vallotton 150 years later"),
  ],
  3: [w(13, "제자 쥔트의 숲", "The forest of his pupil Zünd")],
  4: [
    {
      kind: "image",
      id: "gotthardpost",
      title: { ko: "루돌프 콜러, 〈고트하르트 우편마차〉, 1873", en: "Rudolf Koller, The Gotthard Post, 1873" },
      credit: { ko: "쿤스트하우스 취리히", en: "Kunsthaus Zürich" },
      license: "Public domain",
      source: cm("Rudolf Koller - Die Gotthardpost - 639 - Kunsthaus Zürich.jpg"),
      why: { ko: "해설에 나오는 콜러의 대표작", en: "Koller's best-known work, mentioned in the guide" },
    },
  ],
  12: [w(23, "그녀가 기증한 아미에트의 그림", "The Amiet painting she donated")],
  13: [w(3, "스승 칼람의 폭풍", "The storm of his teacher Calame")],
  15: [w(1, "같은 템스강, 국회의사당", "The same Thames: the Houses of Parliament")],
  16: [w(25, "친구 발로통의 실내 풍경", "An interior by his friend Vallotton")],
  17: [
    {
      kind: "image",
      id: "little-dancer",
      title: { ko: "에드가 드가, 〈14세의 어린 무용수〉, 1878–81년 원형", en: "Edgar Degas, Little Dancer Aged Fourteen, modelled 1878–81" },
      credit: { ko: "메트로폴리탄 미술관", en: "The Metropolitan Museum of Art" },
      license: "CC0",
      source: cm("The Little Fourteen-Year-Old Dancer MET DP-14939-005.jpg"),
      why: { ko: "드가가 생전에 공개한 유일한 조각", en: "The only sculpture Degas exhibited in his lifetime" },
    },
  ],
  19: [
    {
      kind: "image",
      id: "meerson-matisse",
      title: { ko: "올가 미어슨, 〈앙리 마티스〉, 1911", en: "Olga Meerson, Henri Matisse, 1911" },
      credit: { ko: "올가 미어슨", en: "Olga Meerson" },
      license: "Public domain",
      source: cm("Olga Meerson Matisse.jpg"),
      why: { ko: "모델이 거꾸로 스승을 그린 초상", en: "The model's portrait of her teacher" },
    },
    w(24, "로댕의 매끈한 몸과 비교", "Compare Rodin's smooth body"),
    w(20, "같은 시기 마티스의 그림", "A Matisse painting of the same years"),
  ],
  20: [
    w(19, "같은 시기 마티스의 조각", "A Matisse sculpture of the same years"),
  ],
  22: [
    {
      kind: "link",
      href: "https://www.zuerich.com/en/visit/attractions/marc-chagalls-church-windows-at-the-fraumunster",
      title: { ko: "프라우뮌스터의 샤갈 스테인드글라스 (취리히 관광청)", en: "Chagall's stained glass at the Fraumünster (Zürich Tourism)" },
      why: { ko: "창 사진은 관광청 페이지에서 볼 수 있습니다 (저작권 때문에 여기 싣지 않음)", en: "Photos on the Zürich Tourism page (not reproduced here for copyright reasons)" },
    },
  ],
  23: [
    w(12, "이 그림을 기증한 화가 뢰더슈타인", "Roederstein, the painter who donated it"),
    w(79, "아미에트가 대부였던 알베르토 자코메티", "Alberto Giacometti, Amiet's godson"),
  ],
  24: [w(19, "로댕과 반대로 간 마티스", "Matisse, who went the other way from Rodin"), w(66, "로댕의 작업실을 떠난 브랑쿠시", "Brancusi, who left Rodin's studio")],
  25: [
    {
      kind: "image",
      id: "intimites",
      title: { ko: "펠릭스 발로통, 〈앵티미테〉 연작 중, 1898", en: "Félix Vallotton, from the Intimités series, 1898" },
      credit: { ko: "목판화", en: "Woodcut" },
      license: "Public domain",
      source: cm("Felix Vallotton Interior with Couple and Screen (Intimacy).jpg"),
      why: { ko: "발로통의 목판화 연작", en: "Vallotton's woodcut series" },
    },
    w(16, "발로통을 찾아온 친구 뷔야르의 풍경", "A landscape by his visiting friend Vuillard"),
    w(26, "같은 화가의 자화상", "The painter's self-portrait"),
  ],
  26: [w(25, "같은 화가의 실내 풍경", "An interior by the same painter"), w(27, "같은 화가의 노을", "A sunset by the same painter")],
  27: [
    {
      kind: "image",
      id: "verdun",
      title: { ko: "펠릭스 발로통, 〈베르됭〉, 1917", en: "Félix Vallotton, Verdun, 1917" },
      credit: { ko: "파리 군사박물관", en: "Musée de l'Armée, Paris" },
      license: "Public domain",
      source: cm("Félix Vallotton, 1917 - Verdun.jpg"),
      why: { ko: "같은 해에 그린 전쟁 그림", en: "His war painting from the same year" },
    },
    w(26, "같은 화가의 자화상", "The painter's self-portrait"),
  ],
  28: [w(2, "150년 전의 론 빙하", "The Rhone Glacier, 150 years earlier")],
  31: [w(32, "퓨즐리가 번역한 학자, 빙켈만", "Winckelmann, the scholar Fuseli translated")],
  32: [w(31, "빙켈만을 번역한 퓨즐리의 그림", "A painting by Fuseli, Winckelmann's translator")],
  33: [
    w(71, "뵈클린에게 빠졌던 데 키리코", "De Chirico, who fell for Böcklin"),
    w(35, "뵈클린의 제자 벨티", "Welti, Böcklin's pupil"),
  ],
  34: [
    {
      kind: "image",
      id: "toteninsel",
      title: { ko: "아르놀트 뵈클린, 〈죽음의 섬〉, 1880", en: "Arnold Böcklin, Isle of the Dead, 1880" },
      credit: { ko: "바젤 미술관", en: "Kunstmuseum Basel" },
      license: "Public domain",
      source: cm("Arnold Böcklin - Die Toteninsel I (Kunstmuseum, Basel).jpg"),
      why: { ko: "라흐마니노프를 움직인 그림", en: "The painting that moved Rachmaninoff" },
    },
    w(75, "이 그림에서 영감을 받은 달리", "Dalí, inspired by Böcklin"),
    w(71, "뵈클린에게 빠졌던 데 키리코", "De Chirico, who fell for Böcklin"),
  ],
  35: [
    {
      kind: "image",
      id: "landsgemeinde",
      title: { ko: "알베르트 벨티, 〈란츠게마인데〉, 1910–12", en: "Albert Welti, The Landsgemeinde, 1910–12" },
      credit: { ko: "스위스 연방의사당 상원 회의실 · 사진: Zinneke", en: "Council of States chamber, Federal Palace, Bern · Photo: Zinneke" },
      license: "CC BY-SA 3.0",
      source: cm("Die Landgemeinde Albert Welti Ständeratssaal, Bundeshaus, Bern.JPG"),
      why: { ko: "벨티가 말년에 매달린 벽화", en: "The mural of Welti's last years" },
    },
    w(33, "스승 뵈클린", "His teacher Böcklin"),
  ],
  36: [w(37, "같은 화가의 〈허영〉", "Vanity, by the same painter")],
  37: [
    {
      kind: "image",
      id: "la-natura",
      title: { ko: "조반니 세간티니, 〈알프스 삼부작〉 중 ‘자연’, 1897–99", en: "Giovanni Segantini, Nature, from the Alpine Triptych, 1897–99" },
      credit: { ko: "세간티니 미술관, 생모리츠", en: "Segantini Museum, St. Moritz" },
      license: "Public domain",
      source: cm("Segantini - Nature (La natura), 1897–1899.jpg"),
      why: { ko: "세간티니가 산 위에서 그리다 남긴 마지막 대작", en: "The last great work he painted on the mountain" },
    },
    w(36, "같은 화가의 〈나의 모델들〉", "My Models, by the same painter"),
    w(78, "세간티니의 친구 조반니 자코메티", "Giovanni Giacometti, Segantini's friend"),
  ],
  38: [
    {
      kind: "image",
      id: "cattive-madri",
      title: { ko: "조반니 세간티니, 〈사악한 어머니들〉, 1896–97", en: "Giovanni Segantini, The Evil Mothers, 1896–97" },
      credit: { ko: "쿤스트하우스 취리히", en: "Kunsthaus Zürich" },
      license: "Public domain",
      source: cm("Giovanni Segantini - Le cattive madri - 1967-0066 - Kunsthaus Zürich.jpg"),
      why: { ko: "이 그림과 짝을 이루는 작품", en: "The companion piece to this painting" },
    },
  ],
  39: [w(40, "같은 기증자의 뭉크 초상", "Another Munch portrait from the same donor")],
  40: [w(39, "같은 기증자의 뭉크 초상", "Another Munch portrait from the same donor")],
  41: [
    {
      kind: "image",
      id: "banknote-1911",
      title: { ko: "스위스 50프랑 지폐 뒷면 (1911년 도안), 호들러의 〈나무꾼〉", en: "Swiss 50-franc note, reverse (1911 design): Hodler's Woodcutter" },
      credit: { ko: "스위스 국립은행", en: "Swiss National Bank" },
      license: "Public domain",
      source: cm("CHF50 2 back horizontal.jpg"),
      why: { ko: "호들러가 그린 지폐", en: "The banknote Hodler designed" },
    },
  ],
  42: [
    {
      kind: "image",
      id: "auserwaehlte",
      title: { ko: "페르디난트 호들러, 〈선택받은 자〉 (두 번째 판본), 1903", en: "Ferdinand Hodler, The Chosen One (second version), 1903" },
      credit: { ko: "페르디난트 호들러", en: "Ferdinand Hodler" },
      license: "Public domain",
      source: cm("Hodler - Der Auserwählte (zweite Fassung) 1903.jpeg"),
      why: { ko: "헥토르가 모델이 된 대작", en: "The large work for which Hector posed" },
    },
  ],
  44: [w(47, "평행주의를 사람의 몸으로", "Parallelism in human bodies")],
  45: [
    {
      kind: "image",
      id: "gode-darel",
      title: { ko: "페르디난트 호들러, 〈발랑틴 고데다렐 초상〉", en: "Ferdinand Hodler, Portrait of Valentine Godé-Darel" },
      credit: { ko: "쿤스트하우스 취리히", en: "Kunsthaus Zürich" },
      license: "Public domain",
      source: cm("Ferdinand Hodler - Bildnis Valentine Godé-Darel - 1133 - Kunsthaus Zürich.jpg"),
      why: { ko: "1915년 세상을 떠난 연인", en: "His companion, who died in 1915" },
    },
    w(49, "같은 몬타나의 산, 코코슈카", "The same Montana mountains, by Kokoschka"),
  ],
  47: [
    {
      kind: "image",
      id: "marignano",
      title: { ko: "페르디난트 호들러, 〈마리냐노 퇴각〉 벽화 밑그림", en: "Ferdinand Hodler, cartoon for the mural Retreat from Marignano" },
      credit: { ko: "쿤스트하우스 취리히", en: "Kunsthaus Zürich" },
      license: "Public domain",
      source: cm("Ferdinand Hodler - Rückzug von Marignano. Karton II - 1143 - Kunsthaus Zürich.jpg"),
      why: { ko: "나라 전체를 논쟁에 빠뜨린 벽화", en: "The mural that sparked a national controversy" },
    },
    w(44, "평행주의의 풍경", "Parallelism in landscape"),
  ],
  48: [
    {
      kind: "image",
      id: "duerer",
      title: { ko: "알브레히트 뒤러, 〈기사, 죽음, 악마〉, 1513", en: "Albrecht Dürer, Knight, Death and the Devil, 1513" },
      credit: { ko: "미국 국립미술관", en: "National Gallery of Art, Washington" },
      license: "CC0",
      source: cm("Albrecht Dürer, Knight, Death and Devil, 1513, NGA 6637.jpg"),
      why: { ko: "코코슈카가 다시 그린 원작", en: "The original Kokoschka reworked" },
    },
    w(49, "36년 뒤 코코슈카의 그림", "Kokoschka, 36 years later"),
  ],
  49: [w(48, "36년 전 코코슈카의 그림", "Kokoschka, 36 years earlier"), w(45, "같은 몬타나의 산, 호들러", "The same Montana mountains, by Hodler")],
  50: [w(53, "키르히너에게 배운 뮐러", "Müller, who learned from Kirchner")],
  51: [w(53, "키르히너에게 배운 뮐러", "Müller, who learned from Kirchner")],
  53: [w(50, "스승 키르히너의 호수", "Kirchner's lake"), w(51, "스승 키르히너의 숲", "Kirchner's forest")],
  54: [
    w(55, "입체주의로: 피카소", "Into Cubism: Picasso"),
    w(57, "입체주의로: 브라크", "Into Cubism: Braque"),
    w(58, "세잔에 대해 말한 후안 그리스", "Juan Gris, on Cézanne"),
  ],
  55: [
    w(54, "입체주의의 출발점, 세잔", "Cézanne, where Cubism began"),
    w(57, "함께 입체주의를 만든 브라크", "Braque, co-inventor of Cubism"),
  ],
  57: [
    w(55, "함께 입체주의를 만든 피카소", "Picasso, co-inventor of Cubism"),
    w(54, "입체주의의 출발점, 세잔", "Cézanne, where Cubism began"),
  ],
  58: [w(54, "그리스가 말한 세잔", "Cézanne, as Gris described him")],
  59: [
    {
      kind: "link",
      href: "https://en.wikipedia.org/wiki/Ballet_M%C3%A9canique",
      title: { ko: "영화 〈기계적 발레〉 (위키백과)", en: "Ballet mécanique (Wikipedia)" },
      why: { ko: "같은 해 레제가 만든 영화", en: "Léger's film of the same year" },
    },
  ],
  62: [
    w(63, "같은 시기 클레의 그림", "Klee in the same years"),
  ],
  63: [w(62, "같은 시기 클레의 그림", "Klee in the same years")],
  64: [
    {
      kind: "image",
      id: "chf50-taeuber-front",
      title: { ko: "스위스 50프랑 지폐 앞면 (1995년 발행, 제8차 시리즈)", en: "Swiss 50-franc note, front (8th series, issued 1995)" },
      credit: {
        ko: "스위스 국립은행 견본(SPECIMEN) · 디자인: 외르크 친츠마이어",
        en: "Swiss National Bank specimen · Design: Jörg Zintzmeyer",
      },
      license: "© Swiss National Bank",
      why: { ko: "토이버-아르프의 얼굴이 실린 지폐", en: "The note bearing Taeuber-Arp's portrait" },
    },
    {
      kind: "image",
      id: "chf50-taeuber-back",
      title: { ko: "스위스 50프랑 지폐 뒷면 (1995년 발행, 제8차 시리즈)", en: "Swiss 50-franc note, reverse (8th series, issued 1995)" },
      credit: {
        ko: "스위스 국립은행 견본(SPECIMEN) · 디자인: 외르크 친츠마이어",
        en: "Swiss National Bank specimen · Design: Jörg Zintzmeyer",
      },
      license: "© Swiss National Bank",
      why: { ko: "그녀의 작품 모티프로 꾸민 뒷면", en: "The reverse, designed with motifs from her work" },
    },
    w(67, "남편 한스 아르프의 부조", "A relief by her husband Hans Arp"),
  ],
  65: [
    {
      kind: "image",
      id: "haystacks",
      title: { ko: "클로드 모네, 〈건초 더미, 여름의 끝〉, 1891", en: "Claude Monet, Haystacks, End of Summer, 1891" },
      credit: { ko: "오르세 미술관", en: "Musée d'Orsay" },
      license: "Public domain",
      source: cm("Claude Monet - Haystacks, end of Summer - Google Art Project.jpg"),
      why: { ko: "칸딘스키를 화가로 이끈 연작", en: "The series that turned Kandinsky to painting" },
    },
  ],
  66: [
    w(24, "브랑쿠시가 떠난 로댕", "Rodin, whose studio Brancusi left"),
    {
      kind: "link",
      href: "https://en.wikipedia.org/wiki/Bird_in_Space",
      title: { ko: "〈공간 속의 새〉 (위키백과)", en: "Bird in Space (Wikipedia)" },
      why: { ko: "세관 재판으로 유명한 조각", en: "The sculpture of the famous customs trial" },
    },
  ],
  67: [w(64, "아내 소피 토이버-아르프의 그림", "A painting by his wife Sophie Taeuber-Arp")],
  68: [
    {
      kind: "link",
      href: "https://en.wikipedia.org/wiki/Rhythmus_21",
      title: { ko: "영화 〈리듬 21〉 (위키백과)", en: "Rhythmus 21 (Wikipedia)" },
      why: { ko: "리히터의 추상 영화", en: "Richter's abstract film" },
    },
  ],
  69: [w(70, "또 하나의 ‘카메라 없는 사진’, 만 레이", "Another camera-less photograph: Man Ray")],
  70: [w(69, "샤트, 카메라 없는 사진의 발명자", "Schad, inventor of the camera-less photograph")],
  71: [w(33, "데 키리코가 빠진 화가, 뵈클린", "Böcklin, the painter de Chirico fell for"), w(34, "뵈클린의 봄", "Böcklin's spring")],
  75: [
    {
      kind: "image",
      id: "toteninsel",
      title: { ko: "아르놀트 뵈클린, 〈죽음의 섬〉, 1880", en: "Arnold Böcklin, Isle of the Dead, 1880" },
      credit: { ko: "바젤 미술관", en: "Kunstmuseum Basel" },
      license: "Public domain",
      source: cm("Arnold Böcklin - Die Toteninsel I (Kunstmuseum, Basel).jpg"),
      why: { ko: "사이프러스 나무를 비교해 보세요", en: "Compare the cypresses" },
    },
    w(34, "전시 속 뵈클린", "Böcklin in this exhibition"),
  ],
  77: [
    {
      kind: "image",
      id: "grossmuenster-giacometti",
      title: { ko: "아우구스토 자코메티, 취리히 그로스뮌스터 성가대석 창, 1933", en: "Augusto Giacometti, choir windows of the Grossmünster, Zurich, 1933" },
      credit: { ko: "사진: Roland zh / Wikimedia Commons", en: "Photo: Roland zh / Wikimedia Commons" },
      license: "CC BY-SA 3.0",
      source: "https://commons.wikimedia.org/wiki/File:Grossm%C3%BCnster_-_Innenansicht_IMG_6436_ShiftN.jpg",
      why: { ko: "해설에 나오는 아우구스토의 스테인드글라스", en: "Augusto's stained glass mentioned in the guide" },
    },
    {
      kind: "image",
      id: "giacometti-halle",
      title: { ko: "취리히 ‘꽃의 홀’(기거메티 홀), 1923–25", en: "The 'Flower Hall' (Giacometti Hall), Zurich, 1923–25" },
      credit: { ko: "사진: B. Erdoedy", en: "Photo: B. Erdoedy" },
      license: "CC BY-SA 3.0 DE",
      source: cm("Giacometti halle erdoedy.jpg"),
      why: { ko: "아우구스토가 칠한 천장", en: "The ceiling Augusto painted" },
    },
  ],
  78: [
    {
      kind: "image",
      id: "segantini-totenbild",
      title: { ko: "조반니 자코메티, 〈세상을 떠난 세간티니〉, 1899", en: "Giovanni Giacometti, Segantini on His Deathbed, 1899" },
      credit: { ko: "조반니 자코메티", en: "Giovanni Giacometti" },
      license: "Public domain",
      source: cm("Giovanni Giacometti - Giovanni Segantinis Totenbild (1899).jpg"),
      why: { ko: "친구의 마지막 모습", en: "His friend's last portrait" },
    },
    w(37, "세간티니의 〈허영〉", "Segantini's Vanity"),
  ],
  79: [
    w(23, "대부 아미에트의 그림", "A painting by his godfather Amiet"),
    w(84, "알베르토가 빚은 아버지", "Alberto's head of his father"),
    w(83, "아들이 그린 아버지", "The son's portrait of his father"),
  ],
  80: [
    {
      kind: "link",
      href: "https://en.wikipedia.org/wiki/Waiting_for_Godot",
      title: { ko: "〈고도를 기다리며〉 (위키백과)", en: "Waiting for Godot (Wikipedia)" },
      why: { ko: "자코메티가 나무를 만든 연극", en: "The play for which he made the tree" },
    },
  ],
  81: [
    {
      kind: "image",
      id: "chf100-giacometti-front",
      title: { ko: "스위스 100프랑 지폐 앞면 (1998년 발행, 제8차 시리즈)", en: "Swiss 100-franc note, front (8th series, issued 1998)" },
      credit: {
        ko: "스위스 국립은행 견본(SPECIMEN) · 디자인: 외르크 친츠마이어",
        en: "Swiss National Bank specimen · Design: Jörg Zintzmeyer",
      },
      license: "© Swiss National Bank",
      source: "https://commons.wikimedia.org/wiki/File:CHF100_8_front.jpg",
      why: { ko: "자코메티의 얼굴이 실린 앞면", en: "The front, with Giacometti's portrait" },
    },
    {
      kind: "image",
      id: "chf100-giacometti",
      title: { ko: "스위스 100프랑 지폐 뒷면 (1998년 발행, 제8차 시리즈)", en: "Swiss 100-franc note, reverse (8th series, issued 1998)" },
      credit: {
        ko: "스위스 국립은행 견본(SPECIMEN) · 디자인: 외르크 친츠마이어",
        en: "Swiss National Bank specimen · Design: Jörg Zintzmeyer",
      },
      license: "© Swiss National Bank",
      why: { ko: "자코메티의 가늘고 긴 인물상이 실린 지폐", en: "The note bearing Giacometti's thin, elongated figures" },
    },
  ],
  83: [w(84, "다섯 해 전에 빚은 같은 얼굴", "The same face, modelled five years earlier"), w(79, "아버지가 그린 아들", "The father's painting of his son")],
  84: [
    w(83, "다섯 해 뒤에 그린 같은 얼굴", "The same face, painted five years later"),
    w(79, "아버지가 그린 아들", "The father's painting of his son"),
  ],
  85: [
    {
      kind: "link",
      href: "https://en.wikipedia.org/wiki/L%27Homme_qui_marche_I",
      title: { ko: "〈걷는 사람 I〉 (위키백과)", en: "Walking Man I (Wikipedia)" },
      why: { ko: "경매 최고가를 기록한 조각", en: "The record-breaking sculpture" },
    },
  ],
};
