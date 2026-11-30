const no = 22;

export default {
    id: "comfey",
    name: "キュワワー",
    en: "Comfey",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "キュワワー、サルノリ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5290",
              url: "https://www.youtube.com/watch?v=NKEqxNQ1cmU",
            },
          ],
          steps: [
            { type: "text", content: "花畑エリアに入った直後の右側にあるフラワーをオーブで点灯し、キュワワーたちを集める。これらをフラワーが2つ写る位置まで誘導し、黄色い花をなでるようなランダムモーションを取ったところを撮影。" },
            { type: "text", content: "花畑に入る少し前の段階で、サルノリに向けて足止め用のリンゴを投げておくと、サルノリの誘導が楽になる。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2a.png`,
          info: {
            area: "抜け道(昼)",
            pose: "変動(1000)",
            position: "頭と頭の間",
            friend: ["ピチュー"],
            others: "ヒバニー、ドダイトス",
          },
          videos: [
            {
              name: "をる",
              score: "",
              url: "https://x.com/_woru_/status/1475814872759767043",
            },
          ],
          steps: [
            { type: "text", content: "ドダイトスとドードリオの戦いが終わったタイミングでフラワーにオーブを当てるとキュワワーが寄ってきて喜ぶ動作を行う。ピチューとヒバニーが地面に降りてから喜んでいる動作に合わせて撮影する。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke2b.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(800)",
            position: "頭",
            friend: [""],
            others: "フラージェス、キュワワー、バッフロン、ビビヨン",
          },
          videos: [
            {
              name: "quo",
              score: "5127",
              url: "https://www.youtube.com/watch?v=YUgE9wwqQ_I",
            },
          ],
          steps: [
            { type: "text", content: "ターボで素早くキュワワーに近づき、サーチを使って左右に揺れるような動作を行ったところを撮影。" },
          ]
        },
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "変動(1000)",
            position: "中央の赤い花",
            friend: [""],
            others: "キュワワー、バッフロン、ビビヨン",
          },
          videos: [
            {
              name: "Whom Snaps",
              score: "5454",
              url: "https://www.youtube.com/watch?v=KEWJVProWDw",
            },
            {
              name: "Quentin",
              score: "5419",
              url: "https://www.youtube.com/watch?v=VOJ4scVcbzI",
            },
          ],
          steps: [
            { type: "text", content: "花畑エリアに入った直後の右側にあるフラワーをオーブで点灯し、キュワワーたちを集める。これらをフラワーが2つ写る位置まで誘導し、リンゴを食べた後の喜んでいるところを撮影。" },
          ]
        },
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(昼) Lv3",
            pose: "固定(750)",
            position: "中央の赤い花",
            friend: [""],
            others: "サルノリ、キュワワー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5134",
              url: "https://www.youtube.com/watch?v=6vjxO4C0IZE",
            },
          ],
          steps: [
            { type: "text", content: "花畑エリアに入った直後の右側にあるフラワーをオーブで点灯し、キュワワーたちを集める。これらをフラワーが2つ写る位置まで誘導し、リンゴを食べているところを撮影。" },
            { type: "text", content: "花畑に入る少し前の段階で、サルノリに向けて足止め用のリンゴを投げておくと、サルノリの誘導が楽になる。" },
          ]
        }
      ],
    }
  };