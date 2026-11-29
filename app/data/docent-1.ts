import type { Docent } from "./types";

/* 도슨트 해설 1 — 프롤로그 · 1부 · 2부 · 3부 앞부분 (No. 1–43)
   t = 본문 문단, look = "이렇게 보세요" 한 줄 감상 포인트
   작가·연도·소장 이력 같은 사실 정보만 참고하고, 문장과 구성은 이 도슨트를 위해 처음부터 새로 썼습니다.
   음성으로 들었을 때 자연스럽도록 '보는 순서'를 따라가는 말투로 씁니다. */
export const docent1: Record<number, Docent> = {
  1: {
    ko: {
      t: [
        "“안개가 없으면 런던은 아름다운 도시가 아닐 것이다.” 모네가 남긴 말입니다. 석탄 연기와 안개로 악명 높던 런던을, 그는 일부러 겨울마다 찾아갔습니다.",
        "전시의 첫 그림입니다. 템스강 건너편 병원 테라스에 이젤을 세우고 해 질 무렵의 국회의사당을 봅니다. 건물은 검푸른 실루엣 하나로 줄었고, 하늘과 강물은 주황과 보라로 타오릅니다. 여기서 모네가 쓴 기술이 ‘보색 대비’입니다. 색상환에서 서로 반대편에 있는 색을 맞붙이면 두 색이 모두 더 강렬해집니다. 선 하나 긋지 않고, 색의 온도 차이만으로 가까운 물결과 먼 건물을 갈라놓았습니다.",
        "재미있는 건 이 그림을 런던이 아니라 프랑스 지베르니의 작업실에서 마무리했다는 점입니다. 몇 해를 붙들고 다듬다 1904년에야 서명했지요. 한순간의 빛을 잡으려던 화가가, 그 순간을 완성하는 데는 몇 년을 쓴 셈입니다.",
      ],
      look: "그림 앞에서 눈을 가늘게 떠 보세요. 형태가 흐려질수록 주황과 보라의 대비는 더 또렷해집니다.",
    },
    en: {
      t: [
        "“Without the fog, London would not be a beautiful city.” So said Monet. London was notorious for coal smoke and fog — and he deliberately went there, winter after winter.",
        "This is the first picture in the exhibition. From a hospital terrace across the Thames he watches the Houses of Parliament at sunset. The building is reduced to a single blue-black silhouette, while sky and river blaze orange and violet. The technique at work is complementary contrast: colours opposite each other on the colour wheel make each other stronger when placed side by side. Without drawing a single line, Monet separates near ripples from distant towers by temperature of colour alone.",
        "The twist: he finished this picture not in London but in his studio at Giverny in France, working on it for years before signing it in 1904. A painter chasing a single instant of light spent years completing that instant.",
      ],
      look: "Narrow your eyes in front of the painting. The more the forms blur, the sharper the orange–violet contrast becomes.",
    },
  },
  2: {
    ko: {
      t: [
        "요즘 여름이면 론 빙하의 일부는 거대한 흰 담요로 덮입니다. 녹는 속도를 조금이라도 늦추려는 것입니다. 이 그림은 그 빙하가 아직 골짜기 바닥까지 내려와 있던 250년 전의 모습입니다.",
        "1부는 빙하에서 시작합니다. 화면 위쪽 3분의 2는 구름 낀 하늘이고, 그 아래로 하얀 얼음이 골짜기를 따라 쏟아져 내립니다. 빙하 끝 아래쪽에 개미만 한 사람 몇이 서 있습니다. 18세기 사람들은 이렇게 아름다우면서 동시에 두려운 감정을 ‘숭고’라고 불렀습니다. 압도당하는 쾌감이라고 할까요. 이 감정이 곧 낭만주의 풍경화의 엔진이 됩니다.",
        "그림을 주문한 사람은 미술 애호가가 아니라 영국의 자연과학자 존 스트레인지였습니다. 사진이 없던 시절, 취리히의 화가 뷔스트는 일종의 관측 장비였던 셈입니다. 과학 자료로 시작한 그림이 이제는 기후 변화의 증거가 되었습니다.",
      ],
      look: "빙하 끝 아래의 작은 사람들을 찾아보세요. 그들이 서 있는 자리까지 얼음이 내려와 있던 시절입니다.",
    },
    en: {
      t: [
        "These days, in summer, parts of the Rhone Glacier are covered with huge white blankets to slow its melting even a little. This painting shows the glacier 250 years ago, when it still reached the valley floor.",
        "Part 1 begins with a glacier. The upper two-thirds of the canvas is cloudy sky; below, white ice pours down the valley. Beneath the end of the glacier stand a few ant-sized people. Eighteenth-century viewers called this mix of beauty and fear 'the sublime' — the thrill of being overwhelmed. That feeling became the engine of Romantic landscape painting.",
        "The commission came not from an art lover but from an English naturalist, John Strange. Before photography, the Zurich painter Wüest was in effect a scientific instrument. A picture made as scientific data has become evidence of climate change.",
      ],
      look: "Find the tiny people below the glacier's end. This was a time when the ice came down to where they stand.",
    },
  },
  3: {
    ko: {
      t: [
        "알렉상드르 칼람은 젊은 시절 제네바의 은행에서 일하며 틈틈이 그림을 그렸다고 합니다. 그 은행원이 훗날 유럽 왕실과 수집가들이 앞다투어 찾는 알프스 화가가 되었고, 1부 끝 13번 쥔트의 스승이 됩니다.",
        "왼쪽에서는 바위가 굴러 내려와 소나무가 꺾이고 오두막이 무너졌습니다. 그런데 오른쪽 먼 골짜기에서는 구름이 걷히고 눈 덮인 봉우리에 햇빛이 듭니다. 한 화면에 폭풍과 그 뒤의 맑음을 함께 넣은 겁니다. 이렇게 빛과 어둠을 극적으로 대비시키는 방식을 ‘키아로스쿠로’, 명암법이라고 합니다. 칼람은 이 무대 조명 같은 빛으로 우리 시선을 원하는 곳에 데려갑니다.",
        "가운데 작은 두 사람은 산사태를 피한 부부로 보입니다. 화가는 재난의 순간이 아니라, 살아남은 사람이 처음 숨을 고르는 순간을 골랐습니다.",
      ],
      look: "왼쪽의 부서진 오두막에서 오른쪽의 빛나는 봉우리로 시선을 옮겨 보세요. 어둠에서 빛으로 가는 길이 보입니다.",
    },
    en: {
      t: [
        "Alexandre Calame is said to have worked in a Geneva bank as a young man, painting in his spare time. That bank clerk became the Alpine painter sought after by European courts and collectors — and the teacher of Zünd, whose forest (no. 13) closes Part 1.",
        "On the left, rocks have crashed down, snapping pines and wrecking a hut. Yet far off on the right the clouds are lifting and sunlight strikes a snowy peak: storm and clearing in one frame. This dramatic play of light against dark is called chiaroscuro. Calame uses it like stage lighting to steer our eyes exactly where he wants them.",
        "The two small figures in the middle seem to be a couple who escaped the rockslide. The painter chose not the moment of disaster but the moment survivors draw their first breath.",
      ],
      look: "Move your eyes from the wrecked hut on the left to the shining peak on the right. A path runs from darkness into light.",
    },
  },
  4: {
    ko: {
      t: [
        "지금 수스텐 고개에는 자동차가 다니는 굽잇길이 있지만, 이 도로는 1938년에야 공사를 시작했습니다. 1856년 콜러가 이 빙하를 그릴 때는 노새가 다니는 좁은 길뿐이었습니다. 화가는 그 길을 걸어 올라가 이 앞에 섰습니다.",
        "오른쪽 아래 ‘K 56’이라는 서명을 찾아보세요. 화폭이 크지 않고 붓질이 빠릅니다. 현장에서 직접 그린 ‘외광 습작’의 흔적입니다. 작업실에서 상상으로 다듬은 그림과 달리, 구름이 흘러가는 속도와 얼음의 차가운 빛이 그대로 묻어 있습니다. 앞쪽 바위의 이끼 색, 빙하의 갈라진 틈까지 지질학자처럼 정확합니다.",
        "콜러는 훗날 스위스에서 가장 유명한 그림 가운데 하나인 〈고트하르트 우편마차〉를 그립니다. 고트하르트 철도를 추진한 정치가 알프레트 에셔에게 선물로 주문된 그림이었지요. 알프스를 사랑한 화가는 알프스를 뚫는 시대도 함께 그렸습니다.",
      ],
      look: "빙하의 흰색 안을 자세히 보세요. 순백이 아니라 분홍, 회색, 하늘색이 섞여 있습니다.",
    },
    en: {
      t: [
        "Today a winding road for cars crosses the Susten Pass, but construction only began in 1938. When Koller painted this glacier in 1856 there was only a narrow mule track. The painter walked up it to stand here.",
        "Find the signature 'K 56' at lower right. The canvas is small and the brushwork quick: signs of an outdoor study painted on the spot. Unlike a picture refined from imagination in the studio, it still carries the speed of drifting clouds and the cold light of ice. The colour of moss on the rocks and the cracks in the glacier are as precise as a geologist's notes.",
        "Koller later painted one of Switzerland's most famous pictures, The Gotthard Post, commissioned as a gift for the politician Alfred Escher, who drove the Gotthard railway. The painter who loved the Alps also painted the age that tunnelled through them.",
      ],
      look: "Look closely inside the white of the glacier. It is not pure white but mixed with pink, grey and pale blue.",
    },
  },
  5: {
    ko: {
      t: [
        "루돌프 콜러는 취리히 호숫가의 자기 집에서 소를 직접 키우며 모델로 삼았다고 합니다. 그래서인지 그의 소들은 하나같이 성격이 있습니다. 이 소도 그렇습니다.",
        "양배추를 한입 가득 문 채 몸은 비스듬히 두고 고개만 돌려 이쪽을 봅니다. 남의 밭을 털다 들킨 얼굴인데 조금도 미안해하지 않습니다. 콜러는 소의 털 한 올, 양배추 잎의 굵은 잎맥까지 정확하게 그리는 ‘사실주의’ 화가였습니다. 신화나 영웅 대신 눈앞의 평범한 대상을 있는 그대로 그리는 것, 19세기 중반 유럽 미술의 새 흐름이었습니다.",
        "그런데 정확하게 그렸기 때문에 오히려 웃음이 납니다. 있는 그대로의 소가, 어떤 상상보다 더 뻔뻔하니까요.",
      ],
      look: "소의 입가를 보세요. 삐져나온 양배추 잎 한 장이 이 그림의 표정을 다 만듭니다.",
    },
    en: {
      t: [
        "Rudolf Koller is said to have kept cows at his own house on Lake Zurich to use as models. Perhaps that is why every one of his cows has a personality — this one included.",
        "Mouth stuffed with cabbage, body angled away, it turns only its head to look at us: caught raiding someone's vegetable patch, and not the least bit sorry. Koller was a Realist who painted every hair of the hide and every thick vein of the cabbage leaves exactly. Painting ordinary things in front of you as they are, instead of myths and heroes, was the new current in mid-nineteenth-century European art.",
        "And precisely because it is painted so accurately, it makes us laugh. The real cow is more shameless than anything we could imagine.",
      ],
      look: "Look at the cow's mouth. The single cabbage leaf sticking out gives the whole painting its expression.",
    },
  },
  6: {
    ko: {
      t: [
        "앞 그림의 소가 장난꾸러기였다면, 이번 소는 우리에게 관심이 없습니다. 고개를 숙인 채 풀만 뜯습니다. 그 뒤에 넓은 밀짚모자를 쓴 소녀가 소의 등에 팔을 얹고 기대어 섰습니다.",
        "화면을 보면 하늘은 거의 비워 두고, 빛은 소의 흰 등과 소녀의 붉은 조끼에 모았습니다. 사진가가 조명을 한 곳에 모으듯, 화가도 주인공이 누구인지 빛으로 정해 줍니다. 콜러가 1866년에 그린 이 그림 속 스위스는 전쟁도 공장도 없는, 사람과 동물이 서로 기대는 곳입니다. 이렇게 전원의 평화로운 삶을 이상적으로 그린 그림을 ‘목가적 풍경’이라고 합니다.",
        "사실 그 무렵 스위스는 철도가 놓이고 공장이 들어서며 빠르게 바뀌고 있었습니다. 도시 사람들은 그럴수록 이런 그림을 집에 걸었습니다. 그림 속 평화는 현실이라기보다 사람들이 지키고 싶던 마음이었는지도 모릅니다.",
      ],
      look: "소의 흰 등과 그 위에 얹힌 소녀의 팔을 보세요. 그림에서 가장 밝은 곳이 바로 거기입니다.",
    },
    en: {
      t: [
        "If the last cow was a rascal, this one ignores us entirely, head down, grazing. Behind it a girl in a wide straw hat leans with her arm across its back.",
        "The sky is left almost empty, and the light gathers on the cow's pale back and the girl's red bodice. Just as a photographer focuses the lighting, the painter uses light to tell us who the protagonists are. In this 1866 picture, Switzerland is a place with no war and no factories, where people and animals lean on one another. Pictures that idealise peaceful country life like this are called pastoral scenes.",
        "In fact, at that time Switzerland was changing fast as railways and factories arrived. The more it changed, the more city dwellers hung pictures like this at home. The peace in the painting may have been less a reality than a feeling people wanted to keep.",
      ],
      look: "Look at the cow's pale back and the girl's arm resting on it. That is the brightest spot in the picture.",
    },
  },
  7: {
    ko: {
      t: [
        "‘머리와 가슴과 손.’ 지식만이 아니라 마음과 손재주를 함께 길러야 한다는, 교육자 페스탈로치의 유명한 말입니다. 오늘날 스위스 곳곳에 그의 이름을 딴 학교가 있습니다.",
        "아치형 문간에 그가 서 있습니다. 품에는 잠든 아이를 안았고, 양옆의 두 소년은 그의 외투 곁에 붙어 섰습니다. 문밖으로 보이는 건물은 지붕이 없고 뼈대만 남았습니다. 1798년 프랑스군의 침공으로 불탄 스탄스 마을입니다. 이듬해 페스탈로치는 이곳에 고아원을 열어 몇 달 동안 아이들과 함께 먹고 자며 가르쳤습니다. 실제 역사 속 인물과 사건을 그리는 그림을 ‘역사화’라고 하는데, 앙커는 전투나 영웅 대신 돌봄의 한 장면을 골랐습니다.",
        "앙커는 안쪽을 따뜻한 빛으로, 바깥을 뿌연 잿빛으로 칠했습니다. 문턱 하나가 폐허와 보살핌을 가릅니다. 이 그림은 완성 2년 만인 1872년 쿤스트하우스의 소장품이 되었습니다.",
      ],
      look: "문 안쪽의 따뜻한 빛과 바깥의 뿌연 폐허를 비교해 보세요. 문턱 하나가 두 세계를 가릅니다.",
    },
    en: {
      t: [
        "'Head, heart and hand': the famous motto of the educator Pestalozzi, who believed knowledge, feeling and practical skill should grow together. Schools named after him can be found all over Switzerland today.",
        "Here he stands in an arched doorway, a sleeping child in his arms, two boys pressed close beside his coat. Through the door we see a roofless building, only its skeleton left: the village of Stans, burned in the French invasion of 1798. The next year Pestalozzi opened an orphanage here, living, eating and teaching with the children for several months. Paintings of real historical people and events are called history paintings — but instead of battles or heroes, Anker chose a moment of care.",
        "Anker painted the inside in warm light and the outside in hazy grey. A single threshold separates ruin from care. The Kunsthaus acquired the painting in 1872, just two years after it was finished.",
      ],
      look: "Compare the warm light inside the door with the hazy ruin outside. A threshold divides two worlds.",
    },
  },
  8: {
    ko: {
      t: [
        "스위스에서 교회가 아닌 관청에서 하는 ‘시민 결혼’이 모든 사람에게 의무가 된 것은 1876년입니다. 앙커가 이 그림을 그린 1887년에도 아직 새롭고, 누군가에게는 조금 어색한 풍경이었습니다.",
        "서류가 쌓인 사무실 탁자 앞에서 신부가 허리를 숙여 서명합니다. 신랑은 그 곁에 몸을 기울였고, 맞은편 공무원은 서류를 확인합니다. 뒤에서는 가족들이 지켜봅니다. 긴장한 얼굴, 무심한 얼굴, 모자를 무릎에 얹은 채 기다리는 남자까지. 앙커는 이렇게 한 장면에 여러 인물의 반응을 담는 ‘풍속화’의 대가였습니다. 평범한 사람들의 일상을 그리는 그림이지요.",
        "벽에 붙은 공고문과 선반의 서류철을 보세요. 사랑의 맹세가 이제 행정 절차가 된 시대를, 앙커는 웃음기 어린 눈으로 기록했습니다.",
      ],
      look: "인물들의 시선을 하나씩 따라가 보세요. 서류를 보는 사람, 신부를 보는 사람, 딴 데를 보는 사람이 섞여 있습니다.",
    },
    en: {
      t: [
        "In Switzerland, civil marriage — at the registry office rather than in church — became compulsory for everyone in 1876. When Anker painted this in 1887, it was still a new and, for some, slightly awkward scene.",
        "At a table piled with papers, the bride bends to sign; the groom leans beside her; across from them the official checks the documents, while family members watch from behind. Tense faces, indifferent faces, a man waiting with his hat on his knee. Anker was a master of genre painting, pictures of ordinary people's daily lives, capturing many reactions in a single scene.",
        "Look at the notices on the wall and the files on the shelf. Anker recorded, with a twinkle, an age in which vows of love had become an administrative procedure.",
      ],
      look: "Follow each person's gaze. Some look at the papers, some at the bride, some somewhere else entirely.",
    },
  },
  9: {
    ko: {
      t: [
        "1529년, 종교개혁을 두고 스위스의 가톨릭 지역과 개신교 지역 군대가 카펠에서 맞섰습니다. 그런데 전해지는 이야기에 따르면, 병사들은 싸우는 대신 수프를 끓였습니다. 한쪽은 우유를, 다른 쪽은 빵을 내놓아서요.",
        "그림 한가운데 커다란 나무 통이 놓였고, 갑옷을 입은 병사들이 그 둘레에 엎드리거나 앉아 숟가락을 듭니다. 통 바로 뒤에는 돌기둥 하나가 서 있습니다. 두 지역의 경계석입니다. 이야기에는 뒷이야기도 있습니다. 경계를 넘어 상대편 쪽 빵을 건지려는 숟가락은 상대가 숟가락으로 탁 쳐서 막았다고 하지요. 역사 속 장면을 영웅담이 아니라 평범한 사람들의 하루처럼 그리는 이 방식을 ‘역사 풍속화’라고 부릅니다.",
        "앙커는 이 역사를 전투화가 아니라 들판의 소풍처럼 그렸습니다. 화해는 거창한 조약이 아니라 한 그릇을 나눠 먹는 일에서 시작된다는 듯이. 이 일화는 지금도 스위스 사람들이 타협을 이야기할 때 꺼내는 이야기입니다.",
      ],
      look: "가운데 돌기둥을 찾아보세요. 그 경계 위에 수프 통이 놓여 있습니다.",
    },
    en: {
      t: [
        "In 1529, Catholic and Protestant Swiss armies faced each other at Kappel over the Reformation. But according to tradition, instead of fighting, the soldiers cooked soup — one side supplying milk, the other bread.",
        "A large wooden tub sits in the centre, and soldiers in armour lie or sit around it, spoons in hand. Right behind the tub stands a stone post: the boundary marker between the two sides. The story has a coda — any spoon that crossed the line to fish for the other side's bread was smacked away with a spoon. Painting a historical scene as an ordinary day in ordinary people's lives, rather than a tale of heroes, is called historical genre painting.",
        "Anker painted this history not as a battle scene but as a picnic in a field, as if reconciliation begins not with grand treaties but with sharing one pot. The Swiss still tell this story when they talk about compromise.",
      ],
      look: "Find the stone post in the middle. The soup tub sits right on the border.",
    },
  },
  10: {
    ko: {
      t: [
        "알베르트 앙커는 화가이면서 베른주 의회의 의원이었고, 프랑스 도자기 공방을 위해 접시 그림을 수백 점 디자인하기도 했습니다. 그래도 그가 평생 가장 오래 붙든 주제는 아이들이었습니다.",
        "스위스 농가 거실의 타일 난로 옆, 긴 돌 의자에서 두 아이가 잠들었습니다. 겨울이면 집에서 가장 따뜻한 자리입니다. 한 아이는 팔을 늘어뜨렸고, 붉은 머리의 아이는 파란 베개에 얼굴을 묻었습니다. 왼쪽 앞에는 나무 의자가 화면 일부를 가리고 섰습니다. 이렇게 화면 앞에 사물을 걸쳐 두어 시선을 안쪽으로 밀어 넣는 장치를 ‘르푸수아르’라고 합니다. 덕분에 우리는 문간에서 몰래 들여다보는 사람이 됩니다.",
        "앙커의 고향 마을 인스에는 지금도 그의 작업실이 그대로 남아 박물관이 되었습니다. 이 아이들도 그 마을에서 왔을지 모릅니다.",
      ],
      look: "늘어진 손을 보세요. 손가락마다 힘이 빠져 있어, 손만 보고도 깊이 잠들었다는 걸 알 수 있습니다.",
    },
    en: {
      t: [
        "Albert Anker was a painter, but also a member of the Bern cantonal parliament, and he designed hundreds of decorated plates for a French ceramics workshop. Still, the subject he held on to longest was children.",
        "Beside the tiled stove of a Swiss farmhouse parlour, two children sleep on the long stone bench — the warmest seat in the house in winter. One lets her arm hang loose; the red-haired one buries her face in a blue pillow. In the left foreground a wooden chair blocks part of the view. A foreground object placed like this to push our gaze inward is called a repoussoir, and it turns us into someone peeking in from the doorway.",
        "In Anker's home village of Ins, his studio still survives as a museum. These children may well have come from that village.",
      ],
      look: "Look at the dangling hand. Every finger has gone slack — the hand alone tells you how deeply she sleeps.",
    },
  },
  11: {
    ko: {
      t: [
        "프랑크 부흐저는 화가이자 투사였습니다. 스위스 화가와 조각가들의 협회를 세우는 데 앞장섰고, 나라가 미술을 지원해야 한다고 끈질기게 주장했습니다. 그러면서도 스페인, 모로코, 그리고 남북전쟁 직후의 미국까지 떠돌며 그림을 그렸습니다.",
        "올리브나무 그늘 아래, 붉은 치마의 여인이 풀밭에서 잠들었습니다. 오른쪽에서 양치기 소년이 몸을 숙여 살며시 다가옵니다. 그리고 위쪽 바위에서 긴 뿔의 흰 염소가 이 장면을 내려다봅니다. 염소가 있어서 그림은 은밀한 연애담이자 웃음 나는 희극이 됩니다.",
        "땅의 붉은 양귀비, 쨍한 하늘빛을 보세요. 남쪽의 강한 햇볕을 직접 겪어 본 화가의 색입니다. 아카데미가 이끌던 공식 전시회, 이른바 ‘살롱’의 점잖은 회색조 그림들 사이에서 이 색은 단연 튀었습니다.",
      ],
      look: "인물보다 먼저 위쪽 바위의 흰 염소를 찾아보세요. 염소의 자리에서 다시 내려다보면 장면이 달라 보입니다.",
    },
    en: {
      t: [
        "Frank Buchser was both painter and campaigner. He led the founding of the society of Swiss painters and sculptors and argued doggedly that the state should support art. At the same time he roamed Spain, Morocco and the United States just after the Civil War, painting as he went.",
        "In the shade of olive trees, a woman in a red skirt sleeps on the grass. From the right a shepherd boy bends low and creeps closer. And from a rock above, a white goat with long horns looks down on it all. Thanks to the goat, the picture is both a secret romance and a little comedy.",
        "Look at the red poppies and the bright sky: the colours of a painter who had felt the southern sun first-hand. Among the sober grey pictures of the official academy exhibitions — the Salons — these colours stood out.",
      ],
      look: "Before the figures, find the white goat on the rock above. Look down from its spot and the scene changes.",
    },
  },
  12: {
    ko: {
      t: [
        "1929년, 프랑크푸르트 대학교는 일흔 살의 오틸리에 뢰더슈타인에게 명예박사 학위를 주었습니다. 여성이 미술 학교에 들어가기조차 어렵던 시절에 출발한 화가가 받은 존경이었습니다. 2부의 23번 아미에트 그림을 쿤스트하우스에 기증한 사람도 그녀입니다.",
        "쉰여덟 살의 자화상입니다. 회색 머리를 넘기고, 흰 칼라에 짙은 작업복 차림으로 몸을 비스듬히 돌렸습니다. 손에는 붓 몇 자루를 세워 쥐었습니다. 붓이나 팔레트를 든 자화상은 렘브란트 이전부터 이어진 오래된 형식입니다. 화가가 ‘나는 이 일로 산다’고 말하는 방식이지요. 몸을 비스듬히 돌리고 얼굴만 이쪽을 향하는 이 자세를 ‘4분의 3 측면’이라고 합니다. 정면보다 생동감 있고 옆모습보다 표정이 잘 보여, 초상화에서 가장 즐겨 쓰는 각도입니다.",
        "눈썹을 살짝 모은 눈이 이쪽을 가늠합니다. 그림 앞에 서면 우리가 그녀를 보는 게 아니라, 그녀가 우리를 그리려고 관찰하는 것 같습니다.",
      ],
      look: "얼굴 다음에 손으로 내려가 보세요. 붓을 쥔 손이 얼굴만큼 공들여 그려져 있습니다.",
    },
    en: {
      t: [
        "In 1929 the University of Frankfurt awarded seventy-year-old Ottilie Roederstein an honorary doctorate — a tribute to a painter who began at a time when women could barely get into art school. She is also the person who gave Amiet's painting, no. 23, to the Kunsthaus.",
        "Here she is at fifty-eight: grey hair swept back, a white collar over a dark work smock, her body turned at an angle, a few brushes held upright in her hand. The self-portrait with brushes or palette is an old tradition, older than Rembrandt — a painter's way of saying 'this is my profession'. Turning the body at an angle while the face looks towards us is called the three-quarter view — livelier than a frontal pose, more expressive than a profile, and the favourite angle of portraitists.",
        "Her eyes, brows slightly drawn, size us up. Standing before the picture, it feels less as if we are looking at her than as if she is studying us in order to paint.",
      ],
      look: "After the face, move down to the hand. The hand holding the brushes is painted as carefully as the face.",
    },
  },
  13: {
    ko: {
      t: [
        "쿤스트하우스 취리히는 이 그림을 1883년, 완성되자마자 사들였습니다. 당시 스위스 사람들이 가장 사랑한 풍경화가가 바로 루체른의 로베르트 쥔트였습니다.",
        "숲 입구에 서 있다고 상상해 보세요. 키 큰 참나무 사이로 위쪽 가운데 하늘이 조금 열려 있고, 그 빛이 아래쪽 덤불과 고사리 위로 내려옵니다. 잎 하나하나가 놀랄 만큼 정밀한데, 쥔트는 야외에서 수많은 습작을 한 뒤 작업실에서 몇 해에 걸쳐 화면을 완성했습니다. 제작 연도가 1881년에서 1882년에 걸쳐 있는 이유입니다. 멀리 있는 나무일수록 색이 옅고 푸르스름해집니다. 이렇게 공기의 두께로 거리를 표현하는 것을 ‘공기 원근법’이라고 합니다.",
        "스승 칼람이 폭풍을 그렸다면, 제자는 고요를 그렸습니다. 같은 스위스의 자연인데, 한 세대 만에 자연을 대하는 감정이 이렇게 바뀝니다. 1부는 이 조용한 숲에서 끝납니다.",
      ],
      look: "위쪽 가운데 하늘이 열린 틈을 찾고, 거기서 내려오는 빛이 어디에 닿는지 따라가 보세요.",
    },
    en: {
      t: [
        "The Kunsthaus Zürich bought this painting in 1883, as soon as it was finished. At the time, the Swiss public's favourite landscape painter was Robert Zünd of Lucerne.",
        "Imagine standing at the edge of the forest. Between tall oaks the sky opens a little at the top centre, and its light falls on the undergrowth and ferns below. Every leaf is astonishingly precise: Zünd made countless outdoor studies, then completed the canvas in the studio over years — which is why the date runs from 1881 to 1882. The further away the trees, the paler and bluer they become. Showing distance through the thickness of the air like this is called aerial perspective.",
        "His teacher Calame painted storms; the pupil painted stillness. The same Swiss nature, but within a generation the feeling towards nature has changed. Part 1 ends in this quiet forest.",
      ],
      look: "Find the gap of sky at the top centre and follow the light down to where it lands.",
    },
  },
  14: {
    ko: {
      t: [
        "2부는 파리의 빛과 색으로 들어갑니다. 그 첫 그림은 이 전시의 포스터를 장식한 모네입니다. 1882년 모네는 노르망디 해안 디에프 근처에 머물며 석회암 절벽을 몇 번이고 그렸습니다. 이젤을 들고 절벽 끝까지 올라갔고, 3년 뒤 에트르타에서는 그림에 빠져 있다가 큰 파도에 휩쓸릴 뻔하기도 했습니다.",
        "깎아지른 절벽 위에 작은 집 한 채가 앉아 있고, 아래 바닷가에는 나들이객들이 점처럼 흩어져 있습니다. 가까이 다가가면 절벽은 바위가 아니라 초록, 분홍, 파랑의 짧은 붓질 덩어리입니다. 섞지 않은 색을 나란히 찍어 눈에서 섞이게 하는 인상주의의 ‘끊어진 붓질’입니다.",
        "특히 그늘을 보세요. 회색이나 검정 대신 파랑과 보라를 썼습니다. 그림자에도 색이 있다는 것, 그것이 인상주의가 미술에 남긴 가장 큰 발견 가운데 하나입니다.",
      ],
      look: "절벽의 그늘진 부분을 가까이서 보세요. 회색 대신 파랑과 보라가 칠해져 있습니다.",
    },
    en: {
      t: [
        "Part 2 moves into the light and colour of Paris, opening with the Monet on the exhibition poster. In 1882 Monet stayed near Dieppe on the Normandy coast and painted the chalk cliffs again and again. He hauled his easel right to the edge — and three years later, at Étretat, he was so absorbed in painting that he was nearly swept away by a big wave.",
        "A small house perches on top of the sheer cliff, and day-trippers are scattered like dots on the beach below. Up close, the cliff is not rock but a mass of short strokes of green, pink and blue. This is Impressionism's broken brushwork: unmixed colours laid side by side so they blend in the eye.",
        "Look especially at the shadows. Instead of grey or black, Monet used blue and violet. That shadows have colour is one of the greatest discoveries Impressionism left to art.",
      ],
      look: "Look closely at the shaded part of the cliff. It is painted not in grey but in blue and violet.",
    },
  },
  15: {
    ko: {
      t: [
        "모네가 그린 워털루 다리 그림은 40점이 넘습니다. 그런데 그 다리는 지금 런던에 없습니다. 1930년대에 헐렸고, 지금의 다리는 제2차 세계대전 중 남자들이 전쟁에 나간 사이 여성 노동자들이 주로 지어 ‘숙녀들의 다리’라는 별명이 붙었습니다.",
        "모네는 템스강 변 사보이 호텔에 방을 잡고, 캔버스를 여러 개 늘어놓은 채 빛이 바뀔 때마다 그 시간에 맞는 캔버스로 옮겨 가며 그렸습니다. 같은 대상을 시간과 날씨만 바꿔 거듭 그리는 이 방식을 ‘연작’이라 부릅니다. 대상이 아니라 빛이 주인공이 되는 순간입니다.",
        "이 그림에서 다리는 회녹색 안개 속 아치 몇 개로만 남았고, 강물 위로 주황과 분홍 빛이 길게 번집니다. 사라진 다리를, 모네는 처음부터 사라지는 중인 모습으로 그렸습니다.",
      ],
      look: "1번 〈국회의사당, 석양〉을 떠올려 보세요. 같은 템스강, 같은 시기인데 공기의 색이 전혀 다릅니다.",
    },
    en: {
      t: [
        "Monet painted Waterloo Bridge more than forty times. Yet that bridge no longer exists: it was demolished in the 1930s, and the present bridge, built during the Second World War largely by women while men were at the front, is nicknamed 'the Ladies' Bridge'.",
        "Monet took a room at the Savoy Hotel on the Thames, lined up several canvases and moved from one to the next as the light changed. Painting the same motif again and again, changing only the hour and the weather, is called working in series. It is the moment when light, not the object, becomes the subject.",
        "Here the bridge survives only as a few arches in a grey-green haze, while orange and pink light streaks across the water. A bridge that has since vanished, Monet painted from the start as something in the act of vanishing.",
      ],
      look: "Remember no. 1, Houses of Parliament, Sunset. The same Thames, the same years — yet the colour of the air is completely different.",
    },
  },
  16: {
    ko: {
      t: [
        "뷔야르가 속한 그룹 ‘나비파’의 ‘나비’는 날아다니는 나비가 아니라 히브리어로 ‘예언자’라는 뜻입니다. 젊은 화가들이 새 미술의 예언자를 자처하며 붙인 이름입니다. 그런데 그 예언자 뷔야르는 어머니가 세상을 떠날 때까지 함께 살며 집 안 풍경을 그린 조용한 사람이었습니다.",
        "그런 그가 1900년, 친구 발로통을 찾아 스위스 로잔 근처에 머물며 드물게 탁 트인 풍경을 그렸습니다. 아래쪽 비탈은 진한 초록, 가운데 들판은 연두, 먼 언덕은 짙은 파랑, 그 위 하늘은 연한 살구빛. 원근보다 색 띠의 배열이 먼저 보입니다. 나비파의 이론가 모리스 드니는 그림을 ‘일정한 질서로 모은 색으로 덮인 평평한 면’이라고 정의했습니다.",
        "캔버스 대신 판지에 그려, 물감이 스며든 표면이 번들거리지 않고 보송보송합니다. 색이 벽화처럼 차분하게 가라앉는 비결입니다.",
      ],
      look: "가로로 쌓인 색 띠를 아래에서 위로 세어 보세요. 붉은 지붕 몇 점이 리듬을 끊어 줍니다.",
    },
    en: {
      t: [
        "The 'Nabis', Vuillard's group, takes its name from the Hebrew word for 'prophets': young painters who saw themselves as prophets of a new art. Yet this prophet was a quiet man who lived with his mother until her death, painting the interiors of their home.",
        "In 1900, visiting his friend Vallotton near Lausanne, he painted an unusually open landscape: deep green slope at the bottom, lime fields in the middle, dark blue hills beyond, and a pale apricot sky. You see the order of colour bands before any depth. The Nabi theorist Maurice Denis defined a painting as a flat surface covered with colours arranged in a certain order.",
        "Painted on cardboard rather than canvas, the paint soaks in and the surface stays matt and velvety — the secret of colours that settle as calmly as a fresco.",
      ],
      look: "Count the bands of colour from bottom to top. A few red roofs break the rhythm.",
    },
  },
  17: {
    ko: {
      t: [
        "드가가 살아 있을 때 공개한 조각은 단 한 점, 〈14세의 어린 무용수〉뿐이었습니다. 진짜 천으로 만든 발레 치마와 진짜 머리카락을 붙인 밀랍 인형 같은 조각이었고, 1881년 전시에서 관객들은 경악했습니다. 그 뒤 드가는 다시는 조각을 내보이지 않았습니다.",
        "그가 세상을 떠난 뒤 작업실에서 밀랍과 점토로 빚은 작은 인물상이 150점 가까이 나왔습니다. 그중 70여 점이 청동으로 떠졌고, 이 무용수도 그 하나입니다. 왼다리 하나로 서서 오른발을 끌어올려 손으로 잡고 발바닥을 들여다봅니다. 무대 위의 우아함이 아니라 연습실 구석의 평범한 순간입니다. 밀랍 원형을 틀에 넣고 녹여 낸 자리에 청동을 부어 뜨는 이 방법을 ‘로스트 왁스’, 우리말로 ‘밀랍 주조법’이라고 합니다.",
        "표면에는 손가락으로 누른 자국이 그대로 남았습니다. 시력이 나빠진 말년의 드가에게, 손으로 만지며 만드는 조각은 눈 대신 몸의 균형을 연구하는 방법이었습니다.",
      ],
      look: "조각 주위를 천천히 돌아보세요. 각도마다 무게중심이 다른 곳에 걸려 있습니다.",
    },
    en: {
      t: [
        "In his lifetime Degas showed only one sculpture: Little Dancer Aged Fourteen, a wax figure dressed in a real fabric tutu with real hair. At the 1881 exhibition the public was appalled, and Degas never exhibited sculpture again.",
        "After his death nearly 150 small wax and clay figures were found in his studio. Some seventy were cast in bronze, including this dancer. Standing on her left leg, she pulls her right foot up and peers at the sole — not stage grace but an ordinary moment in the corner of a rehearsal room. Casting bronze into a mould from which a wax original has been melted out is called the lost-wax method.",
        "The surface still bears the marks of pressing fingers. For Degas, whose sight failed in later life, sculpture shaped by touch was a way to study balance with the body instead of the eye.",
      ],
      look: "Walk slowly around the sculpture. From each angle the centre of gravity rests somewhere different.",
    },
  },
  18: {
    ko: {
      t: [
        "피에르 보나르는 이미 미술관에 걸린 자기 그림을 고치고 싶어 했습니다. 친구가 경비원의 시선을 끄는 사이, 작은 붓을 꺼내 몰래 덧칠했다는 일화가 유명합니다. 그림은 그에게 끝나지 않는 일이었습니다.",
        "프랑스 남동부 르 그랑렁, 보나르 집안의 여름 별장 정원입니다. 가운데 무늬 있는 짙은 옷의 여인 둘레로 분홍 옷의 아이들이 뛰어다닙니다. 아이들은 작곡가 클로드 테라스와 결혼한 여동생 앙드레의 아이들, 곧 보나르의 조카들입니다. 왼쪽에는 둥근 탁자, 그 아래 풀밭에 엎드린 사람, 맨 앞에는 노랗고 붉게 번지는 꽃밭이 있습니다. 보나르와 뷔야르처럼 가족과 집 안의 소소한 일상을 그린 화가들을 ‘앵티미스트’, 곧 ‘친밀함의 화가’라고 부릅니다.",
        "누구도 주인공이 아닙니다. 사람도 나무도 꽃도 여름 빛 속에서 같은 무게를 갖습니다. 보나르가 평생 그린 것은 사건이 아니라 이런 행복한 공기였습니다.",
      ],
      look: "가장 뒤쪽 나무 그늘에서 사람을 찾아보세요. 앞쪽보다 더 작게, 빛 속에 섞여 있습니다.",
    },
    en: {
      t: [
        "Pierre Bonnard could never stop wanting to improve his paintings — even ones already hanging in museums. Famously, while a friend distracted the guard, he took out a small brush and secretly retouched one. For him a painting was never finished.",
        "This is the garden of the Bonnard family's summer house at Le Grand-Lemps in south-eastern France. Around a woman in a dark patterned dress run children in pink — the children of his sister Andrée, who married the composer Claude Terrasse. On the left is a round table, someone lying on the grass beneath it, and in front a flowerbed blazing yellow and red. Painters like Bonnard and Vuillard, who depicted the small daily moments of home and family, are called Intimists.",
        "No one is the protagonist. People, trees and flowers carry equal weight in the summer light. What Bonnard painted all his life was not events but this happy air.",
      ],
      look: "Look for people in the shade at the very back. They are smaller, blended into the light.",
    },
  },
  19: {
    ko: {
      t: [
        "젊은 마티스는 조각의 거장 로댕을 찾아가 자기 드로잉을 보여 준 적이 있습니다. 로댕은 세부를 더 다듬으라고 조언했지만, 마티스는 반대로 갔습니다. 세부를 덜어 내고 덩어리 전체의 리듬을 잡는 쪽으로요. 24번 로댕의 〈청동 시대〉와 이 작은 조각을 비교해 보면 그 차이가 보입니다.",
        "모델은 러시아 출신 화가 올가 미어슨, 파리에서 마티스에게 그림을 배운 제자입니다. 그녀는 이듬해 거꾸로 스승의 초상을 그렸습니다. 무릎을 세우고 앉은 여인이 한 팔을 어깨 쪽으로 올리고 상체를 살짝 비틉니다. 팔다리는 거칠게 뜯고 붙인 그대로이고, 얼굴은 몇 번의 손놀림으로만 남았습니다. 이렇게 점토를 덧붙여 가며 형태를 만드는 방식을 ‘모델링’이라고 합니다. 돌을 깎아 내는 ‘카빙’과 반대 방향의 조각입니다.",
        "마티스는 그림이 막힐 때면 조각으로 형태를 풀고 다시 그림으로 돌아갔습니다. 손바닥만 한 이 조각은 화가의 실험 노트입니다.",
      ],
      look: "조각을 옆과 뒤에서도 보세요. 앞에서는 앉은 자세로 보이던 몸이, 돌아갈수록 한 덩어리의 나선처럼 비틀려 있습니다.",
    },
    en: {
      t: [
        "As a young man Matisse once showed his drawings to Rodin. Rodin advised him to refine the details — and Matisse went the other way, stripping details to capture the rhythm of the whole mass. Compare this small sculpture with Rodin's no. 24 and you can see the difference.",
        "The model is Olga Meerson, a Russian-born painter who studied with Matisse in Paris; the following year she painted her teacher's portrait in turn. A woman sits with knees raised, one arm lifted towards her shoulder, torso slightly twisted. The limbs keep their roughly torn and added surfaces; the face is just a few touches of the hand. Building a form by adding clay like this is called modelling — the opposite of carving, which takes material away.",
        "When painting stalled, Matisse worked out form in sculpture and then went back to the canvas. This palm-sized piece is a painter's experimental notebook.",
      ],
      look: "Look at the sculpture from the side and back too. What reads as a seated pose from the front becomes, as you circle it, a single twisting spiral.",
    },
  },
  20: {
    ko: {
      t: [
        "마티스의 딸 마르그리트는 어린 시절 디프테리아로 목에 수술 자국이 남았고, 그래서 아버지 그림 속 그녀는 늘 목에 리본이나 스카프를 두르고 있습니다. 그녀는 훗날 제2차 세계대전 때 레지스탕스로 활동하다 게슈타포에 체포되었다가 살아 돌아왔습니다.",
        "1906년, 열두 살의 마르그리트입니다. 커다란 초록 모자가 얼굴 위로 기울었고, 두 손으로 초록 스카프 끝을 가슴께에 쥐었습니다. 배경에는 연푸른 바다와 수평선 한 줄. 얼굴은 분홍, 모자는 초록. 보색을 맞붙여 서로를 더 밝게 만드는 야수주의의 방식입니다. 붓질은 빠르고, 몇 군데는 캔버스가 그대로 비칩니다.",
        "이 그림은 1925년 쿤스트하우스의 국제 미술전에 걸렸다가 그 자리에서 미술관이 사들였습니다. 스위스의 미술관이 마티스를 일찍 알아본 증거입니다.",
      ],
      look: "모자의 초록과 얼굴의 분홍이 맞닿는 곳을 보세요. 정반대의 두 색이 서로를 더 밝게 만듭니다.",
    },
    en: {
      t: [
        "Matisse's daughter Marguerite was left with a scar on her throat after childhood diphtheria, so in her father's paintings she always wears a ribbon or scarf at the neck. During the Second World War she joined the Resistance, was arrested by the Gestapo, and survived.",
        "Here she is in 1906, aged twelve. A huge green hat tilts over her face; with both hands she holds the ends of a green scarf to her chest. Behind her, pale blue sea and a single horizon. Pink face, green hat: complementary colours set side by side to brighten each other, the Fauvist way. The brushwork is fast, and in places bare canvas shows through.",
        "The painting hung in the Kunsthaus's international exhibition of 1925 and was bought by the museum then and there — proof that a Swiss museum recognised Matisse early.",
      ],
      look: "Look where the green of the hat meets the pink of the face. Opposite colours make each other brighter.",
    },
  },
  21: {
    ko: {
      t: [
        "블라맹크는 루브르 박물관에 한 번도 가지 않았다고 큰소리치던 화가였습니다. 옛 거장보다 자기 본능을 믿었지요. 그는 자전거 경주 선수였고, 바이올린을 켜서 돈을 벌었고, 1900년 탈선한 기차 안에서 우연히 앙드레 드랭을 만나 함께 그림을 그리기 시작했습니다.",
        "화면 가운데 파란 하우스보트가 강가에 매여 있고, 그 뒤로 붉은 아치의 다리가 센강을 건넵니다. 강물은 분홍, 흰색, 파랑의 짧은 붓질로 일렁이고, 앞쪽 강둑은 빨강과 초록으로 들끓습니다. 튜브에서 바로 짠 듯한 원색을 거침없이 씁니다.",
        "1905년 파리 살롱에서 이런 그림들 사이에 고전적인 조각 하나가 놓인 것을 본 비평가가 “야수들 사이의 도나텔로”라고 비꼬았습니다. 그 ‘야수’라는 말이 그대로 이 무리의 이름, 야수주의가 되었습니다.",
      ],
      look: "다리의 붉은 아치와 물에 비친 그림자를 비교해 보세요. 그림자마저 강한 색으로 칠해져 있습니다.",
    },
    en: {
      t: [
        "Vlaminck liked to boast that he had never set foot in the Louvre; he trusted his instincts over the old masters. A racing cyclist who earned money playing the violin, he met André Derain by chance in 1900 when their train derailed — and the two began painting together.",
        "In the centre a blue houseboat is moored at the bank, and behind it a bridge with red arches crosses the Seine. The water ripples in short strokes of pink, white and blue; the bank in front seethes with red and green. Pure colours seem squeezed straight from the tube.",
        "At a 1905 Paris salon, a critic who saw a classical sculpture placed among paintings like this quipped, 'Donatello among the wild beasts'. The word fauves — wild beasts — became the group's name: Fauvism.",
      ],
      look: "Compare the bridge's red arches with their reflection. Even the reflection is painted in strong colour.",
    },
  },
  22: {
    ko: {
      t: [
        "취리히에 가면 프라우뮌스터 교회에서 샤갈의 스테인드글라스 다섯 창을 볼 수 있습니다. 1970년, 여든이 넘은 샤갈이 만든 것입니다. 그 샤갈이 마흔을 앞두고 그린 그림이 이것입니다.",
        "1922년 러시아를 떠나 이듬해 파리로 돌아온 샤갈은 이듬해 여름, 아내 벨라와 딸 이다와 함께 브르타뉴 앞바다의 작은 섬 브레아에서 지냈습니다. 창문 두 짝이 활짝 열렸고, 그 너머로 초록 언덕과 붉은 지붕, 언덕 위의 탑, 그리고 먼 바다가 보입니다. 하늘 한가운데 파란 구름 한 덩이가 떠 있습니다. 샤갈처럼 외국에서 파리로 모여든 화가들을 묶어 ‘에콜 드 파리’, 곧 ‘파리파’라고 부릅니다.",
        "샤갈 그림의 창문은 대개 그리운 고향 마을로 열립니다. 그런데 여기서는 하늘을 나는 연인도, 소도 없이 눈앞의 실제 풍경으로 열려 있습니다. 혁명과 이주 끝에 가족과 함께 맞은 조용한 여름이었습니다.",
      ],
      look: "창틀 안쪽 벽의 흰색과 바깥 언덕의 초록을 번갈아 보세요. 실내와 바깥이 부드럽게 녹아 이어집니다.",
    },
    en: {
      t: [
        "In Zurich, you can see five stained-glass windows by Chagall in the Fraumünster church, made in 1970 when he was over eighty. This picture is by the same Chagall, approaching forty.",
        "Having left Russia in 1922 and returned to Paris in 1923, he spent the following summer with his wife Bella and daughter Ida on Bréhat, a small island off Brittany. Two casements stand wide open onto green hills, red roofs, a tower on a hill and the distant sea; a single blue cloud floats in the middle of the sky. Foreign-born artists who gathered in Paris, like Chagall, are grouped together as the School of Paris.",
        "Chagall's windows usually open onto his longed-for home village. Here, with no flying lovers and no cows, it opens onto the real view in front of him — a quiet summer with his family after revolution and emigration.",
      ],
      look: "Look back and forth between the white wall inside the frame and the green hills outside. Inside and outside melt softly into each other.",
    },
  },
  23: {
    ko: {
      t: [
        "1931년 뮌헨의 거대한 전시관 글라스팔라스트에 불이 나, 그곳에 걸려 있던 쿠노 아미에트의 그림 50여 점이 한꺼번에 사라졌습니다. 그래서 그의 초기작은 지금 더 귀합니다. 이 그림도 그 화재를 피한, 1906년의 대담한 실험입니다.",
        "모델은 아내 안나, 애칭 안넬입니다. 장미 장식 모자와 초록 목걸이. 그런데 얼굴도 옷도 배경도 짧은 노란 붓 자국으로 뒤덮여, 사람이 노란 빛 속으로 녹아듭니다. 같은 해 아미에트는 독일 표현주의 그룹 ‘다리파’에 초대받았습니다. 형태보다 색으로 감정을 밀어붙이는 표현주의의 정신이 이미 화면에 있습니다.",
        "이 그림을 쿤스트하우스에 기증한 사람은 1부의 12번, 화가 오틸리에 뢰더슈타인입니다. 화가가 알아본 화가의 그림입니다.",
      ],
      look: "모자의 분홍 장미와 눈가의 청록색을 찾아보세요. 온통 노란 화면에서 그 두 색이 얼굴을 붙잡아 줍니다.",
    },
    en: {
      t: [
        "In 1931 fire destroyed Munich's huge Glass Palace exhibition hall, and some fifty paintings by Cuno Amiet hanging there were lost at once. That makes his early work all the more precious today. This bold experiment from 1906 escaped that fire.",
        "The model is his wife Anna, known as Annel, in a rose-trimmed hat and a green necklace. But her face, clothes and background are all covered with short yellow strokes, so she dissolves into yellow light. That same year Amiet was invited to join the German Expressionist group Die Brücke; the Expressionist drive to push feeling through colour rather than form is already here.",
        "The person who gave this painting to the Kunsthaus was the painter Ottilie Roederstein, no. 12 in Part 1 — a painting recognised by a fellow painter.",
      ],
      look: "Find the pink roses on the hat and the blue-green around the eyes. In a sea of yellow, those two colours hold the face in place.",
    },
  },
  24: {
    ko: {
      t: [
        "1877년, 이 조각이 처음 공개되자 비평가들은 로댕이 살아 있는 사람에게 석고를 부어 본을 떴다고 의심했습니다. 너무 진짜 같았기 때문입니다. 무명의 로댕은 결백을 증명하려고 모델의 사진까지 내보여야 했습니다.",
        "모델은 벨기에의 젊은 군인 오귀스트 네이트입니다. 처음에는 왼손에 창을 쥐고 있었는데, 로댕이 그 창을 없앴습니다. 그래서 지금 이 청년은 한 손을 머리 위로 올리고, 다른 손은 허공을 쥔 채 막 잠에서 깨어나는 듯한 몸짓이 되었습니다. 이야기의 소품을 빼자, 몸 자체가 이야기가 된 것입니다. 한쪽 다리에 무게를 싣고 반대쪽 어깨가 기우는 이 자세를 ‘콘트라포스토’라고 합니다. 고대 그리스 조각에서 시작된, 몸을 살아 있게 보이게 하는 비결입니다.",
        "다리에서 어깨까지 체중이 옮겨 가는 흐름을 보세요. 근육 하나하나가 실제 몸처럼 반응합니다. 의심을 받을 만큼의 사실성, 그것이 로댕이 근대 조각을 연 출발점이었습니다.",
      ],
      look: "비어 있는 왼손을 보세요. 원래 창을 쥐고 있던 손입니다.",
    },
    en: {
      t: [
        "When this sculpture was first shown in 1877, critics suspected Rodin of casting it directly from a living model. It looked too real. The unknown Rodin even had to produce photographs of his model to prove his innocence.",
        "The model was a young Belgian soldier, Auguste Neyt. Originally the figure held a spear in his left hand, but Rodin removed it. Now the youth raises one hand above his head while the other grasps at air, as if just waking. Take away the storytelling prop, and the body itself becomes the story. Resting the weight on one leg so the opposite shoulder dips is called contrapposto — a secret of ancient Greek sculpture for making a body look alive.",
        "Follow the shift of weight from the legs to the shoulders; each muscle responds like a real body. Realism convincing enough to arouse suspicion — that was where Rodin's modern sculpture began.",
      ],
      look: "Look at the empty left hand. It once held a spear.",
    },
  },
  25: {
    ko: {
      t: [
        "펠릭스 발로통은 목판화로 먼저 이름을 알렸습니다. 검은 면과 흰 면만으로 연인과 부부의 비밀스러운 실내를 새긴 연작 〈앵티미테〉, ‘친밀함’이 대표작입니다. 그 판화가의 눈이 이 유화에도 그대로 살아 있습니다.",
        "우리는 열린 문 앞에 서 있습니다. 첫 방을 지나 다음 방, 그 너머 침실까지 문이 차례로 열려 있고, 그 사이에 빨간 드레스의 여인이 등을 보인 채 서 있습니다. 문틀이 액자 속 액자처럼 겹겹이 이어져, 우리 시선을 방 깊숙이 끌어당깁니다. 발로통 부부가 살던 파리 아파트입니다.",
        "평범한 집인데 들어가면 안 될 곳을 엿보는 기분이 듭니다. 얼굴을 보여 주지 않는 인물, 지나치게 정돈된 방. 발로통의 실내에는 늘 말해지지 않은 이야기가 숨어 있습니다.",
      ],
      look: "빨간 드레스를 기준으로 앞쪽 방과 안쪽 방의 밝기를 비교해 보세요. 우리 쪽이 오히려 더 어둡습니다.",
    },
    en: {
      t: [
        "Félix Vallotton first made his name with woodcuts. His best-known series, Intimités, carves the secret interiors of lovers and couples in nothing but black and white. The printmaker's eye is alive in this oil painting too.",
        "We stand at an open door. Past the first room lies a second, then a bedroom, the doors opening one after another, and in between stands a woman in a red dress with her back to us. Door frames nest one inside another like frames within frames, drawing our eyes deep into the rooms. This is the Paris apartment where Vallotton and his wife lived.",
        "It is an ordinary home, yet we feel we are peering somewhere we should not go: a figure who will not show her face, rooms a little too tidy. Vallotton's interiors always hide an untold story.",
      ],
      look: "Using the red dress as a marker, compare the brightness of the near and far rooms. Our side is actually darker.",
    },
  },
  26: {
    ko: {
      t: [
        "발로통은 그림만 그린 것이 아니었습니다. 미술 비평을 쓰고, 희곡을 쓰고, 소설도 세 편 남겼습니다. 그중 한 편은 손대는 사람마다 불행해지는 남자의 이야기, 〈살인적인 삶〉입니다. 날카로운 관찰과 차가운 유머는 그의 글에도 그림에도 똑같이 흐릅니다.",
        "초록 배경 앞에 남색 양복, 무늬 나비넥타이, 한 손은 허리에 얹었습니다. 몸은 정면을 향했지만 눈은 살짝 옆에서 우리를 가늠합니다. 붓 자국을 거의 지우고, 윤곽을 종이 오린 듯 또렷하게 그리는 방식은 같은 시대 인상주의의 흐릿한 빛과 정반대입니다. 발로통은 16번 뷔야르와 같은 ‘나비파’의 일원이었지만, 장식적인 색 대신 차갑고 또렷한 선을 택했습니다.",
        "오른쪽 위에 ‘F. VALLOTTON 05’라고 적었습니다. 로잔에서 태어나 1900년 프랑스 국적을 얻고, 파리에서 화가로 자리를 굳힌 마흔 무렵의 얼굴입니다.",
      ],
      look: "허리에 얹은 손가락을 보세요. 얼굴만큼 꼼꼼하게, 하나하나 또렷하게 그려져 있습니다.",
    },
    en: {
      t: [
        "Vallotton did not only paint. He wrote art criticism and plays, and left three novels — one of them, The Murderous Life, about a man who brings misfortune to everyone he touches. The same sharp observation and cool humour run through his writing and his pictures.",
        "Against a green background: navy suit, patterned bow tie, one hand on his hip. His body faces us, but his eyes size us up from slightly to the side. Almost erasing brushstrokes and drawing outlines as crisp as cut paper, he did the exact opposite of the hazy light of his Impressionist contemporaries. Vallotton belonged to the Nabis, like Vuillard (no. 16), but chose cool, crisp line over decorative colour.",
        "At upper right he wrote 'F. VALLOTTON 05'. Born in Lausanne, a French citizen since 1900, here he is around forty, established as a painter in Paris.",
      ],
      look: "Look at the fingers on his hip. They are painted as carefully and crisply as the face.",
    },
  },
  27: {
    ko: {
      t: [
        "1917년, 쉰한 살의 발로통은 프랑스 정부가 보낸 종군 화가로 샹파뉴 전선을 찾았습니다. 나이 때문에 군대에는 갈 수 없었지만, 그림으로라도 전쟁을 기록하고 싶어 했습니다. 그해 그는 〈베르됭〉 같은 전쟁 그림을 남겼고, 같은 무렵 노르망디 바닷가의 해 질 녘도 연이어 그렸습니다.",
        "화면은 깃발처럼 가로로 나뉩니다. 맨 위 주황빛 하늘, 그 아래 보랏빛 바다, 검게 가라앉은 해변의 띠, 맨 앞의 연한 모래. 해 아래로 분홍빛 기둥이 바다에 비칩니다. 발로통은 현장을 그대로 옮기지 않고, 기억과 스케치로 작업실에서 다시 짠 ‘구성된 풍경’을 즐겨 그렸습니다. 그래서 색이 실제보다 단순하고 강렬합니다.",
        "같은 해의 전쟁 그림 옆에 놓고 보면, 이 고요한 노을이 마냥 평화롭게만 보이지는 않습니다.",
      ],
      look: "해가 바다에 떨어뜨린 분홍빛 기둥을 따라 내려와 보세요. 그 빛은 검은 해변 앞에서 멈춥니다.",
    },
    en: {
      t: [
        "In 1917 Vallotton, aged fifty-one, visited the Champagne front as an official war artist sent by the French government. Too old to serve as a soldier, he wanted to record the war at least in paint. That year he made war pictures such as Verdun — and, in the same months, a run of sunsets on the Normandy coast.",
        "The canvas divides like a flag: orange sky at the top, violet sea, a dark band of beach, pale sand in front, and beneath the sun a pink column of light on the water. Vallotton liked 'composed landscapes', rebuilt in the studio from memory and sketches rather than copied on the spot, so the colours are simpler and stronger than life.",
        "Placed beside his war paintings of the same year, this quiet sunset no longer looks entirely peaceful.",
      ],
      look: "Follow the pink column of light down the water. It stops just before the dark beach.",
    },
  },
  28: {
    ko: {
      t: [
        "발로통은 1925년 12월 29일, 예순 번째 생일 바로 다음 날 파리에서 세상을 떠났습니다. 이 알프스 풍경은 그 여섯 해 전, 전쟁이 막 끝난 1919년에 그린 그림입니다.",
        "가운데 골짜기를 청록빛 빙하가 물결무늬를 그리며 채우고, 양옆으로 회색 바위 능선과 둥근 눈 더미가, 그 뒤로 끝없는 봉우리의 바다가 펼쳐집니다. 사람도 나무도 길도 없습니다. 이 산은 지도에서 찾을 수 있는 어느 한 곳이 아니라, 발로통이 기억으로 다시 짠 알프스입니다. 27번에서 본 것처럼, 기억과 스케치로 다시 짠 이런 그림을 ‘구성된 풍경’이라고 합니다.",
        "1부 2번 뷔스트의 〈론 빙하〉와 비교해 보세요. 150년 가까운 시차를 두고 같은 알프스의 얼음을 그렸지만, 하나는 과학 기록이고 하나는 꿈에 가깝습니다. 2부는 고향 스위스의 산으로 돌아온 발로통의 시선으로 끝납니다.",
      ],
      look: "빙하 위의 물결무늬를 따라가 보세요. 얼어붙은 강이 아직 흐르고 있는 것처럼 보입니다.",
    },
    en: {
      t: [
        "Vallotton died in Paris on 29 December 1925, the day after his sixtieth birthday. He painted this Alpine view six years earlier, in 1919, just after the war ended.",
        "A turquoise glacier fills the valley with rippling patterns; on either side are grey ridges and rounded drifts of snow, and beyond, an endless sea of peaks. No people, no trees, no paths. This is not a place you could find on a map but the Alps as Vallotton rebuilt them from memory. As with no. 27, a picture rebuilt from memory and sketches like this is called a composed landscape.",
        "Compare Wüest's Rhone Glacier, no. 2 in Part 1. Nearly 150 years apart, both paint Alpine ice — one a scientific record, the other closer to a dream. Part 2 ends with Vallotton's gaze returning to the mountains of his native Switzerland.",
      ],
      look: "Follow the ripples across the glacier. The frozen river seems to be still flowing.",
    },
  },
  29: {
    ko: {
      t: [
        "헨리 퓨즐리에 관해서는 잠들기 전 일부러 날고기를 먹어 악몽을 불러냈다는 이야기가 전해집니다. 사실이든 아니든, 사람들은 그를 그렇게 기억했습니다. 꿈과 공포를 그리는 화가였으니까요. 3부는 눈에 보이는 세계에서 마음속 세계로 들어갑니다. 그 입구에 이 그림이 있습니다.",
        "어둠 속에 한 사람이 무릎을 세우고 앉아 머리를 깊이 숙였습니다. 긴 머리카락이 얼굴을 덮었고, 두 팔은 다리 앞에서 엇갈려 힘없이 늘어졌습니다. 눈도 입도 보이지 않습니다. 퓨즐리는 표정 대신 몸을 접는 자세 하나로 감정을 전합니다. 이렇게 몸짓만으로 마음을 드러내는 것이 낭만주의 인물화의 힘입니다. 18세기 말 영국에서 유행한 공포와 신비, 어둠에 끌리는 취향을 ‘고딕’이라고 하는데, 퓨즐리는 그 감성을 그림으로 옮긴 대표 화가였습니다.",
        "제목은 〈침묵〉입니다. 그런데 오래 보고 있으면, 이 고요가 평화가 아니라 말로 할 수 없는 무언가를 견디는 시간처럼 느껴집니다.",
      ],
      look: "엇갈린 두 손을 보세요. 아무것도 쥐지 않은 손이 이 인물의 무력함을 말해 줍니다.",
    },
    en: {
      t: [
        "It is said that Henry Fuseli ate raw meat before bed to summon nightmares. True or not, that is how people remembered him — the painter of dreams and terror. Part 3 moves from the visible world into the world of the mind, and this picture stands at its entrance.",
        "In darkness a figure sits with knees drawn up, head bowed deep, long hair covering the face, both arms crossed limply in front of the legs. No eyes, no mouth. Instead of expression, Fuseli conveys emotion through a single folded posture. Revealing the mind through the body alone is the power of the Romantic figure. The late-eighteenth-century British taste for terror, mystery and darkness is called the Gothic, and Fuseli was its leading painter.",
        "The title is Silence. Yet the longer you look, the more this stillness feels not like peace but like a time of enduring something that cannot be put into words.",
      ],
      look: "Look at the crossed hands. Hands that hold nothing speak of this figure's helplessness.",
    },
  },
  30: {
    ko: {
      t: [
        "1799년, 퓨즐리는 런던에서 영국 시인 밀턴의 시를 그린 그림 수십 점으로 ‘밀턴 갤러리’라는 전시를 열었습니다. 9년을 매달린 대형 프로젝트였지만 관객이 거의 오지 않아 실패로 끝났습니다. 이 그림은 그 꿈의 조각입니다.",
        "어둠 속에서 검은 옷의 남자가 몸을 웅크리고, 한 팔로 머리를 받친 채 얼굴을 하늘로 젖혔습니다. 하얗게 빛나는 다리가 앞으로 길게 뻗어 있고, 뒤에서는 양 한 마리가 고개를 쳐들고 웁니다. 빛은 얼굴과 다리 두 곳에만 모이고 나머지는 어둠에 맡겼습니다. 무대 조명처럼 빛을 쓰는 이 방식이 퓨즐리 그림의 극적인 긴장을 만듭니다.",
        "남자는 잠과 깨어남 사이 어딘가에 있습니다. 무의식이 미술의 주제가 되기 100년도 더 전에, 퓨즐리는 이미 그 경계를 그리고 있었습니다.",
      ],
      look: "남자 뒤에서 고개를 쳐든 양을 찾아보세요. 그림 속에서 유일하게 소리를 내는 존재입니다.",
    },
    en: {
      t: [
        "In 1799 Fuseli opened a 'Milton Gallery' in London: dozens of paintings illustrating the poet John Milton. It was a huge project nine years in the making, but hardly anyone came, and it failed. This painting is a fragment of that dream.",
        "In the dark, a man in black curls up, propping his head on one arm with his face tilted to the sky. His pale legs stretch out in front, and behind him a sheep raises its head and cries. Light gathers on only two places, face and legs; the rest is left to darkness. Using light like stage lighting creates the dramatic tension of Fuseli's pictures.",
        "The man is somewhere between sleep and waking. More than a century before the unconscious became a subject for art, Fuseli was already painting that border.",
      ],
      look: "Find the sheep raising its head behind the man. It is the only thing in the picture making a sound.",
    },
  },
  31: {
    ko: {
      t: [
        "젊은 퓨즐리는 화가보다 먼저 번역가였습니다. 그는 32번 그림의 주인공, 미술사학자 빙켈만의 글을 처음으로 영어로 옮긴 사람입니다. 고대 그리스 미술의 ‘고귀한 단순함’을 영국에 소개한 그가, 정작 자기 그림에서는 격렬한 감정을 택했습니다.",
        "이야기는 고대 로마 작가 아풀레이우스가 전한 큐피드와 프시케의 사랑입니다. 열지 말라던 상자를 연 프시케가 죽음 같은 잠에 빠지고, 큐피드가 그녀를 안아 올립니다. 축 늘어진 창백한 몸과 그것을 붙드는 몸이 하나의 비스듬한 대각선을 이룹니다. 대각선은 화면에 불안정한 움직임을 만드는 가장 강력한 구도입니다.",
        "원래 이야기는 두 연인이 다시 만나는 행복한 결말로 끝납니다. 퓨즐리는 그 직전, 가장 절망적인 순간을 골랐습니다.",
      ],
      look: "아래로 늘어진 프시케의 손끝에서 시작해, 뒤로 꺾인 머리, 그 위 큐피드의 얼굴까지 거슬러 올라가 보세요.",
    },
    en: {
      t: [
        "Before he was a painter, the young Fuseli was a translator: he was the first to put the writings of Winckelmann — the art historian in painting no. 32 — into English. The man who introduced Britain to the 'noble simplicity' of Greek art chose violent emotion for his own paintings.",
        "The story is Apuleius's tale of Cupid and Psyche. Psyche opens the box she was forbidden to open and falls into a deathlike sleep; Cupid lifts her up. The limp, pale body and the body holding it form a single slanting diagonal — the most powerful device for creating unstable movement in a picture.",
        "The tale ends happily with the lovers reunited. Fuseli chose the moment just before: the most desperate one.",
      ],
      look: "Start at Psyche's dangling fingertips, then travel up her thrown-back head to Cupid's face above.",
    },
  },
  32: {
    ko: {
      t: [
        "1807년 앙겔리카 카우프만이 로마에서 세상을 떠났을 때, 장례식은 조각가 카노바가 직접 준비했습니다. 라파엘로의 장례를 본떠 치렀다고 합니다. 한 여성 화가가 받은 최고의 예우였습니다.",
        "1764년, 스물세 살의 카우프만이 로마에서 미술사학자 빙켈만을 그렸습니다. 그해 빙켈만은 대표작 『고대 미술사』를 막 펴냈습니다. 깃펜을 든 채 고개를 들어 먼 곳을 보는 학자, 느슨하게 두른 노란 스카프, 책 아래 고대 부조판, 책상을 덮은 붉은 천. 깔끔한 윤곽과 절제된 색은 고대의 질서를 되살리려 한 ‘신고전주의’의 특징입니다.",
        "스위스 쿠르에서 태어난 카우프만은 4개 국어를 했고, 훗날 영국 왕립미술아카데미의 창립 회원 두 여성 가운데 한 명이 되었습니다. 빙켈만은 이 초상을 자기 초상 가운데 최고로 꼽았습니다.",
      ],
      look: "책 아래 놓인 고대 부조를 찾아보세요. 이 사람이 무엇을 연구했는지 알려 주는 단서입니다.",
    },
    en: {
      t: [
        "When Angelica Kauffmann died in Rome in 1807, her funeral was arranged by the sculptor Canova himself, modelled, it is said, on Raphael's. It was the highest honour a woman painter could receive.",
        "In 1764 the twenty-three-year-old Kauffmann painted the art historian Winckelmann in Rome, the year he published his History of the Art of Antiquity. Quill in hand, he lifts his gaze into the distance; a yellow scarf hangs loosely, an ancient relief lies under the book, red cloth covers the desk. Clean outlines and restrained colour mark Neoclassicism, which sought to revive the order of antiquity.",
        "Born in Chur, Switzerland, Kauffmann spoke four languages and later became one of the two women among the founding members of the Royal Academy in London. Winckelmann called this the best of his portraits.",
      ],
      look: "Find the ancient relief under the book. It is the clue to what this man studied.",
    },
  },
  33: {
    ko: {
      t: [
        "아르놀트 뵈클린은 한때 그림보다 비행기에 더 빠져 있었습니다. 1880년대 그는 새의 날개를 연구하며 직접 비행 기계를 설계하고 시험했습니다. 라이트 형제보다 앞선 시도였지만 하늘을 날지는 못했습니다.",
        "그 상상력이 신화로 향하면 이런 그림이 됩니다. 켄타우로스가 바닷가 모래밭에 엎드려 있습니다. 위는 덥수룩한 수염의 사내, 아래는 흰 얼룩이 있는 갈색 말. 한쪽 팔꿈치를 괴고 몸을 내밀어 물가를 들여다봅니다. 둘레에는 마른 갈대와 자갈이 흩어졌습니다. 숲이나 물 같은 자연의 기운을 사람의 모습으로 나타내는 것을 ‘의인화’라고 하는데, 뵈클린의 신화 속 존재들이 바로 그렇습니다.",
        "신화 속 괴물이 하는 일이 물고기 구경입니다. 뵈클린은 신화의 존재를 이렇게 숨 쉬는 동물처럼, 조금은 우습게 그렸습니다. 그 낯설고 친근한 분위기가 훗날 데 키리코와 초현실주의자들을 사로잡습니다.",
      ],
      look: "켄타우로스의 얼굴을 보세요. 무섭기보다 무언가에 홀린 아이처럼 보입니다.",
    },
    en: {
      t: [
        "For a time Arnold Böcklin was more obsessed with flying than with painting. In the 1880s he studied birds' wings and designed and tested his own flying machines — before the Wright brothers, though he never got off the ground.",
        "Turned towards myth, that imagination produces pictures like this. A centaur lies on the sand by the sea: above, a man with a shaggy beard; below, the brown body of a horse with a white patch. Propped on an elbow, he leans forward to peer at the water's edge among dry reeds and pebbles. Giving a human form to the forces of nature, such as forest or water, is called personification — and that is what Böcklin's mythical creatures are.",
        "A mythical monster whose occupation is watching fish. Böcklin painted such creatures as breathing animals, a little comic — and that strange yet familiar mood would later captivate de Chirico and the Surrealists.",
      ],
      look: "Look at the centaur's face. He seems less frightening than spellbound, like a child.",
    },
  },
  34: {
    ko: {
      t: [
        "러시아 작곡가 라흐마니노프는 뵈클린의 그림 〈죽음의 섬〉 흑백 복제화를 보고 같은 제목의 교향시를 썼습니다. 19세기 말 뵈클린의 그림은 집집마다 복제화로 걸릴 만큼 인기였고, 사람들은 이를 ‘뵈클린 열풍’이라 불렀습니다.",
        "자작나무 숲가에 봄이 왔습니다. 왼쪽에는 꽃 화환을 두른 목신 판이 팬파이프를 불고, 그 뒤에서 한 여인이 꽃을 뿌립니다. 오른쪽에는 붉은 천을 두른 여인이 나무에 기대섰고, 그 뒤로 보랏빛 옷의 여인이 서 있습니다. 가운데로 개울이 흐릅니다. 신화 인물을 빌려 계절이 깨어나는 기운과 말하지 않은 욕망을 함께 그리는 것, 이것이 상징주의입니다.",
        "파란 하늘과 흰 구름은 지나칠 만큼 선명하고, 인물들은 서로 눈을 맞추지 않습니다. 그래서 아름다운 봄날이 어딘가 꿈처럼 낯설게 느껴집니다.",
      ],
      look: "인물들의 시선을 하나씩 따라가 보세요. 아무도 서로를 보지 않습니다.",
    },
    en: {
      t: [
        "The Russian composer Rachmaninoff wrote his symphonic poem The Isle of the Dead after seeing a black-and-white reproduction of Böcklin's painting of that name. In the late nineteenth century Böcklin's pictures hung as prints in countless homes — a craze people called 'Böcklin fever'.",
        "Spring has come to the edge of a birch wood. On the left, Pan, garlanded with flowers, plays his pipes while a woman behind him scatters blossoms. On the right a woman draped in red leans against a tree, with another in violet behind her; a stream runs through the middle. Borrowing mythical figures to paint both the season's awakening and unspoken desire — that is Symbolism.",
        "The blue sky and white clouds are almost too vivid, and the figures never meet each other's eyes. So a beautiful spring day feels strangely dreamlike.",
      ],
      look: "Follow each figure's gaze. No one looks at anyone else.",
    },
  },
  35: {
    ko: {
      t: [
        "알베르트 벨티는 말년에 스위스 연방의사당 상원 회의실의 거대한 벽화를 맡았습니다. 그런데 완성을 보지 못하고 1912년 세상을 떠났고, 벽화는 동료 화가가 이어서 끝냈습니다. 이 작은 나무판 그림은 그보다 10년 앞선 작품입니다.",
        "캔버스가 아니라 나무판에 ‘템페라’로 그렸습니다. 가루 물감을 달걀노른자에 개어 쓰는, 유화보다 오래된 기법입니다. 스승 뵈클린이 즐겨 쓴 방식으로, 색이 맑고 표면이 단단해 동화책 삽화 같은 선명함이 납니다. 강 위 작은 배에 실크해트를 쓴 남자가 금빛 재물을 끼고 앉았고, 노를 젓는 것은 뿔 달린 초록빛 악마 같은 존재입니다. 배꼬리에는 금빛 조각상이 붙어 있습니다.",
        "남자는 강둑에 누운 여인도, 언덕 위 집도, 노을 진 하늘도 보지 않습니다. 재물을 싣고 가는 이 배를 누가 젓고 있는지, 그는 알고 있을까요?",
      ],
      look: "남자의 얼굴이 어디를 향하는지, 그리고 배를 젓는 이가 누구인지 차례로 확인해 보세요.",
    },
    en: {
      t: [
        "In his last years Albert Welti took on a huge mural for the Council of States chamber in the Swiss Federal Parliament. He died in 1912 before finishing it, and a fellow painter completed it. This small panel dates from a decade earlier.",
        "It is painted in tempera on wood, not oil on canvas. Tempera — pigment bound with egg yolk — is older than oil painting; his teacher Böcklin favoured it, giving clear colour and a hard surface with storybook crispness. In a small boat a man in a top hat sits beside golden treasure, rowed by a horned, greenish, devil-like creature, with a gilded figure fixed to the stern.",
        "The man ignores the woman on the bank, the house on the hill and the sunset sky. Does he know who is rowing his treasure boat?",
      ],
      look: "Check where the man's face is turned — then who is rowing the boat.",
    },
  },
  36: {
    ko: {
      t: [
        "조반니 세간티니는 어린 시절 어머니를 잃고 거리를 떠돌다 밀라노의 소년원에 들어갔습니다. 글도 제대로 배우지 못한 아이였지요. 그 소년이 훗날 알프스의 빛을 가장 잘 그린 화가가 되었습니다.",
        "1886년 그는 산골 마을 사보닌으로 옮겨 농부와 양 떼를 그렸고, 그림 속 두 사람은 그 마을에서 모델이 되어 주던 이들입니다. 두 사람이 허리를 굽혀 이젤 위 그림을 들여다봅니다. 자기가 들어간 그림을 처음 보는 순간일지도 모릅니다. 바닥에는 등불이 만든 둥근 빛이 고였습니다.",
        "바닥과 벽을 가까이 보면 가는 붓질이 실처럼 나란히 그어져 있습니다. 색을 팔레트에서 섞지 않고 나란히 놓아 눈에서 섞이게 하는 ‘분할주의’입니다. 세간티니는 이 기법으로 고산의 투명한 빛을 그려 유럽에 이름을 알렸습니다.",
      ],
      look: "두 모델의 표정을 보세요. 화가의 새 그림을 가장 먼저 보는 관객이 바로 이 사람들입니다.",
    },
    en: {
      t: [
        "Giovanni Segantini lost his mother as a child, roamed the streets and ended up in a reformatory in Milan, barely able to read or write. That boy became the painter who captured Alpine light better than anyone.",
        "In 1886 he moved to the mountain village of Savognin and painted its farmers and flocks; the two people here were villagers who sat as his models. They bend to study the picture on the easel — perhaps seeing themselves in a painting for the first time. A round pool of lamplight lies on the floor.",
        "Look closely at the floor and walls: fine strokes run side by side like threads. This is Divisionism — colours placed next to each other instead of mixed on the palette, so they blend in the eye. With it Segantini painted the clear light of the high Alps and made his name across Europe.",
      ],
      look: "Look at the two models' faces. They are the very first audience for the painter's new work.",
    },
  },
  37: {
    ko: {
      t: [
        "세간티니는 1899년 가을, 해발 2,700미터의 샤프베르크 산 오두막에서 대작 〈알프스 삼부작〉을 그리다 복막염으로 세상을 떠났습니다. 마흔한 살이었습니다. 그는 마지막까지 산 위에서 그렸습니다.",
        "이 그림은 그 두 해 전, 엥가딘의 고원 말로야에서 그렸습니다. 초록 고원의 작은 샘가에서, 붉은 머리를 늘어뜨린 벌거벗은 여인이 허리를 숙여 물을 들여다봅니다. 바위 위에는 흰 천이 걸쳐 있고, 왼쪽에는 붉은 알프스 장미가 피었습니다. 그런데 어두운 물속에 용 같기도 하고 뱀 같기도 한 생물이 웅크리고 있습니다. 실제 풍경 속에 이처럼 의미를 담은 상징을 숨겨 두는 것이 세간티니의 ‘상징주의’입니다.",
        "여인은 그것을 보고 있을까요, 자기 모습만 보고 있을까요? 제목은 처음 〈비너스의 샘〉이었다가 〈허영〉으로 바뀌었습니다. 같은 장면이 제목 하나로 찬미에서 경고로 뒤집힙니다.",
      ],
      look: "가까이 가서 풀밭을 보세요. 가는 색선이 수없이 나란히 그어져, 멀리서는 반짝이는 빛으로 합쳐집니다.",
    },
    en: {
      t: [
        "In autumn 1899 Segantini died of peritonitis in a hut on the Schafberg, 2,700 metres up, while painting his great Alpine Triptych. He was forty-one, and painting on the mountain to the end.",
        "This picture dates from two years earlier, at Maloja on the Engadine plateau. At a small spring in a green meadow, a naked woman with long red hair bends to look into the water. A white cloth hangs over the rock; red alpine roses bloom at the left. But in the dark water crouches a creature somewhere between a dragon and a serpent. Hiding meaningful symbols inside a real landscape like this is Segantini's Symbolism.",
        "Is she looking at it, or only at herself? The title began as The Fountain of Venus and became Vanity. With one change of title, the same scene flips from praise to warning.",
      ],
      look: "Go close and look at the meadow. Countless fine lines of colour run side by side and merge into glittering light from afar.",
    },
  },
  38: {
    ko: {
      t: [
        "세간티니는 평생 어느 나라의 국적도 갖지 못했습니다. 오스트리아 땅에서 태어났지만 국적을 잃었고, 이탈리아에서 자라고 스위스에서 그렸습니다. 어느 나라에도 속하지 못한 그가 마음을 둔 곳은 알프스였습니다.",
        "화면은 거의 푸른색 하나입니다. 얼어붙은 들판과 눈 덮인 산, 차가운 저녁 하늘. 왼쪽에는 여인들의 몸이 안개처럼 공중을 떠돌고, 오른쪽에는 잎 하나 없는 나무가 가지를 비틀어 뻗었습니다. 아이를 거부한 여인들이 벌을 받는다는 이야기를 그린 연작으로, 〈사악한 어머니들〉과 짝을 이룹니다. 일곱 살에 어머니를 잃은 화가에게 모성은 평생 매달린 주제였습니다. 이처럼 눈에 보이는 장면에 도덕적 교훈을 담아 빗대어 말하는 그림을 ‘알레고리’, 우리말로 ‘우의화’라고 합니다.",
        "실재하는 설경 위에 환상을 얹은 이 도덕적 우화는 오늘의 눈으로는 불편할 수 있습니다. 그 불편함까지 함께 보는 것이 이 그림을 정직하게 보는 방법일지도 모릅니다.",
      ],
      look: "하늘에서 땅까지 천천히 훑어 내려오며, 푸른색 하나로 얼마나 많은 밝기를 만들었는지 보세요.",
    },
    en: {
      t: [
        "Segantini never held citizenship of any country. Born on Austrian territory, he lost his nationality, grew up in Italy and painted in Switzerland. Belonging to no nation, he gave his heart to the Alps.",
        "The canvas is almost all one blue: frozen ground, snowy mountains, a cold evening sky. On the left women's bodies drift like mist; on the right a leafless tree twists its branches. Part of a series about women who rejected children and are punished, it pairs with The Evil Mothers. For a painter who lost his mother at seven, motherhood was a lifelong obsession. A picture that conveys a moral lesson through a visible scene like this is called an allegory.",
        "This moral fable laid over a real snowscape can be uncomfortable to modern eyes. Seeing that discomfort too may be the honest way to look at it.",
      ],
      look: "Scan slowly from sky to ground and see how many shades of light one blue can hold.",
    },
  },
  39: {
    ko: {
      t: [
        "이 초상과 40번 〈헬렌 바르부르크 초상〉은 같은 사람, 취리히의 수집가 알프레트 뤼치가 쿤스트하우스에 기증했습니다. 뭉크를 사랑한 한 수집가 덕분에 뭉크의 초상 두 점이 이번 전시에 함께 왔습니다.",
        "분홍 벽 앞에 회색 양복의 남자가 한 손을 주머니에 넣고 비스듬히 서 있습니다. 뒤로는 책상이, 발밑에는 무늬 카펫이 보이고, 콧수염 아래 입가가 살짝 올라가 있습니다. 모델은 1909년부터 40년 동안 쿤스트하우스를 이끈 관장 빌헬름 바르트만입니다. 1922년 그는 이곳에서 뭉크의 대규모 전시를 열었고, 이듬해 뭉크에게 자신의 초상을 부탁했습니다. 모델이 직접 의뢰해 그리는 초상을 ‘주문 초상’이라고 합니다. 보통은 모델을 돋보이게 그리기 마련인데, 뭉크는 관장의 장난기까지 그대로 담았습니다.",
        "바르트만은 동시대 작가들을 과감하게 사들였습니다. 이번 전시에 걸린 많은 그림이 그의 결정에서 출발했습니다. 말하자면 이 전시의 숨은 주인공입니다.",
      ],
      look: "벽에 흩어진 초록 붓 자국과 양복의 회색을 비교해 보세요. 배경이 인물보다 더 들떠 있습니다.",
    },
    en: {
      t: [
        "This portrait and no. 40, Portrait of Ellen Warburg, were both given to the Kunsthaus by the same Zurich collector, Alfred Rütschi. Thanks to one man's love of Munch, two of his portraits have come to this exhibition together.",
        "Against a pink wall a man in a grey suit stands at an angle, a hand in his pocket, with a desk behind and a patterned rug underfoot; beneath his moustache the corners of his mouth lift slightly. He is Wilhelm Wartmann, director of the Kunsthaus for forty years from 1909. In 1922 he staged a major Munch exhibition here, and the following year he asked Munch for his portrait. A portrait requested by the sitter is called a commissioned portrait. Usually it flatters the sitter; Munch kept even the director's playful streak.",
        "Wartmann boldly bought the art of his contemporaries; many pictures in this exhibition began with his decisions. He is, in a sense, the hidden protagonist of this show.",
      ],
      look: "Compare the green marks on the wall with the grey of the suit. The background is livelier than the man.",
    },
  },
  40: {
    ko: {
      t: [
        "뭉크는 그림을 집 밖 마당에 그대로 세워 두곤 했습니다. 비와 눈을 맞게 하는 이 방식을 그는 ‘말 치료’라고 불렀습니다. 거친 날씨를 견딘 그림이 더 강해진다고 믿었지요. 그래서 그의 그림 가운데에는 표면에 흠집과 얼룩이 남은 것이 많습니다.",
        "실물 크기의 전신 초상입니다. 흰 드레스의 젊은 여인이 정면을 보고 섰습니다. 높은 깃, 가는 허리, 두 손은 배 앞에서 가만히 포개졌습니다. 그런데 바닥은 갈색으로 기울어지고, 등 뒤 벽은 연두와 노랑의 긴 붓질로 술렁입니다.",
        "단정한 몸과 들뜬 배경. 그 어긋남이 이 사람의 속마음을 대신 말해 줍니다. 겉모습을 그리면서 감정을 배경과 붓질로 드러내는 뭉크의 방식은, 곧 독일 표현주의 화가들의 교과서가 됩니다.",
      ],
      look: "흰 드레스 아랫단을 보세요. 바닥에 닿는 부분이 흐릿하게 풀려, 그녀가 조금 떠 있는 듯 보입니다.",
    },
    en: {
      t: [
        "Munch often left his paintings standing outdoors in the garden, exposed to rain and snow. He called it the 'horse cure', believing pictures that survived harsh weather grew stronger — which is why many of his canvases bear scratches and stains.",
        "This is a life-size, full-length portrait. A young woman in white faces us: high collar, slim waist, hands quietly folded in front. Yet the floor tilts in brown, and the wall behind her stirs with long strokes of lime and yellow.",
        "A composed body, a restless background: the mismatch speaks her inner state for her. Munch's way of painting appearance while letting background and brushwork carry emotion became a textbook for the German Expressionists.",
      ],
      look: "Look at the hem of the white dress. Where it meets the floor it dissolves, so she seems to float a little.",
    },
  },
  41: {
    ko: {
      t: [
        "1911년 스위스 은행권 50프랑과 100프랑 지폐에는 호들러가 그린 나무꾼과 풀 베는 농부가 실렸습니다. 가난한 목수의 아들로 태어나 어린 시절 가족을 차례로 결핵으로 잃은 소년이, 나라의 얼굴을 그리는 화가가 된 것입니다.",
        "1892년, 서른아홉 살의 자화상입니다. 고개를 살짝 돌린 채 크게 뜬 눈으로 이쪽을 봅니다. 말아 올린 콧수염, 짙은 턱수염, 꼭 다문 입. 배경은 거의 비워 두고 오른쪽에 세로로 긴 갈색 띠 하나만 세웠습니다. 이젤의 기둥으로 보이는 이 띠 때문에 화면은 깊이 없이 평평하게 남습니다. 이렇게 깊이를 줄여 그림이 평평한 면이라는 사실을 드러내는 것을 ‘평면성’이라고 합니다. 모던 아트의 중요한 출발점 가운데 하나입니다.",
        "이해에 호들러는 파리의 한 상징주의 전시에 초대받으며 국제 무대에 첫발을 디뎠습니다. 오른쪽 아래 붉은 글씨 ‘1892 F. Hodler’가 그 출발을 기록합니다. 그는 평생 자화상을 100점 넘게 그렸습니다.",
      ],
      look: "눈을 마주친 다음 오른쪽 갈색 띠를 보세요. 그 띠 하나가 인물을 화면 앞쪽으로 밀어냅니다.",
    },
    en: {
      t: [
        "In 1911 Hodler's woodcutter and mower appeared on Switzerland's 50- and 100-franc banknotes. The son of a poor carpenter, who as a child lost one family member after another to tuberculosis, had become the painter of his nation's face.",
        "This is Hodler at thirty-nine, in 1892. Head turned slightly, he looks at us with wide eyes: upturned moustache, dark beard, firmly closed mouth. The background is almost empty apart from a tall brown band on the right — probably an easel upright — which keeps the picture flat, almost without depth. Reducing depth to reveal that a painting is a flat surface is called flatness — one of the key starting points of modern art.",
        "That year Hodler was invited to a Symbolist exhibition in Paris, his first step onto the international stage. The red inscription '1892 F. Hodler' at lower right records the start. He painted more than a hundred self-portraits in his life.",
      ],
      look: "Meet his eyes, then look at the brown band on the right. That one band pushes the figure forward.",
    },
  },
  42: {
    ko: {
      t: [
        "이 소년, 호들러의 아들 헥토르는 같은 시기 대작 〈선택받은 자〉에서도 모델이 된 것으로 알려져 있습니다. 작은 나무 앞에 무릎 꿇은 소년을 천사들이 둘러싼 그림입니다. 여섯 살 아이가 아버지 그림 속에서 거듭 ‘순수’의 상징이 되었습니다.",
        "옆모습의 소년이 풀밭에 무릎을 꿇었습니다. 맨발바닥이 뒤로 보이고, 두 손은 가슴 앞에서 무언가를 감싸듯 모였습니다. 기도인지, 손안에 작은 것을 쥐고 있는지 그림은 정해 주지 않습니다. 하얀 민들레 홀씨들이 풀밭 여기저기 떠 있습니다. 바람 한 번이면 날아갈 씨앗들입니다. 이렇게 눈에 보이는 장면에 영적인 의미를 겹쳐 놓는 미술을 ‘상징주의’라고 합니다.",
        "언덕의 선을 화면 맨 위까지 올려 하늘을 좁게 남겼습니다. 그래서 소년은 온통 초록에 감싸여, 자연 속에 놓인 하나의 작은 상징처럼 보입니다.",
      ],
      look: "소년의 눈이 향하는 곳을 보세요. 손이 아니라 먼 곳을 봅니다. 그 시선이 그림의 분위기를 정합니다.",
    },
    en: {
      t: [
        "This boy, Hodler's son Hector, is known to have posed around the same time for the large painting The Chosen One, in which angels surround a boy kneeling before a small tree. A six-year-old became, again and again, the symbol of innocence in his father's art.",
        "A boy in profile kneels in the grass, the soles of his bare feet showing behind him, hands cupped at his chest. Praying, or holding something small? The picture won't say. White dandelion seed heads float here and there — seeds that a single breath of wind would carry away. Art that layers spiritual meaning over a visible scene like this is called Symbolism.",
        "Hodler pushed the line of the hill almost to the top edge, leaving only a sliver of sky, so the boy is wrapped in green: a small symbol placed within nature.",
      ],
      look: "Follow the boy's gaze. He looks not at his hands but into the distance, and that gaze sets the mood.",
    },
  },
  43: {
    ko: {
      t: [
        "1904년, 쉰한 살의 호들러는 빈 분리파 전시에 30여 점을 걸어 대성공을 거두었습니다. 클림트가 이끌던 그 무대에서 받은 환호로, 오랜 무명 끝에 국제적인 명성이 찾아왔습니다. 이 그림은 바로 그해의 풍경입니다.",
        "화면 아래 절반이 돌입니다. 회색, 분홍, 파랑, 황토색 돌들이 개울 바닥을 빈틈없이 채우고, 그 사이로 물이 가늘게 흐릅니다. 위로는 잎이 듬성듬성한 가는 나무줄기들이 세로로 서고, 그 뒤로 푸른 산이 가로로 길게 누웠습니다. 툰 호숫가 마을 라이시겐 근처입니다. 자연을 반복되는 무늬처럼 다루는 이 감각은 당시 유럽을 휩쓴 ‘아르누보’, 독일어로 ‘유겐트슈틸’의 공기와 닮았습니다.",
        "돌 하나하나가 따로 그려졌는데도 전체는 하나의 무늬처럼 읽힙니다. 자연을 카펫처럼 장식적으로 정리하는 이 감각에서, 같은 해 빈에서 만난 클림트의 공기가 느껴집니다.",
      ],
      look: "가로로 누운 산과 세로로 선 나무줄기를 함께 보세요. 수평과 수직이 화면을 엮고 있습니다.",
    },
    en: {
      t: [
        "In 1904, aged fifty-one, Hodler showed some thirty works at the Vienna Secession and scored a triumph. Acclaimed on the stage led by Klimt, he finally won international fame after long obscurity. This landscape is from that very year.",
        "The lower half of the picture is stone: grey, pink, blue and ochre stones pack the streambed, water trickling thinly between them. Above, slender trunks with sparse leaves stand upright, and behind them a blue mountain lies stretched out horizontally. This is near Leissigen on Lake Thun. This way of treating nature as a repeating pattern shares the air of Art Nouveau — Jugendstil in German — then sweeping Europe.",
        "Each stone is painted separately, yet the whole reads as one pattern. In this sense of arranging nature decoratively, like a carpet, you can feel the air of Klimt, whom he met in Vienna that same year.",
      ],
      look: "Look at the horizontal mountain and the upright trunks together. Horizontal and vertical weave the picture.",
    },
  },
};
