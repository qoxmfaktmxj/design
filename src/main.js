import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './styles.css';
import { createCinema } from './cinema.js';
import { createSculptures, setSculptureStrength } from './sculptures.js';

const worlds = [
  {
    id: 'nocturne',
    short: '야화',
    number: '01',
    type: '밤의 식물학',
    title: ['야화', '도감'],
    deck: '사람의 불이 꺼진 뒤에야 피는 꽃들을 모았다.',
    image: '/assets/nocturne.jpg',
    alt: '어두운 정원에서 주황빛으로 핀 꽃',
    detailAlt: '어둠 속에서 가까이 본 주황색 꽃',
    imageCode: '제01호 / 밤의 개화',
    year: '2026년 채집',
    coordinates: '북위 35.18 / 동경 129.08',
    fieldLabel: '관찰 01 / 야간 채집',
    statement: '해가 지고 두 시간, 첫 개화.',
    statementCopy: '달빛이 들면 꽃잎이 벌어진다. 한 장에 한 시간, 맨눈에는 멈춘 것처럼 보인다.',
    orbit: '피다 / 오므리다 / 지다 / 피다 /',
    specimenCode: '표본 438번',
    specimenTitle: '눈이 어둠에 익어야 보이는 꽃.',
    state: '개화 / 관찰 중',
    frequency: '14.2룩스',
    element: '젖은 흙',
    specimenCopy: '빛이 옅어질수록 꽃은 또렷해진다. 손전등은 꺼 두는 편이 낫다.',
    photoCredit: '사진: Katelyn G / Unsplash',
    theme: '#17130f',
    objectPosition: '52% 62%',
    detailPosition: '58% 72%',
    artifactTitle: '궤도를 그리는 유리 꽃.',
    artifactCopy: '여덟 장의 투명한 꽃잎이 씨앗 주위를 돈다. 손이 가까워지면 잠깐 숨을 고른다.',
    artifactForm: '꽃잎 궤도',
    artifactMaterial: '무지갯빛 유리',
    artifactMass: '꽃눈 08 / 11',
    cinemaMode: '저속 촬영',
    cinemaCode: '필름 01 / 두 번째 밤',
    cinemaTitle: '달빛이 줄기를 타고 내려간다.',
    cinemaCopy: '실제 속도는 시간당 꽃잎 한 장. 그 여덟 시간을 이십 초 필름에 감았다.',
    archiveTitle: '여덟 시간의 개화, 사진 세 장.',
    archiveLine: '꽃잎 / 이슬 / 달빛 / 꽃잎 / 이슬 / 달빛 /',
    archiveLabels: ['빛이 오기 전', '막 피어난 때', '향만 남은 뒤'],
    shader: { a: 0xff7a1a, b: 0x739d5a, particle: 0xd5ac69, distortion: 0.19, frequency: 6.2, twist: 0.32, flatten: 1.08, speed: 0.55 }
  },
  {
    id: 'chroma',
    short: '채색',
    number: '02',
    type: '색채 인쇄실',
    title: ['색의', '공방'],
    deck: '색을 접고 눌러, 눈 안쪽에 한 판 찍는다.',
    image: '/assets/chroma.jpg',
    alt: '날카로운 면으로 접힌 종이 조형물',
    detailAlt: '빛과 그림자를 받은 기하학적 주름',
    imageCode: '제02판 / 잔상',
    year: '제12쇄',
    coordinates: '4도 인쇄 / 1,670만 색',
    fieldLabel: '공정 02 / 망점 겹침',
    statement: '눈꺼풀 안쪽이 마지막 인쇄면이다.',
    statementCopy: '옆에 있던 색이 조금씩 묻어난다. 고개를 돌려도 눈 안에서 겹쳐 찍힌다.',
    orbit: '누르다 / 접다 / 찍다 / 맞추다 /',
    specimenCode: '인쇄판 220번',
    specimenTitle: '한 번 보면 오래가는 얼룩.',
    state: '겹쳐 찍는 중',
    frequency: '620나노미터',
    element: '접힌 빛',
    specimenCopy: '모서리는 칼같이, 잔상은 뭉근하게. 가장 진한 색은 불이 꺼진 뒤에 온다.',
    photoCredit: '사진: Pat Hayden / Unsplash',
    theme: '#ede3cb',
    objectPosition: '50% 50%',
    detailPosition: '54% 48%',
    artifactTitle: '앞뒤가 사라진 색의 파편.',
    artifactCopy: '프리즘 일곱 조각이 갈라지고 부딪힌다. 모일 때마다 앞면이 바뀐다.',
    artifactForm: '프리즘 충돌',
    artifactMaterial: '잉크 / 빛',
    artifactMass: '파편 07개',
    cinemaMode: '3도 겹침',
    cinemaCode: '필름 02 / 핀 어긋남',
    cinemaTitle: '세 색이 부딪혀 네 번째 색이 생긴다.',
    cinemaCopy: '빨강과 파랑, 노랑을 서로 다른 박자로 밀었다. 포개지는 순간 없던 별색이 올라온다.',
    archiveTitle: '교정쇄는 눈을 감아야 보인다.',
    archiveLine: '빨강 / 어긋남 / 파랑 / 충돌 / 노랑 / 잔상 /',
    archiveLabels: ['빨강판', '파랑판', '별색'],
    shader: { a: 0xf02d36, b: 0x294fd7, particle: 0xd7dd24, distortion: 0.29, frequency: 10.5, twist: 0.9, flatten: 0.92, speed: 1.25 }
  },
  {
    id: 'tidal',
    short: '수심',
    number: '03',
    type: '심해 보관소',
    title: ['잠긴', '기억'],
    deck: '가라앉은 편지가 아직 푸르게 빛나고 있다.',
    image: '/assets/tidal.jpg',
    alt: '짙은 푸른 바다를 떠도는 투명한 해파리',
    detailAlt: '부유물 사이에 떠 있는 심해 해파리',
    imageCode: '도판 03 / 먼바다',
    year: '수심 4,180미터',
    coordinates: '북위 31.40 / 동경 140.07',
    fieldLabel: '잠수 03 / 무광층',
    statement: '빛이 끝나는 수심에도 기억은 있다.',
    statementCopy: '수온 1.6도, 염분 34.7퍼밀. 이 물이 기별을 대신 보관한다.',
    orbit: '가라앉다 / 듣다 / 떠돌다 / 돌아오다 /',
    specimenCode: '관측 009호',
    specimenTitle: '발신인 불명의 편지 한 통.',
    state: '부유 / 발광 중',
    frequency: '0.08헤르츠',
    element: '찬 해류',
    specimenCopy: '막 두께 0.3밀리미터. 12.5초에 한 번 깜빡인다. 해류를 따라 천천히 흐른다.',
    photoCredit: '사진: Julia Joppien / Unsplash',
    theme: '#17182f',
    objectPosition: '52% 58%',
    detailPosition: '55% 68%',
    artifactTitle: '12.5초에 한 번, 푸른빛.',
    artifactCopy: '얇은 막 아래로 촉수 아홉 가닥이 흐른다. 수압에 눌린 듯 전체가 천천히 휜다.',
    artifactForm: '심해 해파리',
    artifactMaterial: '생체막',
    artifactMass: '촉수 09가닥',
    cinemaMode: '수압 파동 관측',
    cinemaCode: '필름 03 / 4,180미터',
    cinemaTitle: '무거운 물이 상을 늦춘다.',
    cinemaCopy: '여기서는 수압이 렌즈다. 깊이 내려가면 상이 눌리고 윤곽이 흐려진다.',
    archiveTitle: '떠오른 편지는 하나같이 글씨가 번져 있었다.',
    archiveLine: '하강 / 냉기 / 기별 / 표류 / 발광 / 귀환 /',
    archiveLabels: ['침몰 이후', '심해 표류', '수면 복귀'],
    shader: { a: 0x63d8e5, b: 0xff8277, particle: 0xa6dce4, distortion: 0.14, frequency: 4.1, twist: 0.18, flatten: 1.28, speed: 0.38 }
  },
  {
    id: 'solar',
    short: '일광',
    number: '04',
    type: '태양 발굴지',
    title: ['태양', '유물'],
    deck: '햇빛에 바랜 것들을 모래에서 파낸다.',
    image: '/assets/solar.jpg',
    alt: '사하라의 모래 언덕 위로 떠오르는 강한 태양',
    detailAlt: '사막 모래 위에 길게 드리운 그림자',
    imageCode: '제04호 / 태양석',
    year: '궤도 18,991',
    coordinates: '북위 25.2843 / 서경 9.3792',
    fieldLabel: '발굴 04 / 정오 구역',
    statement: '그림자는 아침마다 새로 만들어지는 유물이다.',
    statementCopy: '각도와 무게, 표면이 받은 열을 재서 대장에 적었다. 만든 사람 칸은 비워 두었다.',
    orbit: '떠오르다 / 드리우다 / 바래다 / 저물다 /',
    specimenCode: '유물 771번',
    specimenTitle: '그림자 길이로 크기를 재는 물체.',
    state: '출토 / 안정',
    frequency: '5,778켈빈',
    element: '규사 / 금',
    specimenCopy: '표면에는 아무 글자도 없다. 정오에는 발밑 그림자가 손가락 하나 폭까지 줄어든다.',
    photoCredit: '사진: Nicolas Jehly / Unsplash',
    theme: '#e7d8b5',
    objectPosition: '58% 48%',
    detailPosition: '54% 54%',
    artifactTitle: '추로 수평을 잡는 유물.',
    artifactCopy: '각진 금빛 몸체 아래 납빛 추. 고리 세 개로 그림자 각도를 읽는다.',
    artifactForm: '해시계',
    artifactMaterial: '금 / 코발트',
    artifactMass: '2.4킬로그램',
    cinemaMode: '태양 그림자 연구',
    cinemaCode: '필름 04 / 정오의 장치',
    cinemaTitle: '열두 시간, 그림자만 움직였다.',
    cinemaCopy: '카메라 고정, 열두 시간. 광원은 반원, 그림자는 시계 방향.',
    archiveTitle: '아침 첫 그림자에서 정오 영점까지.',
    archiveLine: '일출 / 각도 / 무게 / 퇴색 / 그림자 / 일몰 /',
    archiveLabels: ['첫 그림자', '정오의 영점', '마지막 열기'],
    shader: { a: 0x365bd8, b: 0xf0ad42, particle: 0x6e5b3b, distortion: 0.07, frequency: 13.2, twist: 0.08, flatten: 0.72, speed: 0.72 }
  },
  {
    id: 'velvet',
    short: '직물',
    number: '05',
    type: '촉각 방송국',
    title: ['벨벳', '신호'],
    deck: '손끝의 마찰과 주름을 눈에 보이는 주파수로 바꾼다.',
    image: '/assets/velvet.jpg',
    alt: '굵은 주름이 잡힌 붉은 벨벳 표면',
    detailAlt: '가까이서 본 붉은 벨벳 섬유',
    imageCode: '제05호 / 붉은 벨벳',
    year: '33번째 송출',
    coordinates: '48.0킬로헤르츠 / 24비트 / 체온',
    fieldLabel: '녹음 05 / 소리의 결',
    statement: '피부로 듣는 방송이 있다.',
    statementCopy: '주름 골에는 낮은 음이 고인다. 손이 지난 자리는 결이 눕는다.',
    orbit: '닿다 / 접히다 / 실리다 / 놓이다 /',
    specimenCode: '신호 515번',
    specimenTitle: '자국이 밸 만큼 부드러운 주파수.',
    state: '송출 중 / 따뜻함',
    frequency: '48.0킬로헤르츠',
    element: '이중직 벨벳',
    specimenCopy: '신호는 실과 실 사이를 탄다. 장력이 바뀌면 주파수도 바뀐다.',
    photoCredit: '사진: Engin Akyurt / Unsplash',
    theme: '#6d1d28',
    objectPosition: '50% 56%',
    detailPosition: '58% 50%',
    artifactTitle: '이음매 없는 벨벳 매듭.',
    artifactCopy: '신호가 고리 안을 돈다. 세 올을 꼬았지만 장력은 하나로 잡았다.',
    artifactForm: '직조 매듭',
    artifactMaterial: '윤이 나는 섬유',
    artifactMass: '세 올',
    cinemaMode: '촉각 파동 송출',
    cinemaCode: '필름 05 / 손끝 채록',
    cinemaTitle: '마찰을 확대하면 음정이 보인다.',
    cinemaCopy: '표면이 악보처럼 휜다. 능선이 지날 때마다 누르는 힘과 빠르기가 그대로 실린다.',
    archiveTitle: '같은 신호도 접는 손에 따라 결이 달라진다.',
    archiveLine: '접촉 / 주름 / 윤기 / 장력 / 온기 / 풀림 /',
    archiveLabels: ['닿은 순간', '당겨진 순간', '놓인 순간'],
    shader: { a: 0x64d2cf, b: 0xf3d266, particle: 0xf7a4a0, distortion: 0.27, frequency: 7.5, twist: 1.45, flatten: 0.86, speed: 0.96 }
  },
  {
    id: 'horror',
    short: '빈방',
    number: '06',
    type: '이상 노출 기록',
    title: ['빈 방', '합창'],
    deck: '너무 밝아서 사라진 것만 선명해지는 방.',
    image: '/assets/hollow-white.jpg',
    alt: '안쪽으로 이어지는 과노출된 흰 복도',
    detailAlt: '밝은 공백을 향해 좁아지는 흰 문틀',
    imageCode: '제06실 / 음화',
    year: '노출 시간 불명',
    coordinates: '그림자 0 / 목격자 1',
    fieldLabel: '사건 06 / 너무 밝음',
    statement: '무언가 움직일 때마다 방은 더 밝아진다.',
    statementCopy: '숨을 곳이 없으니 부재 쪽이 어둡게 나온다. 검은 흔적은 몸보다 한 프레임 늦다.',
    orbit: '비다 / 밝아지다 / 아직 있다 / 비다 /',
    specimenCode: '빈 방 000번',
    specimenTitle: '지워진 윤곽을 따라 지은 내부.',
    state: '공실 / 현상 중',
    frequency: '백색 소음',
    element: '과노출',
    specimenCopy: '같은 문틀이 이어진다. 다음 방마다 누군가 들어가 있다.',
    photoCredit: '사진: Everton Lucas / Unsplash',
    theme: '#f4f4ef',
    objectPosition: '50% 46%',
    detailPosition: '50% 58%',
    artifactTitle: '안쪽으로만 열리는 복도.',
    artifactCopy: '열두 개의 흰 문틀이 검은 틈을 향해 좁아진다. 재는 동안 틈이 조금 넓어졌다.',
    artifactForm: '반복되는 방',
    artifactMaterial: '회벽 / 부재',
    artifactMass: '문턱 12개',
    cinemaMode: '다중 노출',
    cinemaCode: '필름 06 / 피사체 없음',
    cinemaTitle: '카메라는 사람이 떠난 뒤의 1초만 담는다.',
    cinemaCopy: '사람 없는 컷만 늘어났다. 검은 것은 늘 초점 바깥에 있다.',
    archiveTitle: '방 셋을 현상했다. 목격자가 나온 방은 하나다.',
    archiveLine: '빈자리 / 과노출 / 지연 / 목격 / 빈자리 /',
    archiveLabels: ['1호실 / 비었음', '2호실 / 사라짐', '3호실 / 당신'],
    shader: { a: 0xf1f2ed, b: 0x111315, particle: 0x8c9291, distortion: 0.06, frequency: 3.2, twist: 0.04, flatten: 1.34, speed: 0.24 }
  },
  {
    id: 'cybernetic',
    short: '기계',
    number: '07',
    type: '크롬 주조실',
    title: ['기계', '신경'],
    deck: '살보다 먼저 감각을 배우는 크롬 몸을 만든다.',
    image: '/assets/cybernetic.jpg',
    alt: '흰 기계실에 선 크롬빛 인간형 조각',
    detailAlt: '크롬 관절이 드러난 기계 내부 구조',
    imageCode: '제07호 / 관절부',
    year: '순환 9,004회',
    coordinates: '초당 7.8페타 연산 / 깨어 있음',
    fieldLabel: '계통 07 / 금속 감각',
    statement: '기계가 다른 몸을 발명한다.',
    statementCopy: '관절이 꺾일 때마다 반사값이 쌓인다. 이 방 전체가 촉각이다.',
    orbit: '훑다 / 재다 / 배우다 / 앞지르다 /',
    specimenCode: '마디 719번',
    specimenTitle: '명령 접수 전 반사 발생.',
    state: '자각 / 학습 중',
    frequency: '반사 지연 4ms',
    element: '크롬 시냅스',
    specimenCopy: '중앙 처리부 없음. 연산은 아홉 개 마디에 나뉘어 있다.',
    photoCredit: '사진: Vik Molina / Unsplash',
    theme: '#dfe3dc',
    objectPosition: '52% 48%',
    detailPosition: '50% 64%',
    artifactTitle: '반사로 조립한 신경계.',
    artifactCopy: '크롬 마디 아홉 개를 형광 격자에 얹은 구성. 마디마다 제어부가 따로 있다.',
    artifactForm: '시냅스 격자',
    artifactMaterial: '크롬 / 회로',
    artifactMass: '마디 09개',
    cinemaMode: '반사 주사',
    cinemaCode: '필름 07 / 명령 이전',
    cinemaTitle: '구동 개시, 판단은 아직.',
    cinemaCopy: '마디들이 서로의 다음 위치를 미리 계산한다. 화면에 뜨는 것은 그 예측 경로다.',
    archiveTitle: '예측은 병렬로, 선택은 가장 빠른 쪽으로.',
    archiveLine: '주사 / 반사 / 예측 / 경로 / 반응 / 학습 /',
    archiveLabels: ['입력', '분산', '응답 직전'],
    shader: { a: 0x9fe600, b: 0xff5b2e, particle: 0x252a2d, distortion: 0.21, frequency: 16.0, twist: 0.35, flatten: 0.68, speed: 1.6 }
  }
];

document.documentElement.style.setProperty('--world-count', worlds.length);

const byId = (id) => document.getElementById(id);
const nodes = {
  number: byId('world-number'),
  type: byId('world-type'),
  title: byId('hero-title'),
  deck: byId('hero-deck'),
  heroImage: byId('hero-image'),
  lensImage: byId('lens-image'),
  detailImage: byId('detail-image'),
  imageCode: byId('image-code'),
  imageYear: byId('image-year'),
  coordinates: byId('coordinates'),
  statementIndex: byId('statement-index'),
  fieldLabel: byId('field-label'),
  statementTitle: byId('statement-title'),
  statementCopy: byId('statement-copy'),
  orbitWord: byId('orbit-word'),
  specimenCode: byId('specimen-code'),
  observationNumber: byId('observation-number'),
  specimenTitle: byId('specimen-title'),
  state: byId('state-value'),
  frequency: byId('frequency-value'),
  element: byId('element-value'),
  specimenCopy: byId('specimen-copy'),
  artifactIndex: byId('artifact-index'),
  artifactTitle: byId('artifact-title'),
  artifactCopy: byId('artifact-copy'),
  artifactForm: byId('artifact-form'),
  artifactMaterial: byId('artifact-material'),
  artifactMass: byId('artifact-mass'),
  cinemaIndex: byId('cinema-index'),
  cinemaMode: byId('cinema-mode'),
  cinemaCode: byId('cinema-code'),
  cinemaTitle: byId('cinema-title'),
  cinemaCopy: byId('cinema-copy'),
  cinemaImage: byId('cinema-image'),
  archiveIndex: byId('archive-index'),
  archiveTitle: byId('archive-title'),
  archiveLine: byId('archive-line'),
  archiveLabels: [byId('archive-label-a'), byId('archive-label-b'), byId('archive-label-c')],
  archiveImages: [...document.querySelectorAll('.archive-image')],
  nextTitle: byId('next-title'),
  photoCredit: byId('photo-credit'),
  impactNumber: byId('impact-number'),
  impactName: byId('impact-name'),
  live: document.querySelector('.world-live'),
  nav: byId('world-nav')
};

let activeIndex = 0;
let transitionLocked = false;
let scrollProgress = 0;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let cinemaEngine;

function setMotionWords(element, text) {
  const fragment = document.createDocumentFragment();
  text.split(' ').forEach((word, index, words) => {
    const clip = document.createElement('span');
    const inner = document.createElement('span');
    clip.className = 'motion-word';
    clip.style.setProperty('--word-index', index);
    inner.textContent = word;
    clip.appendChild(inner);
    fragment.appendChild(clip);
    if (index < words.length - 1) fragment.appendChild(document.createTextNode(' '));
  });
  element.replaceChildren(fragment);
}

worlds.forEach(({ image }) => {
  const preload = new Image();
  preload.src = image;
});

function setWorldContent(index) {
  const world = worlds[index];
  const next = worlds[(index + 1) % worlds.length];
  lastCinemaRender = -Infinity;
  lastWebglRender = -Infinity;
  document.body.dataset.world = world.id;
  document.querySelector('meta[name="theme-color"]').content = world.theme;
  document.documentElement.style.setProperty('--nav-offset', `${index * 100}%`);

  nodes.number.textContent = `세계 ${world.number}`;
  nodes.type.textContent = world.type;
  nodes.title.innerHTML = `<span>${world.title[0]}</span><span>${world.title[1]}</span>`;
  nodes.deck.textContent = world.deck;
  nodes.heroImage.src = world.image;
  nodes.heroImage.alt = world.alt;
  nodes.heroImage.style.objectPosition = world.objectPosition;
  nodes.lensImage.src = world.image;
  nodes.lensImage.style.objectPosition = world.objectPosition;
  nodes.detailImage.src = world.image;
  nodes.detailImage.alt = world.detailAlt;
  nodes.detailImage.style.objectPosition = world.detailPosition;
  nodes.imageCode.textContent = world.imageCode;
  nodes.imageYear.textContent = world.year;
  nodes.coordinates.textContent = world.coordinates;
  nodes.statementIndex.textContent = world.number;
  nodes.fieldLabel.textContent = world.fieldLabel;
  const replayWords = nodes.statementTitle.classList.contains('is-in-view');
  setMotionWords(nodes.statementTitle, world.statement);
  if (replayWords && !reducedMotion) {
    nodes.statementTitle.classList.remove('is-in-view');
    requestAnimationFrame(() => requestAnimationFrame(() => nodes.statementTitle.classList.add('is-in-view')));
  }
  nodes.statementCopy.textContent = world.statementCopy;
  nodes.orbitWord.textContent = world.orbit;
  nodes.specimenCode.textContent = world.specimenCode;
  nodes.observationNumber.textContent = world.number;
  nodes.specimenTitle.textContent = world.specimenTitle;
  nodes.state.textContent = world.state;
  nodes.frequency.textContent = world.frequency;
  nodes.element.textContent = world.element;
  nodes.specimenCopy.textContent = world.specimenCopy;
  nodes.artifactIndex.textContent = world.number;
  nodes.artifactTitle.textContent = world.artifactTitle;
  nodes.artifactCopy.textContent = world.artifactCopy;
  nodes.artifactForm.textContent = world.artifactForm;
  nodes.artifactMaterial.textContent = world.artifactMaterial;
  nodes.artifactMass.textContent = world.artifactMass;
  nodes.cinemaIndex.textContent = world.number;
  nodes.cinemaMode.textContent = world.cinemaMode;
  nodes.cinemaCode.textContent = world.cinemaCode;
  nodes.cinemaTitle.textContent = world.cinemaTitle;
  nodes.cinemaCopy.textContent = world.cinemaCopy;
  nodes.cinemaImage.src = world.image;
  nodes.archiveIndex.textContent = world.number;
  nodes.archiveTitle.textContent = world.archiveTitle;
  nodes.archiveLine.textContent = world.archiveLine;
  nodes.archiveLabels.forEach((label, labelIndex) => { label.textContent = world.archiveLabels[labelIndex]; });
  nodes.archiveImages.forEach((image) => { image.src = world.image; });
  cinemaEngine?.setWorld(world);
  nodes.nextTitle.textContent = next.title.join(' ');
  document.querySelector('.next-world small').textContent = `${next.number}번으로 이동`;
  document.querySelector('.media-index').textContent = world.number;
  nodes.photoCredit.textContent = world.photoCredit;
  nodes.live.textContent = `${world.title.join(' ')} 세계를 선택했습니다`;

  document.querySelectorAll('.world-nav button').forEach((button, buttonIndex) => {
    button.setAttribute('aria-selected', String(buttonIndex === index));
  });
  requestAnimationFrame(measureMotionLayout);
}

function animateWorldIn() {
  if (reducedMotion) return;
  const targets = [
    ...document.querySelectorAll('.hero-copy > *'),
    document.querySelector('.hero-media .image-shell'),
    document.querySelector('.statement h2'),
    document.querySelector('.specimen-copy h2')
  ];
  targets.forEach((target, i) => {
    target.animate(
      [
        { opacity: 0, transform: 'translateY(1.4rem)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: 620, delay: Math.min(i * 55, 280), easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    );
  });
}

function selectWorld(index, options = {}) {
  const normalized = (index + worlds.length) % worlds.length;
  if (normalized === activeIndex || transitionLocked) return;
  transitionLocked = true;
  activeIndex = normalized;
  triggerWorldImpact(worlds[activeIndex]);

  setWorldContent(activeIndex);
  window.setTimeout(animateWorldIn, reducedMotion ? 0 : 180);
  window.setTimeout(() => { transitionLocked = false; }, reducedMotion ? 10 : 840);

  if (options.scrollToTop) {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}

const impact = document.querySelector('.world-impact');
let impactTimers = [];

function triggerWorldImpact(world) {
  nodes.impactNumber.textContent = world.number;
  nodes.impactName.textContent = world.title.join(' ');
  impactTimers.forEach(window.clearTimeout);
  impactTimers = [];
  if (reducedMotion) return;
  impact.style.transition = 'none';
  impact.style.opacity = '1';
  impact.style.clipPath = 'inset(42% 0 42% 0)';
  impact.style.transform = 'scaleX(0.2)';

  impactTimers.push(window.setTimeout(() => {
    impact.style.transition = 'none';
    impact.style.clipPath = 'inset(0 0 0 0)';
    impact.style.transform = 'scaleX(1)';
  }, 24));

  impactTimers.push(window.setTimeout(() => {
    impact.style.transition = 'opacity 220ms ease, clip-path 260ms cubic-bezier(0.16, 1, 0.3, 1), transform 260ms cubic-bezier(0.16, 1, 0.3, 1)';
    impact.style.opacity = '0';
    impact.style.clipPath = 'inset(0 0 100% 0)';
    impact.style.transform = 'translate3d(0, -8%, 0)';
  }, 520));

  impactTimers.push(window.setTimeout(() => {
    impact.removeAttribute('style');
  }, 820));
}

document.querySelectorAll('.world-nav button').forEach((button) => {
  button.addEventListener('click', () => selectWorld(Number(button.dataset.index), { scrollToTop: true }));
});

document.querySelector('.next-world').addEventListener('click', () => selectWorld(activeIndex + 1, { scrollToTop: true }));

document.addEventListener('keydown', (event) => {
  if (event.target.matches('input, textarea, select')) return;
  if (/^[1-7]$/.test(event.key)) selectWorld(Number(event.key) - 1, { scrollToTop: true });
  if (event.key === 'ArrowRight') selectWorld(activeIndex + 1);
  if (event.key === 'ArrowLeft') selectWorld(activeIndex - 1);
});

const menuButton = document.querySelector('.menu-toggle');
menuButton.setAttribute('aria-expanded', 'true');
menuButton.addEventListener('click', () => {
  const collapsed = nodes.nav.classList.toggle('is-collapsed');
  menuButton.setAttribute('aria-expanded', String(!collapsed));
});

let touchStartX = 0;
let touchStartY = 0;
document.addEventListener('touchstart', (event) => {
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (event) => {
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 1.5 && window.scrollY < window.innerHeight) {
    selectWorld(activeIndex + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

const cursor = document.querySelector('.cursor');
const cursorLabel = cursor.querySelector('span');
const trailElements = [...document.querySelectorAll('.cursor-trail i')];
const trailPoints = trailElements.map(() => ({ x: -32, y: -32 }));
const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, clientX: 0, clientY: 0 };
cinemaEngine = createCinema(byId('cinema-canvas'), worlds[0]);
const heroMedia = document.querySelector('.hero-media');
const artifactStage = document.querySelector('.artifact-stage');
const specimenVisual = document.querySelector('.specimen-visual');
const mediaTilt = { x: 0, y: 0, targetX: 0, targetY: 0 };
const specimenTilt = { x: 0, y: 0, targetX: 0, targetY: 0 };
const orbitControl = { x: 0, y: 0, velocityX: 0, velocityY: 0, dragging: false, lastX: 0, lastY: 0 };
let heroMediaRect;
let specimenRect;

window.addEventListener('pointermove', (event) => {
  pointer.clientX = event.clientX;
  pointer.clientY = event.clientY;
  pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
  cursor.style.transform = `translate3d(${event.clientX - 32}px, ${event.clientY - 32}px, 0)`;
  document.body.classList.add('has-pointer');
  document.documentElement.style.setProperty('--pointer-screen-x', `${event.clientX}px`);
  document.documentElement.style.setProperty('--pointer-screen-y', `${event.clientY}px`);
});

artifactStage.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  orbitControl.dragging = true;
  orbitControl.lastX = event.clientX;
  orbitControl.lastY = event.clientY;
  artifactStage.setPointerCapture(event.pointerId);
  artifactStage.classList.add('is-orbiting');
  cursorLabel.textContent = '잡기';
});

artifactStage.addEventListener('pointermove', (event) => {
  if (!orbitControl.dragging) return;
  const deltaX = event.clientX - orbitControl.lastX;
  const deltaY = event.clientY - orbitControl.lastY;
  orbitControl.velocityY = deltaX * 0.0048;
  orbitControl.velocityX = deltaY * 0.0034;
  orbitControl.y += orbitControl.velocityY;
  orbitControl.x += orbitControl.velocityX;
  orbitControl.lastX = event.clientX;
  orbitControl.lastY = event.clientY;
});

function releaseArtifact(event) {
  if (!orbitControl.dragging) return;
  orbitControl.dragging = false;
  artifactStage.classList.remove('is-orbiting');
  cursorLabel.textContent = artifactStage.matches(':hover') ? '회전' : '';
  if (artifactStage.hasPointerCapture(event.pointerId)) artifactStage.releasePointerCapture(event.pointerId);
}

artifactStage.addEventListener('pointerup', releaseArtifact);
artifactStage.addEventListener('pointercancel', releaseArtifact);

function animateCursorTrail() {
  if (reducedMotion || !document.body.classList.contains('has-pointer')) return;
  let leaderX = pointer.clientX - 6;
  let leaderY = pointer.clientY - 6;
  trailPoints.forEach((point, index) => {
    const follow = 0.3 - index * 0.022;
    point.x += (leaderX - point.x) * follow;
    point.y += (leaderY - point.y) * follow;
    trailElements[index].style.setProperty('--trail-x', `${point.x}px`);
    trailElements[index].style.setProperty('--trail-y', `${point.y}px`);
    leaderX = point.x;
    leaderY = point.y;
  });
}

heroMedia.addEventListener('pointerenter', (event) => {
  if (event.pointerType !== 'mouse') return;
  heroMediaRect = heroMedia.getBoundingClientRect();
  heroMedia.classList.add('is-lensing');
});

heroMedia.addEventListener('pointermove', (event) => {
  if (!heroMediaRect || event.pointerType !== 'mouse') return;
  const x = (event.clientX - heroMediaRect.left) / heroMediaRect.width;
  const y = (event.clientY - heroMediaRect.top) / heroMediaRect.height;
  mediaTilt.targetX = (0.5 - y) * 7;
  mediaTilt.targetY = (x - 0.5) * 9;
  heroMedia.style.setProperty('--lens-x', `${x * 100}%`);
  heroMedia.style.setProperty('--lens-y', `${y * 100}%`);
  heroMedia.style.setProperty('--lens-image-x', `${(0.5 - x) * 12}px`);
  heroMedia.style.setProperty('--lens-image-y', `${(0.5 - y) * 12}px`);
});

heroMedia.addEventListener('pointerleave', () => {
  heroMedia.classList.remove('is-lensing');
  mediaTilt.targetX = 0;
  mediaTilt.targetY = 0;
});

specimenVisual.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') specimenRect = specimenVisual.getBoundingClientRect();
});

specimenVisual.addEventListener('pointermove', (event) => {
  if (!specimenRect || event.pointerType !== 'mouse') return;
  const x = (event.clientX - specimenRect.left) / specimenRect.width;
  const y = (event.clientY - specimenRect.top) / specimenRect.height;
  specimenTilt.targetX = (0.5 - y) * 3.5;
  specimenTilt.targetY = (x - 0.5) * 4.5;
  specimenVisual.style.setProperty('--detail-x', `${(0.5 - x) * 10}px`);
  specimenVisual.style.setProperty('--detail-y', `${(0.5 - y) * 12}px`);
});

specimenVisual.addEventListener('pointerleave', () => {
  specimenTilt.targetX = 0;
  specimenTilt.targetY = 0;
  specimenVisual.style.setProperty('--detail-x', '0px');
  specimenVisual.style.removeProperty('--detail-y');
});

document.querySelectorAll('[data-cursor], a, button').forEach((element) => {
  element.addEventListener('pointerenter', () => {
    cursor.classList.add('is-active');
    cursorLabel.textContent = element.dataset.cursor || '';
  });
  element.addEventListener('pointerleave', () => {
    cursor.classList.remove('is-active');
    cursorLabel.textContent = '';
  });
});

document.querySelectorAll('.magnetic').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
    element.style.transform = `translate(${x}px, ${y}px)`;
  });
  element.addEventListener('pointerleave', () => { element.style.transform = ''; });
});

document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('pointerdown', () => {
    if (reducedMotion) return;
    element.animate(
      [{ opacity: 1 }, { opacity: 0.62 }, { opacity: 1 }],
      { duration: 180, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
    );
  });
});

const revealSpecs = [
  ['.statement .section-label', 'left'],
  ['.statement-copy', 'fade'],
  ['.artifact-stage__header', 'fade'],
  ['.artifact-stage__copy', 'left'],
  ['.artifact-stage__data', 'right'],
  ['.artifact-stage__signal', 'fade'],
  ['.cinema-header', 'fade'],
  ['.cinema-copy .section-label', 'left'],
  ['.cinema-copy h2', 'left'],
  ['.cinema-copy > p:last-child', 'fade'],
  ['.cinema-timecode', 'fade'],
  ['.specimen-visual', 'clip'],
  ['.specimen-copy .section-label', 'right'],
  ['.specimen-copy h2', 'right'],
  ['.specimen-copy dl', 'fade'],
  ['.specimen-copy > p:last-child', 'fade'],
  ['.archive-header', 'fade'],
  ['.archive h2', 'left'],
  ['.archive-frames figure', 'clip'],
  ['.archive-line', 'fade'],
  ['.handoff .section-label', 'left'],
  ['.handoff h2', 'fade'],
  ['.next-world', 'fade']
];

const revealTargets = [];
revealSpecs.forEach(([selector, direction], index) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.dataset.motionReveal = direction;
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealTargets.push(element);
  });
});
revealTargets.push(nodes.statementTitle);

if (reducedMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach((element) => element.classList.add('is-in-view'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in-view');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
}

const motionElements = {
  hero: document.querySelector('.hero'),
  heroCopy: document.querySelector('.hero-copy'),
  heroTitle: document.querySelector('.hero h1'),
  statement: document.querySelector('.statement'),
  artifactStage,
  cinema: document.querySelector('.cinema'),
  specimen: document.querySelector('.specimen'),
  archive: document.querySelector('.archive'),
  handoff: document.querySelector('.handoff')
};

const motionMetrics = {};
const revealMetrics = [];
let maximumScroll = 1;
let viewportHeight = window.innerHeight;
let scrollTarget = window.scrollY;
let scrollCurrent = window.scrollY;
let scrollVelocity = 0;
let scrollVelocityTarget = 0;
let artifactFocus = 0;
let cinemaFocus = 0;

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);

function measureMotionLayout() {
  viewportHeight = window.innerHeight;
  maximumScroll = Math.max(document.documentElement.scrollHeight - viewportHeight, 1);
  Object.entries(motionElements).forEach(([key, element]) => {
    const rect = element.getBoundingClientRect();
    motionMetrics[key] = { top: rect.top + window.scrollY, height: rect.height };
  });
  revealMetrics.length = 0;
  revealTargets.forEach((element) => {
    const rect = element.getBoundingClientRect();
    revealMetrics.push({ element, top: rect.top + window.scrollY });
  });
  heroMediaRect = undefined;
  specimenRect = undefined;
  handleScroll();
}

function sectionProgress(key, scrollY = scrollCurrent) {
  const metric = motionMetrics[key];
  if (!metric) return 0;
  return clamp((scrollY + viewportHeight - metric.top) / (metric.height + viewportHeight));
}

function handleScroll() {
  const nextScroll = window.scrollY;
  scrollVelocityTarget = nextScroll - scrollTarget;
  scrollTarget = nextScroll;
  scrollProgress = clamp(nextScroll / maximumScroll);
  document.documentElement.style.setProperty('--page-progress', scrollProgress.toFixed(4));
}

window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('load', measureMotionLayout, { once: true });

function applyDomMotion() {
  if (reducedMotion) return;
  scrollCurrent += (scrollTarget - scrollCurrent) * 0.11;
  scrollVelocity += (scrollVelocityTarget - scrollVelocity) * 0.16;
  scrollVelocityTarget *= 0.84;
  document.documentElement.style.setProperty('--motion-energy', clamp(Math.abs(scrollVelocity) / 90, 0, 1).toFixed(3));
  mediaTilt.x += (mediaTilt.targetX - mediaTilt.x) * 0.09;
  mediaTilt.y += (mediaTilt.targetY - mediaTilt.y) * 0.09;
  specimenTilt.x += (specimenTilt.targetX - specimenTilt.x) * 0.09;
  specimenTilt.y += (specimenTilt.targetY - specimenTilt.y) * 0.09;

  revealMetrics.forEach(({ element, top }) => {
    if (!element.classList.contains('is-in-view') && scrollCurrent + viewportHeight * 0.9 >= top) {
      element.classList.add('is-in-view');
    }
  });

  const heroProgress = clamp(scrollCurrent / Math.max(motionMetrics.hero?.height || 1, 1));
  motionElements.heroCopy.style.transform = `translate3d(0, ${heroProgress * -4.5}rem, 0)`;
  motionElements.heroCopy.style.opacity = String(1 - heroProgress * 0.72);
  motionElements.heroTitle.style.setProperty('--title-one-x', `${heroProgress * -6.5}rem`);
  motionElements.heroTitle.style.setProperty('--title-one-y', `${heroProgress * -0.8}rem`);
  motionElements.heroTitle.style.setProperty('--title-two-x', `${heroProgress * 5.2}rem`);
  motionElements.heroTitle.style.setProperty('--title-two-y', `${heroProgress * 1.1}rem`);
  heroMedia.style.transform = `translate3d(${heroProgress * 1.5}rem, ${heroProgress * 6.5}rem, 0) rotateX(${mediaTilt.x}deg) rotateY(${mediaTilt.y}deg) scale(${1 - heroProgress * 0.08})`;
  heroMedia.style.setProperty('--image-x', `${mediaTilt.y * -0.75}px`);
  heroMedia.style.setProperty('--image-y', `${heroProgress * 2.8 + mediaTilt.x * 0.6}px`);

  const statementProgress = sectionProgress('statement');
  motionElements.statement.style.setProperty('--orbit-x', `${12 - statementProgress * 34}rem`);
  motionElements.statement.style.setProperty('--orbit-y', `${(0.5 - statementProgress) * 4}rem`);
  motionElements.statement.style.setProperty('--statement-number-y', `${(0.5 - statementProgress) * 7}rem`);
  motionElements.statement.style.setProperty('--statement-number-rotate', `${(statementProgress - 0.5) * 8}deg`);
  motionElements.statement.style.setProperty('--statement-copy-y', `${(0.5 - statementProgress) * 3.5}rem`);

  const artifactProgress = sectionProgress('artifactStage');
  const artifactMetric = motionMetrics.artifactStage;
  if (artifactMetric) {
    const viewportCenter = scrollCurrent + viewportHeight * 0.5;
    const sectionCenter = artifactMetric.top + artifactMetric.height * 0.5;
    artifactFocus = 1 - clamp(Math.abs(viewportCenter - sectionCenter) / (artifactMetric.height * 0.62));
  }
  motionElements.artifactStage.style.setProperty('--artifact-progress', artifactProgress.toFixed(4));
  motionElements.artifactStage.style.setProperty('--artifact-copy-y', `${(0.5 - artifactProgress) * 5.5}rem`);
  motionElements.artifactStage.style.setProperty('--artifact-data-y', `${(artifactProgress - 0.5) * 4}rem`);

  const cinemaProgress = sectionProgress('cinema');
  const cinemaMetric = motionMetrics.cinema;
  if (cinemaMetric) {
    const viewportCenter = scrollCurrent + viewportHeight * 0.5;
    const sectionCenter = cinemaMetric.top + cinemaMetric.height * 0.5;
    cinemaFocus = 1 - clamp(Math.abs(viewportCenter - sectionCenter) / (cinemaMetric.height * 0.58));
  }
  motionElements.cinema.style.setProperty('--cinema-progress', cinemaProgress.toFixed(4));
  motionElements.cinema.style.setProperty('--cinema-copy-y', `${(0.5 - cinemaProgress) * 8}rem`);
  motionElements.cinema.style.setProperty('--cinema-image-x', `${(cinemaProgress - 0.5) * 10}rem`);
  motionElements.cinema.style.setProperty('--cinema-image-scale', String(1.14 - Math.abs(0.5 - cinemaProgress) * 0.16));

  const specimenProgress = sectionProgress('specimen');
  motionElements.specimen.style.setProperty('--specimen-y', `${(0.5 - specimenProgress) * 7}rem`);
  motionElements.specimen.style.setProperty('--specimen-rotate', `${(0.5 - specimenProgress) * 2 + specimenTilt.y * 0.18}deg`);
  motionElements.specimen.style.setProperty('--specimen-copy-y', `${(0.5 - specimenProgress) * -4}rem`);
  motionElements.specimen.style.setProperty('--detail-y', `${(specimenProgress - 0.5) * -2.5 + specimenTilt.x * 0.35}rem`);
  motionElements.specimen.style.setProperty('--detail-scale', String(1.1 - Math.abs(0.5 - specimenProgress) * 0.05));

  const archiveProgress = sectionProgress('archive');
  motionElements.archive.style.setProperty('--archive-progress', archiveProgress.toFixed(4));
  motionElements.archive.style.setProperty('--archive-title-x', `${(0.5 - archiveProgress) * 6}rem`);
  motionElements.archive.style.setProperty('--archive-line-x', `${12 - archiveProgress * 30}rem`);
  motionElements.archive.style.setProperty('--archive-frame-y', `${(0.5 - archiveProgress) * 5}rem`);

  const handoffProgress = sectionProgress('handoff');
  motionElements.handoff.style.setProperty('--handoff-x', `${(0.5 - handoffProgress) * 7}rem`);
}

const mount = byId('webgl');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 40);
camera.position.set(0, 0, 7.2);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.5 : 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
mount.appendChild(renderer.domElement);

const environmentGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = environmentGenerator.fromScene(new RoomEnvironment(), 0.035).texture;
environmentGenerator.dispose();

scene.add(new THREE.HemisphereLight(0xffffff, 0x18131f, 1.65));
const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
keyLight.position.set(4.5, 5.5, 6);
scene.add(keyLight);
const edgeLight = new THREE.PointLight(worlds[0].shader.a, 18, 16, 2);
edgeLight.position.set(-4, -1.5, 3.5);
scene.add(edgeLight);

const worldGroup = new THREE.Group();
scene.add(worldGroup);

const shaderState = worlds[0].shader;
const uniforms = {
  uTime: { value: 0 },
  uPointer: { value: new THREE.Vector2() },
  uColorA: { value: new THREE.Color(shaderState.a) },
  uColorB: { value: new THREE.Color(shaderState.b) },
  uDistortion: { value: shaderState.distortion },
  uFrequency: { value: shaderState.frequency },
  uTwist: { value: shaderState.twist },
  uFlatten: { value: shaderState.flatten },
  uSpeed: { value: shaderState.speed }
};

const vertexShader = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uDistortion;
  uniform float uFrequency;
  uniform float uTwist;
  uniform float uFlatten;
  uniform float uSpeed;
  varying vec3 vNormalW;
  varying vec3 vView;
  varying vec2 vUv;

  mat2 rotate2d(float angle) {
    return mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  }

  void main() {
    vec3 p = position;
    float time = uTime * uSpeed;
    float waveA = sin(p.y * uFrequency + time * 1.7);
    float waveB = sin((p.x + p.z) * uFrequency * 0.73 - time * 1.15);
    float pointerPush = exp(-distance(p.xy, uPointer * 1.25) * 2.2) * uDistortion * 0.7;
    p += normal * ((waveA * 0.66 + waveB * 0.34) * uDistortion + pointerPush);
    p.xz = rotate2d(p.y * uTwist + time * 0.06) * p.xz;
    p.y *= uFlatten;
    vec4 world = modelMatrix * vec4(p, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vView = cameraPosition - world.xyz;
    vUv = uv;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uFrequency;
  varying vec3 vNormalW;
  varying vec3 vView;
  varying vec2 vUv;

  void main() {
    float fresnel = pow(1.0 - max(dot(normalize(vNormalW), normalize(vView)), 0.0), 2.25);
    float bands = sin(vUv.y * uFrequency * 2.1 + vUv.x * 5.0 - uTime * 0.35) * 0.5 + 0.5;
    vec3 color = mix(uColorA, uColorB, bands * 0.55 + fresnel * 0.38);
    float alpha = 0.08 + fresnel * 0.74 + bands * 0.08;
    gl_FragColor = vec4(color, alpha);
  }
`;

const orbMaterial = new THREE.ShaderMaterial({
  uniforms,
  vertexShader,
  fragmentShader,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide
});

const orb = new THREE.Mesh(new THREE.SphereGeometry(1.45, 128, 96), orbMaterial);
worldGroup.add(orb);

const ringMaterial = new THREE.MeshBasicMaterial({ color: shaderState.particle, transparent: true, opacity: 0.18, wireframe: true, depthWrite: false });
const worldRings = [];
for (let i = 0; i < 3; i += 1) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05 + i * 0.32, 0.006 + i * 0.002, 6, 220), ringMaterial);
  ring.rotation.set(0.8 + i * 0.37, i * 0.7, i * 0.24);
  ring.userData.speed = 0.08 + i * 0.025;
  worldRings.push(ring);
  worldGroup.add(ring);
}

const sculptureRoot = new THREE.Group();
const sculptures = createSculptures(worlds);
sculptures.forEach((sculpture) => {
  setSculptureStrength(sculpture, sculpture.userData.strength);
  sculptureRoot.add(sculpture);
});
worldGroup.add(sculptureRoot);

const particleCount = window.innerWidth < 700 ? 850 : 1800;
const particlePositions = new Float32Array(particleCount * 3);
const particleSizes = new Float32Array(particleCount);
for (let i = 0; i < particleCount; i += 1) {
  const i3 = i * 3;
  particlePositions[i3] = (Math.random() - 0.5) * 15;
  particlePositions[i3 + 1] = (Math.random() - 0.5) * 10;
  particlePositions[i3 + 2] = (Math.random() - 0.5) * 8;
  particleSizes[i] = 0.5 + Math.random() * 1.8;
}

const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(particleSizes, 1));

const particleUniforms = {
  uTime: { value: 0 },
  uColor: { value: new THREE.Color(shaderState.particle) },
  uSpeed: { value: shaderState.speed }
};

const particleMaterial = new THREE.ShaderMaterial({
  uniforms: particleUniforms,
  vertexShader: `
    uniform float uTime;
    uniform float uSpeed;
    attribute float aSize;
    varying float vAlpha;
    void main() {
      vec3 p = position;
      float t = uTime * (0.08 + uSpeed * 0.06);
      p.x += sin(p.y * 0.7 + t) * 0.18;
      p.y += cos(p.x * 0.5 - t * 0.8) * 0.14;
      vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
      gl_PointSize = aSize * (55.0 / -mvPosition.z);
      vAlpha = smoothstep(12.0, 2.0, length(p.xy));
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying float vAlpha;
    void main() {
      float d = distance(gl_PointCoord, vec2(0.5));
      float alpha = smoothstep(0.5, 0.05, d) * vAlpha * 0.52;
      gl_FragColor = vec4(uColor, alpha);
    }
  `,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

const target = {
  colorA: new THREE.Color(shaderState.a),
  colorB: new THREE.Color(shaderState.b),
  particle: new THREE.Color(shaderState.particle),
  distortion: shaderState.distortion,
  frequency: shaderState.frequency,
  twist: shaderState.twist,
  flatten: shaderState.flatten,
  speed: shaderState.speed
};

function syncShaderTarget() {
  const shader = worlds[activeIndex].shader;
  target.colorA.setHex(shader.a);
  target.colorB.setHex(shader.b);
  target.particle.setHex(shader.particle);
  target.distortion = shader.distortion;
  target.frequency = shader.frequency;
  target.twist = shader.twist;
  target.flatten = shader.flatten;
  target.speed = shader.speed;
  sculptures.forEach((sculpture, index) => {
    sculpture.userData.targetStrength = index === activeIndex ? 1 : 0;
    if (index === activeIndex) sculpture.visible = true;
  });
}

const originalSelectWorld = selectWorld;
selectWorld = function selectWorldAndShader(index, options) {
  const previous = activeIndex;
  originalSelectWorld(index, options);
  if (previous !== activeIndex) syncShaderTarget();
};

const animationStart = performance.now();
let lastCinemaRender = -Infinity;
let lastWebglRender = -Infinity;
function animate() {
  const now = performance.now();
  const elapsed = (now - animationStart) / 1000;
  pointer.x += (pointer.targetX - pointer.x) * 0.045;
  pointer.y += (pointer.targetY - pointer.y) * 0.045;
  if (!orbitControl.dragging) {
    orbitControl.x += orbitControl.velocityX;
    orbitControl.y += orbitControl.velocityY;
    orbitControl.velocityX *= 0.94;
    orbitControl.velocityY *= 0.94;
  }
  applyDomMotion();
  animateCursorTrail();
  uniforms.uPointer.value.set(pointer.x, pointer.y);
  uniforms.uTime.value = reducedMotion ? 0 : elapsed;
  particleUniforms.uTime.value = reducedMotion ? 0 : elapsed;

  const ease = 0.035;
  uniforms.uColorA.value.lerp(target.colorA, ease);
  uniforms.uColorB.value.lerp(target.colorB, ease);
  particleUniforms.uColor.value.lerp(target.particle, ease);
  ringMaterial.color.lerp(target.particle, ease);
  edgeLight.color.lerp(target.colorA, ease);
  const velocityBoost = reducedMotion ? 0 : clamp(Math.abs(scrollVelocity) / 180, 0, 0.2);
  const cinemaDue = reducedMotion ? lastCinemaRender < 0 : elapsed - lastCinemaRender >= 1 / 36;
  if ((cinemaFocus > 0.01 || reducedMotion) && cinemaDue) {
    cinemaEngine.render(reducedMotion ? 0 : elapsed, pointer, velocityBoost);
    lastCinemaRender = elapsed;
  }
  const distortionTarget = target.distortion + velocityBoost;
  uniforms.uDistortion.value += (distortionTarget - uniforms.uDistortion.value) * ease;
  uniforms.uFrequency.value += (target.frequency - uniforms.uFrequency.value) * ease;
  uniforms.uTwist.value += (target.twist - uniforms.uTwist.value) * ease;
  uniforms.uFlatten.value += (target.flatten - uniforms.uFlatten.value) * ease;
  uniforms.uSpeed.value += (target.speed + velocityBoost * 3.5 - uniforms.uSpeed.value) * ease;
  particleUniforms.uSpeed.value = uniforms.uSpeed.value;

  const mobile = window.innerWidth < 860;
  const restingX = mobile ? 0.9 : 2.15;
  const focusX = restingX * (1 - artifactFocus);
  const restingY = 0.3 - scrollProgress * 2.2;
  worldGroup.position.x += (focusX + pointer.x * (0.28 - artifactFocus * 0.12) - worldGroup.position.x) * 0.035;
  worldGroup.position.y += ((restingY * (1 - artifactFocus) + pointer.y * 0.18) - worldGroup.position.y) * 0.035;
  worldGroup.position.z += ((Math.sin(scrollProgress * Math.PI * 3) * 0.38 + artifactFocus * 0.34) - worldGroup.position.z) * 0.035;
  worldGroup.rotation.y = elapsed * 0.08 + pointer.x * 0.16;
  worldGroup.rotation.x = pointer.y * 0.12 + scrollProgress * 0.58;
  const scrollPulse = reducedMotion ? 0 : Math.sin(scrollProgress * Math.PI * 4) * 0.055;
  orb.scale.setScalar(1 + Math.sin(elapsed * 0.45) * (reducedMotion ? 0 : 0.025) + scrollPulse + velocityBoost * 0.3);

  const worldScale = 1 + artifactFocus * (mobile ? 0.2 : 0.42);
  worldGroup.scale.x += (worldScale - worldGroup.scale.x) * 0.04;
  worldGroup.scale.y += (worldScale - worldGroup.scale.y) * 0.04;
  worldGroup.scale.z += (worldScale - worldGroup.scale.z) * 0.04;

  sculptures.forEach((sculpture) => {
    sculpture.userData.strength += (sculpture.userData.targetStrength - sculpture.userData.strength) * 0.065;
    const strength = sculpture.userData.strength;
    sculpture.visible = strength > 0.003;
    if (!sculpture.visible) return;
    setSculptureStrength(sculpture, strength);
    const revealScale = 0.68 + strength * 0.32;
    sculpture.scale.setScalar(revealScale);
    sculpture.rotation.x = orbitControl.x + pointer.y * 0.08 + Math.sin(elapsed * 0.21) * 0.05;
    sculpture.rotation.y = orbitControl.y + elapsed * sculpture.userData.spin + pointer.x * 0.12;
    sculpture.rotation.z = Math.sin(elapsed * 0.17 + activeIndex) * 0.04;
    sculpture.userData.update?.(reducedMotion ? 0 : elapsed, pointer, velocityBoost);
  });

  worldRings.forEach((ring, i) => {
    ring.rotation.z += reducedMotion ? 0 : ring.userData.speed * (0.0025 + velocityBoost * 0.016);
    ring.rotation.x += reducedMotion ? 0 : (i + 1) * 0.00013;
  });

  particles.rotation.y = elapsed * 0.006;
  camera.position.y += ((-scrollProgress * 0.85) - camera.position.y) * 0.025;
  camera.position.z += ((7.2 - Math.sin(scrollProgress * Math.PI) * 0.42) - camera.position.z) * 0.025;
  camera.lookAt(0, camera.position.y * 0.3, 0);
  const webglDue = reducedMotion ? lastWebglRender < 0 : elapsed - lastWebglRender >= 1 / 72;
  if (webglDue) {
    renderer.render(scene, camera);
    lastWebglRender = elapsed;
  }
}

function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.5 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  cinemaEngine.resize();
  measureMotionLayout();
}

window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => {
  renderer.setAnimationLoop(document.hidden ? null : animate);
});

setWorldContent(0);
renderer.setAnimationLoop(animate);
window.addEventListener('load', () => {
  window.setTimeout(() => document.body.classList.add('loaded'), 80);
});
