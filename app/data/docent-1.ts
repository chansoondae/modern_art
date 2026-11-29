import type { Docent } from "./types";

/* 도슨트 해설 1 — 프롤로그 · 1부 · 2부 · 3부 앞부분 (No. 1–43)
   t = 본문 문단, look = "이렇게 보세요" 한 줄 감상 포인트
   작가·연도·소장 이력 같은 사실 정보만 참고하고, 문장과 구성은 이 도슨트를 위해 처음부터 새로 썼습니다.
   음성으로 들었을 때 자연스럽도록 '보는 순서'를 따라가는 말투로 씁니다. */
export const docent1: Record<number, Docent> = {
  1: {
    ko: {
      t: [
        "전시의 첫 그림 앞입니다. 붉게 타는 하늘 아래, 물 위로 뾰족한 탑들의 그림자가 떠 있습니다. 런던 템스강변의 국회의사당이지만, 창문 하나 벽돌 하나 보이지 않습니다.",
        "모네는 런던을 여러 차례 찾아 강 건너편 병원 테라스에서 같은 건물을 거듭 그렸습니다. 그가 붙잡으려던 것은 건물이 아니라, 안개와 석탄 연기를 지나며 몇 분마다 바뀌는 빛이었습니다. 선을 긋는 대신 따뜻한 주황과 차가운 보라를 맞붙여 거리와 깊이를 만들었습니다. 무엇을 그리느냐보다 어떻게 보이느냐, 모던 아트는 바로 이 질문에서 출발합니다.",
      ],
      look: "멀리서 한 번, 가까이서 한 번 보세요. 멀리서는 첨탑이 떠오르고, 다가서면 주황과 보라와 파랑의 붓질로 흩어집니다.",
    },
    en: {
      t: [
        "We begin in front of a burning sky. Pointed towers stand as a shadow above the water — the Houses of Parliament on the Thames — yet you cannot find a single window or brick.",
        "Monet came back to London again and again, painting the same building from a hospital terrace across the river. What he wanted was not the architecture but the light, which shifted every few minutes as it passed through fog and coal smoke. Instead of drawing lines, he set warm orange against cool violet and let that contrast create distance. Not what we see, but how it appears: modern art starts with that question.",
      ],
      look: "Look twice — once from afar, once up close. At a distance the spires rise; near the canvas they dissolve into strokes of orange, violet and blue.",
    },
  },
  2: {
    ko: {
      t: [
        "화면 위쪽을 가득 메운 하얀 얼음덩어리부터 보세요. 그리고 그 아래, 개미처럼 작은 사람들을 찾아보세요. 이 대비가 그림의 전부라 해도 좋습니다.",
        "사진기가 없던 18세기 후반, 영국의 한 자연과학자가 알프스 빙하를 기록하려고 취리히의 화가 뷔스트에게 그림을 맡겼습니다. 화가는 빙하 앞에서 열흘 넘게 스케치한 뒤 이 그림을 완성했습니다. 과학 자료로 시작된 그림이었지만, 결과는 기록 이상이었습니다. 아름다움과 두려움이 한꺼번에 밀려오는 이 감정을 사람들은 ‘숭고’라 불렀고, 이는 곧 낭만주의 풍경화의 중심이 됩니다.",
      ],
      look: "빙하 앞 사람들을 손가락 끝으로 가리듯 찾아보세요. 사람이 작을수록 얼음은 커집니다. 오늘날 이 빙하는 그림보다 훨씬 뒤로 물러나 있습니다.",
    },
    en: {
      t: [
        "Start with the white mass of ice that fills the upper canvas. Then look below it for the people, small as ants. That contrast is almost the whole painting.",
        "In the late 18th century, before photography, an English naturalist commissioned the Zurich painter Wüest to record an Alpine glacier. The artist sketched on site for well over a week before completing the canvas. It began as scientific documentation, but it became something more: the mix of wonder and fear that people called 'the sublime', soon the heart of Romantic landscape painting.",
      ],
      look: "Find the tiny figures before the ice — the smaller they are, the larger the glacier grows. Today the real glacier has retreated far behind this point.",
    },
  },
  3: {
    ko: {
      t: [
        "먹구름이 막 걷히고, 한 줄기 햇살이 골짜기에 떨어집니다. 그 빛이 비추는 곳을 따라가 보세요. 부러진 소나무, 그리고 반쯤 무너진 오두막이 나옵니다.",
        "제네바에서 활동한 칼람은 스위스 낭만주의 풍경화를 대표하는 화가이자, 다음 세대 화가들을 여럿 길러 낸 스승이었습니다. 그는 재난 그 자체보다 재난이 지나간 직후의 고요를 택했습니다. 한쪽 구석의 작은 부부는 살아남은 안도를 전하면서, 동시에 인간이 이 거대한 자연 앞에서 얼마나 작은지를 일깨웁니다.",
      ],
      look: "어둠과 빛이 갈리는 경계를 따라가 보세요. 화가는 빛을 손전등처럼 써서 우리 눈을 오두막과 사람에게 데려갑니다.",
    },
    en: {
      t: [
        "The storm clouds are just lifting, and a single shaft of sunlight drops into the valley. Follow where it lands: a snapped pine, then a half-collapsed hut.",
        "Geneva-based Calame was the leading Swiss Romantic landscape painter and the teacher of many who came after him. He chose not the disaster itself but the silence right after it. The small couple in the corner carry the relief of survival — and remind us how small people are before such forces.",
      ],
      look: "Trace the border between dark and light. Calame uses the sunlight like a torch to lead your eye to the hut and the people.",
    },
  },
  4: {
    ko: {
      t: [
        "바위 사이로 빙하가 혀처럼 흘러내립니다. 앞의 두 그림과 달리, 이 풍경에는 극적인 폭풍도 겁먹은 사람도 없습니다. 있는 그대로의 산이 있을 뿐입니다.",
        "루돌프 콜러는 1848년 연방국가로 새 출발한 스위스에서 알프스를 ‘우리나라의 얼굴’로 만든 화가 가운데 한 사람입니다. 그는 상상으로 자연을 꾸미지 않았습니다. 실제 고갯길에 서서 지형을 측량하듯 관찰했습니다. 그 정확함 자체가 이 땅에 대한 자부심의 표현이었습니다. 깎인 비탈과 쌓인 얼음에는 수만 년에 걸친 산의 시간이 새겨져 있습니다.",
      ],
      look: "같은 흰색이 눈과 얼음과 구름에서 어떻게 다르게 칠해졌는지 비교해 보세요.",
    },
    en: {
      t: [
        "A glacier slides down between the rocks like a tongue. Unlike the two paintings before it, there is no dramatic storm here and no frightened people — only the mountain as it is.",
        "Rudolf Koller was one of the painters who made the Alps the face of Switzerland after it became a federal state in 1848. He did not embellish nature from imagination; he stood on the actual pass and observed the terrain almost like a surveyor. That accuracy was itself a form of national pride. The cut slopes and layered ice record tens of thousands of years of mountain time.",
      ],
      look: "Compare how the same white is painted differently for snow, ice and cloud.",
    },
  },
  5: {
    ko: {
      t: [
        "루돌프 콜러는 스위스에서 소 그림 하면 가장 먼저 떠오르는 이름입니다. 뒤셀도르프와 파리에서 그림을 배운 뒤 취리히에 자리 잡고, 평생 소와 말, 농가의 동물들을 그렸습니다.",
        "이 소는 조금 뻔뻔합니다. 양배추 잎을 한입 가득 문 채, 몸은 비스듬히 두고 고개만 돌려 이쪽을 봅니다. 누가 왔나 확인하는 얼굴입니다. 짙은 초록 잎 더미 사이로 갈색 털이 따뜻하게 빛납니다. 신화와 영웅이 그림의 격을 정하던 시절, 콜러는 남의 밭을 털어 먹는 소 한 마리로 그림을 채웠습니다. 그 솔직함이 사람들을 웃게 했습니다.",
      ],
      look: "소의 입가를 보세요. 삐져나온 양배추 잎 한 장이 이 그림의 표정을 다 만듭니다.",
    },
    en: {
      t: [
        "Rudolf Koller is the name most Swiss people think of first when it comes to painting cows. After training in Düsseldorf and Paris he settled in Zurich and spent his life painting cattle, horses and farm animals.",
        "This cow is a little shameless. Its mouth is stuffed with cabbage leaves; its body stays at an angle while its head turns to check who has arrived. Warm brown hide glows among heaps of dark green leaves. In an age when myths and heroes decided what counted as serious art, Koller filled a canvas with a cow raiding someone's vegetable patch — and that honesty made people smile.",
      ],
      look: "Look at the cow's mouth. The single cabbage leaf sticking out gives the whole painting its expression.",
    },
  },
  6: {
    ko: {
      t: [
        "이번 소는 우리를 보지 않습니다. 고개를 숙이고 풀 뜯는 데만 열중합니다. 그 뒤에 넓은 밀짚모자를 쓴 소녀가 서서, 소의 등에 팔을 얹고 기대어 있습니다. 앞 그림의 소가 장난꾸러기였다면, 이 장면은 한낮의 쉼처럼 조용합니다.",
        "하늘은 엷은 구름으로 거의 비워 두고, 빛은 소의 흰 등과 소녀의 붉은 조끼에 모았습니다. 1860년대 스위스는 철도가 놓이고 공장이 들어서며 빠르게 변하고 있었습니다. 그럴수록 도시 사람들은 알프스 기슭의 소와 목동을 진짜 스위스의 얼굴로 여겼고, 콜러의 그림은 그 이미지를 굳히는 데 한몫했습니다.",
      ],
      look: "소의 흰 등과 그 위에 얹힌 소녀의 팔을 보세요. 그림에서 가장 밝은 곳이 바로 거기입니다.",
    },
    en: {
      t: [
        "This time the cow ignores us completely, head down, busy grazing. Behind it stands a girl in a wide straw hat, leaning with her arm draped across its back. If the previous cow was a rascal, this scene is as quiet as a midday rest.",
        "The sky is left almost empty, just thin cloud, and the light gathers on the cow's pale back and the girl's red bodice. In the 1860s Switzerland was changing fast, with new railways and factories. The more it changed, the more city dwellers saw cows and herders in the Alpine foothills as the true face of their country — and Koller's pictures helped fix that image.",
      ],
      look: "Look at the cow's pale back and the girl's arm resting on it. That is the brightest spot in the painting.",
    },
  },
  7: {
    ko: {
      t: [
        "한 남자가 아이들에게 둘러싸여 있습니다. 품에 안긴 아이, 옷자락을 붙든 아이, 뒤에서 지켜보는 아이. 모두 전쟁으로 부모를 잃은 고아들입니다.",
        "1798년 프랑스군이 스위스 중부 니트발덴을 휩쓴 뒤, 교육자 페스탈로치는 스탄스에서 이 아이들을 맡아 돌보았습니다. 그는 아이를 가르칠 대상이 아니라 존중할 인격으로 본 근대 교육의 선구자입니다. 화가 앙커는 아이들을 품은 여인으로 그려지던 ‘자애’의 전통적인 도상을 이 남성 교육자에게 옮겨 왔습니다. 인간의 존엄을 지키는 나라, 스위스가 스스로 그리고 싶었던 자화상이기도 합니다.",
      ],
      look: "아이들 얼굴을 하나씩 살펴보세요. 불안한 얼굴, 기대는 얼굴, 안도하는 얼굴이 섞여 있습니다.",
    },
    en: {
      t: [
        "A man is surrounded by children — one held in his arms, one clutching his coat, one watching from behind. All of them were orphaned by war.",
        "After French troops swept through Nidwalden in central Switzerland in 1798, the educator Pestalozzi took in these children at Stans. He was a pioneer of modern education who saw a child not as someone to be drilled but as a person to be respected. Anker borrowed the traditional image of Charity — usually a woman sheltering children — and gave it to this male teacher. It is also a self-portrait of the nation Switzerland wished to be: one that protects human dignity.",
      ],
      look: "Read the children's faces one by one: anxiety, dependence and relief sit side by side.",
    },
  },
  8: {
    ko: {
      t: [
        "제단도 사제도 없습니다. 서류가 쌓인 관청 사무실에서 한 쌍의 남녀가 결혼을 합니다. 1870년대 스위스에서는 아주 새로운 풍경이었습니다.",
        "1874년 연방 헌법이 바뀐 뒤 스위스에서는 교회가 아닌 국가가 혼인을 인정하는 ‘시민 결혼’이 자리 잡았습니다. 종교의 영역이던 삶의 큰 의식이 시민의 일이 된 것입니다. 앙커는 이 순간을 기념사진처럼 꾸미지 않고, 관찰자의 눈으로 담았습니다. 들뜬 사람, 서먹한 사람, 서류에 집중한 사람. 표정과 시선이 장면에 생기를 줍니다.",
      ],
      look: "누가 누구를 보고 있는지 시선을 따라가 보세요. 말 한마디 없이도 각자의 속마음이 들립니다.",
    },
    en: {
      t: [
        "No altar, no priest. A couple marries in a government office stacked with paperwork — a brand-new scene in 1870s Switzerland.",
        "After the federal constitution was revised in 1874, civil marriage — recognised by the state rather than the church — took hold. One of life's great rituals had moved from religion to citizenship. Anker did not stage it like a souvenir photo; he observed it. The excited, the awkward, the ones absorbed in documents — their expressions and glances bring the room to life.",
      ],
      look: "Follow who is looking at whom. Without a word, everyone's private thoughts come through.",
    },
  },
  9: {
    ko: {
      t: [
        "화면 한가운데 커다란 냄비 하나가 있습니다. 그 둘레에 서로 다른 편의 사람들이 둘러앉아 있습니다.",
        "1529년, 종교개혁을 두고 스위스의 가톨릭 지역과 개신교 지역이 카펠에서 전쟁 직전까지 맞섰습니다. 전해지는 이야기에 따르면, 대치하던 병사들이 한쪽은 우유를, 다른 쪽은 빵을 내놓아 함께 수프를 끓여 먹었고, 그 한 끼가 싸움을 멈추게 했습니다. 앙커는 이 역사를 전투화가 아니라 시골 식탁처럼 그렸습니다. 화해는 거창한 선언이 아니라 같은 그릇을 나누는 일이라는 듯이요.",
      ],
      look: "냄비를 중심으로 양쪽 사람들의 옷과 몸짓을 비교해 보세요. 누가 어느 편인지 찾아보는 재미가 있습니다.",
    },
    en: {
      t: [
        "At the centre is a single large pot, and around it, people from opposing sides gather together.",
        "In 1529 Catholic and Protestant Swiss forces faced each other at Kappel over the Reformation. As the story goes, one side brought milk and the other bread, they cooked a soup together, and that shared meal stopped the fighting. Anker painted this history not as a battle scene but as a village table — as if to say reconciliation is not a grand declaration but sharing the same bowl.",
      ],
      look: "Compare the clothing and gestures on either side of the pot — see if you can tell who belongs to which camp.",
    },
  },
  10: {
    ko: {
      t: [
        "알베르트 앙커는 원래 목사가 되려고 신학을 공부했습니다. 스물세 살 무렵 파리로 건너가 화가의 길을 택했고, 그 뒤로 파리와 베른 근처 고향 마을 인스를 오가며 마을 아이들과 노인들의 하루를 그렸습니다.",
        "스위스 농가 거실의 돌 난로 앞입니다. 겨울이면 난로에 붙은 긴 돌 의자가 집에서 가장 따뜻한 자리였지요. 한 아이는 팔을 아무렇게나 늘어뜨렸고, 붉은 머리의 아이는 파란 베개에 얼굴을 묻었습니다. 앙커는 잠든 몸이 얼마나 힘없이 무거운지를 정확히 압니다. 왼쪽 앞에는 나무 의자가 화면 일부를 가리고 서 있습니다. 덕분에 우리는 방문 앞에서 조용히 안을 들여다보는 사람이 됩니다.",
      ],
      look: "늘어진 손을 보세요. 손가락마다 힘이 빠져 있어, 손만 보고도 아이가 깊이 잠들었다는 걸 알 수 있습니다.",
    },
    en: {
      t: [
        "Albert Anker first studied theology, intending to become a pastor. Around the age of twenty-three he left for Paris to become a painter instead, and from then on he moved between Paris and his home village of Ins near Bern, painting the days of its children and old people.",
        "We are in a Swiss farmhouse parlour, in front of the stone stove. In winter the long stone bench built against it was the warmest seat in the house. One girl's arm hangs loose; the red-haired one has buried her face in a blue pillow. Anker knows exactly how heavy and limp a sleeping body is. A wooden chair in the left foreground blocks part of the view, and so we become someone standing quietly in the doorway, looking in.",
      ],
      look: "Look at the dangling hand. Every finger has gone slack — the hand alone tells you how deeply she is asleep.",
    },
  },
  11: {
    ko: {
      t: [
        "프랑크 부흐저는 한곳에 머물지 못하는 화가였습니다. 스페인과 모로코, 영국을 다녔고, 남북전쟁이 끝난 직후의 미국에서 몇 해를 지내며 그림을 그렸습니다. 그 여행에서 얻은 강한 햇빛과 색이 그의 화면을 채웠습니다.",
        "올리브나무 그늘 아래, 붉은 치마의 여인이 풀밭에 누워 잠들었습니다. 오른쪽에서 양치기 소년이 몸을 숙이고 살며시 다가옵니다. 그리고 위쪽 바위 위에서 긴 뿔의 흰 염소가 이 장면을 내려다봅니다. 염소 덕분에 그림은 은밀한 연애담이면서 동시에 웃음이 나는 희극이 됩니다. 땅 위의 붉은 양귀비, 쨍한 하늘빛까지, 남쪽의 햇볕을 몸으로 겪어 본 화가의 색입니다.",
      ],
      look: "인물보다 먼저 위쪽 바위의 흰 염소를 찾아보세요. 염소의 자리에서 다시 내려다보면 장면이 달라 보입니다.",
    },
    en: {
      t: [
        "Frank Buchser could never stay in one place. He travelled through Spain, Morocco and England, and spent several years in the United States just after the Civil War. The strong sunlight and colour of those journeys filled his canvases.",
        "In the shade of olive trees a woman in a red skirt lies asleep on the grass. From the right a shepherd boy bends low and creeps closer. And from a rock above, a white goat with long horns looks down on it all. Thanks to the goat, the picture is both a secret romance and a little comedy. The red poppies on the ground and the bright sky are the colours of a painter who had felt southern sun on his own skin.",
      ],
      look: "Before the figures, find the white goat on the rock above. Look down at the scene from its spot and the picture changes.",
    },
  },
  12: {
    ko: {
      t: [
        "1917년, 쉰여덟 살 화가의 자화상입니다. 회색 머리를 뒤로 넘기고, 흰 칼라에 짙은 작업복 차림으로 몸을 비스듬히 돌렸습니다. 손에는 붓 몇 자루를 세워 쥐었고, 눈썹을 살짝 모은 채 이쪽을 가늠하듯 봅니다.",
        "취리히에서 태어난 오틸리에 뢰더슈타인은 취리히, 베를린, 파리에서 그림을 배운 뒤 독일 프랑크푸르트에서 초상화가로 자리 잡았습니다. 여성이 미술 아카데미에 정식으로 들어가기 어렵던 시절에 그림으로 생계를 꾸리고 이름을 얻었습니다. 그는 평생의 동반자인 외과 의사 엘리자베트 빈터할터와 함께 살며 자화상을 꾸준히 남겼습니다. 꾸밈없는 옷, 꾸밈없는 표정, 그리고 붓. 직업 화가로서의 담담한 자기소개입니다.",
      ],
      look: "얼굴을 본 다음 손으로 내려가 보세요. 붓을 쥔 손이 얼굴만큼 공들여 그려져 있습니다.",
    },
    en: {
      t: [
        "A self-portrait from 1917, when the painter was fifty-eight. Grey hair swept back, a white collar over a dark work smock, the body turned at an angle. She holds a few brushes upright and, brows slightly drawn together, looks out as if sizing us up.",
        "Born in Zurich, Ottilie Roederstein trained in Zurich, Berlin and Paris before establishing herself as a portrait painter in Frankfurt. At a time when women could barely gain formal entry to art academies, she made her living and her name with her brush. She shared her life with her partner, the surgeon Elisabeth Winterhalter, and painted herself again and again. Plain clothes, a plain expression, and brushes: a matter-of-fact introduction as a professional painter.",
      ],
      look: "After the face, move down to the hand. The hand holding the brushes is painted with as much care as the face.",
    },
  },
  13: {
    ko: {
      t: [
        "로베르트 쥔트는 루체른 출신으로, 젊은 시절 제네바에서 알렉상드르 칼람에게 풍경화를 배웠습니다. 전시 앞쪽에서 본 〈산사태〉의 그 화가입니다. 그런데 제자는 스승처럼 폭풍과 무너지는 절벽을 그리지 않았습니다. 그는 고향 가까이 있는 평범한 숲을 오래 들여다보는 쪽을 택했습니다.",
        "이 숲에는 사건이 없습니다. 화면 위쪽 가운데, 나무 사이로 하늘이 조금 열려 있고, 그 빛이 아래쪽 덤불과 고사리 위로 내려앉습니다. 잎 하나하나가 정밀하게 그려졌지만, 눈은 결국 그 빛의 흐름을 따라갑니다. 제작 연도가 1881년에서 1882년에 걸쳐 있듯, 쥔트는 한 화면에 오랜 시간을 들여 다듬는 화가였습니다.",
      ],
      look: "위쪽 가운데 하늘이 열린 틈을 찾고, 거기서 내려오는 빛이 어디에 닿는지 따라 내려가 보세요.",
    },
    en: {
      t: [
        "Robert Zünd came from Lucerne and as a young man studied landscape painting in Geneva under Alexandre Calame — the painter of the Rockslide you saw near the start of the exhibition. Yet the pupil did not paint storms and collapsing cliffs like his teacher. He chose instead to look long and hard at an ordinary forest near home.",
        "Nothing happens in this forest. At the top centre the trees part to show a little sky, and that light settles on the undergrowth and ferns below. Every leaf is precisely painted, but in the end the eye follows the path of the light. As the date 1881–1882 suggests, Zünd was a painter who spent a long time refining a single canvas.",
      ],
      look: "Find the opening of sky at the top centre, then follow the light down to see where it lands.",
    },
  },
  14: {
    ko: {
      t: [
        "이번 전시 포스터를 장식한 그림입니다. 깎아지른 절벽 위에 작은 집 한 채가 아슬아슬하게 앉아 있고, 아래 바닷가에는 나들이객들이 점처럼 흩어져 있습니다.",
        "1882년 모네는 노르망디 해안에 머물며 석회암 절벽을 집중적으로 그렸습니다. 가까이 보면 절벽은 바위라기보다 초록과 분홍, 파랑의 짧은 붓질이 겹친 덩어리입니다. 바람과 햇빛이 지나가는 순간을 붓질의 속도로 옮긴 것이지요. 색이 사물을 설명하는 도구를 넘어, 그 자체로 그림의 주인공이 되기 시작합니다.",
      ],
      look: "절벽의 그늘진 부분을 가까이서 보세요. 회색이나 검정 대신 파랑과 보라가 칠해져 있습니다.",
    },
    en: {
      t: [
        "This is the painting on the exhibition poster. A small house perches precariously on top of a sheer cliff, while holidaymakers are scattered like dots on the beach below.",
        "In 1882 Monet stayed on the Normandy coast and painted its chalk cliffs intensively. Up close, the cliff is less rock than a heap of short green, pink and blue strokes — the passing wind and sunlight translated into the speed of the brush. Colour begins to move beyond describing things and becomes the subject itself.",
      ],
      look: "Look closely at the cliff's shadows. Instead of grey or black, they are painted in blue and violet.",
    },
  },
  15: {
    ko: {
      t: [
        "보랏빛 강물 위로 다리가 희미하게 걸려 있습니다. 아치 몇 개는 안개 속으로 녹아 버렸습니다. 다리 너머 하늘에 공장 굴뚝의 연기가 피어오릅니다.",
        "모네는 1899년부터 1904년 사이 런던을 오가며 100점 가까운 런던 풍경을 남겼습니다. 당시 세계 최대의 산업도시였던 런던의 짙은 안개와 매연은 많은 사람에게 골칫거리였지만, 모네에게는 빛을 실험할 최고의 조건이었습니다. 산업 시대의 공기마저 아름다움의 재료가 된 것입니다.",
      ],
      look: "전시의 첫 그림, 1번 〈국회의사당, 석양〉을 떠올려 보세요. 같은 강, 같은 화가인데 시간과 공기가 다릅니다.",
    },
    en: {
      t: [
        "A bridge hangs faintly over a violet river; some of its arches have melted into the mist. Beyond it, factory smoke rises into the sky.",
        "Between 1899 and 1904 Monet made nearly a hundred views of London. The thick fog and smoke of what was then the world's largest industrial city were a nuisance to most people — but for Monet they were perfect conditions for experimenting with light. Even industrial air became a material for beauty.",
      ],
      look: "Recall the very first painting, No. 1, Houses of Parliament. Same river, same painter — a different hour and a different air.",
    },
  },
  16: {
    ko: {
      t: [
        "붉은 지붕, 초록 들판, 그리고 화면을 가로지르는 푸른 언덕. 세 가지 색 띠가 차곡차곡 쌓여 있습니다. 원근이나 깊이를 따지기 전에 색의 배열이 먼저 눈에 들어옵니다.",
        "프랑스 나비파 화가 에두아르 뷔야르가 1900년 동료 펠릭스 발로통을 찾아 스위스에 머물 때 그린 풍경입니다. 나비파에게 그림은 무엇보다 ‘정해진 질서로 색을 배치한 평평한 면’이었습니다. 이 그림은 훗날 한스 슐러 박사가 프랑스 근대 회화를 대거 기증할 때 쿤스트하우스 취리히에 들어왔고, 스위스 화가들이 파리의 새 미술을 직접 볼 수 있는 창이 되었습니다.",
      ],
      look: "색면과 색면이 맞닿는 경계를 따라가 보세요. 원근법 대신 색의 배치가 공간을 만듭니다.",
    },
    en: {
      t: [
        "Red roofs, green fields and a blue hill running across the canvas — three bands of colour stacked one on top of another. Before you think about depth, it is the arrangement of colour you notice.",
        "The French Nabi painter Édouard Vuillard made this view in 1900 while visiting his friend Félix Vallotton in Switzerland. For the Nabis a painting was above all a flat surface covered with colours in a certain order. The work later came to the Kunsthaus Zürich in Dr Hans Schuler's large bequest of modern French paintings, giving Swiss artists a direct window onto new art from Paris.",
      ],
      look: "Trace the edges where one colour field meets another. Placement of colour, not perspective, builds the space.",
    },
  },
  17: {
    ko: {
      t: [
        "한 발로 선 무용수가 다른 발을 들어 발바닥을 들여다봅니다. 무대 위의 우아한 포즈가 아니라, 연습이 끝난 뒤 쥐가 난 발을 살피는 듯한 평범한 순간입니다.",
        "드가는 그림만큼이나 밀랍으로 작은 조각을 빚으며 몸의 움직임을 연구했습니다. 그 조각들은 생전에 거의 공개되지 않았고, 그가 세상을 떠난 뒤 작업실에서 무더기로 발견되어 청동으로 주조되었습니다. 이 작품도 그중 하나입니다. 이상적인 몸 대신, 균형을 잡느라 긴장한 진짜 몸이 여기 있습니다.",
      ],
      look: "조각 주위를 천천히 한 바퀴 돌아보세요. 각도마다 무게중심이 다른 곳에 있습니다.",
    },
    en: {
      t: [
        "Standing on one leg, a dancer lifts the other foot to inspect its sole. This is not an elegant stage pose but an ordinary moment — perhaps checking a sore foot after rehearsal.",
        "Degas studied movement as much in small wax figures as in paint. He rarely showed them in his lifetime; after his death dozens were found in his studio and cast in bronze, this one among them. Instead of an idealised body, here is a real one, tense with the effort of balance.",
      ],
      look: "Walk slowly around the sculpture. From every angle the centre of gravity sits somewhere new.",
    },
  },
  18: {
    ko: {
      t: [
        "울창한 나무 그늘 아래 가족이 모여 있습니다. 누군가는 이야기를 나누고, 아이들은 놀이에 빠져 있습니다. 그런데 사람과 나뭇잎이 어디서부터 나뉘는지 경계가 흐릿합니다.",
        "피에르 보나르가 프랑스 남동부 르 그랑렁의 가족 별장에서 어머니와 여동생, 조카들을 그린 그림입니다. 여름 햇살이 사람과 탁자와 나뭇잎을 똑같이 감싸 안습니다. 거창한 사건 없이도 일상의 행복이 그림이 될 수 있다는 것, 그리고 그 행복을 색으로 전할 수 있다는 것을 보나르는 보여 주었습니다.",
      ],
      look: "화면 속 사람을 모두 세어 보세요. 나뭇잎과 빛 속에 숨은 인물이 더 있습니다.",
    },
    en: {
      t: [
        "A family gathers in the deep shade of the trees — some talking, the children lost in play. Yet it is hard to say where the people end and the leaves begin.",
        "Pierre Bonnard painted his mother, sister and nieces and nephews at the family house in Le Grand-Lemps in south-eastern France. Summer sunlight wraps people, table and foliage alike. Bonnard showed that everyday happiness, without any grand event, could be a subject — and that colour itself could carry that happiness.",
      ],
      look: "Count all the people. More of them are hiding in the leaves and light than you first see.",
    },
  },
  19: {
    ko: {
      t: [
        "앉아 있는 여인의 몸이 살짝 비틀려 있습니다. 팔과 다리의 표면은 매끈하게 다듬지 않아 손가락 자국이 남은 듯 거칩니다.",
        "화가로 더 유명한 마티스에게 조각은 형태를 실험하는 또 하나의 작업대였습니다. 모델은 파리에서 그에게 그림을 배우던 러시아 출신 화가 올가 미어슨입니다. 마티스는 아름답게 다듬는 대신 몸을 단단한 덩어리로 압축했습니다. 그 결과 작은 조각 하나가 주변 공간까지 팽팽하게 당깁니다.",
      ],
      look: "옆의 20번 〈마고〉와 함께 보세요. 조각과 회화에서 마티스가 형태를 단순하게 줄이는 방식이 닮았습니다.",
    },
    en: {
      t: [
        "The seated woman's body twists slightly. The surfaces of her arms and legs are left rough, as if still carrying the marks of fingers.",
        "Better known as a painter, Matisse used sculpture as another workbench for testing form. His model was Olga Meerson, a Russian-born painter studying with him in Paris. Rather than polishing the body into beauty, he compressed it into a firm mass — and this small figure pulls the surrounding space taut.",
      ],
      look: "View it with No. 20, Margot, nearby. Matisse simplifies form in sculpture and painting in strikingly similar ways.",
    },
  },
  20: {
    ko: {
      t: [
        "소녀의 얼굴에 빛과 그늘이 대담한 색으로 거침없이 얹혀 있습니다. 머리카락은 바닷바람에 흩날리는 듯하고, 뒤로는 수평선 한 줄이 지나갑니다.",
        "마티스가 ‘마고’라고 부르던 딸 마르그리트입니다. 색을 마음껏 풀어놓던 야수주의 시기의 빠른 붓질이 소녀에게 생기를 불어넣습니다. 이 그림에는 쿤스트하우스 취리히의 이야기도 담겨 있습니다. 1925년 이곳 국제 미술전에 걸렸다가 미술관이 사들였는데, 마티스와 피카소, 뭉크 같은 동시대 작가들을 일찍부터 받아들인 미술관의 안목을 보여 줍니다.",
      ],
      look: "얼굴과 머리카락의 붓질 속도를 비교해 보세요. 머뭇거림 없는 붓이 소녀의 생기를 만듭니다.",
    },
    en: {
      t: [
        "Light and shadow are laid across the girl's face in bold, unexpected colour. Her hair seems tossed by sea wind, and a single horizon line runs behind her.",
        "This is Marguerite, the daughter Matisse called 'Margot'. The quick brushwork of his Fauve years, when colour was set free, brings her to life. The picture also tells a story about the Kunsthaus: shown at its international exhibition in 1925 and bought afterwards, it reflects how early the museum embraced contemporaries like Matisse, Picasso and Munch.",
      ],
      look: "Compare the speed of the brush in her face and hair — strokes without hesitation give her that vitality.",
    },
  },
  21: {
    ko: {
      t: [
        "튜브에서 바로 짜낸 듯한 빨강, 파랑, 노랑이 강물과 하늘과 강변 마을을 한데 엮습니다. 물감이 두껍게 올라와 있어 화면이 들끓는 것처럼 보입니다.",
        "모리스 드 블라맹크가 파리 서쪽 근교 르 페크 마을을 흐르는 센강을 그렸습니다. 그는 마티스, 드랭과 함께 ‘야수’라는 별명을 얻은 화가로, 이 그림은 야수주의가 가장 뜨겁던 1906년에 그려졌습니다. 여기서 색은 자연을 묘사하지 않습니다. 화가의 흥분을 그대로 터뜨립니다.",
      ],
      look: "그림 옆에서 비스듬히 보세요. 물감 덩어리의 두께에 붓질 하나하나의 속도가 남아 있습니다.",
    },
    en: {
      t: [
        "Reds, blues and yellows that look squeezed straight from the tube bind river, sky and riverside village together. The paint sits so thick the canvas seems to boil.",
        "Maurice de Vlaminck painted the Seine at Le Pecq, just west of Paris. With Matisse and Derain he earned the nickname 'wild beasts', and this picture dates from 1906, the height of Fauvism. Here colour does not describe nature; it releases the painter's excitement.",
      ],
      look: "View it at an angle from the side. The ridges of paint preserve the speed of every stroke.",
    },
  },
  22: {
    ko: {
      t: [
        "창문이 활짝 열려 있고, 그 너머로 초록빛 섬 풍경과 바다가 펼쳐집니다. 샤갈의 그림인데, 이번에는 하늘을 나는 연인도, 거꾸로 선 집도 보이지 않습니다.",
        "샤갈에게 창문은 보통 그리운 고향 마을로 통하는 문이었습니다. 하지만 1924년 여름, 아내 벨라와 딸 이다와 함께 프랑스 브르타뉴의 브레아섬에서 지낼 때 그는 창밖의 실제 풍경을 그렸습니다. 혁명과 이주를 거친 끝에 가족과 함께 맞은 평온한 계절. 그 행복이 부드럽고 몽환적인 색에 배어 있습니다.",
      ],
      look: "창틀 안쪽 실내와 바깥 풍경의 색 온도를 비교해 보세요. 어느 쪽이 더 따뜻한가요?",
    },
    en: {
      t: [
        "A window stands wide open, and beyond it lie the green island and the sea. It is a Chagall — yet this time there are no flying lovers or upside-down houses.",
        "For Chagall a window was usually a doorway back to the village he longed for. But in the summer of 1924, staying on the Isle of Bréhat in Brittany with his wife Bella and daughter Ida, he painted the real view outside. After revolution and emigration, here was a peaceful season with his family, and that happiness soaks the soft, dreamlike colour.",
      ],
      look: "Compare the colour temperature inside the window frame and outside it. Which feels warmer?",
    },
  },
  23: {
    ko: {
      t: [
        "이 그림을 쿤스트하우스에 기증한 사람은 1부에서 만난 화가 오틸리에 뢰더슈타인입니다. 동료 화가의 그림을 미술관에 선물할 만큼, 아미에트는 당대 화가들 사이에서도 인정받는 이름이었습니다.",
        "모델은 아내 안나, 애칭 안넬입니다. 장미 장식이 달린 모자를 쓰고 초록 목걸이를 했습니다. 그런데 얼굴도 옷도 배경도 짧은 노란 붓 자국으로 뒤덮여, 사람이 노란 빛 속으로 녹아드는 것 같습니다. 아미에트는 젊은 시절 브르타뉴의 퐁타방에서 고갱 주변 화가들과 어울렸고, 1906년에는 독일 표현주의 그룹 ‘다리파’에 초대받았습니다. 바로 이 그림을 그린 해입니다.",
      ],
      look: "모자의 분홍 장미와 눈가의 청록색을 찾아보세요. 온통 노란 화면에서 그 두 색이 얼굴을 붙잡아 줍니다.",
    },
    en: {
      t: [
        "The person who gave this painting to the Kunsthaus was Ottilie Roederstein, the painter we met in Part 1. That a fellow artist would present his work to the museum says how highly Amiet was regarded among painters of his day.",
        "The model is his wife Anna, known as Annel, in a hat trimmed with roses and a green necklace. But her face, her clothes and the background are all covered in short yellow strokes, so she seems to dissolve into yellow light. As a young man Amiet had worked among Gauguin's circle at Pont-Aven in Brittany, and in 1906 — the year of this painting — he was invited to join the German Expressionist group Die Brücke.",
      ],
      look: "Find the pink roses on the hat and the blue-green around the eyes. In a sea of yellow, those two colours hold the face in place.",
    },
  },
  24: {
    ko: {
      t: [
        "실물 크기의 젊은 남자가 막 잠에서 깨어나듯 한 팔을 머리 위로 올리고 있습니다. 근육과 피부가 너무 생생해서, 차가운 청동이라는 사실을 잊게 됩니다.",
        "바로 그 생생함이 문제였습니다. 1877년 로댕이 브뤼셀에서 이 작품을 처음 선보이자, 살아 있는 사람의 몸에 직접 석고를 떠서 만든 것 아니냐는 의혹이 쏟아졌습니다. 모델은 벨기에의 젊은 군인이었습니다. 로댕은 원래 손에 들려 있던 창을 없애고 제목을 〈청동 시대〉로 바꾸어 파리에 다시 출품했습니다. 영웅도 신도 아닌 평범한 인간의 몸 그 자체가 조각의 주제가 된 순간입니다.",
      ],
      look: "왼손을 보세요. 원래 창을 쥐고 있던 손이 지금은 빈 채로 무언가를 붙잡는 듯 남아 있습니다.",
    },
    en: {
      t: [
        "A life-size young man raises one arm over his head as if just waking. His muscles and skin are so convincing you forget this is cold bronze.",
        "That very realism caused a scandal. When Rodin first showed the work in Brussels in 1877, critics accused him of casting it directly from a living body. The model was a young Belgian soldier. Rodin removed the spear the figure once held, renamed it The Age of Bronze, and showed it again in Paris. Neither hero nor god, the ordinary human body itself had become the subject of sculpture.",
      ],
      look: "Look at the left hand. It once gripped a spear; now it remains empty, still seeming to grasp at something.",
    },
  },
  25: {
    ko: {
      t: [
        "펠릭스 발로통은 먼저 목판화로 이름을 알렸습니다. 검은 면과 흰 면만으로 부부와 연인의 실내 장면을 새긴 연작 〈앵티미테〉, 우리말로 ‘친밀함’이 대표작입니다. 그 판화가의 눈이 이 유화에도 그대로 살아 있습니다.",
        "우리는 열린 문 앞에 서 있습니다. 첫 방을 지나 다음 방, 그 너머 침실까지 문이 차례로 열려 있고, 그 사이에 빨간 드레스의 여인이 등을 보인 채 서 있습니다. 발로통이 1899년 결혼한 뒤 살던 파리 아파트입니다. 얼굴을 보여 주지 않는 인물, 깔끔하게 정돈된 방, 비어 있는 소파. 평범한 집인데, 어쩐지 들어가면 안 될 곳을 엿보는 기분이 듭니다. 발로통의 실내에는 늘 말해지지 않은 이야기가 숨어 있습니다.",
      ],
      look: "빨간 드레스를 기준으로 앞쪽 방과 안쪽 방의 밝기를 비교해 보세요. 우리 쪽이 오히려 더 어둡습니다.",
    },
    en: {
      t: [
        "Félix Vallotton first made his name with woodcuts. His best-known series, Intimités, shows couples and lovers in their rooms using nothing but areas of black and white. The printmaker's eye is still at work in this oil painting.",
        "We stand at an open door. Beyond the first room lies a second, and beyond that a bedroom, the doors open one after another. In between stands a woman in a red dress with her back to us. This is the Paris apartment where Vallotton lived after his marriage in 1899. A figure who hides her face, tidy rooms, an empty sofa. It is an ordinary home, yet we feel we are peeking somewhere we should not go. Vallotton's interiors always hold a story that is left unsaid.",
      ],
      look: "Using the red dress as a marker, compare the brightness of the near room and the far one. Our side is actually the darker.",
    },
  },
  26: {
    ko: {
      t: [
        "허리에 손을 얹은 남자가 우리를 똑바로 봅니다. 눈빛에서 자신감이 넘칩니다. 붓 자국은 거의 보이지 않고, 윤곽선은 칼로 자른 듯 또렷합니다.",
        "로잔에서 태어난 펠릭스 발로통은 서른이 되기 전, 파리의 거리와 군중을 날카로운 흑백 대비로 잡아낸 목판화로 단숨에 이름을 알렸습니다. 이후 나비파와 어울리면서도 누구와도 닮지 않은 자기만의 길을 걸었습니다. 흐릿한 빛을 좇던 인상주의와 정반대로, 그는 선명함을 택했습니다.",
      ],
      look: "매끈한 표면을 1번과 14번 모네 그림의 붓질과 비교해 보세요. 같은 시대, 정반대의 선택입니다.",
    },
    en: {
      t: [
        "A man with his hand on his hip looks straight at us with confidence. Brushstrokes are barely visible, and the outlines are crisp as if cut with a knife.",
        "Lausanne-born Félix Vallotton made his name before thirty with woodcuts that caught Paris streets and crowds in sharp black and white. He later moved among the Nabis but followed a path like no one else's. Where the Impressionists chased blurred light, he chose clarity.",
      ],
      look: "Compare this smooth surface with Monet's brushwork in Nos. 1 and 14 — the same era, opposite choices.",
    },
  },
  27: {
    ko: {
      t: [
        "1917년, 쉰 살을 넘긴 발로통은 종군 화가로 프랑스 샹파뉴 전선을 찾았습니다. 그해 그는 전쟁을 다룬 그림을 여럿 남겼고, 같은 시기에 노르망디 바닷가 빌레르빌의 해 질 녘도 여러 번 그렸습니다.",
        "화면은 깃발처럼 가로로 나뉩니다. 맨 위 주황빛 하늘, 그 아래 보랏빛 바다, 검게 가라앉은 해변의 띠, 그리고 맨 앞 물결무늬가 그어진 연한 모래. 해 아래로 분홍빛 기둥이 바다에 비칩니다. 발로통은 현장을 그대로 옮기기보다 기억과 스케치로 작업실에서 다시 짠 ‘구성된 풍경’을 즐겨 그렸고, 그래서 색이 실제보다 단순하고 강렬합니다. 같은 해의 전쟁 그림들과 나란히 놓고 보면, 이 고요한 노을이 마냥 평화롭게만 보이지는 않습니다.",
      ],
      look: "해가 바다에 떨어뜨린 분홍빛 기둥을 따라 내려와 보세요. 그 빛은 검은 해변 앞에서 멈춥니다.",
    },
    en: {
      t: [
        "In 1917, already past fifty, Vallotton visited the Champagne front as a war artist. That year he made a number of paintings about the war — and in the same months he painted the sunset over Villerville on the Normandy coast several times.",
        "The canvas is divided horizontally like a flag: orange sky at the top, violet sea below, a dark band of beach, and in front a strip of pale sand marked with wave-like lines. Beneath the sun a pink column of light is reflected in the water. Vallotton liked to make 'composed landscapes', rebuilt in the studio from memory and sketches rather than copied on the spot, which is why the colours are simpler and stronger than life. Seen beside his war paintings of the same year, this quiet sunset no longer looks entirely peaceful.",
      ],
      look: "Follow the pink column of light from the sun down the water. It stops just before the dark beach.",
    },
  },
  28: {
    ko: {
      t: [
        "험준한 바위산, 완만하게 흘러내리는 설원, 길게 뻗은 빙하. 분명 알프스인데, 지도에서 이곳을 찾을 수는 없습니다.",
        "발로통은 실제 풍경을 그대로 옮기지 않고, 기억과 스케치를 바탕으로 다시 짜 맞춘 ‘구성된 풍경’을 즐겨 그렸습니다. 특정 장소를 알아볼 단서는 일부러 지웠습니다. 그래서 이 산은 어느 한 곳이 아니라 꿈에서 본 알프스처럼 보입니다. 시간이 멈춘 듯 조용하고, 조금은 쓸쓸합니다.",
      ],
      look: "1부의 4번 콜러 〈주스텐 고개의 빙하〉를 떠올려 보세요. 같은 알프스를 60여 년 사이에 전혀 다르게 보고 있습니다.",
    },
    en: {
      t: [
        "Jagged rock peaks, gently sloping snowfields, a long glacier tongue. Clearly the Alps — but you won't find this spot on any map.",
        "Vallotton liked to paint 'composed landscapes', reassembled from memory and sketches rather than copied from a single view. He deliberately removed any clue to a real location, so this mountain looks less like a place than an Alps seen in a dream: still, as though time has stopped, and a little lonely.",
      ],
      look: "Recall Koller's Glacier on the Susten Pass (No. 4) in Part I. The same Alps, seen completely differently some sixty years apart.",
    },
  },
  29: {
    ko: {
      t: [
        "3부는 눈에 보이는 세계에서 마음속 세계로 들어갑니다. 그 입구에 이 그림이 있습니다. 어둠 속에 한 사람이 머리를 깊이 숙이고 웅크려 앉아 있습니다. 얼굴은 보이지 않습니다.",
        "취리히에서 태어나 런던에서 활동한 헨리 퓨즐리는 영국 왕립미술아카데미 교수를 지낸 낭만주의의 선구자입니다. 이 그림은 그가 1801년 펴낸 강의록 『회화 강의』의 표지 그림으로 쓰였습니다. 퓨즐리는 유령과 악몽, 예언 같은 소재로 ‘고딕 공포’라는 독특한 감성을 유행시켰습니다. 여기서는 표정 하나 없이, 몸을 접은 자세 하나만으로 침묵을 들려줍니다.",
      ],
      look: "인물의 윤곽만 따라가 보세요. 얼굴 없이 몸 전체가 하나의 표정이 됩니다.",
    },
    en: {
      t: [
        "Part III moves from the visible world into the inner one, and this painting stands at its threshold. In the darkness a figure sits hunched, head bowed deep. We cannot see the face.",
        "Born in Zurich and active in London, Henry Fuseli was a Romantic pioneer and professor at the Royal Academy. This image served as the frontispiece for his Lectures on Painting, published in 1801. Fuseli made a fashion of 'Gothic horror' with ghosts, nightmares and prophecies. Here, without a single expression, one folded posture lets us hear silence.",
      ],
      look: "Follow only the outline of the figure. With no face, the whole body becomes the expression.",
    },
  },
  30: {
    ko: {
      t: [
        "1799년, 퓨즐리는 런던에서 영국 시인 밀턴의 시를 그린 그림 수십 점으로 ‘밀턴 갤러리’라는 전시를 열었습니다. 몇 년을 매달린 큰 계획이었지만 관객은 많지 않았습니다. 이 그림도 그 무렵 밀턴의 시구에서 태어났습니다.",
        "어둠 속에서 검은 옷의 남자가 몸을 웅크리고, 한 팔로 머리를 받친 채 얼굴을 하늘로 젖혔습니다. 하얗게 빛나는 다리가 앞으로 길게 뻗어 있습니다. 그 뒤에서 양 한 마리가 고개를 쳐들고 웁니다. 하늘은 아직 잿빛이고, 남자는 잠과 깨어남 사이 어딘가에 있습니다. 꿈과 무의식이 미술의 주제가 되기 100년도 더 전의 그림입니다.",
      ],
      look: "남자의 얼굴과 뻗은 다리, 두 군데에만 빛이 모여 있습니다. 나머지는 어둠에 맡겨져 있습니다.",
    },
    en: {
      t: [
        "In 1799 Fuseli opened a 'Milton Gallery' in London: dozens of paintings illustrating the English poet John Milton. It was a grand project he had worked on for years, but few visitors came. This picture too was born from Milton's verse around that time.",
        "In the darkness a man in black curls up, propping his head on one arm with his face tilted to the sky. His pale, glowing legs stretch out in front of him. Behind him a sheep raises its head and cries. The sky is still grey, and the man is somewhere between sleep and waking — a painting made more than a century before dreams and the unconscious became subjects for art.",
      ],
      look: "Light gathers in only two places: the man's face and his outstretched legs. Everything else is left to darkness.",
    },
  },
  31: {
    ko: {
      t: [
        "헨리 퓨즐리의 본명은 요한 하인리히 퓌슬리, 취리히 사람입니다. 목사 교육을 받았지만 젊은 날 런던으로 건너가 화가가 되었고, 영국 왕립아카데미의 회화 교수까지 지냈습니다. 잠든 여인 위에 괴물이 웅크린 그림 〈악몽〉으로 유럽 전역에 이름을 떨친 화가이기도 합니다.",
        "이야기는 고대 로마 작가 아풀레이우스가 전한 큐피드와 프시케의 사랑입니다. 비너스가 내린 마지막 시험에서 프시케는 열지 말라던 상자를 열었다가 죽음 같은 잠에 빠집니다. 원래 이야기는 두 연인이 다시 만나는 행복한 결말로 끝나지만, 퓨즐리는 그 앞의 가장 어두운 순간을 골랐습니다. 어둠 속에서 빛은 프시케의 몸에만 떨어집니다. 머리는 뒤로 꺾였고 한 팔은 아래로 늘어졌습니다. 그 몸을 큐피드가 뒤에서 감싸 안고 얼굴을 묻습니다.",
      ],
      look: "아래로 늘어진 프시케의 손끝에서 시작해, 뒤로 꺾인 머리, 그 위 큐피드의 얼굴까지 거슬러 올라가 보세요.",
    },
    en: {
      t: [
        "Henry Fuseli was born Johann Heinrich Füssli in Zurich. Trained as a clergyman, he moved to London as a young man, became a painter, and eventually Professor of Painting at the Royal Academy. He is also the painter of The Nightmare, the picture of a demon crouching on a sleeping woman that made him famous across Europe.",
        "The story is the love of Cupid and Psyche, told by the Roman writer Apuleius. In the last of Venus's trials, Psyche opens the box she was forbidden to open and falls into a deathlike sleep. The tale ends happily, with the lovers reunited, but Fuseli chose the darkest moment before that. In the darkness, light falls on Psyche's body alone. Her head is thrown back, one arm hangs down, and Cupid holds her from behind, burying his face against her.",
      ],
      look: "Start at Psyche's dangling fingertips, then travel up to her thrown-back head and on to Cupid's face above.",
    },
  },
  32: {
    ko: {
      t: [
        "책상 앞에 앉은 학자가 펜을 쥔 채 잠시 고개를 들었습니다. 생각을 정리하다 누군가 부르는 소리에 돌아본 듯한 순간입니다.",
        "그림 속 인물은 고대 그리스 미술을 ‘고귀한 단순함과 고요한 위대함’이라 정의한 미술사학자 요한 요아힘 빙켈만입니다. 그는 이 초상을 자신을 그린 그림 가운데 최고로 꼽았습니다. 화가는 스위스 쿠르 태생의 앙겔리카 카우프만으로, 당시 이제 막 스물을 넘긴 나이였습니다. 여러 언어에 능통했던 그는 유럽 문화계의 스타가 되었고, 1768년 영국 왕립미술아카데미가 생길 때 단 두 명의 여성 창립 회원 가운데 한 명이 되었습니다.",
      ],
      look: "펜을 쥔 손과 책상 위 소품을 보세요. 이 사람이 ‘글 쓰는 학자’임을 알려 주는 단서들입니다.",
    },
    en: {
      t: [
        "A scholar at his desk, pen in hand, has just looked up — as if someone called his name mid-thought.",
        "The sitter is Johann Joachim Winckelmann, the art historian who defined Greek art as 'noble simplicity and quiet grandeur'. He considered this the finest portrait ever made of him. The painter, Chur-born Angelika Kauffmann, was then barely in her twenties. Fluent in several languages, she became a star of European culture, and in 1768 she was one of just two women among the founding members of the Royal Academy in London.",
      ],
      look: "Look at the hand holding the pen and the objects on the desk — clues that this is a man of writing.",
    },
  },
  33: {
    ko: {
      t: [
        "물가에 반은 사람, 반은 말인 켄타우로스가 서 있습니다. 덥수룩한 털과 우람한 몸집인데, 하는 일은 뜻밖에도 물속 물고기를 가만히 들여다보는 것입니다.",
        "바젤 태생의 아르놀트 뵈클린은 신화 속 존재들을 자연의 기운이 사람 모양을 한 것처럼 그렸습니다. 숲의 거칠음과 물가의 고요가 이 한 존재 안에 함께 있습니다. 그의 그림은 ‘뵈클린 열풍’이라는 말이 생길 만큼 인기를 끌었고, 훗날 데 키리코와 초현실주의 화가들에게도 큰 영향을 주었습니다. 5부에서 그 흔적을 다시 만나게 됩니다.",
      ],
      look: "켄타우로스의 시선 끝을 따라 물속을 보세요. 거친 존재의 조용한 호기심이 이 그림의 핵심입니다.",
    },
    en: {
      t: [
        "A centaur — half man, half horse — stands at the water's edge. Shaggy and massive, he is doing something unexpected: quietly watching the fish below.",
        "Basel-born Arnold Böcklin painted mythical beings as though they were the forces of nature taking human form; the wildness of the forest and the stillness of the water live together in this one creature. His paintings were so popular that people spoke of 'Böcklin fever', and they later deeply influenced de Chirico and the Surrealists — you will meet those traces again in Part V.",
      ],
      look: "Follow the centaur's gaze into the water. The quiet curiosity of a rough creature is the heart of the picture.",
    },
  },
  34: {
    ko: {
      t: [
        "봄이 오는 소리가 들리나요. 숲 어딘가에서 피리 소리가 납니다. 꽃의 여신이 앞장서고, 자작나무 사이에 두 여인이 서 있습니다.",
        "뵈클린은 르네상스 화가 보티첼리의 〈봄〉을 자기 방식으로 다시 그렸습니다. 다만 보티첼리의 정원보다 훨씬 신비롭고 은밀합니다. 반은 사람, 반은 염소인 목신 판이 피리로 봄을 깨우고, 숲 속의 인물들은 계절의 생명력과 함께 말로 하지 못한 욕망을 암시합니다. 눈에 보이는 장면 너머의 감정을 그리는 것, 이것이 상징주의입니다.",
      ],
      look: "피리를 부는 판이 어디 숨어 있는지 찾아보세요. 이 봄의 ‘소리’를 만드는 존재입니다.",
    },
    en: {
      t: [
        "Can you hear spring arriving? Somewhere in the woods a pipe is playing. The goddess of flowers leads the way, and two women stand among the birches.",
        "Böcklin re-imagined Botticelli's Primavera in his own way — far more mysterious and secret than the Renaissance garden. Pan, half man and half goat, wakes the season with his pipes, and the figures hint at both spring's vitality and unspoken desire. To paint the feeling beyond the visible scene: that is Symbolism.",
      ],
      look: "Find where Pan is hiding with his pipes — he is the one making the 'sound' of this spring.",
    },
  },
  35: {
    ko: {
      t: [
        "먼저 재료를 보세요. 캔버스가 아니라 나무판에 템페라로 그렸습니다. 스승 아르놀트 뵈클린이 즐겨 쓰던 방식으로, 색이 맑고 표면이 단단해 동화책 삽화 같은 선명함이 납니다.",
        "강 위 작은 배에 실크해트를 쓴 남자가 금빛 재물 더미를 끼고 앉아 있습니다. 노를 젓는 것은 뿔 달린 초록빛 악마 같은 존재이고, 배꼬리에는 금빛 조각상이 붙어 있습니다. 남자는 강둑에 누운 여인도, 언덕 위의 집도, 해 지는 하늘도 보지 않습니다. 취리히 출신의 알베르트 벨티는 이런 꿈 같은 우화를 그림과 판화로 많이 남겼고, 말년에는 베른 연방의사당의 큰 벽화 작업에 매달렸습니다. 재물을 싣고 가는 이 배를 누가 젓고 있는지, 남자는 알고 있을까요?",
      ],
      look: "남자의 얼굴이 어디를 향하는지, 그리고 배를 젓는 이가 누구인지 차례로 확인해 보세요.",
    },
    en: {
      t: [
        "Start with the materials: this is tempera on a wooden panel, not oil on canvas. It was a technique favoured by Welti's teacher Arnold Böcklin, and it gives clear colour and a hard surface with the crispness of a storybook illustration.",
        "In a small boat on the river sits a man in a top hat beside heaps of golden treasure. The rower is a horned, greenish, devil-like creature, and a gilded figure is fixed to the stern. The man ignores the woman lying on the bank, the house on the hill and the sunset sky. Albert Welti, from Zurich, made many dreamlike fables like this in paint and print, and in his last years worked on a large mural for the Federal Parliament in Bern. Does the man know who is rowing his treasure boat?",
      ],
      look: "Check where the man's face is turned — and then who is rowing the boat.",
    },
  },
  36: {
    ko: {
      t: [
        "조반니 세간티니는 1886년 알프스 산골 마을 사보닌으로 옮겨 가 농부와 양 떼를 그렸습니다. 그림 속 두 사람도 그 마을에서 그의 그림 모델이 되어 주던 이들입니다. 제목 그대로 ‘나의 모델들’입니다.",
        "두 사람이 허리를 굽혀 이젤 위 그림을 들여다봅니다. 자기가 들어간 그림을 처음 마주하는 순간일지도 모릅니다. 바닥에는 불빛이 만든 둥근 빛 웅덩이가 고여 있고, 오른쪽에는 커다란 그림 한 점이 더 놓여 있습니다. 바닥과 벽을 가까이 보면 가는 붓질이 실처럼 나란히 그어져 있습니다. 색을 팔레트에서 섞지 않고 나란히 놓아 눈에서 섞이게 하는 분할주의 기법입니다. 세간티니는 이 방법으로 알프스의 투명한 빛을 그려 이름을 얻었습니다.",
      ],
      look: "두 모델의 표정을 보세요. 화가의 새 그림을 가장 먼저 보는 관객이 바로 이 사람들입니다.",
    },
    en: {
      t: [
        "In 1886 Giovanni Segantini moved to Savognin, a mountain village in the Alps, and painted its farmers and flocks. The two people here were villagers who sat as models for his pictures — just as the title says: My Models.",
        "They bend forward to study the picture on the easel. Perhaps they are seeing themselves in a painting for the first time. A round pool of lamplight lies on the floor, and to the right stands another large canvas. Look closely at the floor and walls and you will see fine strokes laid side by side like threads. This is Divisionism: instead of mixing colours on the palette, the painter sets them next to each other and lets the eye mix them. Segantini became famous for using it to capture the clear light of the Alps.",
      ],
      look: "Look at the two models' faces. They are the very first audience for the painter's new work.",
    },
  },
  37: {
    ko: {
      t: [
        "알프스의 맑은 샘 앞에 벌거벗은 젊은 여인이 서서 물을 내려다봅니다. 그런데 물속에는 그녀의 모습만 비치는 것이 아닙니다. 기묘한 뱀 같은 존재가 웅크리고 있습니다.",
        "이 그림의 제목은 처음에 〈비너스의 샘〉이었다가 〈악의 샘〉으로, 마지막에 〈허영〉으로 바뀌었습니다. 제목이 바뀌는 만큼 해석도 흔들립니다. 세간티니는 물감을 섞지 않고 가는 선으로 나란히 칠하는 분할주의 기법으로 고산의 투명한 빛을 표현했습니다. 상징주의의 주제와 독창적인 기법이 만난 그의 대표작입니다.",
      ],
      look: "가까이 가서 물감의 결을 보세요. 섞지 않은 가는 색선들이 멀리서는 반짝이는 빛으로 합쳐집니다.",
    },
    en: {
      t: [
        "A young nude woman stands at a clear Alpine spring, looking down. But the water reflects more than her image: a strange serpent-like creature lies coiled within.",
        "The painting was first titled Venus's Spring, then The Spring of Evil, and finally Vanity — and as the title shifted, so did its meaning. Segantini rendered the transparent mountain light with Divisionism, laying unmixed colours side by side in fine strokes. Symbolist theme and original technique meet in one of his masterpieces.",
      ],
      look: "Look closely at the paint. Unmixed threads of colour merge into shimmering light from a distance.",
    },
  },
  38: {
    ko: {
      t: [
        "세간티니는 일곱 살에 어머니를 잃었고, 평생 어느 나라 국적도 갖지 못한 채 힘든 어린 시절을 보냈습니다. 그래서인지 그의 그림에는 어머니와 모성이 거듭 등장합니다. 이 작품은 아이를 거부한 여인들이 벌을 받는다는 이야기를 그린 연작 가운데 하나로, 〈사악한 어머니들〉과 짝을 이룹니다.",
        "화면은 거의 푸른색 하나로 칠해졌습니다. 얼어붙은 들판과 눈 덮인 산, 차가운 저녁 하늘. 왼쪽에는 여인들의 몸이 안개처럼 공중을 떠돌고, 오른쪽에는 잎 하나 없는 나무가 가지를 비틀어 뻗었습니다. 세간티니가 말년을 보낸 엥가딘 지방의 겨울 풍경 위에 환상을 겹친 그림입니다. 여성을 벌하는 이 도덕적 우화는 오늘의 눈으로 보면 불편할 수 있습니다. 그 불편함까지 함께 느끼는 것도 이 그림을 보는 한 가지 방법입니다.",
      ],
      look: "하늘에서 땅까지 천천히 훑어 내려오며, 푸른색 하나로 얼마나 많은 밝기를 만들었는지 보세요.",
    },
    en: {
      t: [
        "Segantini lost his mother at seven, grew up in hardship, and never held citizenship of any country. Perhaps that is why mothers and motherhood return again and again in his work. This painting belongs to a series about women who rejected children and are punished for it, and it forms a pair with The Evil Mothers.",
        "The canvas is painted almost entirely in a single blue: frozen ground, snowy mountains, a cold evening sky. On the left, women's bodies drift through the air like mist; on the right a leafless tree twists out its branches. It is a fantasy laid over the winter landscape of the Engadine, where Segantini spent his last years. To modern eyes this moral fable about punishing women can be uncomfortable — and feeling that discomfort is part of looking at it.",
      ],
      look: "Scan slowly from sky to ground and see how many shades of light one blue can hold.",
    },
  },
  39: {
    ko: {
      t: [
        "정장 차림의 남자가 우리를 정면으로 봅니다. 그런데 입가에 장난기가 살짝 걸려 있습니다. 권위 있는 초상화라기보다, 오래 알고 지낸 친구를 그린 듯합니다.",
        "그림 속 인물은 1909년부터 1949년까지 40년 동안 쿤스트하우스 취리히를 이끈 초대 관장 빌헬름 바르트만입니다. 1922년 그가 뭉크의 대규모 전시를 연 뒤, 뭉크에게 직접 이 초상을 부탁했습니다. 바르트만은 피카소와 뭉크 같은 동시대 작가들을 과감히 소개했고, 그 덕분에 쿤스트하우스는 노르웨이 밖에서 손꼽히는 뭉크 소장처가 되었습니다. 이번 전시의 많은 작품이 그의 안목에서 출발했습니다.",
      ],
      look: "입가의 장난기와 곧은 시선을 함께 보세요. 화가와 관장 사이의 친밀함이 느껴집니다.",
    },
    en: {
      t: [
        "A man in a suit faces us squarely — but a hint of mischief plays at his mouth. It feels less like an official portrait than a picture of an old friend.",
        "This is Wilhelm Wartmann, the Kunsthaus Zürich's first director, who led it for forty years from 1909 to 1949. After he staged a major Munch exhibition in 1922, he asked Munch himself for this portrait. Wartmann boldly championed contemporaries like Picasso and Munch, making the Kunsthaus one of the most important Munch collections outside Norway. Many works in this exhibition began with his eye.",
      ],
      look: "Take in the playful mouth and the steady gaze together — you can feel the closeness between painter and director.",
    },
  },
  40: {
    ko: {
      t: [
        "섬세한 드레스를 입은 젊은 여인이 실물 크기로 꼿꼿이 서 있습니다. 자세는 품위 있지만, 시선은 살짝 비껴가고 두 손은 불안한 듯 포개져 있습니다.",
        "뭉크는 겉모습을 그리면서 마음까지 그리려 했습니다. 인물 뒤의 배경을 보세요. 고요한 자세와 달리 붓질이 물결처럼 출렁입니다. 마치 그녀의 속마음이 바깥으로 번져 나온 것처럼요. 이렇게 감정을 색과 붓질로 드러내는 방식은 이후 독일 표현주의 화가들에게 큰 영향을 주었습니다.",
      ],
      look: "인물 바로 뒤 배경의 붓 방향을 보세요. 몸은 멈춰 있는데 배경은 흔들립니다.",
    },
    en: {
      t: [
        "A young woman in a delicate gown stands upright, life-size. Her posture is dignified, but her gaze slips aside and her folded hands seem uneasy.",
        "Munch tried to paint the mind through the outward figure. Look at the background behind her: unlike her still pose, the brushwork surges like waves, as if her inner state were spilling outward. This way of revealing emotion through colour and stroke deeply influenced the German Expressionists who followed.",
      ],
      look: "Watch the direction of the strokes just behind her. The body is still; the background trembles.",
    },
  },
  41: {
    ko: {
      t: [
        "1892년, 호들러는 파리의 한 상징주의 전시에 초대받으며 처음으로 국제 무대에 이름을 알리기 시작했습니다. 서른아홉, 오랜 가난과 무명의 시절을 막 지나던 때의 자화상입니다.",
        "고개를 살짝 돌린 채 크게 뜬 눈으로 이쪽을 봅니다. 끝을 말아 올린 콧수염과 짙은 턱수염, 꼭 다문 입. 배경은 거의 비워 두었고, 오른쪽에 세로로 긴 갈색 띠 하나만 세웠습니다. 이젤의 기둥으로 보이는 이 띠 덕분에 화면은 깊이를 거의 갖지 않고 평평하게 남습니다. 오른쪽 아래에는 붉은 글씨로 ‘1892 F. Hodler’라고 적었습니다. 호들러는 평생 자화상을 100점 넘게 그렸습니다.",
      ],
      look: "눈을 마주친 다음 오른쪽 갈색 띠를 보세요. 그 띠 하나가 인물을 화면 앞쪽으로 밀어냅니다.",
    },
    en: {
      t: [
        "In 1892 Hodler was invited to a Symbolist exhibition in Paris and began to make his name on the international stage. This self-portrait shows him at thirty-nine, just emerging from long years of poverty and obscurity.",
        "Head turned slightly, he looks at us with wide-open eyes: an upturned moustache, a dark beard, a firmly closed mouth. The background is almost empty, apart from a single tall brown band on the right. Probably the upright of an easel, it keeps the picture nearly without depth, flat. In the lower right he wrote '1892 F. Hodler' in red. Over his lifetime Hodler painted more than a hundred self-portraits.",
      ],
      look: "Meet his eyes, then look at the brown band on the right. That one band pushes the figure towards the front of the picture.",
    },
  },
  42: {
    ko: {
      t: [
        "옆모습의 소년이 풀밭에 무릎을 꿇었습니다. 맨발바닥이 뒤로 보이고, 두 손은 가슴 앞에서 무언가를 감싸 쥐듯 모였습니다. 기도인지, 손안에 작은 것을 쥐고 있는지 그림은 정해 주지 않습니다. 소년의 눈은 손이 아니라 먼 곳을 향합니다.",
        "모델은 호들러의 아들 헥토르로, 여섯 살 무렵입니다. 같은 시기 호들러는 작은 나무 앞에 무릎 꿇은 소년을 천사들이 둘러싼 대작 〈선택받은 자〉도 그렸는데, 거기서도 헥토르가 모델이 된 것으로 알려져 있습니다. 이 그림에는 천사 대신 하얀 민들레 홀씨들이 풀밭 여기저기 떠 있습니다. 언덕의 선을 화면 맨 위까지 올려 하늘을 좁게 남겼기 때문에, 소년은 온통 초록에 감싸여 있습니다.",
      ],
      look: "소년의 눈이 향하는 곳을 보세요. 손이 아니라 먼 곳을 봅니다. 그 시선이 그림의 분위기를 정합니다.",
    },
    en: {
      t: [
        "A boy in profile kneels on the grass. We see the soles of his bare feet behind him, and his hands are cupped together at his chest as if holding something. Is he praying, or holding something small? The painting does not say. His eyes look not at his hands but into the distance.",
        "The model is Hodler's son Hector, about six years old. Around the same time Hodler painted a large work, The Chosen One, in which angels surround a boy kneeling before a small tree, and Hector is known to have posed for that too. Here, instead of angels, white dandelion seed heads float here and there in the grass. Hodler pushed the line of the hill almost to the top edge, leaving only a sliver of sky, so the boy is wrapped in green.",
      ],
      look: "Follow the boy's gaze. He looks into the distance, not at his hands, and that gaze sets the mood of the picture.",
    },
  },
  43: {
    ko: {
      t: [
        "개울인데, 물보다 돌이 먼저 보입니다. 둥근 돌, 각진 돌, 푸르스름한 돌, 붉은 돌이 마치 무늬처럼 바닥을 채웁니다. 그 뒤로 푸른 산 하나가 화면을 가로지릅니다.",
        "베른 고지대 툰 호숫가 마을 라이시겐 근처의 개울입니다. 호들러는 풍경도 엄격한 수직과 수평의 질서로 정리했습니다. 자연을 반복되는 무늬의 카펫처럼 다룬 점에서는, 1904년 빈 분리파 전시에 초대되어 클림트와 교류했던 흔적도 엿보입니다.",
      ],
      look: "돌 하나하나의 윤곽선을 보세요. 자연의 돌이 반복되는 문양처럼 정리되어 있습니다.",
    },
    en: {
      t: [
        "It is a brook, yet you see the stones before the water: round ones, angular ones, bluish ones, reddish ones, filling the bed like a pattern. Behind them a blue mountain crosses the canvas.",
        "This stream runs near Leissigen, a village on Lake Thun in the Bernese Oberland. Hodler organised even landscape with a strict order of verticals and horizontals. Treating nature like a carpet of repeating motifs also hints at his contact with Klimt after he was invited to the Vienna Secession exhibition in 1904.",
      ],
      look: "Trace the outline of each stone — nature arranged into a repeating pattern.",
    },
  },
};
