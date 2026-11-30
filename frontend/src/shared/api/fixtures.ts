import type { components } from "./schema";

// APIレスポンスと同じ形式の固定データ。利用側で既存のschemaをparseする。
// 日時・価格・アレルゲンはデモ用の値で、実店舗の販売情報ではない。
const createdAt = "2026-10-24T10:00:00+09:00";

export const demoAccount: components["schemas"]["MeResponse"] = {
  id: "00000000-0000-4000-8000-000000000001",
  email: "admin@example.com",
  displayName: "デモ管理者",
  pictureUrl: "/avatar-fallback.svg",
  role: "admin",
};

export const demoAllergens: components["schemas"]["Allergen"][] = [
  { id: "00000000-0000-4000-8000-000000000101", name: "卵" },
  { id: "00000000-0000-4000-8000-000000000102", name: "乳" },
  { id: "00000000-0000-4000-8000-000000000103", name: "小麦" },
];

type DemoStoreInput = Pick<
  components["schemas"]["Store"],
  "id" | "name" | "room" | "description" | "imageUrl" | "orderEnabled"
> &
  Partial<
    Pick<
      components["schemas"]["Store"],
      "reviewStatus" | "allergens" | "congestionLevel"
    >
  >;

function createDemoStore({
  reviewStatus = "approved",
  allergens = [],
  congestionLevel = 1,
  ...store
}: DemoStoreInput): components["schemas"]["Store"] {
  return {
    ...store,
    reviewStatus,
    allergens,
    congestionLevel,
    closedAt: null,
  };
}

const pancakeStore = createDemoStore({
  id: "1a172e44-dc24-481c-b787-f24343dd5ce3",
  name: "お金がなければパンケーキを食べればいいじゃない",
  room: "508教室",
  description:
    "当店では、パンケーキを提供いたします。\nトッピングは複数用意しており、お好みに合わせてカスタマイズが可能です。\nコーヒー・紅茶のセット販売も行っておりますので、休憩の際にぜひお立ち寄りください。\n皆様のご来店をお待ちしております。",
  imageUrl: "/mock/pancake-stand/store.jpg",
  allergens: demoAllergens,
  congestionLevel: 1,
  orderEnabled: true,
});

const takoyakiStore = createDemoStore({
  id: "8d8f2fd1-f4d8-48f0-b8ec-395b51455fcb",
  name: "たこ焼きングダム",
  room: "507教室",
  description:
    "味の保証はできない。\n理由はキングダムだから。\nなんかふつうにキングダムにででてきたらしい。\nほんとかどうか確かめたいのなら、\nその口で試してみて。",
  imageUrl: "/mock/takoyaki-kingdom/store.jpg",
  allergens: demoAllergens,
  congestionLevel: 2,
  orderEnabled: true,
});

const wienerStore = createDemoStore({
  id: "9220baeb-e78f-4dee-9a97-3132f80e9946",
  name: 'ウィンナア"ァ"ァ"ー!!!!!!',
  room: "502教室",
  description:
    "マーモットの楽園へようこそ！野生感を味わえるフォトスポットや、特製の「モットドック」「ウインナァァーーー！」をご用意しています。みんなでマーモットになりきり、美味しく楽しい楽園をお楽しみください！",
  imageUrl: "/mock/wiener-stand/store.jpg",
  allergens: demoAllergens.filter((allergen) => allergen.name === "小麦"),
  congestionLevel: 3,
  orderEnabled: false,
});

const shootingStore = createDemoStore({
  id: "cd8c6e4e-996a-4265-9396-031246166631",
  name: "射的チャレンジ",
  room: "505教室",
  description:
    "射的を楽しめるお店です！景品を狙って、ぜひ挑戦してみてください！皆さんのご参加をお待ちしています！",
  imageUrl: "/mock/shooting-gallery/store.jpg",
  orderEnabled: false,
});

const cafeStore = createDemoStore({
  id: "87a106df-c694-4904-bbff-a34d191523d1",
  name: "AIカフェ",
  room: "506教室",
  description:
    "AIを利用した遊び心満載の飲み物屋。AIカフェです！\n私たちは単純に飲み物を提供するだけでは無く注文する際にAIを使った面白い方法で何を頼むか選ぶ事が出来るユニークな体験を同時に提供します！\n是非お越しください！",
  imageUrl: "/mock/ai-cafe/store.jpg",
  orderEnabled: false,
});

const aiClubStore = createDemoStore({
  id: "72608c32-7e9b-401f-b06a-81422b8b76f6",
  name: "AIクラブ（AI×GXゼミ）",
  room: "1F",
  description:
    "クラブ、ゼミ内で行っている研究や参加したコンテストについての展示。簡単な体験を開催します。",
  imageUrl: "/mock/ai-club/store.jpg",
  orderEnabled: false,
});

const dcCafeStore = createDemoStore({
  id: "a98590b9-f0ee-4bc9-80b9-19410945b251",
  name: "DCカフェin1T3",
  room: "504教室",
  description:
    "ダーツで腕試しをして、ドリンクとお菓子でひと休み。友人やご家族との休憩にもぴったりです。",
  imageUrl: "/mock/dc-cafe/store.jpg",
  congestionLevel: 2,
  orderEnabled: false,
});

const donutStore = createDemoStore({
  id: "03d04459-df48-449b-a001-8d5a2d035bb6",
  name: "DonutStand",
  room: "506教室",
  description:
    "どうぶつドーナツ、ねこどらやき、ISCの名入りドーナツ、ボールペンを販売しています。学園祭のお土産にもおすすめです。",
  imageUrl: "/mock/donut-stand/store.jpg",
  allergens: demoAllergens,
  congestionLevel: 2,
  orderEnabled: true,
});

const ipFactoryStore = createDemoStore({
  id: "1cd6ab62-a6dc-44c3-9aed-cec39fa34013",
  name: "IPFactoryCTF",
  room: "605教室",
  description:
    "PCで隠されたフラグを探すセキュリティ謎解きです。初心者向けからWeb問題まで用意しています。",
  imageUrl: "/mock/ipfactory-ctf/store.jpg",
  orderEnabled: false,
});

const fujiokaCafeStore = createDemoStore({
  id: "d7282036-c010-4aea-9743-b614dc369246",
  name: "藤岡喫茶店",
  room: "603教室",
  description: "タピオカとチュロスを販売します。セットで買えばすごくお得です。",
  imageUrl: "/mock/fujioka-cafe/store.jpg",
  allergens: demoAllergens,
  congestionLevel: 3,
  orderEnabled: true,
});

const paoDeFloraStore = createDemoStore({
  id: "831631e5-8917-415e-953d-d84b075c692d",
  name: "Pão de Flóra",
  room: "607教室",
  description:
    "横浜市主催EXPO部と2T3クラスがコラボした、ふわふわのベビーカステラを楽しめる植物カフェです。",
  imageUrl: "/mock/pao-de-flora/store.jpg",
  allergens: demoAllergens.filter(
    (allergen) => allergen.name === "卵" || allergen.name === "小麦",
  ),
  orderEnabled: true,
});

const toriOuzokuStore = createDemoStore({
  id: "fcd4d585-4a3c-4f7f-87ac-9768489db671",
  name: "鳥王族",
  room: "602教室",
  description: "居酒屋風の焼き鳥屋です。飲み物も販売しています。",
  imageUrl: "/mock/tori-ouzoku/store.jpg",
  allergens: demoAllergens.filter((allergen) => allergen.name === "小麦"),
  orderEnabled: false,
});

const josCoffeeStore = createDemoStore({
  id: "193dd11e-ae7f-478d-8ffc-9fef6f9a4f2e",
  name: "JO’SCOFFE",
  room: "606教室",
  description:
    "良縁の神社「秋桜神社」の開運祈祷とともに、コーヒーと出来たてのラスクを楽しめます。",
  imageUrl: "/mock/jos-coffee/store.jpg",
  allergens: demoAllergens,
  orderEnabled: true,
});

const amechanNoodleStore = createDemoStore({
  id: "90436d3b-3236-4b6a-92d6-84ae414f5552",
  name: "あめちゃん製麵",
  room: "601教室",
  description: "香ばしい焼きそばと、ふわふわで甘いわたあめを楽しめるお店です。",
  imageUrl: "/mock/amechan-noodle/store.jpg",
  orderEnabled: true,
});

const iscExpoStore = createDemoStore({
  id: "cb8cf15f-4ed6-462d-9105-377050c233ce",
  name: "ISC EXPO部/横浜市",
  room: "1F",
  description:
    "2027年3月19日開催予定のGREEN×EXPOに向けた、専門学校・大学のEXPO部による展示です。",
  imageUrl: "/mock/isc-expo-yokohama/store.jpg",
  orderEnabled: false,
});

const gameCenterStore = createDemoStore({
  id: "2583a124-fbc8-4674-bebe-86069b7eb985",
  name: "なんちゃってゲームセンターいわフェス店",
  room: "1F",
  description:
    "ゲーム開発サークルが制作したゲームを無料で遊べます。ランキングにも挑戦できます。",
  imageUrl: "/mock/iwa-fes-game-center/store.jpg",
  congestionLevel: 3,
  orderEnabled: false,
});

const tapiocaStore = createDemoStore({
  id: "58a29ad5-12f5-460f-b49a-fd7f16d282c6",
  name: "なすと一緒にタピろ♡",
  room: "503教室",
  description:
    "5階の503教室で、いろいろな種類のタピオカドリンクを販売しています。",
  imageUrl: "/mock/nasu-tapioca/store.jpg",
  allergens: demoAllergens.filter((allergen) => allergen.name === "乳"),
  congestionLevel: 2,
  orderEnabled: true,
});

const potatoStore = createDemoStore({
  id: "8f43f122-7465-4fc8-8d60-6351c3fab0db",
  name: "ポテト中毒",
  room: "509教室",
  description:
    "揚げたてのフライドポテトとドリンクを販売しています。数量限定のナチュラルカットポテトもあります。",
  imageUrl: "/mock/potato-chudoku/store.jpg",
  congestionLevel: 3,
  orderEnabled: true,
});

const tamasenStore = createDemoStore({
  id: "ee3fc320-8f64-48c7-8366-2f8d0eb000f4",
  name: "玉せん　米屋",
  room: "501教室",
  description:
    "たこせんべいにソースとマヨネーズを塗り、熱々の卵を挟んだ名古屋の屋台名物、玉せんを販売します。",
  imageUrl: "/mock/tamasen-komeya/store.jpg",
  allergens: demoAllergens,
  orderEnabled: true,
});

const treatpiaStore = createDemoStore({
  id: "1f069e42-e9eb-4bb1-a94b-24ae1971d5cb",
  name: "TREATPIA",
  room: "506教室",
  description:
    "世界各国のお菓子を販売します。珍しいスナックとクイズ企画を楽しめます。",
  imageUrl: "/mock/treatpia/store.jpg",
  congestionLevel: 2,
  orderEnabled: false,
});

const vrStore = createDemoStore({
  id: "b625272c-0ac0-49bd-8b63-dce4b881d497",
  name: "VR体験会",
  room: "iCrossArena",
  description:
    "サークルが制作したワールドや希望に沿ったワールドを、VRで体験できます。",
  imageUrl: "/mock/vr-experience/store.jpg",
  orderEnabled: false,
});

const yokohamaFontStore = createDemoStore({
  id: "25617a16-8001-4e0b-8443-58b25ffdb57e",
  name: "ヨコハマフォントポップアップストア",
  room: "1F",
  description:
    "障がいのある方が描いた絵をデジタルデータ化し、学生と一緒にデザインした商品を販売します。",
  imageUrl: "/mock/yokohama-font/store.jpg",
  orderEnabled: false,
});

export const demoStores: components["schemas"]["Store"][] = [
  pancakeStore,
  takoyakiStore,
  wienerStore,
  shootingStore,
  cafeStore,
  aiClubStore,
  dcCafeStore,
  donutStore,
  ipFactoryStore,
  fujiokaCafeStore,
  paoDeFloraStore,
  toriOuzokuStore,
  josCoffeeStore,
  amechanNoodleStore,
  iscExpoStore,
  gameCenterStore,
  tapiocaStore,
  potatoStore,
  tamasenStore,
  treatpiaStore,
  vrStore,
  yokohamaFontStore,
];

// fetchActiveRooms()と同じく教室名の配列。
export const demoRooms = [...new Set(demoStores.map((store) => store.room))];

export const demoStoreRanking: components["schemas"]["StoreRankingItem"][] = [
  { ...pancakeStore, place: 1 },
  { ...takoyakiStore, place: 2 },
  { ...wienerStore, place: 3 },
];

export const demoStoreApplications = [
  {
    ...createDemoStore({
      id: "00000000-0000-4000-8000-000000000104",
      name: "デモ出店申請",
      room: "508教室",
      description: "管理者画面で審査フローを確認するためのデモ用店舗です。",
      imageUrl: "/mock/ai-cafe/store.jpg",
      orderEnabled: true,
      reviewStatus: "pending",
    }),
    submittedAt: createdAt,
  },
] satisfies components["schemas"]["StoreApplication"][];

export const demoStoreMembers: components["schemas"]["StoreMember"][] = [
  ...demoStores.map((store) => ({
    storeId: store.id,
    accountId: demoAccount.id,
    role: "manager" as const,
    joinedAt: createdAt,
    displayName: demoAccount.displayName,
    pictureUrl: demoAccount.pictureUrl,
  })),
  {
    storeId: pancakeStore.id,
    accountId: "00000000-0000-4000-8000-000000000002",
    role: "staff",
    joinedAt: createdAt,
    displayName: "デモスタッフ",
    pictureUrl: null,
  },
];

type DemoMenuInput = Pick<
  components["schemas"]["Menu"],
  "id" | "storeId" | "name" | "description" | "unitPrice" | "imageUrl"
> &
  Partial<Pick<components["schemas"]["Menu"], "soldOut">>;

function createDemoMenu({
  soldOut = false,
  ...menu
}: DemoMenuInput): components["schemas"]["Menu"] {
  return { ...menu, soldOut, createdAt, updatedAt: createdAt };
}

const pancakes = createDemoMenu({
  id: "00000000-0000-4000-8000-000000000201",
  storeId: pancakeStore.id,
  name: "パンケーキ",
  description: "お好みのトッピングを選べるパンケーキです。",
  unitPrice: 300,
  imageUrl: "/mock/pancake-stand/menus/pancakes.jpg",
});

const takoyaki = createDemoMenu({
  id: "00000000-0000-4000-8000-000000000203",
  storeId: takoyakiStore.id,
  name: "たこ焼き",
  description: "ソース味のたこ焼きです。",
  unitPrice: 400,
  imageUrl: "/mock/takoyaki-kingdom/menus/takoyaki.jpg",
});

const frankfurter = createDemoMenu({
  id: "00000000-0000-4000-8000-000000000205",
  storeId: wienerStore.id,
  name: "ウインナァァーーー！",
  description: "焼きたてのフランクフルトです。",
  unitPrice: 200,
  imageUrl: "/mock/wiener-stand/menus/frankfurter.jpg",
});

export const demoMenus: components["schemas"]["Menu"][] = [
  pancakes,
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000202",
    storeId: pancakeStore.id,
    name: "コーヒー",
    description: "パンケーキと一緒に楽しめるコーヒーです。",
    unitPrice: 150,
    imageUrl: "/mock/pancake-stand/menus/coffee.jpg",
  }),
  takoyaki,
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000204",
    storeId: takoyakiStore.id,
    name: "ねぎ塩たこ焼き",
    description: "ねぎと塩だれを合わせたたこ焼きです。",
    unitPrice: 450,
    imageUrl: "/mock/takoyaki-kingdom/menus/green-onion-salt-takoyaki.jpg",
    soldOut: true,
  }),
  frankfurter,
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000206",
    storeId: wienerStore.id,
    name: "モットドック",
    description: "ウインナーをパンにはさんだホットドックです。",
    unitPrice: 350,
    imageUrl: "/mock/wiener-stand/menus/motto-dog.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000207",
    storeId: shootingStore.id,
    name: "射的チャレンジ",
    description: "景品を狙って遊べる射的体験です。",
    unitPrice: 300,
    imageUrl: "/mock/shooting-gallery/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000208",
    storeId: cafeStore.id,
    name: "コーラ",
    description: "冷たいコーラです。",
    unitPrice: 150,
    imageUrl: "/mock/ai-cafe/menus/cola.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000209",
    storeId: cafeStore.id,
    name: "ウーロン茶",
    description: "冷たいウーロン茶です。",
    unitPrice: 150,
    imageUrl: "/mock/ai-cafe/menus/oolong-tea.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000210",
    storeId: aiClubStore.id,
    name: "AI体験",
    description: "AIクラブの研究成果を体験できます。",
    unitPrice: 0,
    imageUrl: "/mock/ai-club/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000211",
    storeId: dcCafeStore.id,
    name: "ダーツ体験",
    description: "気軽に楽しめるダーツ体験です。",
    unitPrice: 0,
    imageUrl: "/mock/dc-cafe/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000212",
    storeId: donutStore.id,
    name: "ISCドーナツ",
    description: "ISCの名入りドーナツです。",
    unitPrice: 300,
    imageUrl: "/mock/donut-stand/menus/isc-donut.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000213",
    storeId: donutStore.id,
    name: "ねこどらやき",
    description: "ねこをモチーフにしたどらやきです。",
    unitPrice: 300,
    imageUrl: "/mock/donut-stand/menus/cat-dorayaki.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000214",
    storeId: ipFactoryStore.id,
    name: "CTF体験",
    description: "初心者向けのセキュリティ謎解き体験です。",
    unitPrice: 0,
    imageUrl: "/mock/ipfactory-ctf/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000215",
    storeId: ipFactoryStore.id,
    name: "カントリーマアム",
    description: "CTFの参加賞として選べるお菓子です。",
    unitPrice: 0,
    imageUrl: "/mock/ipfactory-ctf/menus/country-maam.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000229",
    storeId: fujiokaCafeStore.id,
    name: "チュロス（4本）",
    description: "揚げたてで熱々のチュロスです。",
    unitPrice: 150,
    imageUrl: "/mock/fujioka-cafe/menus/churros-4.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000230",
    storeId: fujiokaCafeStore.id,
    name: "タピオカミルクティー",
    description: "タピオカ入りのミルクティーです。",
    unitPrice: 250,
    imageUrl: "/mock/fujioka-cafe/menus/tapioca-milk-tea.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000231",
    storeId: paoDeFloraStore.id,
    name: "プレーン（3個入り）",
    description: "ふんわりとした食感のプレーンベビーカステラです。",
    unitPrice: 200,
    imageUrl: "/mock/pao-de-flora/menus/plain-3.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000232",
    storeId: paoDeFloraStore.id,
    name: "きなこ×黒蜜（3個入り）",
    description: "きなこと黒蜜を合わせた和風ベビーカステラです。",
    unitPrice: 250,
    imageUrl: "/mock/pao-de-flora/menus/kinako-kuromitsu-3.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000233",
    storeId: toriOuzokuStore.id,
    name: "もも3本 しお味",
    description: "鶏ももの焼き鳥を塩味で楽しめる3本セットです。",
    unitPrice: 300,
    imageUrl: "/mock/tori-ouzoku/menus/chicken-salt-3.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000234",
    storeId: toriOuzokuStore.id,
    name: "もも3本 たれ味",
    description: "鶏ももの焼き鳥をたれ味で楽しめる3本セットです。",
    unitPrice: 300,
    imageUrl: "/mock/tori-ouzoku/menus/chicken-sauce-3.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000235",
    storeId: josCoffeeStore.id,
    name: "ドリップコーヒー",
    description: "香りを楽しめるドリップコーヒーです。",
    unitPrice: 200,
    imageUrl: "/mock/jos-coffee/menus/drip-coffee.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000236",
    storeId: josCoffeeStore.id,
    name: "コーヒー＋ラスクセット",
    description: "ドリップコーヒーと出来たてラスクのセットです。",
    unitPrice: 400,
    imageUrl: "/mock/jos-coffee/menus/coffee-rusk-set.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000237",
    storeId: amechanNoodleStore.id,
    name: "わたあめ",
    description: "ふわふわで甘い、定番のわたあめです。",
    unitPrice: 200,
    imageUrl: "/mock/amechan-noodle/menus/cotton-candy.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000238",
    storeId: amechanNoodleStore.id,
    name: "焼きそば",
    description: "青のりが香るソース焼きそばです。",
    unitPrice: 400,
    imageUrl: "/mock/amechan-noodle/menus/yakisoba.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000216",
    storeId: iscExpoStore.id,
    name: "EXPO展示見学",
    description: "GREEN×EXPOに向けた活動展示を見学できます。",
    unitPrice: 0,
    imageUrl: "/mock/isc-expo-yokohama/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000217",
    storeId: gameCenterStore.id,
    name: "ゲーム体験",
    description: "サークルが制作したゲームを遊べます。",
    unitPrice: 0,
    imageUrl: "/mock/iwa-fes-game-center/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000218",
    storeId: tapiocaStore.id,
    name: "ミルクティー",
    description: "定番のミルクティータピオカです。",
    unitPrice: 400,
    imageUrl: "/mock/nasu-tapioca/menus/milk-tea.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000219",
    storeId: tapiocaStore.id,
    name: "いちごミルク",
    description: "いちごミルクのタピオカドリンクです。",
    unitPrice: 450,
    imageUrl: "/mock/nasu-tapioca/menus/strawberry-milk.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000220",
    storeId: potatoStore.id,
    name: "のり塩ポテト",
    description: "のり塩味の揚げたてフライドポテトです。",
    unitPrice: 300,
    imageUrl: "/mock/potato-chudoku/menus/seaweed-salt-fries.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000221",
    storeId: potatoStore.id,
    name: "BBQポテトセット",
    description: "BBQ味のポテトとドリンクのセットです。",
    unitPrice: 500,
    imageUrl: "/mock/potato-chudoku/menus/bbq-fries-set.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000222",
    storeId: potatoStore.id,
    name: "コーラ",
    description: "ポテトと一緒に楽しめるコーラです。",
    unitPrice: 150,
    imageUrl: "/mock/potato-chudoku/menus/cola.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000223",
    storeId: tamasenStore.id,
    name: "玉せん",
    description: "たこせんべいに卵を挟んだ名古屋の屋台グルメです。",
    unitPrice: 300,
    imageUrl: "/mock/tamasen-komeya/menus/tamasen.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000224",
    storeId: treatpiaStore.id,
    name: "お菓子くじ",
    description: "世界のお菓子が当たるくじです。",
    unitPrice: 200,
    imageUrl: "/mock/treatpia/menus/snack-lottery.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000225",
    storeId: treatpiaStore.id,
    name: "バラエティパック",
    description: "世界各国のお菓子を詰め合わせたセットです。",
    unitPrice: 500,
    imageUrl: "/mock/treatpia/menus/variety-pack.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000226",
    storeId: vrStore.id,
    name: "VR体験",
    description: "サークルが制作したVRワールドを体験できます。",
    unitPrice: 0,
    imageUrl: "/mock/vr-experience/store.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000227",
    storeId: yokohamaFontStore.id,
    name: "Tシャツ",
    description: "ヨコハマフォントのアートを使ったTシャツです。",
    unitPrice: 2000,
    imageUrl: "/mock/yokohama-font/menus/t-shirt.jpg",
  }),
  createDemoMenu({
    id: "00000000-0000-4000-8000-000000000228",
    storeId: yokohamaFontStore.id,
    name: "ミニタオル",
    description: "ヨコハマフォントのアートを使ったミニタオルです。",
    unitPrice: 500,
    imageUrl: "/mock/yokohama-font/menus/mini-towel.jpg",
  }),
];

const honey: components["schemas"]["Topping"] = {
  id: "00000000-0000-4000-8000-000000000301",
  storeId: pancakeStore.id,
  name: "はちみつ",
  unitPrice: 50,
  soldOut: false,
  createdAt,
  updatedAt: createdAt,
};

const chocolate: components["schemas"]["Topping"] = {
  id: "00000000-0000-4000-8000-000000000302",
  storeId: pancakeStore.id,
  name: "チョコホイップ",
  unitPrice: 100,
  soldOut: false,
  createdAt,
  updatedAt: createdAt,
};

export const demoToppings: components["schemas"]["Topping"][] = [
  honey,
  chocolate,
];

export const demoMenuToppings: Record<
  string,
  components["schemas"]["Topping"][]
> = {
  [pancakes.id]: [honey, chocolate],
};

const pancakeCartItem: components["schemas"]["CartItem"] = {
  id: "00000000-0000-4000-8000-000000000401",
  menuId: pancakes.id,
  name: pancakes.name,
  imageUrl: pancakes.imageUrl,
  available: true,
  quantity: 2,
  unitPrice: pancakes.unitPrice,
  toppings: [
    {
      id: "00000000-0000-4000-8000-000000000402",
      cartItemId: "00000000-0000-4000-8000-000000000401",
      toppingId: honey.id,
      name: honey.name,
      unitPrice: honey.unitPrice,
      available: true,
    },
  ],
};

export const demoCarts: components["schemas"]["Cart"][] = demoStores.map(
  (store) => ({
    storeId: store.id,
    version: 1,
    totalAmount:
      store.id === pancakeStore.id
        ? (pancakes.unitPrice + honey.unitPrice) * pancakeCartItem.quantity
        : 0,
    items: store.id === pancakeStore.id ? [pancakeCartItem] : [],
  }),
);

const demoOrderReadyAt = "2026-10-24T10:05:00+09:00";
const demoOrderCompletedAt = "2026-10-24T10:10:00+09:00";
const demoOrderCancelledAt = "2026-10-24T10:20:00+09:00";

type DemoOrderStatus = components["schemas"]["OrderStatus"];

const demoOrderStateByStatus: Record<
  DemoOrderStatus,
  Pick<
    components["schemas"]["Order"],
    "version" | "readyAt" | "completedAt" | "cancelledAt" | "updatedAt"
  >
> = {
  pending: {
    version: 1,
    readyAt: null,
    completedAt: null,
    cancelledAt: null,
    updatedAt: createdAt,
  },
  ready: {
    version: 2,
    readyAt: demoOrderReadyAt,
    completedAt: null,
    cancelledAt: null,
    updatedAt: demoOrderReadyAt,
  },
  completed: {
    version: 3,
    readyAt: demoOrderReadyAt,
    completedAt: demoOrderCompletedAt,
    cancelledAt: null,
    updatedAt: demoOrderCompletedAt,
  },
  cancelled: {
    version: 2,
    readyAt: null,
    completedAt: null,
    cancelledAt: demoOrderCancelledAt,
    updatedAt: demoOrderCancelledAt,
  },
};

type CreateDemoOrderInput = {
  idSequence: number;
  store: components["schemas"]["Store"];
  menu: components["schemas"]["Menu"];
  status: DemoOrderStatus;
  displayNumber: number;
};

function createDemoOrder({
  idSequence,
  store,
  menu,
  status,
  displayNumber,
}: CreateDemoOrderInput): components["schemas"]["Order"] {
  const idSuffix = String(idSequence).padStart(12, "0");
  const itemIdSuffix = String(idSequence + 1_000).padStart(12, "0");

  return {
    id: `00000000-0000-4000-8000-${idSuffix}`,
    storeId: store.id,
    storeName: store.name,
    roomName: store.room,
    status,
    totalAmount: menu.unitPrice,
    displayNumber,
    items: [
      {
        id: `00000000-0000-4000-8000-${itemIdSuffix}`,
        menuId: menu.id,
        menuName: menu.name,
        unitPrice: menu.unitPrice,
        quantity: 1,
        toppings: [],
      },
    ],
    createdAt,
    ...demoOrderStateByStatus[status],
  };
}

// 各店舗の注文管理画面で、準備中と呼び出し中の両方を確認できるようにする。
const activeDemoOrders = demoStores.flatMap((store, storeIndex) => {
  const menu = demoMenus.find((candidate) => candidate.storeId === store.id);
  if (menu === undefined) {
    throw new Error(`デモ用のメニューがない店舗です: ${store.id}`);
  }

  const firstOrderSequence = 501 + storeIndex * 2;

  return [
    createDemoOrder({
      idSequence: firstOrderSequence,
      store,
      menu,
      status: "pending",
      displayNumber: 1,
    }),
    createDemoOrder({
      idSequence: firstOrderSequence + 1,
      store,
      menu,
      status: "ready",
      displayNumber: 2,
    }),
  ];
});

export const demoOrders: components["schemas"]["Order"][] = [
  ...activeDemoOrders,
  createDemoOrder({
    idSequence: 901,
    store: pancakeStore,
    menu: pancakes,
    status: "completed",
    displayNumber: 3,
  }),
  createDemoOrder({
    idSequence: 902,
    store: pancakeStore,
    menu: pancakes,
    status: "cancelled",
    displayNumber: 4,
  }),
];

// ゲスト向けAPIでは、固定ゲスト本人が注文した4件だけを返す。
export const demoGuestOrders = demoOrders.filter(
  (order) => order.storeId === pancakeStore.id,
);
