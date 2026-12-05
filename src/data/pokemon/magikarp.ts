const no = 20;

export default {
    id: "magikarp",
    name: "コイキング",
    en: "Magikarp",
    no,
    groups: ["公園", "ジャングル", "砂漠", "ビーチ", "海上", "海中", "樹海", "雪原", "洞窟", "遺跡", "抜け道", "リバー", "荒野", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1a.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "ビークイン、ミツハニー、ドダイトス",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5326",
              url: "https://www.youtube.com/watch?v=u1MVVQu7JAY",
            },
            {
              name: "Quentin",
              score: "5245",
              url: "https://www.youtube.com/watch?v=anXL5JOgF-k",
            },
          ],
          steps: [
            { type: "text", content: "カイロスの前にいるヤミカラス2匹にオーブを当てると、ヤミカラスたちがピジョットの元へ向かう。" },
            { type: "text", content: "後ろにあるフラワーにオーブを投げて点灯、ドダイトスを起こす。" },
            { type: "text", content: "ピジョットがヤミカラスによって追い立てられた後、巣の根本にオーブを投げてコイキングを出現させる。" },
            { type: "text", content: "後ろを向き、コイキングが落ちた後の最初のジャンプを中倍率ズームで撮影する。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke1b.png`,
          info: {
            area: "荒野(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: [""],
            others: "ビークイン、ミツハニー、ドダイトス",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5066",
              url: "https://www.youtube.com/watch?v=xVe3Lm6Vgrk",
            },
          ],
          steps: [
            { type: "text", content: "開幕、左前方を飛んでいるさじんのもようのビビヨンにオーブを当てる。" },
            { type: "text", content: "ゼラオラにリンゴをぶつけて起こす。" },
            { type: "text", content: "泉の前でコイキングが跳ねているところを撮影。" },
          ]
        },
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2a.png`,
          info: {
            area: "ジャングル(昼) Lv3",
            pose: "変動(800)",
            position: "胴",
            friend: [""],
            others: "アゲハント、フシギバナ、コイキング",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5461",
              url: "https://www.youtube.com/watch?v=npgyhWk3ZPE",
            },
          ],
          steps: [
            { type: "text", content: "古代遺跡付近の巨木から降りるところまできたら下を見下ろし、川にいるコイキングを誘導する。" },
            { type: "text", content: "リンゴかオーブを当てて、跳ねたところを撮影。食事中のコイキングは当てても跳ねないので注意。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke2b.png`,
          info: {
            area: "リバー(昼) Lv1,3",
            pose: "変動(800)",
            position: "胴",
            friend: [""],
            others: "コイキング",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5267",
              url: "https://www.youtube.com/watch?v=ChneYm3HJls",
            },
          ],
          steps: [
            { type: "text", content: "風景点である滝の写りをよくするため、コイキングをコースの奥へとリンゴで誘導していく。" },
            { type: "text", content: "サーチを使って跳ねたところを撮影。" },
          ]
        },
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "リバー(昼) Lv1",
            pose: "変動(1000)",
            position: "胴と胴の間",
            friend: ["ドデカバシ"],
            others: "コダック",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5466",
              url: "https://www.youtube.com/watch?v=Le4hCF4Vx50",
            },
          ],
          steps: [
            { type: "text", content: "コイキングがドデカバシの近くにいる時、スキャンを使用。コイキングが飛び出してドデカバシにぶつかるので、その後コイキングがこちらを向いているタイミングで撮影する。" },
            { type: "text", content: "水面にオーブを投げることでコダックを出して写すことも可能。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "固定(950)",
            position: "胴(※)",
            friend: ["ピジョット"],
            others: "ビッパ、スワンナ、コアルヒー、コイキング",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5649",
              url: "https://www.youtube.com/watch?v=M4gZ1_7l1xU",
            },
          ],
          steps: [
            { type: "text", content: "丘を越えた後、正面の道にピジョットが着地するのでリンゴをぶつける。" },
            { type: "text", content: "ビッパの巣の頂点にリンゴをぶつけると、ビッパが顔を出す。" },
            { type: "text", content: "その後ピジョットが木の上に留まったら、コイキングにリンゴをぶつける。するとピジョットがコイキングを掴みにくるので、その瞬間を撮影する。" },
            { type: "text", content: "※高速で動いているため、本来の位置点が1Fぶんズレているので注意。" },
            { type: "text", content: "ビッパブレーキでスワンナやコアルヒーを集めてから撮影することも可能だと思う。ビッパブレーキの詳細はURLを参照。\nhttps://www.youtube.com/watch?v=s81yU3yObr8" },
          ]
        }
      ],
    }
  };