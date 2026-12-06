const no = 25;

export default {
    id: "vespiquen",
    name: "ビークイン",
    en: "Vespiquen",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(1000)",
            position: "下半身",
            friend: [""],
            others: "ミツハニー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5414",
              url: "https://www.youtube.com/watch?v=pll_xlz7xrI",
            },
          ],
          steps: [
            { type: "text", content: "フラワーが2つ入る位置までリンゴで誘導、頭の近くに腕を掲げるランダムモーションを撮影する。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2a.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(1000)",
            position: "下半身",
            friend: [""],
            others: "ミツハニー、ピジョット、(ホーホー)",
          },
          videos: [
            {
              name: "Quentin",
              score: "5132",
              url: "https://www.youtube.com/watch?v=oFqz6k0pR60",
            },
            {
              name: "黒歌鳥",
              score: "5103",
              url: "https://www.youtube.com/watch?v=UHq-yuBW3N0",
            },
          ],
          steps: [
            { type: "text", content: "木のトンネルに入るところまでターボで駆け抜け、トンネルの中からタマゲタケの上に乗ったタマゲタケにオーブを当て、ピジョットを呼び出す。" },
            { type: "text", content: "ピジョット出現後、ホーホーにオーブを当てることでピジョットを追い払うことができ、このピジョットが飛び立つ瞬間を写真に収めることができる。（ホーホーとの両立はできない）" },
            { type: "text", content: "ビークインにリンゴをぶつけ、辺りを見回すような動作を取っているところを撮影する。" },
            { type: "text", content: "ビークインが手を合わせたタイミングを参考に6連写することでポーズ1000に合わせることもできる。この場合の提出は6枚目。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke2b.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(550)",
            position: "下半身",
            friend: [""],
            others: "ミツハニー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5065",
              url: "https://www.youtube.com/watch?v=mem8fb0GBHg",
            },
          ],
          steps: [
            { type: "text", content: "フラワーが2つ入る位置までリンゴで誘導、サーチを使ったところを撮影する。" },
          ]
        },
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "公園(夜) Lv1",
            pose: "変動(1000)",
            position: "頭・腰と胴の間",
            friend: ["ミツハニー"],
            others: "",
          },
          videos: [
            {
              name: "だれか",
              score: "",
              url: "https://www.youtube.com/watch?v=qPr37Rfxhc8",
            },
          ],
          steps: [
            { type: "text", content: "ドダイトスの横を通るような感じで手前の方にミツハニーを誘導する。" },
            { type: "text", content: "ミツハニーが戻り始めたあたりでフラワーを点灯し、ビークインを呼び出す。" },
            { type: "text", content: "ビークインがきたタイミングでもミツハニーは止まるが、所定位置に到達したら戻りすぎないようサーチでミツハニーを足止めする。" },
            { type: "text", content: "ビークインが手を上げ始めたあたりでサーチをかけ、シナジー先であるミツハニーの向きを改善。ビークインがある程度まで手を上げたところを撮影。" },
            { type: "text", content: "ミツハニーの向きに関しては、サーチではなくオーブを使った方が他のポケモン点は増加する。ただし配置や向きの調整が難しくなる。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "腰・下半身(と胴の間)",
            friend: ["ミツハニー"],
            others: "",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5764",
              url: "https://www.youtube.com/watch?v=qxsDIcKZCss",
            },
          ],
          steps: [
            { type: "text", content: "花畑エリアに入ったら右手前にあるフラワーをオーブで点灯し、ビークインを呼び出す。" },
            { type: "text", content: "サーチでミツハニーの位置を固定しつつ、ビークインを待つ。" },
            { type: "text", content: "リンゴで手前のミツハニーの高度を下げ、メロディを使用。ミツハニーの反応はランダムなので、位置にあわせて中間点を撮影する。" },
            { type: "text", content: "ビークインが口元に手を添えるポーズを取ったところを撮影するが、ポーズ1000を狙うよりわずかに手前を狙った方が総合点がわずかに増加する。（向き点がポーズ点以上に伸びる）" },
          ]
        }
      ],
    }
  };