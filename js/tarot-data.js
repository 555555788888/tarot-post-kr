/* 타로 우체국 — 오늘의 편지 한 장 뽑기 데이터
 * 78장 풀덱: 메이저 아르카나 22장 (0 바보 ~ XXI 세계)
 *           + 마이너 아르카나 56장 (완드 · 컵 · 소드 · 펜타클 각 14장: 에이스~10, 시종·기사·여왕·왕)
 * 문구는 모두 '타로 우체국 (@tarot.post.kr)' 감성의 현실 팩폭 + 다정한 한 줄 편지입니다.
 * 카드 그림: assets/cards/*.webp (520×780, tools/make_cards.py 로 생성)
 */
window.TAROT_CARDS = [
  /* ───────────── 메이저 아르카나 22장 ───────────── */
  {
    id: 0, suit: "major", suitKr: "메이저", num: 0, roman: "0", en: "THE FOOL", kr: "바보",
    emblem: "feather", art: "assets/cards/major_00.webp",
    keywords: ["새로운 시작", "가벼움"],
    reality: "준비 다 됐을 때 시작하는 거 아니에요. 일단 발 담그고 나중에 수습하세요.",
    letter: "오늘의 첫걸음은 서툴러도 충분히 예뻐요."
  },
  {
    id: 1, suit: "major", suitKr: "메이저", num: 1, roman: "I", en: "THE MAGICIAN", kr: "마법사",
    emblem: "infinity", art: "assets/cards/major_01.webp",
    keywords: ["재능", "실행"],
    reality: "아이디어만 쌓아두면 메모장만 더러워져요. 오늘 딱 하나만 실행에 옮기세요.",
    letter: "당신은 생각보다 많은 걸 이미 갖고 있어요. 오늘 하나만 꺼내 쓰면 돼요."
  },
  {
    id: 2, suit: "major", suitKr: "메이저", num: 2, roman: "II", en: "THE HIGH PRIESTESS", kr: "여사제",
    emblem: "eye", art: "assets/cards/major_02.webp",
    keywords: ["직감", "마음의 소리"],
    reality: "이미 답 알고 있으면서 남한테 확인받고 싶은 거잖아요.",
    letter: "첫 느낌을 의심하지 않아도 돼요. 오늘 당신의 조용한 감이 맞아요."
  },
  {
    id: 3, suit: "major", suitKr: "메이저", num: 3, roman: "III", en: "THE EMPRESS", kr: "황후",
    emblem: "flower", art: "assets/cards/major_03.webp",
    keywords: ["풍요", "돌봄"],
    reality: "남 챙기느라 밥·잠·기분 다 뒤로 밀어뒀죠? 오늘은 나부터 챙기세요.",
    letter: "당신이 베푼 다정함만큼, 오늘은 당신에게 돌아와요."
  },
  {
    id: 4, suit: "major", suitKr: "메이저", num: 4, roman: "IV", en: "THE EMPEROR", kr: "황제",
    emblem: "crown", art: "assets/cards/major_04.webp",
    keywords: ["질서", "책임"],
    reality: "다 통제하려 할수록 마음만 급해져요. 계획표 한 줄만 정리하면 충분해요.",
    letter: "단단함도 다정함이에요. 당신이 지켜온 자리가 오늘 빛나요."
  },
  {
    id: 5, suit: "major", suitKr: "메이저", num: 5, roman: "V", en: "THE HIEROPHANT", kr: "교황",
    emblem: "key", art: "assets/cards/major_05.webp",
    keywords: ["조언", "약속"],
    reality: "혼자 고민 늘리지 말고 한 번만 물어보세요. 답은 생각보다 가까워요.",
    letter: "누군가의 한마디가 오늘 당신의 길을 살짝 밝혀 줄 거예요."
  },
  {
    id: 6, suit: "major", suitKr: "메이저", num: 6, roman: "VI", en: "THE LOVERS", kr: "연인",
    emblem: "heart", art: "assets/cards/major_06.webp",
    keywords: ["선택", "마음"],
    reality: "둘 다 놓치고 싶지 않아 아무것도 못 고르는 거잖아요. 마음이 가는 쪽이 정답이에요.",
    letter: "오늘의 선택은 당신이 생각하는 것보다 훨씬 더 당신 편이에요."
  },
  {
    id: 7, suit: "major", suitKr: "메이저", num: 7, roman: "VII", en: "THE CHARIOT", kr: "전차",
    emblem: "arrow", art: "assets/cards/major_07.webp",
    keywords: ["전진", "의지"],
    reality: "속도만 내지 말고 핸들부터 잡으세요. 방향만 정하면 오늘 꽤 멀리 가요.",
    letter: "밀어붙이는 힘도 당신의 무기예요. 오늘은 그 힘이 제대로 먹혀요."
  },
  {
    id: 8, suit: "major", suitKr: "메이저", num: 8, roman: "VIII", en: "STRENGTH", kr: "힘",
    emblem: "heart", art: "assets/cards/major_08.webp",
    keywords: ["용기", "부드러움"],
    reality: "참는 것만이 강한 게 아니에요. 오늘은 솔직하게 '힘들어요'가 용기예요.",
    letter: "부드러운 사람이 결국 오래 이겨요. 당신이 그런 사람이에요."
  },
  {
    id: 9, suit: "major", suitKr: "메이저", num: 9, roman: "IX", en: "THE HERMIT", kr: "은둔자",
    emblem: "crescent", art: "assets/cards/major_09.webp",
    keywords: ["성찰", "휴식"],
    reality: "답 없어 보여도 괜찮아요. 오늘 혼자만의 시간 30분이 제일 큰 약이에요.",
    letter: "잠깐 멈추는 건 도망이 아니라, 당신을 다시 찾는 시간이에요."
  },
  {
    id: 10, suit: "major", suitKr: "메이저", num: 10, roman: "X", en: "WHEEL OF FORTUNE", kr: "운명의 수레바퀴",
    emblem: "wheel", art: "assets/cards/major_10.webp",
    keywords: ["전환", "기회"],
    reality: "안 바뀔 것 같던 일에 오늘 작은 변화가 생겨요. 그 타이밍을 놓치지 마세요.",
    letter: "흐름은 당신 편이에요. 오늘 그 파도에 가볍게 올라타요."
  },
  {
    id: 11, suit: "major", suitKr: "메이저", num: 11, roman: "XI", en: "JUSTICE", kr: "정의",
    emblem: "scales", art: "assets/cards/major_11.webp",
    keywords: ["균형", "판단"],
    reality: "한쪽만 참는 관계면 그거 이미 불공평해요. 오늘은 똑바로 말하세요.",
    letter: "정직한 한마디가 가장 따뜻한 선택일 때가 있어요."
  },
  {
    id: 12, suit: "major", suitKr: "메이저", num: 12, roman: "XII", en: "THE HANGED MAN", kr: "매달린 사람",
    emblem: "tri", art: "assets/cards/major_12.webp",
    keywords: ["시점 전환", "잠시 멈춤"],
    reality: "억울하다고 생각만 하면 하나도 안 풀려요. 거꾸로 한번 보세요, 답 보여요.",
    letter: "잠시 멈춘 게 아니라, 더 좋은 각도를 찾는 중이에요."
  },
  {
    id: 13, suit: "major", suitKr: "메이저", num: 13, roman: "XIII", en: "DEATH", kr: "죽음",
    emblem: "sunrise", art: "assets/cards/major_13.webp",
    keywords: ["끝", "새 시작"],
    reality: "이미 끝난 관계·습관을 붙들고 있으면 새 옷 못 입어요. 오늘 정리할 시간이에요.",
    letter: "끝내는 게 두려워도, 그 자리에 새 계절이 들어올 거예요."
  },
  {
    id: 14, suit: "major", suitKr: "메이저", num: 14, roman: "XIV", en: "TEMPERANCE", kr: "절제",
    emblem: "cup", art: "assets/cards/major_14.webp",
    keywords: ["조화", "균형"],
    reality: "일도 사람도 과하면 탈나요. 오늘은 반만, 조금만, 천천히 하세요.",
    letter: "적당히가 제일 어렵지만, 당신은 오늘 그 걸음을 잘 걸어요."
  },
  {
    id: 15, suit: "major", suitKr: "메이저", num: 15, roman: "XV", en: "THE DEVIL", kr: "악마",
    emblem: "flame", art: "assets/cards/major_15.webp",
    keywords: ["유혹", "집착"],
    reality: "그 사람·그 쇼핑·그 밤샘, 알면서 또 손대면 내일 후회해요. 한 번만 참아보세요.",
    letter: "끊어내는 건 멈추는 게 아니라, 당신을 지키는 일이에요."
  },
  {
    id: 16, suit: "major", suitKr: "메이저", num: 16, roman: "XVI", en: "THE TOWER", kr: "탑",
    emblem: "tower", art: "assets/cards/major_16.webp",
    keywords: ["돌발", "정리"],
    reality: "예상 못 한 말에 기분 상할 수 있어요. 하지만 그게 쌓여 있던 걸 정리해줘요.",
    letter: "무너진 자리에는 원래보다 더 단단한 게 세워져요. 걱정 마요."
  },
  {
    id: 17, suit: "major", suitKr: "메이저", num: 17, roman: "XVII", en: "THE STAR", kr: "별",
    emblem: "star", art: "assets/cards/major_17.webp",
    keywords: ["소망", "희망"],
    reality: "가능성 없다고 미리 접어둔 일 있죠? 오늘은 그거 하나만 다시 꺼내보세요.",
    letter: "당신의 밤에도 별은 분명히 떠 있어요. 오늘 그 빛을 봐요."
  },
  {
    id: 18, suit: "major", suitKr: "메이저", num: 18, roman: "XVIII", en: "THE MOON", kr: "달",
    emblem: "moon", art: "assets/cards/major_18.webp",
    keywords: ["불안", "착각"],
    reality: "안 좋은 상상으로 밤새 시나리오 쓰지 말아요. 확인 전엔 그거 다 착각이에요.",
    letter: "흐릿한 밤도 지나가요. 당신은 생각보다 안전해요."
  },
  {
    id: 19, suit: "major", suitKr: "메이저", num: 19, roman: "XIX", en: "THE SUN", kr: "태양",
    emblem: "sun", art: "assets/cards/major_19.webp",
    keywords: ["성취", "기쁨"],
    reality: "잘 돼가는데도 걱정부터 앞세우지 마세요. 오늘은 그냥 기뻐해도 돼요.",
    letter: "오늘 당신의 웃음이 주변까지 다 밝힐 거예요."
  },
  {
    id: 20, suit: "major", suitKr: "메이저", num: 20, roman: "XX", en: "JUDGEMENT", kr: "심판",
    emblem: "bell", art: "assets/cards/major_20.webp",
    keywords: ["변화", "결단"],
    reality: "그 사람이랑 그 일, 계속 미루면 마음만 지쳐요. 오늘 결론 내세요.",
    letter: "고민 끝에 내린 결정은 당신을 위한 거예요. 믿어도 돼요."
  },
  {
    id: 21, suit: "major", suitKr: "메이저", num: 21, roman: "XXI", en: "THE WORLD", kr: "세계",
    emblem: "globe", art: "assets/cards/major_21.webp",
    keywords: ["완성", "마무리"],
    reality: "다 끝났는데 아쉬워서 미루지 말아요. 오늘 끝까지 마무리하고 축하하세요.",
    letter: "하나의 계절이 멋지게 닫히고 있어요. 다음 계절도 당신 편이에요."
  },

  /* ───────────── 완드 (Wands) 14장 ───────────── */
  {
    id: 22, suit: "wands", suitKr: "완드", num: 1, roman: "A", en: "ACE OF WANDS", kr: "완드 에이스",
    emblem: "flame", art: "assets/cards/wands_01.webp",
    keywords: ["새 불씨", "시작"],
    reality: "해야지 하면서 미뤄둔 그 일, 오늘 시작 안 하면 또 미뤄요. 첫 단추만 끼우세요.",
    letter: "작은 불씨 하나가 얼마나 번질지, 당신도 아직 몰라요."
  },
  {
    id: 23, suit: "wands", suitKr: "완드", num: 2, roman: "II", en: "TWO OF WANDS", kr: "완드 2",
    emblem: "flame", art: "assets/cards/wands_02.webp",
    keywords: ["계획", "먼 미래"],
    reality: "고민만 하다가 시간 다 가요. 지금 가진 패로 한 번 짜보세요, 생각보다 쓸 만해요.",
    letter: "멀리 보는 눈이 이미 당신에게 있어요. 오늘 그 지도를 펼쳐요."
  },
  {
    id: 24, suit: "wands", suitKr: "완드", num: 3, roman: "III", en: "THREE OF WANDS", kr: "완드 3",
    emblem: "flame", art: "assets/cards/wands_03.webp",
    keywords: ["확장", "기다림"],
    reality: "이미 던진 공인데 초조하게 결과만 보지 마세요. 돌아오는 배는 늦어도 와요.",
    letter: "당신이 심어둔 씨앗은 당신보다 먼저 자라고 있어요."
  },
  {
    id: 25, suit: "wands", suitKr: "완드", num: 4, roman: "IV", en: "FOUR OF WANDS", kr: "완드 4",
    emblem: "flame", art: "assets/cards/wands_04.webp",
    keywords: ["축하", "안정"],
    reality: "잘한 일은 남들이 알아주기 전에 내가 먼저 축하해야 해요. 오늘 한 잔 걸어도 돼요.",
    letter: "지금 곁에 있는 사람들과 이 순간을 온전히 즐겨요."
  },
  {
    id: 26, suit: "wands", suitKr: "완드", num: 5, roman: "V", en: "FIVE OF WANDS", kr: "완드 5",
    emblem: "flame", art: "assets/cards/wands_05.webp",
    keywords: ["경쟁", "충돌"],
    reality: "여럿이 부대끼면 말이 엇갈리기 마련이에요. 이기려 하지 말고 할 말만 하고 빠지세요.",
    letter: "부딪히는 곳에 당신의 열정이 있다는 증거예요. 기죽지 마요."
  },
  {
    id: 27, suit: "wands", suitKr: "완드", num: 6, roman: "VI", en: "SIX OF WANDS", kr: "완드 6",
    emblem: "flame", art: "assets/cards/wands_06.webp",
    keywords: ["승리", "인정"],
    reality: "잘했으면 잘했다고 말하세요. 겸손하느라 공 치하를 남한테 뺏기지 말고요.",
    letter: "오늘 당신의 노력에 박수가 따라와요. 그 박수 받아 마땅해요."
  },
  {
    id: 28, suit: "wands", suitKr: "완드", num: 7, roman: "VII", en: "SEVEN OF WANDS", kr: "완드 7",
    emblem: "flame", art: "assets/cards/wands_07.webp",
    keywords: ["방어", "지키기"],
    reality: "아니라는 말에 이유를 다 설명할 필요 없어요. 그 한 줄만 지키면 나머지는 넘어가요.",
    letter: "당신이 지켜온 자리는 충분히 지켜볼 가치가 있어요."
  },
  {
    id: 29, suit: "wands", suitKr: "완드", num: 8, roman: "VIII", en: "EIGHT OF WANDS", kr: "완드 8",
    emblem: "flame", art: "assets/cards/wands_08.webp",
    keywords: ["속도", "전개"],
    reality: "답장이 빨리 오면 마음이 급해져서 이상한 말 붙이지 마세요. 지금은 흐름만 타요.",
    letter: "오늘은 일이 술술 풀리는 날이에요. 재촉하지 않아도 돼요."
  },
  {
    id: 30, suit: "wands", suitKr: "완드", num: 9, roman: "IX", en: "NINE OF WANDS", kr: "완드 9",
    emblem: "flame", art: "assets/cards/wands_09.webp",
    keywords: ["버팀", "지침"],
    reality: "다 와서 포기하는 사람이 제일 많아요. 지금 힘든 건 끝이 가깝다는 뜻이에요.",
    letter: "지금 조금 지쳐 보여도, 당신은 거의 다 왔어요."
  },
  {
    id: 31, suit: "wands", suitKr: "완드", num: 10, roman: "X", en: "TEN OF WANDS", kr: "완드 10",
    emblem: "flame", art: "assets/cards/wands_10.webp",
    keywords: ["과부하", "짐"],
    reality: "다 내가 해야 한다는 착각, 오늘 버리세요. 하나만 내려놓아도 숨이 쉬어져요.",
    letter: "다 짊어지지 않아도 돼요. 나눠 들면 훨씬 가벼워요."
  },
  {
    id: 32, suit: "wands", suitKr: "완드", num: 11, roman: "시종", en: "PAGE OF WANDS", kr: "완드 시종",
    emblem: "flame", art: "assets/cards/wands_11.webp",
    keywords: ["호기심", "새 소식"],
    reality: "새로운 거에 설레서 이것저것 벌리면 흔적만 남아요. 하나만 골라 끝까지 가세요.",
    letter: "당신 안의 호기심은 아직 살아 있어요. 오늘 그거 하나만 따라가요."
  },
  {
    id: 33, suit: "wands", suitKr: "완드", num: 12, roman: "기사", en: "KNIGHT OF WANDS", kr: "완드 기사",
    emblem: "flame", art: "assets/cards/wands_12.webp",
    keywords: ["질주", "충동"],
    reality: "앞뒤 안 보고 지르면 뒷정리는 또 혼자 해요. 출발 전에 브레이크만 한 번 밟아보세요.",
    letter: "뜨거운 추진력이 당신의 무기예요. 방향만 잡으면 최고예요."
  },
  {
    id: 34, suit: "wands", suitKr: "완드", num: 13, roman: "여왕", en: "QUEEN OF WANDS", kr: "완드 여왕",
    emblem: "flame", art: "assets/cards/wands_13.webp",
    keywords: ["자신감", "매력"],
    reality: "남 눈치 보느라 기 죽어 있지 마세요. 오늘 당신은 사람을 끌어당기는 사람이에요.",
    letter: "당신이 당당하게 웃을 때 제일 반짝여요."
  },
  {
    id: 35, suit: "wands", suitKr: "완드", num: 14, roman: "왕", en: "KING OF WANDS", kr: "완드 왕",
    emblem: "flame", art: "assets/cards/wands_14.webp",
    keywords: ["리더", "추진"],
    reality: "결정 미루다 남한테 넘기지 말고, 오늘 한 번은 앞에서 이끌어 보세요.",
    letter: "당신이 판을 이끌면 사람들이 따라와요. 오늘 그 자리에 서요."
  },

  /* ───────────── 컵 (Cups) 14장 ───────────── */
  {
    id: 36, suit: "cups", suitKr: "컵", num: 1, roman: "A", en: "ACE OF CUPS", kr: "컵 에이스",
    emblem: "cup", art: "assets/cards/cups_01.webp",
    keywords: ["새 감정", "마음의 시작"],
    reality: "마음이 움직였으면 이유부터 따지지 말고 그 느낌부터 인정해 주세요.",
    letter: "오늘 당신의 마음에 새로운 온기가 도착해요."
  },
  {
    id: 37, suit: "cups", suitKr: "컵", num: 2, roman: "II", en: "TWO OF CUPS", kr: "컵 2",
    emblem: "cup", art: "assets/cards/cups_02.webp",
    keywords: ["연결", "쌍방"],
    reality: "혼자 마음 쓰고 있는 거 아니에요? 상대도 같다는 건 확인해야 아는 거예요.",
    letter: "오늘 누군가와 마음이 딱 맞아떨어지는 순간이 와요."
  },
  {
    id: 38, suit: "cups", suitKr: "컵", num: 3, roman: "III", en: "THREE OF CUPS", kr: "컵 3",
    emblem: "cup", art: "assets/cards/cups_03.webp",
    keywords: ["우정", "함께"],
    reality: "고민을 혼자 삭이지 말고 친구 한 명만 불러내세요. 답은 대화에서 나와요.",
    letter: "웃고 떠드는 사이에 마음이 가벼워져요. 오늘 좋아하는 사람들과요."
  },
  {
    id: 39, suit: "cups", suitKr: "컵", num: 4, roman: "IV", en: "FOUR OF CUPS", kr: "컵 4",
    emblem: "cup", art: "assets/cards/cups_04.webp",
    keywords: ["권태", "무기력"],
    reality: "지금 좋은 것도 권태기 때문에 안 보이는 거예요. 눈앞에 놓인 것부터 다시 보세요.",
    letter: "당신이 지루해하기엔, 아직 받을 게 많이 남아 있어요."
  },
  {
    id: 40, suit: "cups", suitKr: "컵", num: 5, roman: "V", en: "FIVE OF CUPS", kr: "컵 5",
    emblem: "cup", art: "assets/cards/cups_05.webp",
    keywords: ["상실", "아쉬움"],
    reality: "엎질러진 것만 보면 남은 것도 못 챙겨요. 아쉬움은 두고 남은 것부터 챙기세요.",
    letter: "울고 싶으면 울어요. 그래도 당신 곁엔 아직 꽤 많이 남아 있어요."
  },
  {
    id: 41, suit: "cups", suitKr: "컵", num: 6, roman: "VI", en: "SIX OF CUPS", kr: "컵 6",
    emblem: "cup", art: "assets/cards/cups_06.webp",
    keywords: ["추억", "순수"],
    reality: "옛날 얘기에 마음 설레면서 지금 곁의 사람을 놓치지 마세요. 오늘은 지금이 소중해요.",
    letter: "오래된 마음이 따뜻하게 당신을 어루만져줘요."
  },
  {
    id: 42, suit: "cups", suitKr: "컵", num: 7, roman: "VII", en: "SEVEN OF CUPS", kr: "컵 7",
    emblem: "cup", art: "assets/cards/cups_07.webp",
    keywords: ["환상", "선택 과잉"],
    reality: "선택지가 많아 보이는 건 대부분 안개예요. 제일 현실적으로 되는 하나만 고르세요.",
    letter: "당신이 꿈꾸는 건 다 가능해요. 단, 하나만요."
  },
  {
    id: 43, suit: "cups", suitKr: "컵", num: 8, roman: "VIII", en: "EIGHT OF CUPS", kr: "컵 8",
    emblem: "cup", art: "assets/cards/cups_08.webp",
    keywords: ["떠남", "전환"],
    reality: "이미 마음 떠난 곳에 붙잡혀 있으면 지치는 건 나뿐이에요. 잘 산다고 말해도 돼요.",
    letter: "더 나은 쪽으로 가는 이별은 상처가 아니에요."
  },
  {
    id: 44, suit: "cups", suitKr: "컵", num: 9, roman: "IX", en: "NINE OF CUPS", kr: "컵 9",
    emblem: "cup", art: "assets/cards/cups_09.webp",
    keywords: ["만족", "소확행"],
    reality: "하나만 더 채우면 행복할 것 같죠? 지금 이미 갖고 있는 것도 충분히 행복해요.",
    letter: "오늘은 당신이 바라는 게 하나쯤 이뤄지는 날이에요."
  },
  {
    id: 45, suit: "cups", suitKr: "컵", num: 10, roman: "X", en: "TEN OF CUPS", kr: "컵 10",
    emblem: "cup", art: "assets/cards/cups_10.webp",
    keywords: ["가족", "충만"],
    reality: "가까운 사람일수록 고마운 걸 말로 안 해요. 오늘 한 번 표현해 주세요.",
    letter: "당신이 아껴둔 사람들이 당신을 더 크게 안고 있어요."
  },
  {
    id: 46, suit: "cups", suitKr: "컵", num: 11, roman: "시종", en: "PAGE OF CUPS", kr: "컵 시종",
    emblem: "cup", art: "assets/cards/cups_11.webp",
    keywords: ["감성", "달콤한 소식"],
    reality: "기분 좋은 소식에 기대만 부풀리지 말고, 답장은 천천히 해도 늦지 않아요.",
    letter: "오늘 귀여운 연락, 괜찮은 마음이 도착해요. 열어보세요."
  },
  {
    id: 47, suit: "cups", suitKr: "컵", num: 12, roman: "기사", en: "KNIGHT OF CUPS", kr: "컵 기사",
    emblem: "cup", art: "assets/cards/cups_12.webp",
    keywords: ["고백", "로맨스"],
    reality: "분위기 좋다고 큰 약속은 하지 마세요. 오늘만큼 솔직하게 마음만 전하면 돼요.",
    letter: "당신의 마음이 누군가에게 닿는 날이에요."
  },
  {
    id: 48, suit: "cups", suitKr: "컵", num: 13, roman: "여왕", en: "QUEEN OF CUPS", kr: "컵 여왕",
    emblem: "cup", art: "assets/cards/cups_13.webp",
    keywords: ["공감", "다정함"],
    reality: "남의 감정 다 받아주다 내 감정은 숨기고 있죠. 오늘은 내 마음부터 물어보세요.",
    letter: "당신의 다정함은 당신을 위해 쓰일 때 가장 빛나요."
  },
  {
    id: 49, suit: "cups", suitKr: "컵", num: 14, roman: "왕", en: "KING OF CUPS", kr: "컵 왕",
    emblem: "cup", art: "assets/cards/cups_14.webp",
    keywords: ["성숙", "균형"],
    reality: "화내지 않고 넘어가는 것도 좋지만 할 말은 하세요. 참는 게 감정 조절은 아니에요.",
    letter: "당신이 흔들리지 않을 때, 곁의 사람도 안심해요."
  },

  /* ───────────── 소드 (Swords) 14장 ───────────── */
  {
    id: 50, suit: "swords", suitKr: "소드", num: 1, roman: "A", en: "ACE OF SWORDS", kr: "소드 에이스",
    emblem: "arrow", art: "assets/cards/swords_01.webp",
    keywords: ["명쾌한 판단", "진실"],
    reality: "애매하게 넘기면 좋은 거 없어요. 오늘 한 번만 할 말을 정확하게 하세요.",
    letter: "당신의 생각이 제대로 꽂히는 날이에요. 펜 들고 적어보세요."
  },
  {
    id: 51, suit: "swords", suitKr: "소드", num: 2, roman: "II", en: "TWO OF SWORDS", kr: "소드 2",
    emblem: "arrow", art: "assets/cards/swords_02.webp",
    keywords: ["신중", "미루는 결정"],
    reality: "둘 중에 못 고르겠으면 마감부터 정하세요. 안 고르면 남이 대신 정해줘요.",
    letter: "고민 끝의 정답은, 이미 당신이 알고 있어요."
  },
  {
    id: 52, suit: "swords", suitKr: "소드", num: 3, roman: "III", en: "THREE OF SWORDS", kr: "소드 3",
    emblem: "arrow", art: "assets/cards/swords_03.webp",
    keywords: ["아픔", "상처"],
    reality: "아픈 말을 들었어도 그걸로 자책하지 마세요. 그건 그냥 말일 뿐이에요.",
    letter: "아픈 건 당신이 정 많은 사람이라는 뜻이에요. 금방 나아요."
  },
  {
    id: 53, suit: "swords", suitKr: "소드", num: 4, roman: "IV", en: "FOUR OF SWORDS", kr: "소드 4",
    emblem: "arrow", art: "assets/cards/swords_04.webp",
    keywords: ["휴식", "회복"],
    reality: "쉬는 것도 일이에요. 오늘 무리하면 내일 더 못 해요. 푹 쉬세요.",
    letter: "잠시 멈추는 게 당신을 다시 일하게 하는 힘이에요."
  },
  {
    id: 54, suit: "swords", suitKr: "소드", num: 5, roman: "V", en: "FIVE OF SWORDS", kr: "소드 5",
    emblem: "arrow", art: "assets/cards/swords_05.webp",
    keywords: ["갈등", "승자 없는 싸움"],
    reality: "이기려고 할수록 관계만 남더라고요. 오늘은 한 번쯤 져주는 게 이기는 거예요.",
    letter: "모든 싸움에서 이길 필요 없어요. 당신의 마음이 더 중요해요."
  },
  {
    id: 55, suit: "swords", suitKr: "소드", num: 6, roman: "VI", en: "SIX OF SWORDS", kr: "소드 6",
    emblem: "arrow", art: "assets/cards/swords_06.webp",
    keywords: ["이동", "전환"],
    reality: "힘든 걸 다 짊어지고 가려 하지 말고 짐 좀 덜어내고 가세요. 오늘은 덜어내는 날이에요.",
    letter: "조금씩 나아지고 있어요. 당신은 제대로 된 방향으로 가고 있어요."
  },
  {
    id: 56, suit: "swords", suitKr: "소드", num: 7, roman: "VII", en: "SEVEN OF SWORDS", kr: "소드 7",
    emblem: "arrow", art: "assets/cards/swords_07.webp",
    keywords: ["편법", "회피"],
    reality: "대충 넘어가면 나중에 두 배로 돌아와요. 오늘은 정직한 길이 제일 빠른 길이에요.",
    letter: "솔직한 사람이 어쨌든 오래 가요. 당신이 그쪽이에요."
  },
  {
    id: 57, suit: "swords", suitKr: "소드", num: 8, roman: "VIII", en: "EIGHT OF SWORDS", kr: "소드 8",
    emblem: "arrow", art: "assets/cards/swords_08.webp",
    keywords: ["갇힌 느낌", "자책"],
    reality: "지금 막힌 게 아니라 스스로 갇혀 있는 걸 수 있어요. 한 발만 옆으로 움직여 보세요.",
    letter: "당신을 묶고 있는 건 밧줄이 아니라 생각뿐이에요. 오늘 한 번 풀려요."
  },
  {
    id: 58, suit: "swords", suitKr: "소드", num: 9, roman: "IX", en: "NINE OF SWORDS", kr: "소드 9",
    emblem: "arrow", art: "assets/cards/swords_09.webp",
    keywords: ["걱정", "불면"],
    reality: "밤에 걱정 굴리면 다 그럴듯하게 보여요. 새벽 고민은 아침에 하세요.",
    letter: "생각보다 잘 안 돼요. 당신의 걱정은 대부분 소설이에요."
  },
  {
    id: 59, suit: "swords", suitKr: "소드", num: 10, roman: "X", en: "TEN OF SWORDS", kr: "소드 10",
    emblem: "arrow", art: "assets/cards/swords_10.webp",
    keywords: ["끝", "바닥"],
    reality: "이미 바닥까지 왔으면 내려갈 데가 없어요. 오늘은 일단 일어나서 밥부터 먹어요.",
    letter: "제일 어두운 밤도 아침이 와요. 당신은 괜찮아질 거예요."
  },
  {
    id: 60, suit: "swords", suitKr: "소드", num: 11, roman: "시종", en: "PAGE OF SWORDS", kr: "소드 시종",
    emblem: "arrow", art: "assets/cards/swords_11.webp",
    keywords: ["호기심", "정보 수집"],
    reality: "검색만 하다가 시간 다 가요. 오늘은 딱 한 가지 정보만 써보세요.",
    letter: "오늘 당신의 호기심이 문제를 하나 해결해줘요."
  },
  {
    id: 61, suit: "swords", suitKr: "소드", num: 12, roman: "기사", en: "KNIGHT OF SWORDS", kr: "소드 기사",
    emblem: "arrow", art: "assets/cards/swords_12.webp",
    keywords: ["돌진", "승부욕"],
    reality: "빠르게 가는 건 좋은데 말이 앞서 나가면 사람을 다치게 해요. 숨 한 번 고르고 말하세요.",
    letter: "추진력은 당신의 힘이에요. 그 힘을 내 편으로 쓰는 날이에요."
  },
  {
    id: 62, suit: "swords", suitKr: "소드", num: 13, roman: "여왕", en: "QUEEN OF SWORDS", kr: "소드 여왕",
    emblem: "arrow", art: "assets/cards/swords_13.webp",
    keywords: ["냉철", "현실 판단"],
    reality: "감정에 휘둘리지 말고 팩트만 보세요. 오늘은 당신의 머리가 가장 정확해요.",
    letter: "단호함도 다정함이에요. 당신의 판단을 믿어요."
  },
  {
    id: 63, suit: "swords", suitKr: "소드", num: 14, roman: "왕", en: "KING OF SWORDS", kr: "소드 왕",
    emblem: "arrow", art: "assets/cards/swords_14.webp",
    keywords: ["원칙", "판단"],
    reality: "원칙대로 하는 게 답답해도 오늘만큼은 그게 맞아요. 기준을 지키면 당신이 이겨요.",
    letter: "흔들리지 않는 기준이 당신을 지켜요."
  },

  /* ───────────── 펜타클 (Pentacles) 14장 ───────────── */
  {
    id: 64, suit: "pentacles", suitKr: "펜타클", num: 1, roman: "A", en: "ACE OF PENTACLES", kr: "펜타클 에이스",
    emblem: "star", art: "assets/cards/pentacles_01.webp",
    keywords: ["새 기회", "씨앗"],
    reality: "새로 들어올 틈이 보여요. 작아 보여도 일단 잡아야 커져요.",
    letter: "오늘 늘어난 당신의 통장은, 내일 더 커질 수 있어요."
  },
  {
    id: 65, suit: "pentacles", suitKr: "펜타클", num: 2, roman: "II", en: "TWO OF PENTACLES", kr: "펜타클 2",
    emblem: "star", art: "assets/cards/pentacles_02.webp",
    keywords: ["균형", "저울질"],
    reality: "두 가지 다 하려다 둘 다 어중간해져요. 오늘은 우선순위 하나만 정하세요.",
    letter: "왔다 갔다 해도 괜찮아요. 당신은 잘 균형 잡고 있어요."
  },
  {
    id: 66, suit: "pentacles", suitKr: "펜타클", num: 3, roman: "III", en: "THREE OF PENTACLES", kr: "펜타클 3",
    emblem: "star", art: "assets/cards/pentacles_03.webp",
    keywords: ["협업", "인정"],
    reality: "혼자 다 하려 하지 말고 한 번만 도와달라고 말하세요. 팀이 답이에요.",
    letter: "당신의 노력이 정확히 드러나는 날이에요. 함께 완성해요."
  },
  {
    id: 67, suit: "pentacles", suitKr: "펜타클", num: 4, roman: "IV", en: "FOUR OF PENTACLES", kr: "펜타클 4",
    emblem: "star", art: "assets/cards/pentacles_04.webp",
    keywords: ["절약", "소유"],
    reality: "아끼는 건 좋은데 너무 움켜쥐면 답답해 보여요. 굳은 지갑이 아니라 마음부터 풀어보세요.",
    letter: "당신이 지켜온 것들이 당신을 든든하게 받쳐줘요."
  },
  {
    id: 68, suit: "pentacles", suitKr: "펜타클", num: 5, roman: "V", en: "FIVE OF PENTACLES", kr: "펜타클 5",
    emblem: "star", art: "assets/cards/pentacles_05.webp",
    keywords: ["결핍", "어려움"],
    reality: "도와달라는 말 한마디 못 해서 혼자 추워하고 있잖아요. 오늘은 주변에 손 내밀어 보세요.",
    letter: "힘든 시기는 지나가요. 당신 곁에 기댈 곳이 있어요."
  },
  {
    id: 69, suit: "pentacles", suitKr: "펜타클", num: 6, roman: "VI", en: "SIX OF PENTACLES", kr: "펜타클 6",
    emblem: "star", art: "assets/cards/pentacles_06.webp",
    keywords: ["나눔", "베풂"],
    reality: "베푸는 것도 좋지만 받을 때도 받을 줄 알아야 해요. 오늘은 받는 연습을 해요.",
    letter: "당신의 나눔이 돌고 돌아 당신에게 돌아와요."
  },
  {
    id: 70, suit: "pentacles", suitKr: "펜타클", num: 7, roman: "VII", en: "SEVEN OF PENTACLES", kr: "펜타클 7",
    emblem: "star", art: "assets/cards/pentacles_07.webp",
    keywords: ["점검", "기다림"],
    reality: "결과가 안 보인다고 흙을 파헤치지 마세요. 물 주고 기다리는 것도 일이에요.",
    letter: "천천히 가도 방향이 맞으면 돼요. 당신은 잘 가고 있어요."
  },
  {
    id: 71, suit: "pentacles", suitKr: "펜타클", num: 8, roman: "VIII", en: "EIGHT OF PENTACLES", kr: "펜타클 8",
    emblem: "star", art: "assets/cards/pentacles_08.webp",
    keywords: ["숙련", "꾸준함"],
    reality: "조금만 더 하면 완성인데, 마지막에 질려서 대충 하지 마세요. 오늘 한 스푼만 더요.",
    letter: "꾸준함이 당신의 재능이에요. 오늘도 차곡차곡 쌓여요."
  },
  {
    id: 72, suit: "pentacles", suitKr: "펜타클", num: 9, roman: "IX", en: "NINE OF PENTACLES", kr: "펜타클 9",
    emblem: "star", art: "assets/cards/pentacles_09.webp",
    keywords: ["풍요", "자립"],
    reality: "혼자 다 해낸 사람일수록 쉬는 법을 배워야 해요. 오늘은 그냥 누려도 돼요.",
    letter: "당신이 일궈낸 것들이 빛나는 날이에요. 누려도 돼요."
  },
  {
    id: 73, suit: "pentacles", suitKr: "펜타클", num: 10, roman: "X", en: "TEN OF PENTACLES", kr: "펜타클 10",
    emblem: "star", art: "assets/cards/pentacles_10.webp",
    keywords: ["안정", "유산"],
    reality: "오늘 쓴 돈이 아깝지 않은 건, 그게 당신의 사람들에게 쓰였기 때문이에요.",
    letter: "당신이 쌓아온 것들이 당신과 당신의 사람들을 지켜줘요."
  },
  {
    id: 74, suit: "pentacles", suitKr: "펜타클", num: 11, roman: "시종", en: "PAGE OF PENTACLES", kr: "펜타클 시종",
    emblem: "star", art: "assets/cards/pentacles_11.webp",
    keywords: ["배움", "실습"],
    reality: "자격증·강의·책 사놓고 안 본 거 있죠? 오늘 한 챕터만 펼쳐보세요.",
    letter: "오늘 배운 작은 것이 내일의 당신을 바꿔놨어요."
  },
  {
    id: 75, suit: "pentacles", suitKr: "펜타클", num: 12, roman: "기사", en: "KNIGHT OF PENTACLES", kr: "펜타클 기사",
    emblem: "star", art: "assets/cards/pentacles_12.webp",
    keywords: ["성실", "묵묵히"],
    reality: "빨리 가려다 지치지 말고, 오늘 할 양만큼만 꾸준히 해요. 잔디가 더 예뻐요.",
    letter: "묵묵히 가는 사람이 결국 다 가요. 당신이 그 사람이에요."
  },
  {
    id: 76, suit: "pentacles", suitKr: "펜타클", num: 13, roman: "여왕", en: "QUEEN OF PENTACLES", kr: "펜타클 여왕",
    emblem: "star", art: "assets/cards/pentacles_13.webp",
    keywords: ["현실 감각", "돌봄"],
    reality: "남 챙기느라 정작 본인 카드값·약속을 놓치고 있죠? 오늘은 내 것부터 챙겨요.",
    letter: "당신의 현실감각이 당신과 곁의 사람을 편안하게 해요."
  },
  {
    id: 77, suit: "pentacles", suitKr: "펜타클", num: 14, roman: "왕", en: "KING OF PENTACLES", kr: "펜타클 왕",
    emblem: "star", art: "assets/cards/pentacles_14.webp",
    keywords: ["성공", "책임"],
    reality: "돈 문제로 고민만 하지 말고 숫자를 직접 써보세요. 보면 답이 보여요.",
    letter: "당신이 해낸 것들이 단단하게 뿌리내렸어요."
  }
];

/* 수트 배지 메타 */
window.TAROT_SUITS = {
  major: { kr: "메이저", label: "메이저 아르카나" },
  wands: { kr: "완드", label: "완드" },
  cups: { kr: "컵", label: "컵" },
  swords: { kr: "소드", label: "소드" },
  pentacles: { kr: "펜타클", label: "펜타클" }
};

/* 엠블럼 — 100×100 viewBox, stroke는 감싸는 쪽에서 지정 */
window.TAROT_EMBLEMS = {
  feather: '<path d="M24 78C24 46 46 22 78 22C76 54 56 78 24 78Z"/><path d="M24 78L64 38"/><path d="M46 56L40 42"/><path d="M56 46L64 52"/>',
  infinity: '<path d="M50 50C42 34 20 34 20 50C20 66 42 66 50 50C58 34 80 34 80 50C80 66 58 66 50 50Z"/><path d="M50 20V12"/><path d="M50 80V88"/>',
  eye: '<path d="M12 50Q50 20 88 50Q50 80 12 50Z"/><circle cx="50" cy="50" r="12"/><circle cx="50" cy="50" r="3.5"/><path d="M50 62V76"/>',
  flower: '<g transform="translate(50 50)"><path d="M0 -8C-14 -22 -10 -40 0 -42C10 -40 14 -22 0 -8Z"/><path d="M0 -8C-14 -22 -10 -40 0 -42C10 -40 14 -22 0 -8Z" transform="rotate(72)"/><path d="M0 -8C-14 -22 -10 -40 0 -42C10 -40 14 -22 0 -8Z" transform="rotate(144)"/><path d="M0 -8C-14 -22 -10 -40 0 -42C10 -40 14 -22 0 -8Z" transform="rotate(216)"/><path d="M0 -8C-14 -22 -10 -40 0 -42C10 -40 14 -22 0 -8Z" transform="rotate(288)"/><circle cx="0" cy="0" r="7"/></g>',
  crown: '<path d="M20 72L14 34L36 50L50 24L64 50L86 34L80 72Z"/><path d="M22 82H78"/><circle cx="50" cy="24" r="3.5"/><circle cx="14" cy="34" r="3.5"/><circle cx="86" cy="34" r="3.5"/>',
  key: '<circle cx="32" cy="36" r="14"/><circle cx="32" cy="36" r="4"/><path d="M42 46L82 86"/><path d="M68 72L78 62"/><path d="M76 80L86 70"/>',
  arrow: '<circle cx="26" cy="74" r="7"/><path d="M33 67L76 24"/><path d="M48 24H76V52"/>',
  heart: '<path d="M50 82C20 60 12 42 26 30C37 21 48 29 50 38C52 29 63 21 74 30C88 42 80 60 50 82Z"/><path d="M50 10V18"/><path d="M30 14L34 21"/><path d="M70 14L66 21"/>',
  wheel: '<circle cx="50" cy="50" r="34"/><circle cx="50" cy="50" r="9"/><path d="M50 16V84"/><path d="M16 50H84"/><path d="M26 26L74 74"/><path d="M74 26L26 74"/>',
  scales: '<path d="M50 18V86"/><path d="M20 32H80"/><path d="M36 86H64"/><circle cx="50" cy="16" r="5"/><path d="M20 32L10 56H30Z"/><path d="M80 32L70 56H90Z"/>',
  tri: '<path d="M18 28H82L50 82Z"/><circle cx="50" cy="16" r="7"/>',
  sunrise: '<path d="M18 68A32 32 0 0 1 82 68"/><path d="M12 68H88"/><path d="M50 22V10"/><path d="M28 34L20 26"/><path d="M72 34L80 26"/>',
  cup: '<path d="M28 22H72V40C72 58 60 66 50 66C40 66 28 58 28 40Z"/><path d="M50 66V84"/><path d="M34 84H66"/>',
  flame: '<path d="M50 12C62 30 76 42 70 62C66 77 57 86 50 86C43 86 34 77 30 62C24 42 38 30 50 12Z"/><path d="M50 44C56 54 60 60 58 68C56 75 52 78 50 78C48 78 44 75 42 68C40 60 44 54 50 44Z"/>',
  tower: '<path d="M36 86V34H44V24H56V34H64V86Z"/><path d="M24 86H76"/><rect x="45" y="48" width="10" height="16" rx="5"/><path d="M74 10L62 32L72 32L58 54"/>',
  crescent: '<path d="M60 16A36 36 0 1 0 60 84A28 28 0 1 1 60 16Z"/><path d="M74 28L77 35L84 38L77 41L74 48L71 41L64 38L71 35Z"/>',
  sun: '<circle cx="50" cy="50" r="18"/><path d="M50 12V22"/><path d="M50 78V88"/><path d="M12 50H22"/><path d="M78 50H88"/><path d="M23 23L30 30"/><path d="M70 70L77 77"/><path d="M77 23L70 30"/><path d="M30 70L23 77"/>',
  bell: '<path d="M50 18C63 18 70 30 70 46C70 60 75 66 80 72H20C25 66 30 60 30 46C30 30 37 18 50 18Z"/><circle cx="50" cy="80" r="6"/><path d="M44 12C46 8 54 8 56 12"/>',
  globe: '<circle cx="50" cy="50" r="32"/><ellipse cx="50" cy="50" rx="14" ry="32"/><path d="M18 50H82"/><path d="M24 32C36 38 64 38 76 32"/><path d="M24 68C36 62 64 62 76 68"/>'
};
