// Public catalog distilled from contemporary_illustration_50_prompts.json.
const atlasData = {
  "categories": [
    "装飾と工芸",
    "光と幻想",
    "グラフィックとコラージュ",
    "線描と絵肌",
    "空間と物語",
    "立体感と素材"
  ],
  "variables": {
    "SUBJECT": {
      "ja": "主題",
      "en": "Subject",
      "required": true
    },
    "SCENE": {
      "ja": "場所・情景",
      "en": "Setting",
      "required": false
    },
    "MOOD": {
      "ja": "雰囲気",
      "en": "Mood",
      "required": false
    },
    "COLOR": {
      "ja": "色彩",
      "en": "Color",
      "required": false
    },
    "COMPOSITION": {
      "ja": "構図",
      "en": "Composition",
      "required": false
    },
    "ASPECT_RATIO": {
      "ja": "縦横比（幅:高さ）",
      "en": "Aspect ratio (width:height)",
      "required": false
    }
  },
  "styles": [
    {
      "id": "CI-01",
      "title_ja": "東洋装飾幻想画",
      "title_en": "Ornamental Japonisme Fantasy",
      "category": "装飾と工芸",
      "summary": "東洋版画の平たい輪郭を曲線装飾へ伸ばし、現代アニメの人物と植物を一つの画面に織り込む。",
      "techniques": [
        "東洋版画",
        "アール・ヌーヴォー",
        "アニメ造形",
        "装飾線"
      ],
      "image_file": "images/CI-01.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "東洋版画の平たい輪郭を曲線装飾へ伸ばし、現代アニメの人物と植物を一つの画面に織り込む。袖から藤へ細い線の流れが続き、人物の周りだけでなく足元や夜市の屋根まで、うねる輪郭で結ばれている。青緑と桃色の平面が、細かい装飾を受け止めている。",
      "approved_image_observation_ja": "袖から藤へ細い線の流れが続き、人物の周りだけでなく足元や夜市の屋根まで、うねる輪郭で結ばれている。青緑と桃色の平面が、細かい装飾を受け止めている。",
      "core_features": {
        "ja": [
          "東アジアの色木版を思わせる平たい色面と細い暗色の輪郭で、現代アニメの明快な造形を組み立てる。",
          "植物の茎葉をおだやかにうねらせ、主題の輪郭や表面の模様へ曲線を受け渡す。刷り紙のマットな絵肌の上で主題と植物をひと続きの装飾にする。"
        ],
        "en": [
          "Build clear contemporary anime forms from flat East Asian color-woodblock shapes and fine dark contours.",
          "Let gently curving stems and foliage pass their rhythm into the subject’s outline and surface patterns, uniting the subject and plants in one ornament on matte printed paper."
        ]
      },
      "style_prompt": {
        "ja": "東アジアの色木版を思わせる平たい色面と細い暗色の輪郭で、現代アニメの明快な造形を組み立てる。植物の茎葉をおだやかにうねらせ、主題の輪郭や表面の模様へ曲線を受け渡す。刷り紙のマットな絵肌の上で主題と植物をひと続きの装飾にする。",
        "en": "Build clear contemporary anime forms from flat East Asian color-woodblock shapes and fine dark contours. Let gently curving stems and foliage pass their rhythm into the subject’s outline and surface patterns, uniting the subject and plants in one ornament on matte printed paper."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "植物と主題の輪郭が自然に交わる装飾的な情景",
            "MOOD": "優雅で静かな幻想",
            "COLOR": "くすんだ青緑・桃色・古い象牙色、金は細部に",
            "COMPOSITION": "主題の輪郭を拾いながら周囲に曲線を流す",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "An ornamental setting where plant forms meet the subject’s contours naturally",
            "MOOD": "Graceful, quiet fantasy",
            "COLOR": "Muted teal, peach, and aged ivory, with gold in small details",
            "COMPOSITION": "Carry a flow of curves through and around the subject’s silhouette",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. An adult keeper of a night market walks with a salamander lantern under drooping wisteria. East Asian color woodblock shapes, modern anime figure drawing, deeply interlaced Art Nouveau stems and fine black decorative lines unify the figure, cloth and surroundings. Flat mineral teal, peach and aged cream with restrained gold, print-like matte texture, elegant curved rhythm. Vertical. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "果樹園で摘みたての果実を運ぶ配達人",
        "en": "A courier carrying freshly picked fruit through an orchard"
      }
    },
    {
      "id": "CI-02",
      "title_ja": "ゴシック・アルケミー",
      "title_en": "Gothic Alchemy",
      "category": "装飾と工芸",
      "summary": "腐食した金縁と銅版画風の陰影で、標本や幻想生物に古い秘薬書の重さを与える。",
      "techniques": [
        "ゴシック装飾",
        "銅版画",
        "金箔",
        "幻想博物誌"
      ],
      "image_file": "images/CI-02.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "腐食した金縁と銅版画風の陰影で、標本や幻想生物に古い秘薬書の重さを与える。甲虫の甲羅は黒いが、縁の白い反射と点描で硬さと丸みが読める。薄紫の花を含む細密な版線と測器・縁飾りの斑のある金が、明るい羊皮紙調の地で奥行きをつくる。",
      "approved_image_observation_ja": "甲虫の甲羅は黒いが、縁の白い反射と点描で硬さと丸みが読める。薄紫の花を含む細密な版線と測器・縁飾りの斑のある金が、明るい羊皮紙調の地で奥行きをつくる。",
      "core_features": {
        "ja": [
          "明るい羊皮紙調の地に、銅版画を思わせる細い腐蝕線と点刻で、暗い主題の立体と表面を彫り起こす。",
          "ゴシック調の蔓模様や古い細工物に斑のある金属箔を置き、抜いた明部と暗い量感を残して古い秘術書の口絵に仕立てる。"
        ],
        "en": [
          "On a light vellum-like ground, use fine copperplate etching lines and stipple to carve out the volume and surface of a dark subject.",
          "Lay mottled metal leaf on Gothic vine ornament or antique workmanship, balancing clear highlights and dark masses like a frontispiece in an antique book of esoteric arts."
        ]
      },
      "style_prompt": {
        "ja": "明るい羊皮紙調の地に、銅版画を思わせる細い腐蝕線と点刻で、暗い主題の立体と表面を彫り起こす。ゴシック調の蔓模様や古い細工物に斑のある金属箔を置き、抜いた明部と暗い量感を残して古い秘術書の口絵に仕立てる。",
        "en": "On a light vellum-like ground, use fine copperplate etching lines and stipple to carve out the volume and surface of a dark subject. Lay mottled metal leaf on Gothic vine ornament or antique workmanship, balancing clear highlights and dark masses like a frontispiece in an antique book of esoteric arts."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "古い細工物と蔓飾りをあしらった口絵",
            "MOOD": "陰鬱さを漂わせる静かな威厳",
            "COLOR": "温かい象牙色、黒灰、薄紫、古い金",
            "COMPOSITION": "明るい地に暗い主題の大きな形を置き、細い縁飾りを添える",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "An antique frontispiece with ornamented artifacts and vines",
            "MOOD": "Quiet dignity with a somber undertone",
            "COLOR": "Warm ivory, charcoal, pale lavender, and aged gold",
            "COMPOSITION": "Set a broad dark subject against a light ground with a slender ornamental border",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one finished vertical fantasy-illustration frontispiece, a luminous antique copperplate on pale warm ivory vellum. A massive night-black stag beetle with subtle opal shell, visibly shaped by white paper cuts and fine dark gray stipple, rests amid finely etched pale-lavender hellebores and an elaborate brass astrolabe. Thin acid-etched hatchwork wraps every form; the astrolabe and slender dark Gothic vegetal border bear delicately mottled genuine-looking gold leaf. Brooding but beautifully legible soft warm daylight, distinct large light and dark masses, elegant and unsentimental. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "鉱石標本を支える黒い機械仕掛けの手",
        "en": "A black mechanical hand holding up a mineral specimen"
      }
    },
    {
      "id": "CI-03",
      "title_ja": "ネオ琳派",
      "title_en": "Neo-Rinpa",
      "category": "装飾と工芸",
      "summary": "金地と鉱物色の対比に、面で捉えた動植物や流れる水の形を組み合わせる。",
      "techniques": [
        "金箔",
        "琳派の面構成",
        "鉱物顔料",
        "たらし込み"
      ],
      "image_file": "images/CI-03.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "金地と鉱物色の対比に、面で捉えた動植物や流れる水の形を組み合わせる。黒い兎はほぼ一枚の影の形。金地を広く残し、藍の流れと朱の花、緑の葉を大きく置く。葉の中の顔料の濃淡が平面に変化をつける。",
      "approved_image_observation_ja": "黒い兎はほぼ一枚の影の形。金地を広く残し、藍の流れと朱の花、緑の葉を大きく置く。葉の中の顔料の濃淡が平面に変化をつける。",
      "core_features": {
        "ja": [
          "琳派の屏風絵を思わせる広い金地を画面の面として残し、主題や周囲の形を大きな平面の輪郭に整理する。",
          "不透明な岩絵具風の形の内部にたらし込みの溜まりを残し、少数の大きな曲線で主題と余白をつなぐ。"
        ],
        "en": [
          "Leave broad fields of gold like a Rinpa folding screen and simplify the subject and its surroundings into large, flat silhouettes.",
          "Allow wet pigment to pool inside opaque mineral-color shapes in the manner of tarashikomi, and link subject and open ground through a few sweeping curves."
        ]
      },
      "style_prompt": {
        "ja": "琳派の屏風絵を思わせる広い金地を画面の面として残し、主題や周囲の形を大きな平面の輪郭に整理する。不透明な岩絵具風の形の内部にたらし込みの溜まりを残し、少数の大きな曲線で主題と余白をつなぐ。",
        "en": "Leave broad fields of gold like a Rinpa folding screen and simplify the subject and its surroundings into large, flat silhouettes. Allow wet pigment to pool inside opaque mineral-color shapes in the manner of tarashikomi, and link subject and open ground through a few sweeping curves."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "金地を横切る曲線で構成した屏風絵風の情景",
            "MOOD": "悠然とした華やかさ",
            "COLOR": "古い金、藍、墨黒、朱、深緑",
            "COMPOSITION": "余白としての金地を広げ、濃い輪郭と明るい色面を少数置く",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A screen-painting scene swept by curves across a gold ground",
            "MOOD": "Calm, expansive splendor",
            "COLOR": "Aged gold, indigo, ink black, vermilion, and deep green",
            "COMPOSITION": "Give the gold ample open space and add a few strong silhouettes and bright color masses",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "A standalone finished illustration, landscape artwork. A black hare pauses on an ochre dune among broad leaves and scarlet poppies. Contemporary Rinpa-inspired decorative painting: aged warm gold leaf laid in broad luminous planes, black and deep indigo silhouettes cut as elegantly as screen painting, opaque mineral greens, vermilion blossoms and pooled tarashikomi pigment. Strong sweeping curved rhythms, sensuous flatness, paper seams and restrained use of fine detail. No writing or border.",
      "example_subject": {
        "ja": "流れに浮かぶ小舟と水面にしなる枝",
        "en": "A small boat afloat beside branches bowing over the current"
      }
    },
    {
      "id": "CI-04",
      "title_ja": "ステンドグラス・ファンタジー",
      "title_en": "Stained Glass Fantasy",
      "category": "装飾と工芸",
      "summary": "太い輪郭と宝石色のガラス片が動植物から背景までをつなぐ、透過光の装飾画。",
      "techniques": [
        "鉛線",
        "色ガラス",
        "透過光",
        "幻想動物画"
      ],
      "image_file": "images/CI-04.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "太い輪郭と宝石色のガラス片が動植物から背景までをつなぐ、透過光の装飾画。狐の体、湾曲する水面、丘も一枚のパネルに収まり、鉛線は毛並みや水流を読ませる方向に走る。青い空と橙の狐の透過光にガラスの小さな揺らぎが見える。",
      "approved_image_observation_ja": "狐の体、湾曲する水面、丘も一枚のパネルに収まり、鉛線は毛並みや水流を読ませる方向に走る。青い空と橙の狐の透過光にガラスの小さな揺らぎが見える。",
      "core_features": {
        "ja": [
          "主題から背景まで一枚の透光ガラス絵に組み立て、濃い鉛桟を輪郭と動きに沿わせて、形を不規則なガラス片へ分割する。",
          "透過した色の明暗と穏やかな波紋・気泡をガラス片の内側に持たせ、現代的に整理したシルエットを光で立ち上げる。"
        ],
        "en": [
          "Build the subject and background into a single backlit stained-glass picture, using dark lead cames that follow contours and movement to divide forms into irregular panes.",
          "Use transmitted color, slight ripples, and bubbles within the panes to bring out clean, contemporary silhouettes."
        ]
      },
      "style_prompt": {
        "ja": "主題から背景まで一枚の透光ガラス絵に組み立て、濃い鉛桟を輪郭と動きに沿わせて、形を不規則なガラス片へ分割する。透過した色の明暗と穏やかな波紋・気泡をガラス片の内側に持たせ、現代的に整理したシルエットを光で立ち上げる。",
        "en": "Build the subject and background into a single backlit stained-glass picture, using dark lead cames that follow contours and movement to divide forms into irregular panes. Use transmitted color, slight ripples, and bubbles within the panes to bring out clean, contemporary silhouettes."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "背景にも透過光が届く幻想的な情景",
            "MOOD": "澄んだ光と物語性",
            "COLOR": "群青、琥珀、深緑、鉛桟は暗い紺",
            "COMPOSITION": "主題を大きな色のかたまりとして読ませ、鉛桟の流れで周囲の形につなぐ",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "A fantastical setting lit through the glass from behind",
            "MOOD": "Luminous and storybook-like",
            "COLOR": "Ultramarine, amber, and deep green with dark navy leading",
            "COMPOSITION": "Read the subject as a large color mass, then link it to surrounding forms through the flow of the leadwork",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A red fox leaps over a brook under a crescent moon, the entire scene conceived as one glowing stained-glass illustration. Deep navy leading precisely follows the fox anatomy, plants, brook and hills; luminous irregular translucent panes, fiery orange and emerald glass with physical ripples and bubbles. One unified picture, medieval craft executed with contemporary stylized animal design. Square. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "風をはらむ帆船と渦巻く雲",
        "en": "A sailing ship with billowing sails and swirling clouds"
      }
    },
    {
      "id": "CI-05",
      "title_ja": "光彩フローラル",
      "title_en": "Luminous Floral Watercolor",
      "category": "光と幻想",
      "summary": "半写実寄りのアニメ人物を花のにじみで包み、輪郭がほどける部分に小さな光沢を置く。",
      "techniques": [
        "半写実アニメ",
        "花弁のにじみ",
        "透明水彩",
        "点状ハイライト"
      ],
      "image_file": "images/CI-05.jpg",
      "image_dimensions": [
        1199,
        1312
      ],
      "definition_ja": "半写実寄りのアニメ人物を花のにじみで包み、輪郭がほどける部分に小さな光沢を置く。頬や目元のきめ細かさのすぐ隣に、淡い胡蝶蘭が水彩へほどけている。花の光は顔まわりの反射と呼応し、紙の白や花弁の小さなきらめきで親密な距離をつくる。",
      "approved_image_observation_ja": "頬や目元のきめ細かさのすぐ隣に、淡い胡蝶蘭が水彩へほどけている。花の光は顔まわりの反射と呼応し、紙の白や花弁の小さなきらめきで親密な距離をつくる。",
      "core_features": {
        "ja": [
          "半写実的なアニメ調で主題の焦点を繊細に描き、隣り合う花弁の輪郭を透明水彩へ滲ませる。",
          "花を主題の縁に重ねて花弁の反射光を主題に渡し、紙の白と控えめな点光で透明な光彩をつくる。",
          "透ける花弁を顔や作業する手のすぐ近くに重ねる。隣り合う肌の輪郭の一部に、環境光とは見分けられる、最も近い花弁の色の淡いにじみを置き、主動作と表情は明瞭に残す。"
        ],
        "en": [
          "Render the subject’s focal detail finely in a semi-realistic anime manner, letting adjacent petal contours bleed into transparent watercolor.",
          "Overlap flowers with the subject’s edges and carry their reflected light onto it, using reserved paper whites and sparse pinpoint highlights for a translucent glow.",
          "Bring some translucent petals right up to the face or working hand. Put a small, soft wash of the nearest petal’s color on the adjacent skin edge, distinct from the ambient light, and leave the main action and expression clear."
        ]
      },
      "style_prompt": {
        "ja": "半写実的なアニメ調で主題の焦点を繊細に描き、隣り合う花弁の輪郭を透明水彩へ滲ませる。花を主題の縁に重ねて花弁の反射光を主題に渡し、紙の白と控えめな点光で透明な光彩をつくる。 透ける花弁を顔や作業する手のすぐ近くに重ねる。隣り合う肌の輪郭の一部に、環境光とは見分けられる、最も近い花弁の色の淡いにじみを置き、主動作と表情は明瞭に残す。",
        "en": "Render the subject’s focal detail finely in a semi-realistic anime manner, letting adjacent petal contours bleed into transparent watercolor. Overlap flowers with the subject’s edges and carry their reflected light onto it, using reserved paper whites and sparse pinpoint highlights for a translucent glow. Bring some translucent petals right up to the face or working hand. Put a small, soft wash of the nearest petal’s color on the adjacent skin edge, distinct from the ambient light, and leave the main action and expression clear."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "花が主題のすぐ近くに重なり、淡い光を返す情景",
            "MOOD": "親密で柔らかな光彩",
            "COLOR": "珊瑚色、藤色、藍の透明層",
            "COMPOSITION": "主題と花を近い距離に置き、数か所に明瞭な焦点を残す",
            "ASPECT_RATIO": "4:5"
          },
          "en": {
            "SCENE": "Flowers overlap the subject at close range and reflect soft light onto it",
            "MOOD": "Intimate with a soft radiance",
            "COLOR": "Transparent layers of coral, lilac, and indigo",
            "COMPOSITION": "Keep the subject close to the flowers with a few sharply resolved focal details",
            "ASPECT_RATIO": "4:5"
          }
        }
      },
      "sample_prompt": "A standalone finished portrait illustration. A young adult florist closes a greenhouse at dusk, head and shoulders among orchids. Draw a clearly legible semi-realistic anime face and impossibly fine filaments, then use petal shapes that bleed into transparent coral, indigo and lavender watercolor, white paper flashing through at exposed edges, soft reflected light and tiny jewel-like highlights only on petals along the face. Intimate composition, watercolor grain, floral atmosphere and refined contemporary illustration. No text.",
      "example_subject": {
        "ja": "朝のアトリエで籠を編む職人",
        "en": "A craftsperson weaving a basket in a morning studio"
      }
    },
    {
      "id": "CI-06",
      "title_ja": "透明幻想画",
      "title_en": "Translucent Reverie",
      "category": "光と幻想",
      "summary": "薄い絵の具を幾層も重ね、風景の一部が別の形の中に現れるように描く。",
      "techniques": [
        "透明水彩",
        "二重像",
        "淡い逆光",
        "にじみ"
      ],
      "image_file": "images/CI-06.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "薄い絵の具を幾層も重ね、風景の一部が別の形の中に現れるように描く。白い鳥の翼に湿原の遠景が薄く透け、景色の水平線が羽の細線と重なる。境界がところどころ紙の白に消え、薄い灰青と青磁色の差だけで像が留まる。",
      "approved_image_observation_ja": "白い鳥の翼に湿原の遠景が薄く透け、景色の水平線が羽の細線と重なる。境界がところどころ紙の白に消え、薄い灰青と青磁色の差だけで像が留まる。",
      "core_features": {
        "ja": [
          "淡い透明水彩の薄層を重ね、主題の輪郭の内側に別の景色や像がうっすら現れるよう二重露光のように描く。",
          "細い観察線と濡れた絵具の境目を同居させ、明度差を抑えながらシルエットの一部を繊維の見える白い紙に溶かす。"
        ],
        "en": [
          "Build thin, transparent watercolor glazes so a second landscape or image faintly appears inside the subject’s silhouette, like a double exposure.",
          "Combine fine observational marks with wet watercolor edges, keeping contrast low as part of the silhouette dissolves into textured white paper."
        ]
      },
      "style_prompt": {
        "ja": "淡い透明水彩の薄層を重ね、主題の輪郭の内側に別の景色や像がうっすら現れるよう二重露光のように描く。細い観察線と濡れた絵具の境目を同居させ、明度差を抑えながらシルエットの一部を繊維の見える白い紙に溶かす。",
        "en": "Build thin, transparent watercolor glazes so a second landscape or image faintly appears inside the subject’s silhouette, like a double exposure. Combine fine observational marks with wet watercolor edges, keeping contrast low as part of the silhouette dissolves into textured white paper."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "主題の内側に遠景の淡い断片が重なる情景",
            "MOOD": "空気のように軽く、静か",
            "COLOR": "真珠灰、青磁色、薄い灰青、紙の白",
            "COMPOSITION": "重なる像をシルエットの一部に絞り、紙の白をたっぷり残す",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "A faint fragment of distant scenery overlaps the interior of the subject",
            "MOOD": "Airy and quiet",
            "COLOR": "Pearl gray, celadon, pale blue-gray, and paper white",
            "COMPOSITION": "Concentrate the second image inside part of the silhouette and leave ample white paper",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. An ivory heron lifts from a marsh and its barely translucent wing feathers contain overlapping reflections of faraway marsh islands and reeds. Lyrical double-exposed watercolor illustration, thin soft glazes of celadon and moon gray, wet blooms with fine feather lines, silhouettes dissolving into white textured cotton paper. Sparse and airy, pearl-gray value range, subtle blue accents. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "古い鍵の輪郭に透ける雪の路地",
        "en": "An old key with a snowy lane showing through its silhouette"
      }
    },
    {
      "id": "CI-07",
      "title_ja": "プリズマティック・ドリーム",
      "title_en": "Prismatic Dream",
      "category": "光と幻想",
      "summary": "ガラスの面で虹色が折れ曲がり、人や物の輪郭そのものが光の屈折で組み上がる。",
      "techniques": [
        "ガラス造形",
        "色分散",
        "鮮やかな光彩",
        "幻想イラスト"
      ],
      "image_file": "images/CI-07.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "ガラスの面で虹色が折れ曲がり、人や物の輪郭そのものが光の屈折で組み上がる。兎は跳ぶ姿がひと目で読めるほど輪郭が硬く、耳や胴の内部を虹色の帯が走る。背景の建築と濡れた面が像の内側や足元に曲がって写り、透明な立体の根拠になっている。",
      "approved_image_observation_ja": "兎は跳ぶ姿がひと目で読めるほど輪郭が硬く、耳や胴の内部を虹色の帯が走る。背景の建築と濡れた面が像の内側や足元に曲がって写り、透明な立体の根拠になっている。",
      "core_features": {
        "ja": [
          "主題を滑らかで硬い輪郭を持つ透明なプリズムガラスの彫像として描く。",
          "周囲の像が曲面を通って折れ曲がる像、内部の鋭い虹色の帯、接地面に落ちる集光を同じ光源に結び、外形の読みやすさを保つ。"
        ],
        "en": [
          "Depict the subject as a transparent prismatic-glass sculpture with a smooth, hard-edged contour.",
          "Tie surroundings refracted through its curves, sharp internal bands of spectral color, and focused light projected onto nearby surfaces to one light source, keeping the outer shape easy to read."
        ]
      },
      "style_prompt": {
        "ja": "主題を滑らかで硬い輪郭を持つ透明なプリズムガラスの彫像として描く。周囲の像が曲面を通って折れ曲がる像、内部の鋭い虹色の帯、接地面に落ちる集光を同じ光源に結び、外形の読みやすさを保つ。",
        "en": "Depict the subject as a transparent prismatic-glass sculpture with a smooth, hard-edged contour. Tie surroundings refracted through its curves, sharp internal bands of spectral color, and focused light projected onto nearby surfaces to one light source, keeping the outer shape easy to read."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "光源と映り込みの手掛かりがある空間",
            "MOOD": "きらめく鮮明さ",
            "COLOR": "ライム、フューシャ、青を屈折の強い部分に",
            "COMPOSITION": "ガラスの外形と屈折・集光の両方が見える角度",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "A space with a clear light source and recognizable forms to refract",
            "MOOD": "Brilliant and crisp",
            "COLOR": "Lime, fuchsia, and blue in the strongest spectral bands",
            "COMPOSITION": "Choose a view that shows both the glass outline and the refraction and projected light",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A silver rabbit made of smooth prismatic glass darts along a sunlit roof after a rain, the rooftops bend into jewel-colored reflections through its ears and spine. A clean hard-edged high-polish fantasy illustration, large chromatic bands of lime, fuchsia and blue, sharply cut internal caustics and lucid reflected architecture. One coherent sculptural animal. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "光の入る回廊のプリズムガラス製のコントラバス",
        "en": "A prismatic glass double bass in a sunlit arcade"
      }
    },
    {
      "id": "CI-08",
      "title_ja": "深海ルミネセンス",
      "title_en": "Deep-Sea Luminescence",
      "category": "光と幻想",
      "summary": "暗い層の奥に発光器官や透き通る生き物を浮かべ、点光で生態系の奥行きを描く。",
      "techniques": [
        "深い寒色",
        "発光する生物",
        "透明感",
        "絵画的な陰影"
      ],
      "image_file": "images/CI-08.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "暗い層の奥に発光器官や透き通る生き物を浮かべ、点光で生態系の奥行きを描く。イカの胴を走る青緑の細い発光が薄い鰭まで照らす。暗い岩や周囲の生物にもわずかに色が残り、遠くの拡散光と手前の発光が谷の距離を分ける。",
      "approved_image_observation_ja": "イカの胴を走る青緑の細い発光が薄い鰭まで照らす。暗い岩や周囲の生物にもわずかに色が残り、遠くの拡散光と手前の発光が谷の距離を分ける。",
      "core_features": {
        "ja": [
          "暗い青緑から藍の中間調を重ね、筆触と浮遊物の密度で水中の奥行きを出す。",
          "半透明な主題の内部や表面の局所に生物発光を置き、膜や周囲の生物・物質へ少しだけ光を返して、暗い水の中にも形を読ませる。"
        ],
        "en": [
          "Layer dark blue-green and indigo midtones, varying brush marks and suspended particles to build underwater depth.",
          "Place localized bioluminescence within or on a translucent focal form and let it softly light membranes and nearby life or matter, keeping shapes legible in the depths."
        ]
      },
      "style_prompt": {
        "ja": "暗い青緑から藍の中間調を重ね、筆触と浮遊物の密度で水中の奥行きを出す。半透明な主題の内部や表面の局所に生物発光を置き、膜や周囲の生物・物質へ少しだけ光を返して、暗い水の中にも形を読ませる。",
        "en": "Layer dark blue-green and indigo midtones, varying brush marks and suspended particles to build underwater depth. Place localized bioluminescence within or on a translucent focal form and let it softly light membranes and nearby life or matter, keeping shapes legible in the depths."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "生物発光がわずかに周囲に届く深い水中",
            "MOOD": "静かで有機的な異界",
            "COLOR": "暗い青緑・藍と氷のような水色、小さな琥珀色",
            "COMPOSITION": "暗い水の面積を残し、発光のある主題から遠景へ暗さを段階的につなぐ",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "Deep water where bioluminescence faintly reaches the surroundings",
            "MOOD": "Quiet and organically otherworldly",
            "COLOR": "Dark teal and indigo with icy cyan and touches of amber",
            "COMPOSITION": "Leave broad dark water and use a progression of dark values from the lit subject to the distance",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished landscape fantasy illustration: a pod of delicate translucent fantail squid crosses a craggy abyssal kelp canyon. Treat the creatures as readable silhouettes in silvery ice turquoise, with bright but believable bands of subcutaneous bioluminescence illuminating their own ribbed fins and some cobalt sponges. Layer teal-black and dark indigo tones for a midtone-rich painterly underwater scene. Amber-red tiny sea organisms for accent; broad dark negative space and a diffuse glimmer from farther back. Soft brush marks, organic marine detail. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "沈んだ方位磁針を包む発光クラゲ",
        "en": "A luminous jellyfish draped around a sunken compass"
      }
    },
    {
      "id": "CI-09",
      "title_ja": "ジオメトリック・アニメ",
      "title_en": "Geometric Anime",
      "category": "グラフィックとコラージュ",
      "summary": "読みやすいアニメの輪郭に、三角や曲線の色面を服や背景のリズムとして重ねる。",
      "techniques": [
        "アニメ造形",
        "幾何学",
        "限定色",
        "フラットな版面"
      ],
      "image_file": "images/CI-09.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "読みやすいアニメの輪郭に、三角や曲線の色面を服や背景のリズムとして重ねる。人物の横顔と自転車は明快なアニメの線で読める。服の三角形と街のアーチが同じ平たい原色のリズムをつくり、大きな図形が人物と背景を横断する。",
      "approved_image_observation_ja": "人物の横顔と自転車は明快なアニメの線で読める。服の三角形と街のアーチが同じ平たい原色のリズムをつくり、大きな図形が人物と背景を横断する。",
      "core_features": {
        "ja": [
          "明瞭なインク線でアニメ造形を立て、主題の服や表面と背景の両方をフラットな幾何学色面に整理する。",
          "弧や三角形などの形と配色を主題から周囲へ反復させ、読める輪郭を保ったまま一枚の編集イラストとしてまとめる。"
        ],
        "en": [
          "Establish clear anime forms with clean ink contours and organize both the subject’s clothing or surface and the setting into flat geometric color fields.",
          "Echo arcs, triangles, or other shapes and colors across subject and setting, retaining a readable silhouette within a unified editorial illustration."
        ]
      },
      "style_prompt": {
        "ja": "明瞭なインク線でアニメ造形を立て、主題の服や表面と背景の両方をフラットな幾何学色面に整理する。弧や三角形などの形と配色を主題から周囲へ反復させ、読める輪郭を保ったまま一枚の編集イラストとしてまとめる。",
        "en": "Establish clear anime forms with clean ink contours and organize both the subject’s clothing or surface and the setting into flat geometric color fields. Echo arcs, triangles, or other shapes and colors across subject and setting, retaining a readable silhouette within a unified editorial illustration."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "主題と同じ形のリズムを持つ抽象化した場所",
            "MOOD": "明快で伸びやかなポスター感",
            "COLOR": "コバルト、トマト赤、黄、象牙色",
            "COMPOSITION": "大きな色面を非対称に配し、輪郭が背景に埋もれないようにする",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "A simplified setting that echoes the shapes of the subject",
            "MOOD": "Bright, spacious poster energy",
            "COLOR": "Cobalt, tomato red, yellow, and ivory",
            "COMPOSITION": "Place broad fields of color asymmetrically and keep the subject’s outline clear against them",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A cyclist with an ivory helmet coasts downhill through a simple abstract town. Clean anime profile with solid ink contour, elegant triangles and offset arcs across the jersey and buildings, strong cobalt, tomato red, butter yellow and ivory flat fills. Sophisticated editorial poster energy and clearly readable silhouette; asymmetric rhythm. Vertical. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "長い帯を翻しながら屋外で踊るダンサー",
        "en": "A dancer trailing a long ribbon in an open-air performance"
      }
    },
    {
      "id": "CI-10",
      "title_ja": "ブルータリスト・アニメ",
      "title_en": "Brutalist Anime",
      "category": "グラフィックとコラージュ",
      "summary": "重量感のある黒い版面を、粗いベタ面と写真製版風の粒子で鋭く崩す。",
      "techniques": [
        "アニメ造形",
        "荒い版面",
        "黒のベタ",
        "粗粒子"
      ],
      "image_file": "images/CI-10.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "重量感のある黒い版面を、粗いベタ面と写真製版風の粒子で鋭く崩す。手や顔は読めるアニメの形を保ち、ドラムや背後には黄と黒の裂けた塊が食い込む。コンクリートの擦れと複写の粒が黒一色の面を荒らす。",
      "approved_image_observation_ja": "手や顔は読めるアニメの形を保ち、ドラムや背後には黄と黒の裂けた塊が食い込む。コンクリートの擦れと複写の粒が黒一色の面を荒らす。",
      "core_features": {
        "ja": [
          "表情や形の要点はアニメの線で明快に描き、その周囲と主題の一部を荒い黒いインクの塊と刺激の強い限定色で切る。",
          "削れたコンクリートの肌や複写機の粒子を色面の中に食い込ませ、裂けた粗い境界で衝撃をつくる。"
        ],
        "en": [
          "Give key expressions and forms clear anime drawing, then cut across parts of the subject and its surroundings with rough black ink masses and a harsh limited accent color.",
          "Let scraped concrete texture and photocopier grain intrude into the color fields, using torn, rough edges to create impact."
        ]
      },
      "style_prompt": {
        "ja": "表情や形の要点はアニメの線で明快に描き、その周囲と主題の一部を荒い黒いインクの塊と刺激の強い限定色で切る。削れたコンクリートの肌や複写機の粒子を色面の中に食い込ませ、裂けた粗い境界で衝撃をつくる。",
        "en": "Give key expressions and forms clear anime drawing, then cut across parts of the subject and its surroundings with rough black ink masses and a harsh limited accent color. Let scraped concrete texture and photocopier grain intrude into the color fields, using torn, rough edges to create impact."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "擦れた工業的な面が主題と重なる情景",
            "MOOD": "強引さと緊張感",
            "COLOR": "アシッドイエロー、黒、コンクリート灰",
            "COMPOSITION": "主題の明瞭な箇所を残し、大きな黒い塊を食い込ませる",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A setting where abraded industrial surfaces intersect the subject",
            "MOOD": "Raw impact and tension",
            "COLOR": "Acid yellow, black, and concrete gray",
            "COMPOSITION": "Keep a few clear features within large, encroaching black masses",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A focused drummer with close-cropped hair seen from below during rehearsal. Heavy black and acid yellow graphic mass, scraped industrial concrete textures, jagged solid slabs of ink, tight anime drawing on the face and energetic photocopy grain. Impactful poster illustration with blunt high contrast and irregular edges. Landscape, no lettering. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "送風機を始動する保守員",
        "en": "A maintenance worker starting a large ventilation fan"
      }
    },
    {
      "id": "CI-11",
      "title_ja": "レトロフューチャー・ポップ",
      "title_en": "Retrofuture Pop",
      "category": "グラフィックとコラージュ",
      "summary": "シティポップの明快なキャラクターと都会の夕景に、発光色と印刷の粒を重ねる。",
      "techniques": [
        "セルアニメ",
        "シティポップ",
        "ネオン色",
        "網点"
      ],
      "image_file": "images/CI-11.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "シティポップの明快なキャラクターと都会の夕景に、発光色と印刷の粒を重ねる。珊瑚色の上着と建物の窓に走る桃色の光が呼応する。ローラーの動きはセル画の輪郭で明快に読み取れ、曲面のホテルや高架の形、床に伸びる反射に時代を思わせる未来感がある。",
      "approved_image_observation_ja": "珊瑚色の上着と建物の窓に走る桃色の光が呼応する。ローラーの動きはセル画の輪郭で明快に読み取れ、曲面のホテルや高架の形、床に伸びる反射に時代を思わせる未来感がある。",
      "core_features": {
        "ja": [
          "1980年代風のセルアニメの輪郭と段階的な塗りで、躍動する主題を形作る。",
          "未来を想像した当時の流線形やクローム調の面を環境に入れ、空や照明のポップな色を主題・構造物・反射面に回す。微かな印刷網点で絵をまとめる。"
        ],
        "en": [
          "Shape a lively subject with 1980s-style cel-animation contours and stepped shading.",
          "Give the setting period visions of the future through streamlined and chrome-like surfaces, carrying pop colors from the sky or lights across the subject, structures, and reflections. Unify the image with subtle printed halftone."
        ]
      },
      "style_prompt": {
        "ja": "1980年代風のセルアニメの輪郭と段階的な塗りで、躍動する主題を形作る。未来を想像した当時の流線形やクローム調の面を環境に入れ、空や照明のポップな色を主題・構造物・反射面に回す。微かな印刷網点で絵をまとめる。",
        "en": "Shape a lively subject with 1980s-style cel-animation contours and stepped shading. Give the setting period visions of the future through streamlined and chrome-like surfaces, carrying pop colors from the sky or lights across the subject, structures, and reflections. Unify the image with subtle printed halftone."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "流線形の構造物や機器があるレトロな未来の空間",
            "MOOD": "陽気で少し懐かしい",
            "COLOR": "青緑、珊瑚色、マゼンタ、桃色、クローム",
            "COMPOSITION": "動きのある主題を、遠近につながる光や反射の中に置く",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A retro-futurist setting with streamlined structures or mechanisms",
            "MOOD": "Upbeat and slightly nostalgic",
            "COLOR": "Teal, coral, magenta, peach, and chrome",
            "COMPOSITION": "Set the lively subject among lights and reflections that connect near and far",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. An adult roller-skater in a coral windbreaker rides past a raised monorail and curved glass hotel at blue hour. Bold 1980s anime record-cover illustration, teal silhouettes, hot magenta, peach sky and chrome, lively cel-colored forms and subtle printed halftone, retrofuturist city design. Landscape, no lettering. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "円形の空港ターミナルで風に向かって走る地上係員",
        "en": "A ground attendant running into the wind at a circular airport terminal"
      }
    },
    {
      "id": "CI-12",
      "title_ja": "デコンストラクテッド・アニメ",
      "title_en": "Deconstructed Anime Collage",
      "category": "グラフィックとコラージュ",
      "summary": "キャラクターの服や背景を紙・写真・布の断片で描き、切れ目のある輪郭と人物像を共存させる。",
      "techniques": [
        "アニメ造形",
        "破り紙",
        "写真製版",
        "異素材コラージュ"
      ],
      "image_file": "images/CI-12.jpg",
      "image_dimensions": [
        1226,
        1283
      ],
      "definition_ja": "キャラクターの服や背景を紙・写真・布の断片で描き、切れ目のある輪郭と人物像を共存させる。演奏家の髪から襟へ青と橙の裂き紙が続き、布目や駅の写真らしい断片が混ざる。顔と手だけは線が通り、別々の紙片でつくられた絵を一人の表情にまとめている。",
      "approved_image_observation_ja": "演奏家の髪から襟へ青と橙の裂き紙が続き、布目や駅の写真らしい断片が混ざる。顔と手だけは線が通り、別々の紙片でつくられた絵を一人の表情にまとめている。",
      "core_features": {
        "ja": [
          "現代アニメの目鼻や形の要点を同じ表情・立体として読ませながら、輪郭の一部を重ねた裂き紙の実際の切り縁で作る。",
          "写真の断片、複写された布目や印刷紙、セル画風の塗りを面ごとに使い分け、それぞれの素材が主題と周囲の形の両方を組み立てるようにする。"
        ],
        "en": [
          "Keep the features and key forms readable as one coherent contemporary anime subject while building parts of its contour from the actual edges of overlapping torn paper.",
          "Use photographic fragments, photocopied fabric or printed paper, and cel-painted shapes in different planes, letting those materials construct both subject and setting."
        ]
      },
      "style_prompt": {
        "ja": "現代アニメの目鼻や形の要点を同じ表情・立体として読ませながら、輪郭の一部を重ねた裂き紙の実際の切り縁で作る。写真の断片、複写された布目や印刷紙、セル画風の塗りを面ごとに使い分け、それぞれの素材が主題と周囲の形の両方を組み立てるようにする。",
        "en": "Keep the features and key forms readable as one coherent contemporary anime subject while building parts of its contour from the actual edges of overlapping torn paper. Use photographic fragments, photocopied fabric or printed paper, and cel-painted shapes in different planes, letting those materials construct both subject and setting."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "印刷物や場所の断片が主題を組み立てる情景",
            "MOOD": "断片的だが表情は落ち着いた佇まい",
            "COLOR": "コバルト、焦げた橙、白亜色",
            "COMPOSITION": "顔や形の要点を連続させ、それ以外に裂き縁の層を見せる",
            "ASPECT_RATIO": "4:5"
          },
          "en": {
            "SCENE": "A scene where scraps of print and place help construct the subject",
            "MOOD": "Fragmented but composed at its focal point",
            "COLOR": "Cobalt, burnt orange, and chalky off-white",
            "COMPOSITION": "Keep the face or key shape continuous and show layered torn edges elsewhere",
            "ASPECT_RATIO": "4:5"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. An adult violinist tunes up on a subway platform. A contemporary anime portrait assembled from torn marbled sheet music paper with no legible notation, xerox fabric, fragmented station photos and painted cel shapes. Some portrait and clothing contours are built by actual overlapping cut edges, mostly cobalt and burnt orange with chalky off-white. Carefully coherent facial expression. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "古着店で繕い物をする靴職人",
        "en": "A cobbler mending a shoe in a secondhand shop"
      }
    },
    {
      "id": "CI-13",
      "title_ja": "インパスト・アニメ",
      "title_en": "Impasto Anime",
      "category": "線描と絵肌",
      "summary": "アニメの顔立ちをはっきり残し、衣服や空気に厚い絵の具の稜線を走らせる。",
      "techniques": [
        "アニメ造形",
        "油彩の盛り上げ",
        "パレットナイフ",
        "強い筆触"
      ],
      "image_file": "images/CI-13.jpg",
      "image_dimensions": [
        1216,
        1293
      ],
      "definition_ja": "アニメの顔立ちをはっきり残し、衣服や空気に厚い絵の具の稜線を走らせる。上着と空に厚い青、マフラーに盛った橙の筋があり、起伏に引っ掛かった光で風を感じる。頬と目の周りは小さな面で整い、厚塗りの中で表情を読める。",
      "approved_image_observation_ja": "上着と空に厚い青、マフラーに盛った橙の筋があり、起伏に引っ掛かった光で風を感じる。頬と目の周りは小さな面で整い、厚塗りの中で表情を読める。",
      "core_features": {
        "ja": [
          "アニメの表情や造形と主要輪郭を保ち、目元など読むべき面は薄めの塗りで整理する。",
          "そのほかの大きな形をパレットナイフで盛った油彩の稜線・削り跡・絵具の塊として描き、主題と周囲の両方に絵具の物理的な起伏を持たせる。"
        ],
        "en": [
          "Preserve anime expression, form, and key contours, keeping important planes such as the area around the eyes relatively lightly painted.",
          "Build the other large forms from palette-knife oil impasto, with raised ridges, scraped edges, and slabs of paint that give physical relief to both subject and setting."
        ]
      },
      "style_prompt": {
        "ja": "アニメの表情や造形と主要輪郭を保ち、目元など読むべき面は薄めの塗りで整理する。そのほかの大きな形をパレットナイフで盛った油彩の稜線・削り跡・絵具の塊として描き、主題と周囲の両方に絵具の物理的な起伏を持たせる。",
        "en": "Preserve anime expression, form, and key contours, keeping important planes such as the area around the eyes relatively lightly painted. Build the other large forms from palette-knife oil impasto, with raised ridges, scraped edges, and slabs of paint that give physical relief to both subject and setting."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "塗りの方向で主題と周囲の流れがつながる情景",
            "MOOD": "力強く、絵具の重さが伝わる",
            "COLOR": "コバルト、橙、スレート色、冷たい桃色",
            "COMPOSITION": "主題の焦点と、厚い絵具が読める大きな面を並べる",
            "ASPECT_RATIO": "4:5"
          },
          "en": {
            "SCENE": "A setting where the direction of the paint links subject and surroundings",
            "MOOD": "Bold, with a palpable weight of paint",
            "COLOR": "Cobalt, orange, slate, and cool pink",
            "COMPOSITION": "Set the focal detail beside large planes where thick paint is easy to see",
            "ASPECT_RATIO": "4:5"
          }
        }
      },
      "sample_prompt": "A standalone finished portrait illustration of an adult mountain rescue lookout in a heavy cobalt coat, seen in three quarter profile, squinting into a sudden gust. Contemporary anime facial design with believable eyes and clean readable features, but every scarf, coat and cloud form painted as thick raised oil impasto with daring palette-knife scrapes, sculpted ridges and slabs of orange, blue, slate and cold pink. Keep cheek planes restrained so the bold painterly relief remains legible. No text, no lettering.",
      "example_subject": {
        "ja": "港の作業場で大縄を束ねる人",
        "en": "A worker coiling heavy rope in a harbor workshop"
      }
    },
    {
      "id": "CI-14",
      "title_ja": "サイバー水墨画",
      "title_en": "Cyberpunk Ink Wash",
      "category": "線描と絵肌",
      "summary": "街や機械をにじむ墨で描き、輪郭が溶けた夜景に発光色を差し込む。",
      "techniques": [
        "水墨",
        "サイバーパンク",
        "紙の余白",
        "発光色"
      ],
      "image_file": "images/CI-14.jpg",
      "image_dimensions": [
        1400,
        700
      ],
      "definition_ja": "街や機械をにじむ墨で描き、輪郭が溶けた夜景に発光色を差し込む。ゴンドラや電線を細く描いた墨線が、岸の建物のにじみに入って消える。赤とシアンの灯りはごく一部で水へにじみ、紙の白と墨の沈んだ灰色が画面を支配する。",
      "approved_image_observation_ja": "ゴンドラや電線を細く描いた墨線が、岸の建物のにじみに入って消える。赤とシアンの灯りはごく一部で水へにじみ、紙の白と墨の沈んだ灰色が画面を支配する。",
      "core_features": {
        "ja": [
          "墨のにじみと粒立ちを画面の主体にし、乾筆で描く機械や構造物の細線を薄墨と紙の白へ消す。",
          "機器の発光に限って鮮烈な色を置き、水面・霧・湿った面へ滲ませて、未来の技術と墨絵の空気を同じ画面に成立させる。"
        ],
        "en": [
          "Make ink bleeds and granulation dominant, letting dry-brushed lines for machinery or structures vanish into pale wash and bare paper.",
          "Reserve vivid color for light emitted by equipment and bleed it into water, mist, or wet surfaces so future technology and ink-wash atmosphere inhabit the same scene."
        ]
      },
      "style_prompt": {
        "ja": "墨のにじみと粒立ちを画面の主体にし、乾筆で描く機械や構造物の細線を薄墨と紙の白へ消す。機器の発光に限って鮮烈な色を置き、水面・霧・湿った面へ滲ませて、未来の技術と墨絵の空気を同じ画面に成立させる。",
        "en": "Make ink bleeds and granulation dominant, letting dry-brushed lines for machinery or structures vanish into pale wash and bare paper. Reserve vivid color for light emitted by equipment and bleed it into water, mist, or wet surfaces so future technology and ink-wash atmosphere inhabit the same scene."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "発光する機器のある湿った近未来の情景",
            "MOOD": "ひそやかな未来感",
            "COLOR": "墨黒から薄墨、紙の白、少量のシアンと珊瑚色",
            "COMPOSITION": "白を広く呼吸させ、数か所の発光とその滲みを残す",
            "ASPECT_RATIO": "2:1"
          },
          "en": {
            "SCENE": "A damp near-future setting with light-emitting machinery",
            "MOOD": "Quietly futuristic",
            "COLOR": "Ink black through pale wash, paper white, and hints of cyan and coral",
            "COMPOSITION": "Give open paper room to breathe and keep light sources and their bleeds sparse",
            "ASPECT_RATIO": "2:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A maintenance gondola passes between an elevated market and antennas over a cloudy canal. Modern sumi-e illustration: soaked black ink spreads into rice paper, dry-brush wire and architecture vanish into areas of unpainted paper. Accents of electric cyan and coral light bleed from a few machine fixtures onto the water. Quietly futuristic, make ink granulation visibly dominant. Wide. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "雨の採石場で調査機器を運ぶ脚式ロボット",
        "en": "A legged robot carrying survey equipment in a rain-soaked quarry"
      }
    },
    {
      "id": "CI-15",
      "title_ja": "ラフスケッチ・ポップ",
      "title_en": "Sketchbook Pop",
      "category": "線描と絵肌",
      "summary": "描き直しが残る鉛筆線を主役に、狙った場所だけを鮮やかなマーカーで強調する。",
      "techniques": [
        "荒い素描",
        "マーカー",
        "限定アクセント",
        "ラフなアニメ造形"
      ],
      "image_file": "images/CI-15.jpg",
      "image_dimensions": [
        1050,
        1400
      ],
      "definition_ja": "描き直しが残る鉛筆線を主役に、狙った場所だけを鮮やかなマーカーで強調する。帽子から脚にかけて下描きの線が重なり、陰影には素早い鉛筆の斜線が残る。ジャケットと板だけに橙と青緑が乗り、白紙の余白と線の身軽さが色を引き立てる。",
      "approved_image_observation_ja": "帽子から脚にかけて下描きの線が重なり、陰影には素早い鉛筆の斜線が残る。ジャケットと板だけに橙と青緑が乗り、白紙の余白と線の身軽さが色を引き立てる。",
      "core_features": {
        "ja": [
          "アニメの仕草と形を鉛筆の自由な運動線・描き直し線・斜線で捉え、途中の線を読める状態で残す。",
          "少数のパーツにだけ大胆なマーカーの色を落とし、白いスケッチブックの紙と描画線を十分に見せる。"
        ],
        "en": [
          "Capture anime gestures and shapes in free graphite strokes, searching lines, and hatching, keeping the working lines visible.",
          "Drop bold marker color into only a few parts and let white sketchbook paper and drawing marks remain clearly visible."
        ]
      },
      "style_prompt": {
        "ja": "アニメの仕草と形を鉛筆の自由な運動線・描き直し線・斜線で捉え、途中の線を読める状態で残す。少数のパーツにだけ大胆なマーカーの色を落とし、白いスケッチブックの紙と描画線を十分に見せる。",
        "en": "Capture anime gestures and shapes in free graphite strokes, searching lines, and hatching, keeping the working lines visible. Drop bold marker color into only a few parts and let white sketchbook paper and drawing marks remain clearly visible."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "身近な動きや作業の途中を捉えたスケッチ",
            "MOOD": "軽やかで即興的",
            "COLOR": "鉛筆の灰と紙の白、カドミウム橙、鮮やかな青緑",
            "COMPOSITION": "主題の動きに近く寄り、周囲の描き込みを軽くする",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "A sketch that catches an everyday motion or task in progress",
            "MOOD": "Light and spontaneous",
            "COLOR": "Graphite gray and paper white with cadmium orange and vivid aqua",
            "COMPOSITION": "Frame close to the action and draw the surroundings lightly",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A teenage skateboarder, fully clothed, crouches on the steps tying a shoelace. Fast lively anime life drawing with loose graphite gesture lines, overlaps and exploratory hatching. Confident blobs of cadmium orange and electric aqua marker on jacket and board only, open white sketchbook paper. Clearly finished as an editorial drawing while retaining the visible working lines. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "カウンターで包みについた紐を解く配達人",
        "en": "A courier untying a parcel at a counter"
      }
    },
    {
      "id": "CI-16",
      "title_ja": "エングレービング・アニメ",
      "title_en": "Engraved Anime",
      "category": "線描と絵肌",
      "summary": "顔立ちはアニメの線で保ち、遠近や明暗を銅版画の細い平行線と交差線で組み立てる。",
      "techniques": [
        "アニメ線画",
        "銅版画風ハッチング",
        "古紙",
        "限定色"
      ],
      "image_file": "images/CI-16.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "顔立ちはアニメの線で保ち、遠近や明暗を銅版画の細い平行線と交差線で組み立てる。丸い天文台の梁、老人の髪、梟、真鍮の測器まで細線が立体に沿う。夜の暗さは線の密度で生まれ、蝋燭の付近で紙の明るさとわずかな暖色が効く。",
      "approved_image_observation_ja": "丸い天文台の梁、老人の髪、梟、真鍮の測器まで細線が立体に沿う。夜の暗さは線の密度で生まれ、蝋燭の付近で紙の明るさとわずかな暖色が効く。",
      "core_features": {
        "ja": [
          "現代アニメの表情・形を残し、ビュランで彫ったような線を面の向きに沿わせる。",
          "交差するハッチングの粗密と刷り残した紙の明部で立体と光を描き、主題から背景まで緻密な書籍版画の調子で統一する。"
        ],
        "en": [
          "Preserve contemporary anime expressions and forms, directing burin-like engraved lines along each surface.",
          "Model volume and light through the density of cross-hatching and the brightness of reserved paper, keeping subject and setting in one finely engraved book-plate register."
        ]
      },
      "style_prompt": {
        "ja": "現代アニメの表情・形を残し、ビュランで彫ったような線を面の向きに沿わせる。交差するハッチングの粗密と刷り残した紙の明部で立体と光を描き、主題から背景まで緻密な書籍版画の調子で統一する。",
        "en": "Preserve contemporary anime expressions and forms, directing burin-like engraved lines along each surface. Model volume and light through the density of cross-hatching and the brightness of reserved paper, keeping subject and setting in one finely engraved book-plate register."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "線の粗密を見せられる奥行きのある情景",
            "MOOD": "緻密で静かな夜の気配",
            "COLOR": "黒褐色の線、温かいクリーム、一か所ほどの赤褐色",
            "COMPOSITION": "主題の周囲に細かな形を置き、線の少ない明部を焦点に残す",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A setting with depth that can show changes in line density",
            "MOOD": "Intricate, with a quiet nocturnal feeling",
            "COLOR": "Black-brown ink, warm cream paper, and a small russet accent",
            "COMPOSITION": "Surround the subject with fine forms and reserve a lightly hatched focal light",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. An elderly anime astronomer and an owl sit among dozens of instruments in a circular observatory. Fine black burin-like cross-hatching wraps the volumes and uses line density for nocturnal light. Warm cream paper, one muted reddish accent on a brass candle or instrument. An intricately drawn, high-end engraved book plate with recognizable modern anime faces. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "大きな扇風機を調整する機械技師",
        "en": "A mechanic adjusting a large electric fan"
      }
    },
    {
      "id": "CI-17",
      "title_ja": "シネマティック・アニメ",
      "title_en": "Cinematic Anime",
      "category": "空間と物語",
      "summary": "アニメの人物や舞台を、映画の逆光や奥行きのあるカメラ位置で一場面として立ち上げる。",
      "techniques": [
        "アニメ背景",
        "映画的逆光",
        "動的パース",
        "空気遠近"
      ],
      "image_file": "images/CI-17.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "アニメの人物や舞台を、映画の逆光や奥行きのあるカメラ位置で一場面として立ち上げる。手前の路面、人物の靴、路面電車が同じ低い視線から連なり、斜めの雨が距離ごとに重なる。橙の縁光が動作を切り出し、奥の青い街へ視線を戻す。",
      "approved_image_observation_ja": "手前の路面、人物の靴、路面電車が同じ低い視線から連なり、斜めの雨が距離ごとに重なる。橙の縁光が動作を切り出し、奥の青い街へ視線を戻す。",
      "core_features": {
        "ja": [
          "現代アニメの輪郭と彩色で、出来事の途中を切り取った映画の一コマを描く。",
          "前景の近い形、主題、奥の情景を遠近で積み重ね、縁光や反射、雨・霧など距離が読める描いた空気で、一つの場所にいる感覚を作る。"
        ],
        "en": [
          "Use contemporary anime drawing and color to frame a story in mid-action like a single film still.",
          "Layer near foreground forms, subject, and distant setting through perspective, using rim light, reflections, and painted atmosphere such as rain or mist to make the space feel continuous."
        ]
      },
      "style_prompt": {
        "ja": "現代アニメの輪郭と彩色で、出来事の途中を切り取った映画の一コマを描く。前景の近い形、主題、奥の情景を遠近で積み重ね、縁光や反射、雨・霧など距離が読める描いた空気で、一つの場所にいる感覚を作る。",
        "en": "Use contemporary anime drawing and color to frame a story in mid-action like a single film still. Layer near foreground forms, subject, and distant setting through perspective, using rim light, reflections, and painted atmosphere such as rain or mist to make the space feel continuous."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "前景と遠景が読み取れる出来事の途中",
            "MOOD": "張りつめた映画の一瞬",
            "COLOR": "孔雀青の環境光に琥珀色の縁光",
            "COMPOSITION": "広角気味に前景と遠景を深くつなぎ、焦点の輪郭を照明で拾う",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "A scene in mid-action with readable foreground and distance",
            "MOOD": "A taut cinematic moment",
            "COLOR": "Peacock-blue ambient light and amber rim light",
            "COMPOSITION": "Use a moderately wide view to connect foreground and distance, and pick out the focal contour with light",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A messenger with a small satchel leaps off an evening tram as streaks of rain cross the foreground, a dog follows from the platform. Cinematic contemporary anime frame, low wide-angle perspective at ground level, hot amber light rimmed around boots and edges against peacock blue dusk, visible sheets of rain and layered wet background, drawn not photoreal. Wide landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "水門が開く直前に足場を駆ける整備員",
        "en": "A maintenance worker racing across a catwalk just before a floodgate opens"
      }
    },
    {
      "id": "CI-18",
      "title_ja": "ボタニカル・シュルレアリスム",
      "title_en": "Botanical Surrealism",
      "category": "空間と物語",
      "summary": "植物博物画の葉脈や根の精密さで、人や動物にあり得ない器官を与える。",
      "techniques": [
        "植物博物画",
        "幻想形態",
        "ペン線",
        "淡彩"
      ],
      "image_file": "images/CI-18.jpg",
      "image_dimensions": [
        1049,
        1400
      ],
      "definition_ja": "植物博物画の葉脈や根の精密さで、人や動物にあり得ない器官を与える。兎の毛と細い肋の描写に、葉脈や種鞘が同じ観察の密度で入り込む。植物が背中の付け飾りに留まらず、肋の間から成長する一つの身体に見える。",
      "approved_image_observation_ja": "兎の毛と細い肋の描写に、葉脈や種鞘が同じ観察の密度で入り込む。植物が背中の付け飾りに留まらず、肋の間から成長する一つの身体に見える。",
      "core_features": {
        "ja": [
          "動物・物体の構造を実在の標本のように観察して描き、その構造の内部から育つ植物を一続きの形にする。",
          "細いセピア線で毛・繊維・葉脈を描き分け、薄い水彩でそれぞれの体積をそろえ、博物画の観察精度でありえない接合を成立させる。"
        ],
        "en": [
          "Draw the subject’s structure as closely observed as a real specimen, then fuse plants growing from inside that structure into one continuous form.",
          "Distinguish hair, fibers, and leaf veins with fine sepia lines and model them with thin watercolor glazes, giving the impossible junction the observational precision of natural-history illustration."
        ]
      },
      "style_prompt": {
        "ja": "動物・物体の構造を実在の標本のように観察して描き、その構造の内部から育つ植物を一続きの形にする。細いセピア線で毛・繊維・葉脈を描き分け、薄い水彩でそれぞれの体積をそろえ、博物画の観察精度でありえない接合を成立させる。",
        "en": "Draw the subject’s structure as closely observed as a real specimen, then fuse plants growing from inside that structure into one continuous form. Distinguish hair, fibers, and leaf veins with fine sepia lines and model them with thin watercolor glazes, giving the impossible junction the observational precision of natural-history illustration."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "植物との接合部を観察できる標本画風の情景",
            "MOOD": "静けさのある異様さ",
            "COLOR": "セピア、くすんだオリーブ、淡紫、温かい紙色",
            "COMPOSITION": "一つの形に焦点を置き、構造の接合を遮らない角度にする",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "A specimen-like setting that reveals the junction with the plants",
            "MOOD": "Quietly uncanny",
            "COLOR": "Sepia, muted olive, pale purple, and warm paper tones",
            "COMPOSITION": "Focus on one form and choose a view that leaves the structural junction unobstructed",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A hare whose ribcage blooms into living seed pods and curling ferns, held in a poised mid-leap. Botanical natural-history illustration with precise thin sepia outlines, fine hairs and plant veins, careful watercolor glazes, muted olive and pale purple on warm cotton paper. The composite anatomy feels physically continuous. Single figure, no diagram, labels or text. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "葉脈のある膜が骨組みから伸びる古い洋傘",
        "en": "An old umbrella with leaf-veined membranes growing from its frame"
      }
    },
    {
      "id": "CI-19",
      "title_ja": "リミナル・ドリーム",
      "title_en": "Liminal Dream",
      "category": "空間と物語",
      "summary": "使い慣れた場所を静かな色と広い空白で描き、見覚えと違和感を同時に残す。",
      "techniques": [
        "アニメ背景",
        "静止した人工空間",
        "夕暮れの反射",
        "郷愁"
      ],
      "image_file": "images/CI-19.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "使い慣れた場所を静かな色と広い空白で描き、見覚えと違和感を同時に残す。人のいないアーケードで、ピンクの天窓が床に弱く映る。タイル、噴水、庇には人の行き来の気配が残るが、奥へ向かう明るい反復が静止した時間をつくる。",
      "approved_image_observation_ja": "人のいないアーケードで、ピンクの天窓が床に弱く映る。タイル、噴水、庇には人の行き来の気配が残るが、奥へ向かう明るい反復が静止した時間をつくる。",
      "core_features": {
        "ja": [
          "人の利用を想像させる通路や待機空間を、無人の手描きアニメ背景として描く。",
          "規則的な建築の反復と奥行きのある広い面に、白っぽい薄色と弱い反射を通し、動きの途絶えた境界的な場所の静けさをつくる。"
        ],
        "en": [
          "Paint a passage or waiting area that suggests habitual human use as an empty, hand-painted anime background.",
          "Carry chalky pale colors and weak reflections through repeating architecture and broad receding planes, evoking the stillness of an in-between space where movement has stopped."
        ]
      },
      "style_prompt": {
        "ja": "人の利用を想像させる通路や待機空間を、無人の手描きアニメ背景として描く。規則的な建築の反復と奥行きのある広い面に、白っぽい薄色と弱い反射を通し、動きの途絶えた境界的な場所の静けさをつくる。",
        "en": "Paint a passage or waiting area that suggests habitual human use as an empty, hand-painted anime background. Carry chalky pale colors and weak reflections through repeating architecture and broad receding planes, evoking the stillness of an in-between space where movement has stopped."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "扉や窓の先へ視線が抜ける、人のいない移動・待機空間",
            "MOOD": "懐かしさと軽い違和感",
            "COLOR": "白っぽいミント、桃色の薄暮、淡い反射",
            "COMPOSITION": "繰り返す構造の奥へ視線を導き、空いた面を大きく残す",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "An unoccupied passage or waiting space with a view continuing beyond doors or windows",
            "MOOD": "Nostalgic and slightly uncanny",
            "COLOR": "Chalky mint, pink twilight, and pale reflections",
            "COMPOSITION": "Lead the eye through repeating structures and keep broad surfaces unoccupied",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. Empty indoor shopping arcade at summer dusk, featuring a dormant fountain, mint tiled walls, a striped awning and a single floor lamp still on. Nostalgic hand-painted anime background, still air, broad perspective planes, chalky mint and pink twilight with small reflections, almost no visual noise. No people and no visible lettering. Wide landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "朝一番の出発前の無人のロープウェイ乗り場",
        "en": "An empty cable-car terminal before the first departure"
      }
    },
    {
      "id": "CI-20",
      "title_ja": "マイクロコスモス",
      "title_en": "Microcosm Fantasy",
      "category": "立体感と素材",
      "summary": "小さな世界を透明な容器に描き、ガラスの反射越しに暮らしの細部を見せる。",
      "techniques": [
        "箱庭幻想画",
        "ガラスの屈折",
        "細密なミニチュア",
        "点光"
      ],
      "image_file": "images/CI-20.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "小さな世界を透明な容器に描き、ガラスの反射越しに暮らしの細部を見せる。大きな浮き玉の曲面に藻や塩が付き、その内側には階段と作業机を備えた暖色の小部屋が見える。外の青い暗さとガラス縁の屈折が、手で持てそうな器に暮らしを閉じ込める。",
      "approved_image_observation_ja": "大きな浮き玉の曲面に藻や塩が付き、その内側には階段と作業机を備えた暖色の小部屋が見える。外の青い暗さとガラス縁の屈折が、手で持てそうな器に暮らしを閉じ込める。",
      "core_features": {
        "ja": [
          "身近な器や物体の内部に、働いたり暮らしたりできる極小の空間を収め、器と内側の道具の尺度差を描く。",
          "外殻の厚み・傷・反射や屈折と、内側の灯りが生む奥行きを描き分け、外と中が同じ立体を共有するよう細密な筆でつなぐ。"
        ],
        "en": [
          "House a tiny inhabitable or working space inside a familiar vessel or object, showing the difference in scale between the container and tools within.",
          "Distinguish the shell’s thickness, scratches, reflections or refractions from the depth created by interior lights, using fine painterly detail to integrate inside and outside into one solid form."
        ]
      },
      "style_prompt": {
        "ja": "身近な器や物体の内部に、働いたり暮らしたりできる極小の空間を収め、器と内側の道具の尺度差を描く。外殻の厚み・傷・反射や屈折と、内側の灯りが生む奥行きを描き分け、外と中が同じ立体を共有するよう細密な筆でつなぐ。",
        "en": "House a tiny inhabitable or working space inside a familiar vessel or object, showing the difference in scale between the container and tools within. Distinguish the shell’s thickness, scratches, reflections or refractions from the depth created by interior lights, using fine painterly detail to integrate inside and outside into one solid form."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "器の内側の灯と、外側の環境が同時に見える情景",
            "MOOD": "親密で小さな生活の気配",
            "COLOR": "深い海色と内側の琥珀の灯",
            "COMPOSITION": "外殻と内側の空間が両方読める角度で、尺度の手掛かりを入れる",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "A setting that reveals lit interior and outer environment together",
            "MOOD": "Intimate, with signs of a tiny life",
            "COLOR": "Deep marine colors and amber interior light",
            "COMPOSITION": "Show the shell and interior in the same view and give recognizable cues to scale",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A small bookbinder's night workshop lives inside the belly of an old transparent glass buoy. Tiny stairs and antique papers, one miniature busy bookbinder and a swallow-sized lamp, salt crystals and algae clinging outside. Finely illustrated fantasy microcosm, deep cool marines and intimate warm lamps, believable thick curved glass refractions, one composed piece with fine painterly details. Square. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "透明な古い香水瓶の中にある時計修理店",
        "en": "A watch repair shop inside a clear antique perfume bottle"
      }
    },
    {
      "id": "CI-21",
      "title_ja": "抽象水彩ポートレート",
      "title_en": "Abstract Watercolor Portraiture",
      "category": "線描と絵肌",
      "summary": "半写実の形を数カ所に残し、周囲を大きな水彩の染みや筆の跳ねで組み立てる。",
      "techniques": [
        "半写実",
        "水彩のにじみ",
        "描き込みの疎密",
        "抽象筆触"
      ],
      "image_file": "images/CI-21.jpg",
      "image_dimensions": [
        1050,
        1400
      ],
      "definition_ja": "半写実の形を数カ所に残し、周囲を大きな水彩の染みや筆の跳ねで組み立てる。陶工の顔の片側と濡れた指に観察の精度が集まり、前掛けや轆轤の形が茶と群青の大きな染みに解ける。絵具の溜まりが濃い縁をつくり、そこから先は紙の白へ開く。",
      "approved_image_observation_ja": "陶工の顔の片側と濡れた指に観察の精度が集まり、前掛けや轆轤の形が茶と群青の大きな染みに解ける。絵具の溜まりが濃い縁をつくり、そこから先は紙の白へ開く。",
      "core_features": {
        "ja": [
          "顔・手など主題を支える観察点を少数選び、半写実的な形と明暗で精密に描く。",
          "残る服・道具・背景の形を大きなウェット・オン・ウェットの筆触にほどき、一部に顔料の溜まった硬い縁を残しながら、広い綿紙の白へ開く。"
        ],
        "en": [
          "Choose a few anchors such as the face and hands and give them precise semi-realistic form and values.",
          "Let the remaining clothing, objects, and surroundings dissolve into large wet-on-wet marks, leaving some hard pigment tide lines as the washes open onto expanses of bare cotton paper."
        ]
      },
      "style_prompt": {
        "ja": "顔・手など主題を支える観察点を少数選び、半写実的な形と明暗で精密に描く。残る服・道具・背景の形を大きなウェット・オン・ウェットの筆触にほどき、一部に顔料の溜まった硬い縁を残しながら、広い綿紙の白へ開く。",
        "en": "Choose a few anchors such as the face and hands and give them precise semi-realistic form and values. Let the remaining clothing, objects, and surroundings dissolve into large wet-on-wet marks, leaving some hard pigment tide lines as the washes open onto expanses of bare cotton paper."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "道具を扱う手と表情など、観察点が選べる情景",
            "MOOD": "静かな集中と伸びやかな筆触",
            "COLOR": "バーントアンバー、群青、黄土、紙の白",
            "COMPOSITION": "少数の明瞭な形から、周囲の染みと大きな白へ視線を流す",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "A scene with a few clear points of observation, such as hands at work and an expression",
            "MOOD": "Quiet concentration and expansive brushwork",
            "COLOR": "Burnt umber, ultramarine, ochre, and paper white",
            "COMPOSITION": "Lead the eye from a few resolved forms into surrounding blooms and large areas of white",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished vertical art illustration on bright cotton paper. A gray-haired, olive-skinned man of about sixty, sleeves rolled up, centers a clay form on a potter’s wheel. Render one side of his face and his wet knuckles in quiet semi-realistic detail; the wheel, apron and surrounding studio dissolve into huge wet-on-wet watery marks of burnt umber, French ultramarine and ochre, with hard pigment tides at the edge of some puddled marks. Leave large sections of untouched white paper. Expressive abstract gesture is part of the scene built around a few anatomically grounded details. There are no flowers. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "雪靴の革ひもを通す修理職人",
        "en": "A repairer threading leather laces through a snow boot"
      }
    },
    {
      "id": "CI-22",
      "title_ja": "繊細線の淡彩叙情",
      "title_en": "Fine-Line Pastel Lyricism",
      "category": "線描と絵肌",
      "summary": "人物や楽器の細い線を生かし、透明な淡彩と余白で軽やかに仕上げる。",
      "techniques": [
        "細い輪郭線",
        "淡彩",
        "部分着彩",
        "余白"
      ],
      "image_file": "images/CI-22.jpg",
      "image_dimensions": [
        1050,
        1400
      ],
      "definition_ja": "人物や楽器の細い線を生かし、透明な淡彩と余白で軽やかに仕上げる。弦や指、まつ毛には細く明度の高い線が残る。淡い藤色と桃色は薄い膜のように広がり、開いた紙色と窓光で楽器や衣服の線が途切れずに息づく。",
      "approved_image_observation_ja": "弦や指、まつ毛には細く明度の高い線が残る。淡い藤色と桃色は薄い膜のように広がり、開いた紙色と窓光で楽器や衣服の線が途切れずに息づく。",
      "core_features": {
        "ja": [
          "淡い鉛筆の細線で曲面・指先・細部を選択的に描き、線を強くする箇所を焦点に絞る。",
          "透明な淡彩を面の一部にだけ薄く重ね、明るい象牙色の紙を残して、線の繊細さと高い明度を保つ。"
        ],
        "en": [
          "Use pale, fine pencil lines to select curves, fingertips, and delicate details, strengthening lines only near the focus.",
          "Glaze parts of the forms sparingly with transparent pastel tints, leaving bright ivory paper to preserve delicate linework and high values."
        ]
      },
      "style_prompt": {
        "ja": "淡い鉛筆の細線で曲面・指先・細部を選択的に描き、線を強くする箇所を焦点に絞る。透明な淡彩を面の一部にだけ薄く重ね、明るい象牙色の紙を残して、線の繊細さと高い明度を保つ。",
        "en": "Use pale, fine pencil lines to select curves, fingertips, and delicate details, strengthening lines only near the focus. Glaze parts of the forms sparingly with transparent pastel tints, leaving bright ivory paper to preserve delicate linework and high values."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "柔らかな自然光が細部を照らす穏やかな情景",
            "MOOD": "淡く内省的な佇まい",
            "COLOR": "淡い藤色、茶がかった薔薇色、粉青、象牙色",
            "COMPOSITION": "細線の見せ場を小さくまとめ、周囲をほとんど塗らずに残す",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "A quiet setting where soft natural light touches fine details",
            "MOOD": "Pale and introspective",
            "COLOR": "Pale lilac, tea rose, powder blue, and ivory",
            "COMPOSITION": "Cluster the finest lines in a small focal area and keep the surroundings lightly painted",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A young adult cellist pauses, lit by a tall morning window. Fine springy pale graphite lines distinguish face, strings and folds, restrained washes of clear pale lilac, tea rose and powder blue on open ivory paper. Precise linework concentrated in the hands and bow, elegant almost unpainted spaces. Refined contemporary Japanese illustration, portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "朝の部屋で薄紙を折り上げる人",
        "en": "A person folding thin paper in a softly lit morning room"
      }
    },
    {
      "id": "CI-23",
      "title_ja": "抽象筆致のアニメ",
      "title_en": "Gestural Anime Painting",
      "category": "線描と絵肌",
      "summary": "顔や手の線を支点に、身体の動きを大きな絵筆の軌跡へ移す。",
      "techniques": [
        "アニメ造形",
        "抽象表現主義的筆触",
        "乾いたアクリル",
        "飛沫"
      ],
      "image_file": "images/CI-23.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "顔や手の線を支点に、身体の動きを大きな絵筆の軌跡へ移す。伸びる手と顔は輪郭が読め、周囲と衣服には青・黒・桃色の大きな旋回する筆致が走る。かすれた毛先の筋まで動きと同方向を向く。",
      "approved_image_observation_ja": "伸びる手と顔は輪郭が読め、周囲と衣服には青・黒・桃色の大きな旋回する筆致が走る。かすれた毛先の筋まで動きと同方向を向く。",
      "core_features": {
        "ja": [
          "表情や手などの焦点を明瞭なアニメ造形で描き、主題の動作の方向へ太いアクリル筆致を走らせる。",
          "平たく引いた色の帯と乾いた毛先のかすれを、主題の一部から周囲へ連続させ、身体の動きを画面全体のリズムへ広げる。"
        ],
        "en": [
          "Define focal details such as expression and hands in clear anime forms, then sweep broad acrylic strokes along the subject’s movement.",
          "Carry flat bands of paint and dry bristle marks through parts of the subject and out into the surroundings, extending bodily movement into the rhythm of the whole image."
        ]
      },
      "style_prompt": {
        "ja": "表情や手などの焦点を明瞭なアニメ造形で描き、主題の動作の方向へ太いアクリル筆致を走らせる。平たく引いた色の帯と乾いた毛先のかすれを、主題の一部から周囲へ連続させ、身体の動きを画面全体のリズムへ広げる。",
        "en": "Define focal details such as expression and hands in clear anime forms, then sweep broad acrylic strokes along the subject’s movement. Carry flat bands of paint and dry bristle marks through parts of the subject and out into the surroundings, extending bodily movement into the rhythm of the whole image."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "主題の軌跡が大きな筆致に展開できる動作中の情景",
            "MOOD": "切迫した躍動感",
            "COLOR": "黒、コバルト、アシッドグリーン、ローズ",
            "COMPOSITION": "主題の動きに沿って筆致の流れをまとめ、焦点の読める間を残す",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "A moment of action whose trajectory can expand into broad brushwork",
            "MOOD": "Urgent and energetic",
            "COLOR": "Black, cobalt, acid green, and rose",
            "COMPOSITION": "Align the strokes with the action and leave gaps in which the focus stays legible",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. An adult contemporary dancer twists sharply midway through a rehearsal jump. Strong expressive anime face and readable extended hand amid forceful sweeping black, cobalt, acid green and rose acrylic brush gestures. Dry dragged bristles and violent flat sweeps create the motion all around the body, broad turning directional strokes, energetic but resolved. Vertical. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "吹き上がる大きな帆布をつかむ船員",
        "en": "A sailor lunging to catch a billowing sheet of canvas"
      }
    },
    {
      "id": "CI-24",
      "title_ja": "リソグラフ・エディトリアル",
      "title_en": "Risograph Editorial",
      "category": "グラフィックとコラージュ",
      "summary": "少ない版を刷り重ね、輪郭のずれとインクの粒を活かした誌面向けのイラスト。",
      "techniques": [
        "リソグラフ",
        "重ね刷り",
        "限定色",
        "簡潔なシルエット"
      ],
      "image_file": "images/CI-24.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "少ない版を刷り重ね、輪郭のずれとインクの粒を活かした誌面向けのイラスト。狐もイチジクの葉も少ないインク面で形を取り、朱と青が重なったところは紫に見える。紙の暖色が抜きと月の形に残り、網の粒と版のわずかなずれが平面を活気づける。",
      "approved_image_observation_ja": "狐もイチジクの葉も少ないインク面で形を取り、朱と青が重なったところは紫に見える。紙の暖色が抜きと月の形に残り、網の粒と版のわずかなずれが平面を活気づける。",
      "core_features": {
        "ja": [
          "張りのある単純なシルエットをリソグラフ風の二つの特色版で組み、重刷りした場所から第三の色を作る。",
          "温かい紙色を抜きとして使い、スクリーンの粒、濃度むら、わずかな見当ずれを残して、小部数の編集用版画の絵肌を出す。"
        ],
        "en": [
          "Build taut, simplified silhouettes from two risograph-style spot-color layers, letting overprinted areas produce a third hue.",
          "Use warm paper as open negative shapes and retain screen grain, uneven ink density, and slight misregistration for a small-press editorial print surface."
        ]
      },
      "style_prompt": {
        "ja": "張りのある単純なシルエットをリソグラフ風の二つの特色版で組み、重刷りした場所から第三の色を作る。温かい紙色を抜きとして使い、スクリーンの粒、濃度むら、わずかな見当ずれを残して、小部数の編集用版画の絵肌を出す。",
        "en": "Build taut, simplified silhouettes from two risograph-style spot-color layers, letting overprinted areas produce a third hue. Use warm paper as open negative shapes and retain screen grain, uneven ink density, and slight misregistration for a small-press editorial print surface."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "二つのインクの重なりを見せやすい情景",
            "MOOD": "小部数版画の軽やかな緊張感",
            "COLOR": "朱と深い青緑を特色にし、重ねは紫、地はクリーム",
            "COMPOSITION": "大きな輪郭を非対称に配し、紙色の抜きと重刷りを両方残す",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "A scene with clear opportunities for the two inks to overlap",
            "MOOD": "Lively, with the tautness of a small-press print",
            "COLOR": "Vermilion and deep petrol blue as spot inks, violet where they overlap, and cream paper",
            "COMPOSITION": "Arrange broad silhouettes asymmetrically with room for both bare paper and overprinting",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "A standalone finished square editorial illustration. A striped fox raids a fig tree under an evening moon; taut dark silhouettes and simplified forms, two-color risograph overprinting in vermilion and deep petrol blue, rich third violet created by overlapping inks, coarse ink and fine screen grain, slightly offset passes on warm cream stock. Let the tree form a lively asymmetric rhythm of leaves and fox. A restrained contemporary small-press art print, not a poster mock-up. No text.",
      "example_subject": {
        "ja": "港のクレーンの間を横切るウミネコ",
        "en": "A gull crossing between harbor cranes"
      }
    },
    {
      "id": "CI-25",
      "title_ja": "アール・デコ都市幻想",
      "title_en": "Art Deco Urban Fantasy",
      "category": "装飾と工芸",
      "summary": "建築や人物を硬い段差、放射線、金属色で構成し、都市そのものを装飾にする。",
      "techniques": [
        "アール・デコ",
        "建築パース",
        "幾何装飾",
        "金属色"
      ],
      "image_file": "images/CI-25.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "建築や人物を硬い段差、放射線、金属色で構成し、都市そのものを装飾にする。断崖の天文台を段状の塔と直線的な壁面が支え、ケーブルカーの軌道が建物へ向かう。建物の金線と月の放射線が大きな紺や赤錆の面を整える。",
      "approved_image_observation_ja": "断崖の天文台を段状の塔と直線的な壁面が支え、ケーブルカーの軌道が建物へ向かう。建物の金線と月の放射線が大きな紺や赤錆の面を整える。",
      "core_features": {
        "ja": [
          "建造物や都市の構造を段状の量塊、張った斜線、反復する開口で記念碑的に組み立てる。",
          "大きく整理した色面と遠近の上に、細い金属色の輪郭や放射・反復の装飾を重ね、アール・デコの旅行ポスター風の威厳を作る。"
        ],
        "en": [
          "Build architecture or urban structures as monuments with stepped masses, taut diagonals, and repeated openings.",
          "Lay thin metallic contours and radial or repeated ornament over broad planes of color and architectural perspective for the grandeur of an Art Deco travel poster."
        ]
      },
      "style_prompt": {
        "ja": "建造物や都市の構造を段状の量塊、張った斜線、反復する開口で記念碑的に組み立てる。大きく整理した色面と遠近の上に、細い金属色の輪郭や放射・反復の装飾を重ね、アール・デコの旅行ポスター風の威厳を作る。",
        "en": "Build architecture or urban structures as monuments with stepped masses, taut diagonals, and repeated openings. Lay thin metallic contours and radial or repeated ornament over broad planes of color and architectural perspective for the grandeur of an Art Deco travel poster."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "地形や空と建造物の対比が見える場所",
            "MOOD": "壮麗で凛とした夜の遠景",
            "COLOR": "濃いプルシアンブルー、錆赤、真鍮色",
            "COMPOSITION": "建築の遠近を強く出し、大きな面に細い装飾線を集める",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A setting that contrasts architecture with terrain or sky",
            "MOOD": "Grand and poised in the night distance",
            "COLOR": "Deep Prussian blue, rust red, and brass",
            "COMPOSITION": "Emphasize architectural perspective and concentrate fine ornament on broad planes",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A cliffside mountain observatory and its funicular at night, imagined through a monumental art deco travel illustration. Stepped angular towers, taut gold contour lines, deep Prussian blue, rust red and warm brass, big simple values with fine radial ornament. Strong architectural perspective, painted poster, no actual letters. Wide landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "水路にせり出す記念碑的な水上駅",
        "en": "A monumental waterfront station projecting over a canal"
      }
    },
    {
      "id": "CI-26",
      "title_ja": "彩飾写本ファンタジー",
      "title_en": "Illuminated Manuscript Fantasy",
      "category": "装飾と工芸",
      "summary": "小さな物語を写本の平面的な遠近と細やかな彩色で描き、金と植物装飾で全体をつなぐ。",
      "techniques": [
        "彩飾写本",
        "テンペラ風",
        "金箔",
        "装飾植物"
      ],
      "image_file": "images/CI-26.jpg",
      "image_dimensions": [
        1199,
        1312
      ],
      "definition_ja": "小さな物語を写本の平面的な遠近と細やかな彩色で描き、金と植物装飾で全体をつなぐ。羊飼いと空の角魚の距離は浅いが、互いに向く形で小さな物語が成立する。深い群青と朱の場を花や枝の縁が囲み、微細な金が魚の鱗や空にも散る。",
      "approved_image_observation_ja": "羊飼いと空の角魚の距離は浅いが、互いに向く形で小さな物語が成立する。深い群青と朱の場を花や枝の縁が囲み、微細な金が魚の鱗や空にも散る。",
      "core_features": {
        "ja": [
          "物語の一場面を浅い空間と表情豊かな小さな造形で組み、羊皮紙調の地に彩飾写本の細密画として描く。",
          "不透明な宝石色に細い金の点や線を打ち、蔓・花の縁飾りを場面の内側の模様や動きと呼応させる。"
        ],
        "en": [
          "Set a story moment in shallow space with expressive, stylized small-scale figures or forms, painting it as an illuminated miniature on a vellum-like ground.",
          "Put fine gold dots and lines into opaque jewel colors, and let a border of vines and flowers echo patterns and movement within the scene."
        ]
      },
      "style_prompt": {
        "ja": "物語の一場面を浅い空間と表情豊かな小さな造形で組み、羊皮紙調の地に彩飾写本の細密画として描く。不透明な宝石色に細い金の点や線を打ち、蔓・花の縁飾りを場面の内側の模様や動きと呼応させる。",
        "en": "Set a story moment in shallow space with expressive, stylized small-scale figures or forms, painting it as an illuminated miniature on a vellum-like ground. Put fine gold dots and lines into opaque jewel colors, and let a border of vines and flowers echo patterns and movement within the scene."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "物語がひと目で読める小さな寓話の場面",
            "MOOD": "きらびやかで親しみのある幻想",
            "COLOR": "群青、朱、細かな金、温かい羊皮紙色",
            "COMPOSITION": "浅い場を細密な縁飾りで包み、場面内と外の模様を呼応させる",
            "ASPECT_RATIO": "4:5"
          },
          "en": {
            "SCENE": "A small fable scene whose story reads at a glance",
            "MOOD": "Opulent but approachable fantasy",
            "COLOR": "Ultramarine, vermilion, fine gold, and warm vellum tones",
            "COMPOSITION": "Enclose a shallow scene with a painted border whose patterns echo the interior",
            "ASPECT_RATIO": "4:5"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A young dark-skinned shepherd plays a reed pipe to a luminous horned fish that swims through a sky of mossy hills. Illuminated manuscript miniature with shallow space and exquisitely small brush-painted flecks of gold on ultramarine and vermilion, intricate curling hawthorn details around the scene. Characterful stylized anatomy, vellum texture. Portrait, no lettering or fake script. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "月明かりを糸巻きに巻き取る小さな仕立屋",
        "en": "A tiny tailor winding moonlight around a spool"
      }
    },
    {
      "id": "CI-27",
      "title_ja": "マットガッシュの景色",
      "title_en": "Matte Gouache Scenery",
      "category": "空間と物語",
      "summary": "平たい不透明絵具で光や樹木を大きく取り、身近な風景を軽やかに描く。",
      "techniques": [
        "ガッシュ",
        "マットな色面",
        "背景美術",
        "形の省略"
      ],
      "image_file": "images/CI-27.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "平たい不透明絵具で光や樹木を大きく取り、身近な風景を軽やかに描く。海辺の店の壁面に松の影が一つの大きな形として落ちる。厚みの少ない不透明な色面と、海や枝に残る短い筆跡が乾いた昼光を描いている。",
      "approved_image_observation_ja": "海辺の店の壁面に松の影が一つの大きな形として落ちる。厚みの少ない不透明な色面と、海や枝に残る短い筆跡が乾いた昼光を描いている。",
      "core_features": {
        "ja": [
          "人の尺度を感じる風景を単純な明暗面に整理し、不透明でマットなガッシュを重ねる。",
          "光と影を平たく明快な形として建物や地面に渡し、紙目と意図的な手描きの筆跡をところどころ残す。"
        ],
        "en": [
          "Simplify a human-scale setting into clear planes of light and dark and build them up in opaque matte gouache.",
          "Carry flat, readable shapes of light and shade across structures and ground, leaving glimpses of paper grain and deliberate hand-painted marks."
        ]
      },
      "style_prompt": {
        "ja": "人の尺度を感じる風景を単純な明暗面に整理し、不透明でマットなガッシュを重ねる。光と影を平たく明快な形として建物や地面に渡し、紙目と意図的な手描きの筆跡をところどころ残す。",
        "en": "Simplify a human-scale setting into clear planes of light and dark and build them up in opaque matte gouache. Carry flat, readable shapes of light and shade across structures and ground, leaving glimpses of paper grain and deliberate hand-painted marks."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "人の営みが感じられる建物や身近な風景",
            "MOOD": "乾いた光の中の穏やかさ",
            "COLOR": "晴れたターコイズ、セージ、杏色",
            "COMPOSITION": "大きな光と影の境を場面に通し、手前と遠景を素直な色面でつなぐ",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "An inhabited-looking building or familiar landscape",
            "MOOD": "Calm in clear, dry light",
            "COLOR": "Bright turquoise, sage, and apricot",
            "COMPOSITION": "Carry a broad division of light and shadow through the scene and link near and far with simple color planes",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A modest coastal general store with a striped orange canvas awning at noon, and a crooked pine casting a broad graphic shadow across its wall. Modern gouache background painting, opaque matte pigment, simplified shapes and soft paper grain, sparkling turquoise, sage and apricot under strong dry light. A human scale place with deliberate strokes visible, wide. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "乾いた日差しの中の古い洗濯場",
        "en": "An old washhouse in dry sunlight"
      }
    },
    {
      "id": "CI-28",
      "title_ja": "点描ガッシュの幻想童話",
      "title_en": "Stippled Gouache Fable",
      "category": "空間と物語",
      "summary": "素朴な森や集落を、点や短い筆触の反復と不透明な色の重なりで描く。",
      "techniques": [
        "ガッシュ",
        "装飾点描",
        "絵本の造形",
        "幻想風景"
      ],
      "image_file": "images/CI-28.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "素朴な森や集落を、点や短い筆触の反復と不透明な色の重なりで描く。青い杉の葉や枝に無数の点と短い線が集まり、暖色の丸い家と小さな人物の輪郭が浮かぶ。遠景と手前で点の濃さが変わり、触れそうな絵肌が小さな暮らしに奥行きをつくる。",
      "approved_image_observation_ja": "青い杉の葉や枝に無数の点と短い線が集まり、暖色の丸い家と小さな人物の輪郭が浮かぶ。遠景と手前で点の濃さが変わり、触れそうな絵肌が小さな暮らしに奥行きをつくる。",
      "core_features": {
        "ja": [
          "丸みのある絵本の造形を、不透明なガッシュの点打ちと短い塗り跡の密度で組み立てる。",
          "粒の集まりで葉・地面・構造物などの表面を描き分け、主題のまわりには尺度を示す小さな暮らしの痕跡を描き込む。"
        ],
        "en": [
          "Build rounded storybook forms by varying the density of opaque gouache stipples and short paint marks.",
          "Cluster the marks differently for foliage, ground, and structures, and include small signs of daily life around the subject to establish scale."
        ]
      },
      "style_prompt": {
        "ja": "丸みのある絵本の造形を、不透明なガッシュの点打ちと短い塗り跡の密度で組み立てる。粒の集まりで葉・地面・構造物などの表面を描き分け、主題のまわりには尺度を示す小さな暮らしの痕跡を描き込む。",
        "en": "Build rounded storybook forms by varying the density of opaque gouache stipples and short paint marks. Cluster the marks differently for foliage, ground, and structures, and include small signs of daily life around the subject to establish scale."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "小さな暮らしが入り込んだ奥行きのある絵本の世界",
            "MOOD": "静かで細部を見つけたくなる",
            "COLOR": "くすんだ青緑、苔色、黄土と琥珀の灯",
            "COMPOSITION": "丸い目印の形を点描の密集に散らし、遠景へ密度を落とす",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A layered storybook setting with signs of small-scale life",
            "MOOD": "Quiet, with details to discover",
            "COLOR": "Muted teal, moss, ochre, and amber light",
            "COMPOSITION": "Scatter rounded landmarks amid dense stippling and ease the density into the distance",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A village of round ochre bee-huts hangs among the branches of a vast blue cedar, and a tiny beekeeper carries a lantern. Hand-painted picture-book illustration, dense stippled matte gouache, dots and dashes stand for leaves and evening insects, rounded childlike shapes, muted teal, moss and amber crowd the page with tactile grain. Landscape, quiet and intricate. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "遠浅の川を渡る小さな屋形舟の集落",
        "en": "A settlement of tiny cabin boats crossing a shallow river"
      }
    },
    {
      "id": "CI-29",
      "title_ja": "バウハウス・フォトモンタージュ",
      "title_en": "Bauhaus Photomontage",
      "category": "グラフィックとコラージュ",
      "summary": "立体感のある写真の断片と、硬質な抽象色面を一枚の誌面に同居させる。",
      "techniques": [
        "写真製版",
        "幾何構成",
        "抽象色面",
        "エディトリアル"
      ],
      "image_file": "images/CI-29.jpg",
      "image_dimensions": [
        1050,
        1400
      ],
      "definition_ja": "立体感のある写真の断片と、硬質な抽象色面を一枚の誌面に同居させる。手の灰色の立体と貝の縞は写真に近く、貝の縁から海の断片が切り継がれる。赤・黄の円と矩形は切断や重なりを受け持ち、平面と写真の陰影が一つの構図になる。",
      "approved_image_observation_ja": "手の灰色の立体と貝の縞は写真に近く、貝の縁から海の断片が切り継がれる。赤・黄の円と矩形は切断や重なりを受け持ち、平面と写真の陰影が一つの構図になる。",
      "core_features": {
        "ja": [
          "写真に近いモノクロの断片を切り抜き、円・矩形・直線のフラットな色紙に重ねたり切り継いだりして、一つの主題を作る。",
          "写真の階調と幾何学色面の明瞭な境を残し、控えめなオフセット印刷の絵肌でバウハウス調の構成にまとめる。"
        ],
        "en": [
          "Cut out photographic grayscale fragments and overlap or splice them with flat circles, rectangles, and straight strips of colored paper to create one subject.",
          "Keep the boundary between photographic tonal modeling and geometric color planes crisp, unifying the Bauhaus-like composition with subtle offset-print texture."
        ]
      },
      "style_prompt": {
        "ja": "写真に近いモノクロの断片を切り抜き、円・矩形・直線のフラットな色紙に重ねたり切り継いだりして、一つの主題を作る。写真の階調と幾何学色面の明瞭な境を残し、控えめなオフセット印刷の絵肌でバウハウス調の構成にまとめる。",
        "en": "Cut out photographic grayscale fragments and overlap or splice them with flat circles, rectangles, and straight strips of colored paper to create one subject. Keep the boundary between photographic tonal modeling and geometric color planes crisp, unifying the Bauhaus-like composition with subtle offset-print texture."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "写真の断片を色紙で切り継ぐ編集イラスト",
            "MOOD": "理知的で静かな緊張感",
            "COLOR": "写真はモノクロ、色紙は赤、黄土、クリーム",
            "COMPOSITION": "切り継ぎの線と幾何学形の縁が何か所かで揃うようにする",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "An editorial image splicing photographic fragments with colored paper",
            "MOOD": "Measured, with quiet visual tension",
            "COLOR": "Grayscale photographs and red, ochre, and cream paper",
            "COMPOSITION": "Align seams and geometric edges at a few points in the composition",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A complete editorial illustration about slowing down: one black-and-white carved marble hand holds a realistic seashell, sliced and integrated with 1920s Bauhaus photomontage of primary red, pale cream and ochre discs and rectilinear flat paper shapes. Crisp measured composition, offset-press texture, nuanced photographic grayscale modeling. No typography. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "都市の時刻を題材にした駅時計と歩行者の影",
        "en": "A station clock and pedestrian shadows in an illustration about urban time"
      }
    },
    {
      "id": "CI-30",
      "title_ja": "モード・グラフィック",
      "title_en": "Graphic Fashion Illustration",
      "category": "グラフィックとコラージュ",
      "summary": "服の仕立てとポーズを描くファッション画に、ポスターの色面と勢いのある輪郭を重ねる。",
      "techniques": [
        "ファッション素描",
        "アニメ造形",
        "マーカー",
        "グラフィック"
      ],
      "image_file": "images/CI-30.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "服の仕立てとポーズを描くファッション画に、ポスターの色面と勢いのある輪郭を重ねる。細長い脚と歩幅が紙の白を大きく使い、雨衣の折り畳まれた袖や裾は黄の鋭い面になる。細い黒線と青のマーカー跡が衣服の形と歩く向きを補強する。",
      "approved_image_observation_ja": "細長い脚と歩幅が紙の白を大きく使い、雨衣の折り畳まれた袖や裾は黄の鋭い面になる。細い黒線と青のマーカー跡が衣服の形と歩く向きを補強する。",
      "core_features": {
        "ja": [
          "引き伸ばしたランウェイの比率と重心の伝わるポーズで、衣服のシルエットを主役にする。",
          "細く鋭いペン線で縫い目や折れを選び、角のある大きなマーカー色面と少数の流れるアクセントで、モード誌の絵として身振りを強調する。"
        ],
        "en": [
          "Make the garment’s silhouette the focus with elongated runway proportions and a pose that conveys weight.",
          "Select seams and folds with thin, sharp pen lines, using broad angular marker blocks and a few sweeping accents to emphasize gesture in a fashion editorial illustration."
        ]
      },
      "style_prompt": {
        "ja": "引き伸ばしたランウェイの比率と重心の伝わるポーズで、衣服のシルエットを主役にする。細く鋭いペン線で縫い目や折れを選び、角のある大きなマーカー色面と少数の流れるアクセントで、モード誌の絵として身振りを強調する。",
        "en": "Make the garment’s silhouette the focus with elongated runway proportions and a pose that conveys weight. Select seams and folds with thin, sharp pen lines, using broad angular marker blocks and a few sweeping accents to emphasize gesture in a fashion editorial illustration."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "衣服の輪郭と身のこなしが見える余白のある場",
            "MOOD": "堂々として軽快",
            "COLOR": "黄、クロームブルー、オリーブ、象牙色",
            "COMPOSITION": "立ち姿や歩幅を活かし、鋭い面と紙の余白を対置する",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "An open setting that shows garment silhouette and carriage",
            "MOOD": "Assured and brisk",
            "COLOR": "Yellow, chrome blue, olive, and ivory",
            "COMPOSITION": "Use the stance or stride to set sharp color planes against open paper",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. One androgynous adult model in an oversized saffron raincoat with unusual folded sleeves strides through wind in broad platform shoes. High-fashion editorial illustration, elongated runway proportions, thin sharp black pen and lively marker blocks, chromium blue and olive graphic accents, conscious reduction of clothing into angular fitted shapes. Ivory background and confident gestural attitude. Vertical. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "構築的なレイヤードスーツを着て階段を上るモデル",
        "en": "A model in a structured layered suit ascending a stairway"
      }
    },
    {
      "id": "CI-31",
      "title_ja": "紙彫刻ファンタジー",
      "title_en": "Sculpted Paper Fantasy",
      "category": "立体感と素材",
      "summary": "切り抜いた色紙を曲げたり重ねたりして、版画のような面と立体の陰影を両立する。",
      "techniques": [
        "ペーパーカット",
        "重層",
        "紙の繊維",
        "浅い陰影"
      ],
      "image_file": "images/CI-31.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "切り抜いた色紙を曲げたり重ねたりして、版画のような面と立体の陰影を両立する。波や海藻の縁が巻き上がり、鳥の羽と蟹の節が厚紙片の重なりになる。うすい落ち影や切り口の厚みが明るい色面を立体に見せ、海辺全体が同じ素材でできている。",
      "approved_image_observation_ja": "波や海藻の縁が巻き上がり、鳥の羽と蟹の節が厚紙片の重なりになる。うすい落ち影や切り口の厚みが明るい色面を立体に見せ、海辺全体が同じ素材でできている。",
      "core_features": {
        "ja": [
          "厚い色画用紙の切り口・折り曲げ・巻いた縁を使って、主題も周囲も色紙の積層として構成する。",
          "照明の方向をそろえ、小さな段差の落ち影と切り口の厚みを描いて、重なりが場所の奥行きになるようにする。"
        ],
        "en": [
          "Construct both subject and surroundings from layers of thick colored cardstock, showing cut edges, folds, and curled rims.",
          "Keep one light direction so the cast shadows of small steps and the visible thickness of cut edges turn overlapping layers into spatial depth."
        ]
      },
      "style_prompt": {
        "ja": "厚い色画用紙の切り口・折り曲げ・巻いた縁を使って、主題も周囲も色紙の積層として構成する。照明の方向をそろえ、小さな段差の落ち影と切り口の厚みを描いて、重なりが場所の奥行きになるようにする。",
        "en": "Construct both subject and surroundings from layers of thick colored cardstock, showing cut edges, folds, and curled rims. Keep one light direction so the cast shadows of small steps and the visible thickness of cut edges turn overlapping layers into spatial depth."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "重ねた紙で前後を描き分けられる幻想の場",
            "MOOD": "工作の触感がある華やかさ",
            "COLOR": "シーフォームグリーン、桃色、ブラックベリー色",
            "COMPOSITION": "主題を紙片の層の中に置き、縁が巻く箇所と落ち影を広く見せる",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A fantasy setting with clear foreground and background made from layers of paper",
            "MOOD": "Vivid with the tactile quality of paper craft",
            "COLOR": "Seafoam green, pink, and blackberry",
            "COMPOSITION": "Nest the subject among paper layers and show places where edges curl and cast shadows",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. Two tidepool birds explore purple crabs among folded sea lettuce as green waves curl into the scene. An intricate paper-cut fantasy illustration assembled from layered heavy colored cardstock, scalloped cuts, curled rolled edges and tiny shaded bevels. Sculptural depth and a striking palette of seafoam, pink and blackberry. One complete picture, filling the frame. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "温室のガラス屋根に沿って伸びる藤棚と手入れ道具",
        "en": "A wisteria trellis following a greenhouse roof, with gardening tools nearby"
      },
      "subject_guidance": {
        "ja": "厚紙で置き換える小物は、主題欄に元の形と、実際に描く厚紙の層を指定する。",
        "en": "For accessories rendered in cardstock, name the original shape and the paper layers to depict in the subject field.",
        "example": {
          "ja": "中庭で風をはらむ洗濯物。木製の丸頭ペグの形を模した、薄茶の厚紙を重ねた洗濯ばさみで留める。",
          "en": "Laundry billowing in a courtyard, held by clothespins shaped like traditional wooden pegs and visibly built from laminated tan cardstock"
        }
      }
    },
    {
      "id": "CI-32",
      "title_ja": "刺繍絵本",
      "title_en": "Embroidered Picture Book",
      "category": "立体感と素材",
      "summary": "布地に残る織り目と糸の方向で、身近な生き物や道具を温かな絵本の世界に変える。",
      "techniques": [
        "刺繍",
        "布の織り目",
        "絵本の造形",
        "浅浮彫り"
      ],
      "image_file": "images/CI-32.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "布地に残る織り目と糸の方向で、身近な生き物や道具を温かな絵本の世界に変える。ネズミの毛並み、上着、豆の葉では糸の向きと太さが違う。蔓に沿う縫い目と地の麻の目の両方が見え、布の一面に小さな庭の奥行きがある。",
      "approved_image_observation_ja": "ネズミの毛並み、上着、豆の葉では糸の向きと太さが違う。蔓に沿う縫い目と地の麻の目の両方が見え、布の一面に小さな庭の奥行きがある。",
      "core_features": {
        "ja": [
          "麻布調の地に、刺し方と糸の向きを変えて、主題と周囲を一面の手刺繍として描く。",
          "面の光沢にサテンステッチ、曲がる輪郭に鎖状の縫い目、柔らかな箇所に糸の房を使い、親しみのある絵本の造形と役割を結ぶ。"
        ],
        "en": [
          "On a linen-like ground, render subject and surroundings as one field of hand embroidery, varying stitch type and thread direction.",
          "Use satin stitches for sheen across planes, chain-like stitches around curved contours, and tufts in soft areas, matching each stitch to the structure of the inviting storybook forms."
        ]
      },
      "style_prompt": {
        "ja": "麻布調の地に、刺し方と糸の向きを変えて、主題と周囲を一面の手刺繍として描く。面の光沢にサテンステッチ、曲がる輪郭に鎖状の縫い目、柔らかな箇所に糸の房を使い、親しみのある絵本の造形と役割を結ぶ。",
        "en": "On a linen-like ground, render subject and surroundings as one field of hand embroidery, varying stitch type and thread direction. Use satin stitches for sheen across planes, chain-like stitches around curved contours, and tufts in soft areas, matching each stitch to the structure of the inviting storybook forms."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "小さな仕草や道具を見せる絵本の場面",
            "MOOD": "素朴で温かな手仕事",
            "COLOR": "オートミール色の麻布、黄土、若草色",
            "COMPOSITION": "糸が主題の形に沿う所と、縫い目の間の布目が見える所を残す",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "A storybook scene with a small gesture or prop",
            "MOOD": "Simple, warm, and handmade",
            "COLOR": "Oatmeal linen, ochre, and fresh spring green",
            "COMPOSITION": "Show where thread follows the subject’s form and where the weave remains visible between stitches",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A small field mouse dressed in a knitted waistcoat waters peas climbing a rustic trellis. Full-page storybook scene entirely rendered in detailed hand embroidery on oatmeal linen, varied satin stitches and little tufts of thread, chain stitch where outlines turn, warm ochre and vernal green. Tender expressive illustration set at ground level. Square, no text. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "野原で落とし物の手袋を拾うハリネズミ",
        "en": "A hedgehog finding a lost mitten in a meadow"
      }
    },
    {
      "id": "CI-33",
      "title_ja": "シアノタイプ・ドリーム",
      "title_en": "Cyanotype Dream",
      "category": "光と幻想",
      "summary": "白抜きの植物像と濃い青が互いに染み出すように、人物や風景の記憶を描く。",
      "techniques": [
        "シアノタイプ",
        "植物の白抜き",
        "青一色の濃淡",
        "輪郭のにじみ"
      ],
      "image_file": "images/CI-33.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "白抜きの植物像と濃い青が互いに染み出すように、人物や風景の記憶を描く。遊泳者は濃いプルシアンブルーの中に淡く透け、周囲では星形の葉や花が接触焼きらしい白さで浮く。植物と身体に露光の差があり、水と紙のむらが境界をゆるめる。",
      "approved_image_observation_ja": "遊泳者は濃いプルシアンブルーの中に淡く透け、周囲では星形の葉や花が接触焼きらしい白さで浮く。植物と身体に露光の差があり、水と紙のむらが境界をゆるめる。",
      "core_features": {
        "ja": [
          "プルシアンブルーから露光で残った白までで、主題と周囲を一枚のシアノタイプ風フォトグラムにする。",
          "植物などの接触焼きの鋭い脈や縁と、主題の半透明で柔らかな影を重ね、露光差と紙端のむらに像を預ける。"
        ],
        "en": [
          "Render subject and setting as one cyanotype-like photogram, ranging from Prussian blue to reserved white from exposure.",
          "Overlap the sharp veins and edges of contact-printed forms such as leaves with the subject’s soft translucent shadow, letting exposure differences and irregular paper edges shape the image."
        ]
      },
      "style_prompt": {
        "ja": "プルシアンブルーから露光で残った白までで、主題と周囲を一枚のシアノタイプ風フォトグラムにする。植物などの接触焼きの鋭い脈や縁と、主題の半透明で柔らかな影を重ね、露光差と紙端のむらに像を預ける。",
        "en": "Render subject and setting as one cyanotype-like photogram, ranging from Prussian blue to reserved white from exposure. Overlap the sharp veins and edges of contact-printed forms such as leaves with the subject’s soft translucent shadow, letting exposure differences and irregular paper edges shape the image."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "接触で写った形と淡い像が重なる情景",
            "MOOD": "静かで詩的",
            "COLOR": "プルシアンブルー、粉を吹いたような白、淡い銀青",
            "COMPOSITION": "主題の半透明な影と、近くのくっきりした写りを同じ面で重ねる",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "A scene where contact-printed forms overlap a faint image",
            "MOOD": "Quiet and poetic",
            "COLOR": "Prussian blue, chalky white, and pale silver blue",
            "COMPOSITION": "Overlap the translucent main shadow with sharply exposed nearby shapes on the same surface",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A graceful swimmer crosses a pond of star-shaped water lilies, their silhouette softly overlapping the botanical shadows. Cyanotype photogram appearance, chalky pale exposures, Prussian blue depths, unpredictable silver-blue paper edges and contact-printed leaf veins. Quiet poetic contemporary art print, one unified image. Wide. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "薄いガラス風鈴と窓辺のシダの接触像",
        "en": "A thin glass wind chime and the contact image of a fern by a window"
      }
    },
    {
      "id": "CI-34",
      "title_ja": "有機サイケデリック・ポスター",
      "title_en": "Organic Psychedelic Print",
      "category": "グラフィックとコラージュ",
      "summary": "植物、動物、人物の輪郭を波打つ装飾線へつなぎ、色のうねりを一枚のポスターに流す。",
      "techniques": [
        "サイケデリック・ポスター",
        "流線",
        "有機装飾",
        "多色刷り"
      ],
      "image_file": "images/CI-34.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "植物、動物、人物の輪郭を波打つ装飾線へつなぎ、色のうねりを一枚のポスターに流す。赤い鳥の羽の間隔が、背後のうねる日輪やシダの反復につながる。紫の輪郭と橙・緑の色帯が密な画面を動かしつつ、鳥の姿をひとかたまりに保つ。",
      "approved_image_observation_ja": "赤い鳥の羽の間隔が、背後のうねる日輪やシダの反復につながる。紫の輪郭と橙・緑の色帯が密な画面を動かしつつ、鳥の姿をひとかたまりに保つ。",
      "core_features": {
        "ja": [
          "主題のシルエットを明瞭に残しながら、内部の羽・葉・筋などの反復を波打つ輪郭線で周辺の有機的な形へ伝える。",
          "隣り合う色帯を少しずつ振動させ、曲線と重刷り風の粒で1970年代のサイケデリックな印刷画の密度をつくる。"
        ],
        "en": [
          "Keep the main silhouette clear while carrying repeated feathers, leaves, or other marks into surrounding organic forms with undulating contours.",
          "Stagger adjacent color bands in small oscillations, using curves and overprint-like grain for the density of a 1970s psychedelic print."
        ]
      },
      "style_prompt": {
        "ja": "主題のシルエットを明瞭に残しながら、内部の羽・葉・筋などの反復を波打つ輪郭線で周辺の有機的な形へ伝える。隣り合う色帯を少しずつ振動させ、曲線と重刷り風の粒で1970年代のサイケデリックな印刷画の密度をつくる。",
        "en": "Keep the main silhouette clear while carrying repeated feathers, leaves, or other marks into surrounding organic forms with undulating contours. Stagger adjacent color bands in small oscillations, using curves and overprint-like grain for the density of a 1970s psychedelic print."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "主題に呼応して曲がる有機的な形で満ちた場",
            "MOOD": "あふれるような高揚感",
            "COLOR": "濃い紫の輪郭、橙、赤、翡翠色",
            "COMPOSITION": "大きな主題を先に置き、その動きに沿って色帯や植物を波打たせる",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "A setting filled with organic forms that curve in response to the subject",
            "MOOD": "Exuberant and overflowing",
            "COLOR": "Deep purple outlines, orange, red, and jade",
            "COMPOSITION": "Establish a bold subject, then bend the color bands and plant forms along its movement",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A red crow rushes through a gigantic sunburst of lichen, fern and warped moonflowers on a mountaintop. Detailed 1970s psychedelic graphic illustration, sinuous rich purple outlines, orange and jade forms that flow into each other, little chromatic oscillations and silkscreen grain. Exuberant movement, striking legible silhouette. Square, entirely without typography. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "渦を引きながら大きな葉の間を泳ぐエイ",
        "en": "A ray swimming between large leaves and trailing a swirl"
      }
    },
    {
      "id": "CI-35",
      "title_ja": "ミッドセンチュリー幾何童話",
      "title_en": "Mid-Century Geometric Fable",
      "category": "グラフィックとコラージュ",
      "summary": "動物や道具の骨格を円弧や直線まで簡略化し、少数の形を軽快に反復する。",
      "techniques": [
        "幾何抽象",
        "ミッドセンチュリー配色",
        "フラット印刷",
        "動物の記号化"
      ],
      "image_file": "images/CI-35.jpg",
      "image_dimensions": [
        1042,
        1400
      ],
      "definition_ja": "動物や道具の骨格を円弧や直線まで簡略化し、少数の形を軽快に反復する。鳥の胴と翼は弧、脚は細い直線、首やくちばしの隙間は鋭い抜きで読める。カエルと鳥の視線の出会いが、少ない幾何学の形に物語を持たせている。",
      "approved_image_observation_ja": "鳥の胴と翼は弧、脚は細い直線、首やくちばしの隙間は鋭い抜きで読める。カエルと鳥の視線の出会いが、少ない幾何学の形に物語を持たせている。",
      "core_features": {
        "ja": [
          "主題そのものを弧・直線・切り欠きなど少数の非対称な幾何学形に還元し、印刷らしい細かな擦れを平たい色面に残す。",
          "形を減らしても視線や身振り、大小の関係で小さなやり取りが読めるようにし、温かい紙色を構図の一部に使う。"
        ],
        "en": [
          "Reduce the subjects themselves to a few asymmetric geometric forms such as arcs, straight lines, and notches, keeping small printed imperfections in the flat color.",
          "Even with fewer shapes, use eye lines, gestures, and differences in scale to make a small interaction legible, using warm paper as part of the composition."
        ]
      },
      "style_prompt": {
        "ja": "主題そのものを弧・直線・切り欠きなど少数の非対称な幾何学形に還元し、印刷らしい細かな擦れを平たい色面に残す。形を減らしても視線や身振り、大小の関係で小さなやり取りが読めるようにし、温かい紙色を構図の一部に使う。",
        "en": "Reduce the subjects themselves to a few asymmetric geometric forms such as arcs, straight lines, and notches, keeping small printed imperfections in the flat color. Even with fewer shapes, use eye lines, gestures, and differences in scale to make a small interaction legible, using warm paper as part of the composition."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "少ない形で小さなやり取りを描ける絵本の情景",
            "MOOD": "上品でとぼけたユーモア",
            "COLOR": "錆色、青緑、マスタード、黒、クリーム",
            "COMPOSITION": "大きな輪郭と小さな相手を、形の抜きと余白でつなぐ",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "A picture-book setting for a small interaction expressed with few shapes",
            "MOOD": "Elegant, with understated humor",
            "COLOR": "Rust, petrol blue, mustard, black, and cream",
            "COMPOSITION": "Connect a large form with its smaller counterpart through cutouts and open space",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A heron and a small frog interact across three reeds by a pond, their bodies geometrically reduced to deliberate semicircles, straight lines, asymmetric curves and clean angular voids. Elegant mid-century picture-book illustration printed on warm cream with subdued rust, petrol, mustard and black; precise flat portions and small ink imperfections. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "小さなカタツムリをのぞき込むキツネ",
        "en": "A fox peering at a tiny snail"
      }
    },
    {
      "id": "CI-36",
      "title_ja": "影絵木版幻想",
      "title_en": "Shadow-Puppet Woodblock",
      "category": "線描と絵肌",
      "summary": "影絵の黒い造形と木版の奥行きを重ね、動物や風景を少ない色で幻想的に見せる。",
      "techniques": [
        "影絵",
        "木版",
        "平たい遠近",
        "和紙"
      ],
      "image_file": "images/CI-36.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "影絵の黒い造形と木版の奥行きを重ね、動物や風景を少ない色で幻想的に見せる。ムササビは大きく張った黒い影で、白い縁や小さな目だけで姿勢を読ませる。下の谷では巻雲と削ったような稜線が粗い版の色になり、影の前景と木版の遠景が重なる。",
      "approved_image_observation_ja": "ムササビは大きく張った黒い影で、白い縁や小さな目だけで姿勢を読ませる。下の谷では巻雲と削ったような稜線が粗い版の色になり、影の前景と木版の遠景が重なる。",
      "core_features": {
        "ja": [
          "主題を切り抜いた影絵人形のように黒く大きな輪郭へ簡略化し、動きが伝わる最小限の抜きや線を残す。",
          "背景を彫った木版の稜線、反復する曲線、斑のある和紙の刷り色で組み、影の強さと手刷り風景の距離をつくる。"
        ],
        "en": [
          "Simplify the subject into a bold black silhouette like a cut shadow puppet, with only the cutouts or marks needed to show movement.",
          "Build the background from carved woodblock ridges, recurring curves, and mottled inks on washi, separating the bold shadow from the distance of the hand-printed setting."
        ]
      },
      "style_prompt": {
        "ja": "主題を切り抜いた影絵人形のように黒く大きな輪郭へ簡略化し、動きが伝わる最小限の抜きや線を残す。背景を彫った木版の稜線、反復する曲線、斑のある和紙の刷り色で組み、影の強さと手刷り風景の距離をつくる。",
        "en": "Simplify the subject into a bold black silhouette like a cut shadow puppet, with only the cutouts or marks needed to show movement. Build the background from carved woodblock ridges, recurring curves, and mottled inks on washi, separating the bold shadow from the distance of the hand-printed setting."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "手前の影と遠くの木版風景が見える幻想の場",
            "MOOD": "素朴で伸びやかな異界",
            "COLOR": "墨黒、柿色、淡い青緑、古い和紙色",
            "COMPOSITION": "大きな影の輪郭を、遠景の反復と重ならない箇所で読ませる",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "A fantasy setting with a close shadow and distant woodblock scenery",
            "MOOD": "Rustic, spacious, and otherworldly",
            "COLOR": "Ink black, persimmon, pale teal, and aged washi",
            "COMPOSITION": "Keep parts of the bold shadow clear of repeating distant forms so its contour reads",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A flying squirrel cuts a sweeping black silhouette above stylized cloud bands and an ochre river valley. Fuse dramatically simplified paper shadow-puppet animal anatomy with carved woodblock scenery and fine mottled ink on old cream washi; angular pale teal mountains, curling repeated clouds and flat persimmon-colored sky. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "農道の風車の向こうを横切る旅の荷馬車",
        "en": "A traveling wagon crossing in front of a farm-road windmill"
      }
    },
    {
      "id": "CI-37",
      "title_ja": "ハードライト・ノワール",
      "title_en": "Hard-Light Ink Noir",
      "category": "線描と絵肌",
      "summary": "黒のベタ面と刃物のような白線で、街灯や窓の光を硬質に描く。",
      "techniques": [
        "劇画インク",
        "ハードライト",
        "ベタ面",
        "白抜き"
      ],
      "image_file": "images/CI-37.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "黒のベタ面と刃物のような白線で、街灯や窓の光を硬質に描く。鉄道アーチの中の二人は白い光の三角と黒い影で読める。濡れた路面や車に走る細い白も、同じ強い光の向きに沿っている。",
      "approved_image_observation_ja": "鉄道アーチの中の二人は白い光の三角と黒い影で読める。濡れた路面や車に走る細い白も、同じ強い光の向きに沿っている。",
      "core_features": {
        "ja": [
          "墨の途切れない黒い影を大きく確保し、硬い光が切り出した鋭い白の形と黒の中の細い抜き線で、人物や構造を読ませる。",
          "一つの強い光源から反射や逆光の形を導き、白黒の幾何学構成でノワールの一場面を描く。"
        ],
        "en": [
          "Preserve broad, uninterrupted black ink shadows, making figures and structures legible through sharp shapes cut out by hard light and fine white marks inside the dark.",
          "Derive reflections and backlit shapes from one strong light source, using the geometry of black and white to stage a noir moment."
        ]
      },
      "style_prompt": {
        "ja": "墨の途切れない黒い影を大きく確保し、硬い光が切り出した鋭い白の形と黒の中の細い抜き線で、人物や構造を読ませる。一つの強い光源から反射や逆光の形を導き、白黒の幾何学構成でノワールの一場面を描く。",
        "en": "Preserve broad, uninterrupted black ink shadows, making figures and structures legible through sharp shapes cut out by hard light and fine white marks inside the dark. Derive reflections and backlit shapes from one strong light source, using the geometry of black and white to stage a noir moment."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "一点の硬い光が構造を切り出す場",
            "MOOD": "静かな緊張感",
            "COLOR": "墨黒と紙の白",
            "COMPOSITION": "大きな影の中に焦点となる白を立て、光源と反射をつなぐ",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A place shaped by a single hard light source",
            "MOOD": "Quiet tension",
            "COLOR": "Ink black and paper white",
            "COMPOSITION": "Set a focal white shape inside broad shadows and link the reflections to the light source",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A tall woman in trench coat and a short cab driver meet beneath the white triangular light of a railway arch with no threat. Stark black and white film-noir graphic novel illustration, unbroken India ink shadow masses, razor-sharp reverse strokes and wet pavement highlights, sharp negative-space geometry. Wide view, one picture. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "倉庫の荷捌き口で照明を点検する二人",
        "en": "Two workers checking a lamp at a warehouse loading bay"
      }
    },
    {
      "id": "CI-38",
      "title_ja": "パルプコミック・ハーフトーン",
      "title_en": "Pulp Comic Halftone",
      "category": "グラフィックとコラージュ",
      "summary": "誇張した人物や視点に、網点・退色・版ずれを重ねた古い娯楽誌風の絵。",
      "techniques": [
        "パルプ誌",
        "コミック",
        "網点",
        "退色した多色刷り"
      ],
      "image_file": "images/CI-38.jpg",
      "image_dimensions": [
        1122,
        1400
      ],
      "definition_ja": "誇張した人物や視点に、網点・退色・版ずれを重ねた古い娯楽誌風の絵。振り返る配達人とコートが斜めに広がり、濃い輪郭が急な動作を読ませる。黄ばんだ紙に緑や赤の粒が乗り、暗い側でも網点や版ずれが衣服・壁の調子を作る。",
      "approved_image_observation_ja": "振り返る配達人とコートが斜めに広がり、濃い輪郭が急な動作を読ませる。黄ばんだ紙に緑や赤の粒が乗り、暗い側でも網点や版ずれが衣服・壁の調子を作る。",
      "core_features": {
        "ja": [
          "人物や物体の動きを濃い輪郭線と大きな明暗で切り出し、パルプ・コミックの劇的な一場面にする。",
          "暖かい紙の上で多色の粗い網点とわずかな版ずれを使い、衣服・皮膚・背景の色や中間調を印刷の粒から組み立てる。"
        ],
        "en": [
          "Cut out the action of figures or objects in heavy keylines and strong values, staging a dramatic moment in the manner of a pulp comic.",
          "On warm paper, use coarse multicolor halftone and slight misregistration, building color and midtones in clothing, skin, and surroundings from printed dots."
        ]
      },
      "style_prompt": {
        "ja": "人物や物体の動きを濃い輪郭線と大きな明暗で切り出し、パルプ・コミックの劇的な一場面にする。暖かい紙の上で多色の粗い網点とわずかな版ずれを使い、衣服・皮膚・背景の色や中間調を印刷の粒から組み立てる。",
        "en": "Cut out the action of figures or objects in heavy keylines and strong values, staging a dramatic moment in the manner of a pulp comic. On warm paper, use coarse multicolor halftone and slight misregistration, building color and midtones in clothing, skin, and surroundings from printed dots."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "出来事の直後や直前を描ける物語の場",
            "MOOD": "せわしなく劇的",
            "COLOR": "黄土の紙、くすんだ深紅、オリーブ、孔雀色、暗い輪郭",
            "COMPOSITION": "ひと目で動作が伝わる斜めの流れをつくる",
            "ASPECT_RATIO": "4:5"
          },
          "en": {
            "SCENE": "A narrative setting just before or after an event",
            "MOOD": "Urgent and dramatic",
            "COLOR": "Ochre paper, muted crimson, olive, peacock blue, and dark keylines",
            "COMPOSITION": "Build a diagonal flow that communicates the action at a glance",
            "ASPECT_RATIO": "4:5"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A 1940s private courier in a burnt-umber coat rushes away from an underground printing press with a rolled letter, looking back at a startled worker. Period pulp comic illustration, coarse visible four-color halftone, inky keyline, ochre paper, muted crimson, olive and peacock inks drifting off-register slightly. One dynamic full-page composition, no words. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "上映直前に映写機のフィルムを抱えて走る係員",
        "en": "An attendant running with a reel of film just before a screening"
      }
    },
    {
      "id": "CI-39",
      "title_ja": "パステル色鉛筆の童話",
      "title_en": "Pastel Pencil Storybook",
      "category": "線描と絵肌",
      "summary": "色鉛筆とパステルの粒を残して、小動物や日用品の柔らかな輪郭を重ねる。",
      "techniques": [
        "パステル",
        "色鉛筆",
        "絵本の造形",
        "紙の目"
      ],
      "image_file": "images/CI-39.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "色鉛筆とパステルの粒を残して、小動物や日用品の柔らかな輪郭を重ねる。眠る仔アナグマの毛は細かな色鉛筆の線で、草やイチゴには砕けたパステルの粒が見える。カップや体の縁がやわらかく消え、温かい紙の目が残る。",
      "approved_image_observation_ja": "眠る仔アナグマの毛は細かな色鉛筆の線で、草やイチゴには砕けたパステルの粒が見える。カップや体の縁がやわらかく消え、温かい紙の目が残る。",
      "core_features": {
        "ja": [
          "主題の形や触感を、色鉛筆の短い線の重なりと乾いたパステルの粒で組み立てる。",
          "親しみやすい絵本の形を保ちながら、濃い輪郭を省ける縁では紙の目を残し、描き込みから余白へゆっくりほどく。"
        ],
        "en": [
          "Build the subject’s form and texture from layered short colored-pencil marks and dry pastel crumbs.",
          "Keep the approachable shapes of a storybook, letting selected contours break into the visible paper tooth so detailed areas ease gradually into open space."
        ]
      },
      "style_prompt": {
        "ja": "主題の形や触感を、色鉛筆の短い線の重なりと乾いたパステルの粒で組み立てる。親しみやすい絵本の形を保ちながら、濃い輪郭を省ける縁では紙の目を残し、描き込みから余白へゆっくりほどく。",
        "en": "Build the subject’s form and texture from layered short colored-pencil marks and dry pastel crumbs. Keep the approachable shapes of a storybook, letting selected contours break into the visible paper tooth so detailed areas ease gradually into open space."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "柔らかな触感を至近に感じられる絵本の場面",
            "MOOD": "おだやかで優しい",
            "COLOR": "セージ、モーヴ、温かい黄土、クリーム",
            "COMPOSITION": "主題に筆跡を集め、縁から外を明るい紙の余白にする",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A close storybook setting that brings out tactile surfaces",
            "MOOD": "Gentle and peaceful",
            "COLOR": "Sage, mauve, warm ochre, and cream",
            "COMPOSITION": "Concentrate marks on the subject and soften outward into open bright paper",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A small baby badger curls to sleep against a giant porcelain teacup among strawberries. Storybook colored pencil and crumbly dry pastel, layers of tiny visible strokes, soft edge breathing space and unfilled tooth on cream stock, sage and mauve with warm ochre, tender natural fur stylized just enough for a children's book. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "羊毛の手袋のそばで丸くなる小さなウサギ",
        "en": "A small rabbit curled up beside a wool mitten"
      }
    },
    {
      "id": "CI-40",
      "title_ja": "赤墨の怪奇譚",
      "title_en": "Vermilion Ink Horror",
      "category": "線描と絵肌",
      "summary": "細い黒線、濡れた墨、広い赤の下地で、日常の形に気配や不穏さを加える。",
      "techniques": [
        "怪奇漫画",
        "墨のにじみ",
        "細線",
        "朱のベタ"
      ],
      "image_file": "images/CI-40.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "細い黒線、濡れた墨、広い赤の下地で、日常の形に気配や不穏さを加える。宿の入口には誰もいないが、扉の金属板に細長い影がある。枝や木材の細い引っかき線、黒い滲み、平たく赤い空が、何かの存在を直接示さずに不安を残す。",
      "approved_image_observation_ja": "宿の入口には誰もいないが、扉の金属板に細長い影がある。枝や木材の細い引っかき線、黒い滲み、平たく赤い空が、何かの存在を直接示さずに不安を残す。",
      "core_features": {
        "ja": [
          "不均一な墨のにじみと引っかいたような細線で、見慣れた場所の手触りを描く。",
          "平たい朱の面と塗り残した明るい紙を黒に対置し、影・反射・気配など確かめきれない異変を一つの焦点にして怪奇譚の緊張をつくる。"
        ],
        "en": [
          "Render the tactile detail of a familiar place with uneven ink washes and scratchy fine lines.",
          "Set a flat vermilion field and reserved pale paper against the black, using an uncertain disturbance such as a shadow, reflection, or trace as the focus of an eerie story."
        ]
      },
      "style_prompt": {
        "ja": "不均一な墨のにじみと引っかいたような細線で、見慣れた場所の手触りを描く。平たい朱の面と塗り残した明るい紙を黒に対置し、影・反射・気配など確かめきれない異変を一つの焦点にして怪奇譚の緊張をつくる。",
        "en": "Render the tactile detail of a familiar place with uneven ink washes and scratchy fine lines. Set a flat vermilion field and reserved pale paper against the black, using an uncertain disturbance such as a shadow, reflection, or trace as the focus of an eerie story."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "日常の場所に異変の痕跡がある夕刻の場面",
            "MOOD": "静かだが胸騒ぎがする",
            "COLOR": "墨黒と灰、平たい朱、薄いクリーム",
            "COMPOSITION": "身近な形を暗部で見せ、違和感を小さな一点に残す",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "A familiar place at dusk with a trace of something unusual",
            "MOOD": "Quiet, with a sense of foreboding",
            "COLOR": "Ink black and gray, flat vermilion, and pale cream",
            "COMPOSITION": "Keep ordinary forms legible in the dark and leave one small point of unease",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A narrow rural inn doorway at dusk, a long-limbed shadow in a simple cloak reflected in its bronze doorplate while the step is empty. Japanese horror illustration, irregular black ink wash, tense granular nib scratches and flattened vermilion field, thin cream paper shapes left unpainted. Dread through atmosphere, no violence. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "閉店後の銭湯で湯気の向こうだけに見える影",
        "en": "A shadow that appears only beyond the steam of a closed bathhouse"
      }
    },
    {
      "id": "CI-41",
      "title_ja": "青花磁器イラスト",
      "title_en": "Blue-and-White Porcelain Illustration",
      "category": "装飾と工芸",
      "summary": "白地ににじむコバルトの濃淡と陶磁器の花鳥模様を、現代イラストの造形へ取り込む。",
      "techniques": [
        "染付",
        "呉須の青",
        "釉薬のにじみ",
        "現代線画"
      ],
      "image_file": "images/CI-41.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "白地ににじむコバルトの濃淡と陶磁器の花鳥模様を、現代イラストの造形へ取り込む。鯉の背の濃い青からひれの薄い青へ筆が流れ、花と水の曲線が同じ青で呼応する。白い地を塗り残すことで、釉薬の下に顔料がやわらかく広がるように見える。",
      "approved_image_observation_ja": "鯉の背の濃い青からひれの薄い青へ筆が流れ、花と水の曲線が同じ青で呼応する。白い地を塗り残すことで、釉薬の下に顔料がやわらかく広がるように見える。",
      "core_features": {
        "ja": [
          "磁器を思わせる明るい白地に、呉須の青い筆線と濃淡・滲みだけで主題と周囲を一体に描く。",
          "水や植物などの曲線を主題の身振りに沿わせて装飾のリズムを作り、白地の明るさを生かした一枚の絵にまとめる。"
        ],
        "en": [
          "On a bright porcelain-white ground, paint subject and setting together using only cobalt underglaze-like brush lines, tonal shifts, and bleeds.",
          "Align curves such as water or botanical scrolls with the subject’s gesture, creating an ornamental rhythm in a single picture that makes the most of the luminous white ground."
        ]
      },
      "style_prompt": {
        "ja": "磁器を思わせる明るい白地に、呉須の青い筆線と濃淡・滲みだけで主題と周囲を一体に描く。水や植物などの曲線を主題の身振りに沿わせて装飾のリズムを作り、白地の明るさを生かした一枚の絵にまとめる。",
        "en": "On a bright porcelain-white ground, paint subject and setting together using only cobalt underglaze-like brush lines, tonal shifts, and bleeds. Align curves such as water or botanical scrolls with the subject’s gesture, creating an ornamental rhythm in a single picture that makes the most of the luminous white ground."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "主題と周囲の曲線が流れる装飾的な情景",
            "MOOD": "涼やかで伸びやか",
            "COLOR": "呉須の深い青から薄青、磁器の白",
            "COMPOSITION": "主題の形を回り込む筆線を置き、白地を明部として残す",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "An ornamental scene with curves that flow through subject and surroundings",
            "MOOD": "Cool, bright, and flowing",
            "COLOR": "Deep to pale cobalt underglaze blue and porcelain white",
            "COMPOSITION": "Sweep brushlines around the subject’s forms and retain the white ground as light",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A pair of koi curves round tiny morning-glory blossoms beside a small bridge, shown as one contemporary ornamental illustration derived from blue-and-white porcelain. Flowing cobalt brush lines, watery glaze blooms and creamy porcelain light, fine botanical scroll rhythm, one clean illustrative picture in full bleed, no real plate or photographed object. Square. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "庭を駆ける山犬と風に流れる蔓",
        "en": "A wild dog running through a garden of windblown vines"
      }
    },
    {
      "id": "CI-42",
      "title_ja": "ラバーホース・レトロ",
      "title_en": "Rubber Hose Revival",
      "category": "線描と絵肌",
      "summary": "ゴム管のように曲がる手足と丸いインク線を、紙焼きや古い映画の肌理でまとめる。",
      "techniques": [
        "ラバーホース",
        "アニメ線画",
        "古紙の粒",
        "二色印刷"
      ],
      "image_file": "images/CI-42.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "ゴム管のように曲がる手足と丸いインク線を、紙焼きや古い映画の肌理でまとめる。洋傘は黒い太線で形を取り、腕と脚は関節に縛られない曲線、靴は大きな黒い形。水たまりや走る姿の動線に弾みがあり、薄い街並みと古い紙が芝居の舞台のように引く。",
      "approved_image_observation_ja": "洋傘は黒い太線で形を取り、腕と脚は関節に縛られない曲線、靴は大きな黒い形。水たまりや走る姿の動線に弾みがあり、薄い街並みと古い紙が芝居の舞台のように引く。",
      "core_features": {
        "ja": [
          "主題を表情豊かな初期アニメ風のキャラクターにし、ゴムホースのように曲がる手足と黒く大きな手袋や靴などで動きを読ませる。",
          "太い黒インクのシルエットを温かい古紙と少量の差し色で受け、背景は芝居の書き割りのように軽く描く。"
        ],
        "en": [
          "Turn the subject into an expressive early-animation character, using rubbery limbs and bold black shapes such as oversized gloves or shoes to read the movement.",
          "Set chunky black-ink silhouettes on warm aged paper with a small color accent and render the background lightly like painted stage scenery."
        ]
      },
      "style_prompt": {
        "ja": "主題を表情豊かな初期アニメ風のキャラクターにし、ゴムホースのように曲がる手足と黒く大きな手袋や靴などで動きを読ませる。太い黒インクのシルエットを温かい古紙と少量の差し色で受け、背景は芝居の書き割りのように軽く描く。",
        "en": "Turn the subject into an expressive early-animation character, using rubbery limbs and bold black shapes such as oversized gloves or shoes to read the movement. Set chunky black-ink silhouettes on warm aged paper with a small color accent and render the background lightly like painted stage scenery."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "コミカルな身振りが目立つ舞台風の場所",
            "MOOD": "弾むようでおどけた調子",
            "COLOR": "黒インク、古いクリーム紙、少量の赤",
            "COMPOSITION": "身振りの外形を背景から切り出し、動きの通り道を残す",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A stage-like setting that lets the comic gesture stand out",
            "MOOD": "Bouncy and playful",
            "COLOR": "Black ink, aged cream paper, and sparse red",
            "COMPOSITION": "Separate the outline of the gesture from the setting and give it room to move",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A spirited anthropomorphic umbrella runs ahead of a puddle while holding on to its bowler hat. Original 1930s rubber-hose silhouette, curling noodle arms and dancing boot shapes, chunky black ink on warm old cream paper, tiny scuffed texture and sparse red accents, hand-painted theatrical town street hinted in the distance. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "郵便物を受け取って飛び跳ねる擬人化ポスト",
        "en": "An anthropomorphic mailbox jumping with joy at a delivery"
      }
    },
    {
      "id": "CI-43",
      "title_ja": "ピクセル印象派",
      "title_en": "Pixel Impressionism",
      "category": "空間と物語",
      "summary": "整然とした画素で色を刻みながら、印象派の夕景のように反射や大気を捉える。",
      "techniques": [
        "ピクセルアート",
        "分割色彩",
        "空気遠近",
        "反射"
      ],
      "image_file": "images/CI-43.jpg",
      "image_dimensions": [
        1400,
        788
      ],
      "definition_ja": "整然とした画素で色を刻みながら、印象派の夕景のように反射や大気を捉える。橋も柳も水面の光も同じ大きさの小さな正方形で組まれる。窓色が水面でほぐれ、似た明度の青や紫が隣り合って遠くから柔らかな光に混ざる。",
      "approved_image_observation_ja": "橋も柳も水面の光も同じ大きさの小さな正方形で組まれる。窓色が水面でほぐれ、似た明度の青や紫が隣り合って遠くから柔らかな光に混ざる。",
      "core_features": {
        "ja": [
          "主題から空気・水面まで、揃った小さな正方形ピクセルを集めて形を作る。",
          "近い色を隣り合わせる色のディザリングで光を視覚的に混ぜ、反射や大気遠近を印象派のように扱いながら正方形の粒を読める状態にする。",
          "低解像度のラスターピクセルアートをニアレストネイバーで拡大したように描く。色の切り替わりは必ず正方形の画素全体の境界で起こり、同色の隣接画素はつながって一続きのベタ面になる。色の境目では、二、三色の単色画素を一粒ずつ小さな群で入り交じらせ、離れて見たときに光が柔らかく混ざるようにする。"
        ],
        "en": [
          "Construct forms from clusters of uniformly small square pixels, from subject to air and water.",
          "Use color dithering between neighboring hues to mix light optically, treating reflections and atmospheric depth like an Impressionist while keeping the square units legible.",
          "Render this as low-resolution raster pixel art enlarged with crisp nearest-neighbor scaling. Every color change happens at the edge of a whole square pixel. Adjacent pixels of the same color merge into a continuous solid shape. At transitions, interleave two or three solid colors in small clusters of single pixels to give the light a soft glow at a distance."
        ]
      },
      "style_prompt": {
        "ja": "主題から空気・水面まで、揃った小さな正方形ピクセルを集めて形を作る。近い色を隣り合わせる色のディザリングで光を視覚的に混ぜ、反射や大気遠近を印象派のように扱いながら正方形の粒を読める状態にする。 低解像度のラスターピクセルアートをニアレストネイバーで拡大したように描く。色の切り替わりは必ず正方形の画素全体の境界で起こり、同色の隣接画素はつながって一続きのベタ面になる。色の境目では、二、三色の単色画素を一粒ずつ小さな群で入り交じらせ、離れて見たときに光が柔らかく混ざるようにする。",
        "en": "Construct forms from clusters of uniformly small square pixels, from subject to air and water. Use color dithering between neighboring hues to mix light optically, treating reflections and atmospheric depth like an Impressionist while keeping the square units legible. Render this as low-resolution raster pixel art enlarged with crisp nearest-neighbor scaling. Every color change happens at the edge of a whole square pixel. Adjacent pixels of the same color merge into a continuous solid shape. At transitions, interleave two or three solid colors in small clusters of single pixels to give the light a soft glow at a distance."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "光や反射が豊かな奥行きのある情景",
            "MOOD": "静かにきらめく",
            "COLOR": "黄緑・橙の光、紫と藍の環境色",
            "COMPOSITION": "遠景と近景に異なる色群を置き、光が空間を渡る様子を見せる",
            "ASPECT_RATIO": "16:9"
          },
          "en": {
            "SCENE": "A layered setting with rich light or reflections",
            "MOOD": "Quietly shimmering",
            "COLOR": "Yellow-green and orange lights with purple and indigo surroundings",
            "COMPOSITION": "Use distinct color clusters in near and far planes to show light traveling through the scene",
            "ASPECT_RATIO": "16:9"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A small wooden footbridge on a pond with green-orange city windows reflecting just after sunset. A painterly impressionist landscape composed entirely of clearly visible square pixel clusters of consistent small size, chromatic impressionist light, color dithering and bright lavender reflected flecks. No UI, letters or game sprites. Wide landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "夕立のあとに灯る山の駅のホーム",
        "en": "A mountain railway platform lighting up after a passing shower"
      }
    },
    {
      "id": "CI-44",
      "title_ja": "レトロ宇宙パルプ",
      "title_en": "Retrofuturist Space Pulp",
      "category": "空間と物語",
      "summary": "古いSF表紙のつやと大きな明暗で、機械や惑星を誇張した色と形に描く。",
      "techniques": [
        "レトロSF表紙",
        "エアブラシ",
        "艶のある色面",
        "強い陰影"
      ],
      "image_file": "images/CI-44.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "古いSF表紙のつやと大きな明暗で、機械や惑星を誇張した色と形に描く。球のヘルメットと宇宙船のフィンに、磨いた塗りのなめらかな明暗がある。宇宙飛行士が抱える容器に細かな物語を置きつつ、背後の巨大な惑星と模型めいた機体が古いSFの未来像を作る。",
      "approved_image_observation_ja": "球のヘルメットと宇宙船のフィンに、磨いた塗りのなめらかな明暗がある。宇宙飛行士が抱える容器に細かな物語を置きつつ、背後の巨大な惑星と模型めいた機体が古いSFの未来像を作る。",
      "core_features": {
        "ja": [
          "1950年代のSF文庫を思わせる丸い機器や流線形を、宇宙を舞台にした一場面の中で描く。",
          "エアブラシ調のなめらかな塗りと鋭い反射で形を立て、手前の身近な作業や道具と巨大な天体・宇宙建造物の尺度差を一枚に収める。"
        ],
        "en": [
          "Stage a spacefaring scene with rounded hardware and streamlined shapes reminiscent of 1950s science-fiction paperbacks.",
          "Model form with smooth airbrushed color and sharp highlights, placing familiar work or tools in the foreground against the scale of a vast celestial body or space structure."
        ]
      },
      "style_prompt": {
        "ja": "1950年代のSF文庫を思わせる丸い機器や流線形を、宇宙を舞台にした一場面の中で描く。エアブラシ調のなめらかな塗りと鋭い反射で形を立て、手前の身近な作業や道具と巨大な天体・宇宙建造物の尺度差を一枚に収める。",
        "en": "Stage a spacefaring scene with rounded hardware and streamlined shapes reminiscent of 1950s science-fiction paperbacks. Model form with smooth airbrushed color and sharp highlights, placing familiar work or tools in the foreground against the scale of a vast celestial body or space structure."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "身近な仕事の手前に壮大な宇宙の背景がある場",
            "MOOD": "明晰で冒険小説のような気配",
            "COLOR": "カーマインの影、ミントの明部、深い藍",
            "COMPOSITION": "装備と手元を読み取りやすくし、奥に大きな天体か構造物を置く",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "An ordinary task set against a vast space backdrop",
            "MOOD": "Bright and adventurous",
            "COLOR": "Carmine shadows, mint highlights, and deep indigo",
            "COMPOSITION": "Keep gear and the immediate task readable and set a large celestial body or structure farther back",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A lunar-cargo pilot in a vintage white spacesuit carries a terrarium down the ladder of a teal and white finned rocket. A 1950s science-fiction paperback cover illustration with airbrushed glossy color, restrained painted gradients, bright carmine shadows and mint highlights, one deep indigo planet dominating the sky. One picture with no text. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "巨大な軌道施設を背に回収コンテナを牽引する作業艇",
        "en": "A workboat towing a salvage container with a vast orbital station behind it"
      }
    },
    {
      "id": "CI-45",
      "title_ja": "にじみと顔料の山水",
      "title_en": "Pigment-Wash Landscape",
      "category": "線描と絵肌",
      "summary": "墨の遠近と水彩のにじみを重ね、雲や岩肌を少しずつ色に溶かす。",
      "techniques": [
        "山水画の空間",
        "透明水彩",
        "墨",
        "粒状顔料"
      ],
      "image_file": "images/CI-45.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "墨の遠近と水彩のにじみを重ね、雲や岩肌を少しずつ色に溶かす。手前の松や岩には乾いた細かい筆目があり、奥の峰は桃色と灰紫の雲に輪郭を失う。水彩の粒が霧の溜まりや赤い空で見え、墨の遠近と色のにじみが同じ谷の深さを作っている。",
      "approved_image_observation_ja": "手前の松や岩には乾いた細かい筆目があり、奥の峰は桃色と灰紫の雲に輪郭を失う。水彩の粒が霧の溜まりや赤い空で見え、墨の遠近と色のにじみが同じ谷の深さを作っている。",
      "core_features": {
        "ja": [
          "手前の岩や樹木の乾筆から遠くの薄墨へ段階をつくり、霧の余白に稜線を消す山水の遠近で風景を描く。",
          "水彩顔料の粒や溜まりを雲・霧・湿った画面の一部に残し、色のにじみそのものが距離の違いを生むようにする。"
        ],
        "en": [
          "Build landscape recession in the manner of East Asian ink painting, graduating from dry-brushed foreground rocks or trees to pale washes and losing distant ridges in open mist.",
          "Leave watercolor granulation and pooled pigment in clouds, mist, and other wet passages, using the bleeding color itself to establish distance."
        ]
      },
      "style_prompt": {
        "ja": "手前の岩や樹木の乾筆から遠くの薄墨へ段階をつくり、霧の余白に稜線を消す山水の遠近で風景を描く。水彩顔料の粒や溜まりを雲・霧・湿った画面の一部に残し、色のにじみそのものが距離の違いを生むようにする。",
        "en": "Build landscape recession in the manner of East Asian ink painting, graduating from dry-brushed foreground rocks or trees to pale washes and losing distant ridges in open mist. Leave watercolor granulation and pooled pigment in clouds, mist, and other wet passages, using the bleeding color itself to establish distance."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "低い霧が地形を隔てる奥行きのある風景",
            "MOOD": "静かな雄大さ",
            "COLOR": "セピア、焼けた朱、桃色、灰紫",
            "COMPOSITION": "乾いた暗い近景から、滲む淡い遠景へ見せ場を段階的に置く",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A layered landscape whose terrain is separated by low mist",
            "MOOD": "Quiet grandeur",
            "COLOR": "Sepia, burnt vermilion, peach, and gray-lavender",
            "COMPOSITION": "Stage the scene from a dark dry-brushed foreground to pale, bleeding distance",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A narrow terraced path and tiny roofed bridge skirt a forest of wind-shaped pines above a cloud-filled gorge. Contemporary painted landscape integrating East Asian ink-wash recession and watercolor pigment granulation, dark dry-brush trunks and sepia rocks dissolving into mist, cloud pools of burnt vermilion, peach and gray lavender. Glint of a water snake far below. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "霧に半ば隠れた火山湖と黒い崖",
        "en": "A volcanic lake and black cliffs half hidden by mist"
      }
    },
    {
      "id": "CI-46",
      "title_ja": "コラグラフ・パターン",
      "title_en": "Collagraph Pattern Play",
      "category": "グラフィックとコラージュ",
      "summary": "単純化した動植物の形に、太い縞や擦れなど異なる版の手触りを詰め込む。",
      "techniques": [
        "コラグラフ風",
        "版の地紋",
        "色面",
        "動植物の単純化"
      ],
      "image_file": "images/CI-46.jpg",
      "image_dimensions": [
        1254,
        1254
      ],
      "definition_ja": "単純化した動植物の形に、太い縞や擦れなど異なる版の手触りを詰め込む。蛸の脚では紫と黒の太い縞、胴では木目のような線が触れるように見える。イソギンチャクや海底も異なる刷り模様で、重なる色より各色面の内部の手触りで形を際立たせる。",
      "approved_image_observation_ja": "蛸の脚では紫と黒の太い縞、胴では木目のような線が触れるように見える。イソギンチャクや海底も異なる刷り模様で、重なる色より各色面の内部の手触りで形を際立たせる。",
      "core_features": {
        "ja": [
          "太く切り抜いたような平たい形に、版に貼った素材から刷り取ったような木目・縞・粗い擦れを描き分ける。",
          "反復する模様を足や葉など形の向きに合わせてぶつけたり止めたりし、グラデーションを使わず色面の手触りで遊ぶ。"
        ],
        "en": [
          "Give bold, cutout-like flat shapes distinct wood grain, stripes, and rough scuffs as if printed from materials collaged onto a plate.",
          "Run repeated patterns along the direction of a limb, leaf, or other form, letting them collide or stop at edges and using tactile color planes without gradients."
        ]
      },
      "style_prompt": {
        "ja": "太く切り抜いたような平たい形に、版に貼った素材から刷り取ったような木目・縞・粗い擦れを描き分ける。反復する模様を足や葉など形の向きに合わせてぶつけたり止めたりし、グラデーションを使わず色面の手触りで遊ぶ。",
        "en": "Give bold, cutout-like flat shapes distinct wood grain, stripes, and rough scuffs as if printed from materials collaged onto a plate. Run repeated patterns along the direction of a limb, leaf, or other form, letting them collide or stop at edges and using tactile color planes without gradients."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "異なる刷り模様を一画面で見せられる遊び心のある場",
            "MOOD": "陽気で大胆",
            "COLOR": "珊瑚色、青緑、プラム、サフラン",
            "COMPOSITION": "主題を大きな形で取り、異なる模様が接する箇所をつくる",
            "ASPECT_RATIO": "1:1"
          },
          "en": {
            "SCENE": "A playful setting that shows different printed patterns together",
            "MOOD": "Cheerful and bold",
            "COLOR": "Coral, teal, plum, and saffron",
            "COMPOSITION": "Build the subject from large shapes and let different patterns meet at their edges",
            "ASPECT_RATIO": "1:1"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A big black-and-purple octopus dancing near a green anemone on a mustard seabed. Playful modern collagraph illustration with broad bold cut shapes, alternating repeated stripes, coarse woodgrain patterns and tiny imperfect dry ink marks colliding inside the shapes, like printed material collage. Coral, teal, plum, saffron, no shading gradients. Square. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "縞のあるイモムシと葉の穴のある菜園",
        "en": "A striped caterpillar and its chewed leaves in a vegetable garden"
      }
    },
    {
      "id": "CI-47",
      "title_ja": "浮世絵セルアニメ",
      "title_en": "Ukiyo-e Cel Anime",
      "category": "装飾と工芸",
      "summary": "セルアニメの人物を色木版の線とぼかしへなじませ、古い紙に現代的な表情を残す。",
      "techniques": [
        "浮世絵の色木版",
        "セルアニメ",
        "ぼかし摺り",
        "和紙"
      ],
      "image_file": "images/CI-47.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "セルアニメの人物を色木版の線とぼかしへなじませ、古い紙に現代的な表情を残す。配達人の顔と動きは現代アニメの形だが、波・衣服・家並みを彫りのある輪郭と版の色が通る。藍から淡い青へ移る波際や、夕空の橙と和紙のざらつきに木版の景色がある。",
      "approved_image_observation_ja": "配達人の顔と動きは現代アニメの形だが、波・衣服・家並みを彫りのある輪郭と版の色が通る。藍から淡い青へ移る波際や、夕空の橙と和紙のざらつきに木版の景色がある。",
      "core_features": {
        "ja": [
          "現代のセルアニメらしい表情と仕草を保ちつつ、人物から景色まで彫った主版線と重ねた色木版の色面で統一する。",
          "和紙の粒と刷りむらを色の中に残し、水面や空など広い面の一部に刷りのぼかしを使って奥行きをつくる。"
        ],
        "en": [
          "Preserve the expressions and gestures of modern cel anime while unifying figures and setting with carved keyblock contours and layered color-woodblock shapes.",
          "Keep washi grain and uneven ink within the colors, using printed bokashi gradation in selected broad planes such as water or sky to create depth."
        ]
      },
      "style_prompt": {
        "ja": "現代のセルアニメらしい表情と仕草を保ちつつ、人物から景色まで彫った主版線と重ねた色木版の色面で統一する。和紙の粒と刷りむらを色の中に残し、水面や空など広い面の一部に刷りのぼかしを使って奥行きをつくる。",
        "en": "Preserve the expressions and gestures of modern cel anime while unifying figures and setting with carved keyblock contours and layered color-woodblock shapes. Keep washi grain and uneven ink within the colors, using printed bokashi gradation in selected broad planes such as water or sky to create depth."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "人物のしぐさが景色に溶け込む生活の場",
            "MOOD": "溌剌として懐かしい",
            "COLOR": "藍、柿色、和紙の生成り",
            "COMPOSITION": "動作の輪郭を読みやすくし、人物と地景に同じ主版線の質感を通す",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "An everyday setting where a figure’s gesture inhabits the landscape",
            "MOOD": "Lively and nostalgic",
            "COLOR": "Indigo, persimmon, and natural washi",
            "COMPOSITION": "Keep the gesture clear and use the same carved keyline quality for figure and setting",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A young adult woman delivering rice bowls to a harbor village runs along a quay with fluttering indigo jacket and bandana. Clean contemporary anime features and a historical ukiyo-e color-woodblock treatment throughout, beautifully carved black keyblock lines, brushed bokashi gradient in the waves, old rice paper, persimmon and indigo. Widely framed in portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "川辺で凧の糸を繰る職人",
        "en": "A kite maker paying out a line by the river"
      }
    },
    {
      "id": "CI-48",
      "title_ja": "白黒水墨アニメ",
      "title_en": "Monochrome Ink-Wash Anime",
      "category": "線描と絵肌",
      "summary": "澄んだアニメの顔立ちを、広い黒面や墨がかすれて消える白地と組み合わせる。",
      "techniques": [
        "アニメ造形",
        "水墨",
        "掠れ",
        "黒のベタ面"
      ],
      "image_file": "images/CI-48.jpg",
      "image_dimensions": [
        933,
        1400
      ],
      "definition_ja": "澄んだアニメの顔立ちを、広い黒面や墨がかすれて消える白地と組み合わせる。顔や手の近くは髪の毛まで細線で読める一方、羽織の動きは大きな黒い筆跡になり、飛ぶ鳥や水へ薄墨と飛沫が続く。上の空を白く空けることで、黒のかたまりが動く。",
      "approved_image_observation_ja": "顔や手の近くは髪の毛まで細線で読める一方、羽織の動きは大きな黒い筆跡になり、飛ぶ鳥や水へ薄墨と飛沫が続く。上の空を白く空けることで、黒のかたまりが動く。",
      "core_features": {
        "ja": [
          "現代アニメの主題の顔・手・形の要点を細い墨線で明瞭に描き、衣服や動く大きな面を黒い墨の塊と乾筆に変える。",
          "黒と薄墨だけで飛沫やにじみをつなぎ、紙の白を光と空気として残す。大きな墨の形と繊細な線の差で動きを出す。"
        ],
        "en": [
          "Draw a contemporary anime subject’s face, hands, and key forms in clear fine ink lines, turning clothing and large moving planes into black masses and dry-brush marks.",
          "Connect splashes and bleeds using only black and diluted ink, keeping white paper as light and air. Use the difference between broad ink masses and fine lines to convey movement."
        ]
      },
      "style_prompt": {
        "ja": "現代アニメの主題の顔・手・形の要点を細い墨線で明瞭に描き、衣服や動く大きな面を黒い墨の塊と乾筆に変える。黒と薄墨だけで飛沫やにじみをつなぎ、紙の白を光と空気として残す。大きな墨の形と繊細な線の差で動きを出す。",
        "en": "Draw a contemporary anime subject’s face, hands, and key forms in clear fine ink lines, turning clothing and large moving planes into black masses and dry-brush marks. Connect splashes and bleeds using only black and diluted ink, keeping white paper as light and air. Use the difference between broad ink masses and fine lines to convey movement."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "黒い墨の動きと白い空気が同居する情景",
            "MOOD": "凛とした静けさの中の躍動",
            "COLOR": "墨黒、薄墨、紙の白",
            "COMPOSITION": "主題に大きな黒の形を置き、周囲に白の余地を残す",
            "ASPECT_RATIO": "2:3"
          },
          "en": {
            "SCENE": "A scene with moving dark ink and expanses of open white",
            "MOOD": "Poised, with movement inside the stillness",
            "COLOR": "Ink black, diluted gray, and paper white",
            "COMPOSITION": "Anchor the subject with a broad black form and leave open white space around it",
            "ASPECT_RATIO": "2:3"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A dignified adult dancer in a flowing coat pauses while three cranes cross a white winter river. Modern anime face and hands with elegant fine lines; rich splashy black ink and dry brush catch the fabric, unfilled pale paper for snow and blank sky, one black shape anchoring the composition. Ink-wash values only, sophisticated brushwork. Portrait. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "濡れた石段で大布を広げる人",
        "en": "A person unfurling a large cloth on wet stone steps"
      }
    },
    {
      "id": "CI-49",
      "title_ja": "スピード・スクリーンプリント",
      "title_en": "Speed Screenprint",
      "category": "グラフィックとコラージュ",
      "summary": "斜めのベタ面と階調を刻む点描で、スポーツや物体の速さをグラフィックに見せる。",
      "techniques": [
        "シルクスクリーン風",
        "点描",
        "斜線",
        "劇画の立体感"
      ],
      "image_file": "images/CI-49.jpg",
      "image_dimensions": [
        1400,
        933
      ],
      "definition_ja": "斜めのベタ面と階調を刻む点描で、スポーツや物体の速さをグラフィックに見せる。自転車選手が前後に重なり、手前の腕と車輪から後方の小さな輪郭へ速度の方向がそろう。赤・黄・黒の太い斜線と、顔や腕に残る疎らな網点が筋肉と遠近を出している。",
      "approved_image_observation_ja": "自転車選手が前後に重なり、手前の腕と車輪から後方の小さな輪郭へ速度の方向がそろう。赤・黄・黒の太い斜線と、顔や腕に残る疎らな網点が筋肉と遠近を出している。",
      "core_features": {
        "ja": [
          "コミック調の重さのある輪郭を重なり・短縮遠近・形の大小で組み、主題の速度を読ませる。",
          "少数の強い刷り色と勢いのあるスクリーンプリント風の方向線を動きに沿わせ、疎らな網点で限られた面の立体を作る。"
        ],
        "en": [
          "Build weighty comic-book contours through overlap, foreshortening, and changes in scale so the subject’s speed is legible.",
          "Direct a few bold ink colors and screenprint-like streaks along that movement, using sparse dots to model selected planes."
        ]
      },
      "style_prompt": {
        "ja": "コミック調の重さのある輪郭を重なり・短縮遠近・形の大小で組み、主題の速度を読ませる。少数の強い刷り色と勢いのあるスクリーンプリント風の方向線を動きに沿わせ、疎らな網点で限られた面の立体を作る。",
        "en": "Build weighty comic-book contours through overlap, foreshortening, and changes in scale so the subject’s speed is legible. Direct a few bold ink colors and screenprint-like streaks along that movement, using sparse dots to model selected planes."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "速さが輪郭の重なりに表れる一瞬",
            "MOOD": "前へ押し出す力と張りつめた集中",
            "COLOR": "黄、赤、墨黒、クリーム",
            "COMPOSITION": "主動作の向きと斜線をそろえ、前後の形が重なる余地を作る",
            "ASPECT_RATIO": "3:2"
          },
          "en": {
            "SCENE": "A moment where speed shows in overlapping silhouettes",
            "MOOD": "Propulsive and intensely focused",
            "COLOR": "Yellow, red, ink black, and cream",
            "COMPOSITION": "Align diagonal streaks with the main action and allow the forms to overlap in depth",
            "ASPECT_RATIO": "3:2"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A tight group of track cyclists sprints around a banked velodrome turn, one glancing across the wheels. Sculpted comic-book silhouettes in yellow, red, ink black and cream, bold diagonal screenprint marks, sparse dot tone modeling reminiscent of graphic pointillism, tight lit face and simple dynamic shapes. Single poster-sized image without typography. Landscape. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "河川コースのカーブを回る二人のカヤック選手",
        "en": "Two sprint kayakers rounding a bend on a river course"
      }
    },
    {
      "id": "CI-50",
      "title_ja": "雨の物語画",
      "title_en": "Rain-Soaked Story Painting",
      "category": "空間と物語",
      "summary": "深い中間色の背景に細かな雨と温い灯りを重ね、日常のひとこまに物語を感じさせる。",
      "techniques": [
        "手描き風背景",
        "薄塗りの絵肌",
        "雨の粒",
        "抑えた暖色光"
      ],
      "image_file": "images/CI-50.jpg",
      "image_dimensions": [
        989,
        1400
      ],
      "definition_ja": "深い中間色の背景に細かな雨と温い灯りを重ね、日常のひとこまに物語を感じさせる。街灯の淡い光を雨の筋と濡れた地面が受け止め、屋根と遠い斜面は透明な青緑の雨に隔てられる。木の傷み、葉や紫陽花、ベンチ下の猫の小さな気配が、ありふれた待ち場を物語にしている。",
      "approved_image_observation_ja": "街灯の淡い光を雨の筋と濡れた地面が受け止め、屋根と遠い斜面は透明な青緑の雨に隔てられる。木の傷み、葉や紫陽花、ベンチ下の猫の小さな気配が、ありふれた待ち場を物語にしている。",
      "core_features": {
        "ja": [
          "身近な場所を手描きアニメの背景画として描き、透明な雨の筋や雨の幕を前景から遠景まで重ねる。",
          "濡れた地面の反射を一つの穏やかな灯りへ結び、ガッシュの小筆や木・葉・泥の観察描写で、人や生き物の控えめな物語の気配を残す。"
        ],
        "en": [
          "Paint an ordinary place as a hand-painted anime background, layering translucent rain streaks and veils from foreground into distance.",
          "Link wet ground reflections to one gentle light and use small gouache dabs and close observations of wood, foliage, or mud to suggest a quiet human or animal story."
        ]
      },
      "style_prompt": {
        "ja": "身近な場所を手描きアニメの背景画として描き、透明な雨の筋や雨の幕を前景から遠景まで重ねる。濡れた地面の反射を一つの穏やかな灯りへ結び、ガッシュの小筆や木・葉・泥の観察描写で、人や生き物の控えめな物語の気配を残す。",
        "en": "Paint an ordinary place as a hand-painted anime background, layering translucent rain streaks and veils from foreground into distance. Link wet ground reflections to one gentle light and use small gouache dabs and close observations of wood, foliage, or mud to suggest a quiet human or animal story."
      },
      "customizable_prompt": {
        "template": {
          "ja": "主題　{{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\n画風の中核を優先し、以下の希望はその範囲で反映する。衝突する部分は、主題の識別点を残して画風に合う表現へ最小限調整する。\n場所・情景　{{SCENE}}\n雰囲気　{{MOOD}}\n色彩　{{COLOR}}\n構図　{{COMPOSITION}}\n縦横比（幅:高さ、目安）　{{ASPECT_RATIO}}",
          "en": "Subject: {{SUBJECT}}\n\n{{STYLE_PROMPT}}\n\nPreserve the core style and apply the preferences below within it. Where a preference conflicts, adapt only the conflicting part while keeping the subject recognizable.\nSetting: {{SCENE}}\nMood: {{MOOD}}\nColor: {{COLOR}}\nComposition: {{COMPOSITION}}\nAspect ratio (width:height, suggested): {{ASPECT_RATIO}}"
        },
        "defaults": {
          "ja": {
            "SCENE": "雨に濡れた生活の場所に小さな灯がともる情景",
            "MOOD": "しっとりして親密",
            "COLOR": "夜の青緑と温灰色、灯の淡い黄",
            "COMPOSITION": "地面の反射から灯へ視線を導き、前後を雨の濃さで分ける",
            "ASPECT_RATIO": "3:4"
          },
          "en": {
            "SCENE": "A rain-soaked everyday place with a small light still burning",
            "MOOD": "Rain-softened and intimate",
            "COLOR": "Night teal and warm gray with a pale yellow light",
            "COMPOSITION": "Lead the eye from wet reflections to the lamp and distinguish near and far by the density of rain",
            "ASPECT_RATIO": "3:4"
          }
        }
      },
      "sample_prompt": "Create one standalone finished illustration. A barely inhabited rural bus stop on a wet blue-green night. A friendly small cat waits under a wooden seat beside a pale poured pool of lamplight and wet moss. Strongly hand-painted anime background with tiny gouache dabbed leaves, layered transparent nocturnal drizzle and warm gray undertones, humble observational detail. Eye-level painting, intimate vertical composition. No lettering, logos or watermark.",
      "example_subject": {
        "ja": "雨の夕方にまだ灯る共同の自転車置き場",
        "en": "A communal bicycle shelter still lit on a rainy evening"
      }
    }
  ],
  "trial_examples": [
    {
      "style_id": "CI-16",
      "subject_ja": "金属の映写機",
      "image_file": "trial_examples/CI-16_projector.png",
      "image_dimensions": [
        1254,
        1254
      ],
      "generation_prompt": "正方形。創作イラスト図鑑の独立した完成作例を一枚。描くものは机の上の小型の古い金属製16ミリ映写機。二つの丸いリールを上に並べ、左リールから短いフィルムのリーダーが一点だけ外へ出る。正面左手前のレンズを向けた斜め前方の近景、左上から窓光、背面は無地の広い余白。画面の中央に機械全体を収める。\n大きな外形と影を現代アニメのキーイラストのように大胆に二、三面に省略し、面の内側だけに濃藍の銅版画の刻線の束を置く。刻線は一本ずつ間を空け、面が折れる場所で方向を切り替え、平行線の密度で光と量感を起こす。外周には太く少ない決め線、広い象牙紙の余白。朱を小さな固有色として糸またはフィルムの先に一点。\n題字・文字・ロゴ・額縁・注釈・分割・比較パネルを入れない。",
      "correspondence_ja": "刻線の向きと粗密、象牙紙の余白で金属の面と量感を描く。"
    },
    {
      "style_id": "CI-22",
      "subject_ja": "金属の映写機",
      "image_file": "trial_examples/CI-22_projector.png",
      "image_dimensions": [
        1254,
        1254
      ],
      "generation_prompt": "正方形。創作イラスト図鑑の独立した完成作例を一枚。描くものは机の上の小型の古い金属製16ミリ映写機。二つの丸いリールを上に並べ、左リールから短いフィルムのリーダーが一点だけ外へ出る。正面左手前のレンズを向けた斜め前方の近景、左上から窓光、背面は無地の広い余白。画面の中央に機械全体を収める。\n線が主役の現代エディトリアル・イラスト。細く、迷いのない灰紫インクのペン線を、縮小してもつながりが見える濃さで要所に置く。手前のリールの楕円の一部、レンズ先端の内周、金具の接合のみに迷いない細い濃線。箱の右側面の縁と奥のリールの外周は一部を描き残して紙白へつなぐ。 形の転換点の線と、紙のまま残る広い面をいちばん目立たせる。空いた端に薄い杏と灰藤を狭くひと刷けし、紙に広い無彩の白を残す。輪郭を閉じる一様な線、全体の写実的な立体グラデーション、文字は入れない。",
      "correspondence_ja": "限られた細線と透ける杏・灰藤の淡彩が、輪郭の開いた部分から紙白へつながる。"
    }
  ],
  "tested_style_ids": [
    "CI-04",
    "CI-05",
    "CI-09",
    "CI-14",
    "CI-21",
    "CI-31",
    "CI-43",
    "CI-49"
  ]
};
