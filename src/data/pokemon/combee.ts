const no = 24;

export default {
    id: "combee",
    name: "ミツハニー",
    en: "Combee",
    no,
    groups: ["公園", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "下の顔(※)",
            friend: [""],
            others: "ヒバニー、ニンフィア、シェイミ、ピチュー、ドダイトス、ミツハニー、ピジョット、ドードリオ",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5504",
              url: "https://www.youtube.com/watch?v=l0zCfEwyMA4",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、眠っているニンフィアにオーブを当て、ピチューとサルノリにはサーチを使ってそれぞれ起こす。" },
            { type: "text", content: "花畑エリアに入ったら奥にいるミツハニーを手前に誘導し、誘導が切れて奥へ戻るときにピチューたちがいるフラワー付近を通るようにする。" },
            { type: "text", content: "ミツハニーにオーブを当てると三角形を描くように高速移動するので、各角で止まる瞬間を撮影する。" },
            { type: "text", content: "※高速で動いているため、本来の位置点が1Fぶんズレているので注意。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "胴と胴の間",
            friend: ["ミツハニー"],
            others: "シェイミ、ピチュー、ヒバニー、サルノリ、ニンフィア、ドダイトス",
          },
          videos: [
            {
              name: "Quentin",
              score: "6024",
              url: "https://www.youtube.com/watch?v=URWHdO2NPjU",
            },
          ],
          steps: [
            { type: "text", content: "ヒバニーにオーブを当てる。（ピチューフラグ）" },
            { type: "text", content: "ビッパの巣を通り過ぎた後、眠っているニンフィアにオーブを当て、ピチューとサルノリにはサーチを使ってそれぞれ起こす。" },
            { type: "text", content: "花畑エリアに入ったら右手前にあるフラワーをオーブで点灯し、ビークインを呼び出す。" },
            { type: "text", content: "ビークインの手前にいる2匹のミツハニーをピチューたちがいるフラワー付近へと集め、ビークインにオーブを当てる。すると2匹のミツハニーが宙返りを行うので、逆さまとなりこちらを向いている状態のミツハニーを撮影。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: ["ビークイン"],
            others: "ミツハニー",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5915",
              url: "https://www.youtube.com/watch?v=PDVejkBJxug",
            },
          ],
          steps: [
            { type: "text", content: "花畑エリアに入ったら右手前にあるフラワーをオーブで点灯し、ビークインを呼び出す。" },
            { type: "text", content: "手前にいるミツハニーを自身の方へと誘導するが、この時リンゴに向かって半分程度降下したところでメロディを使用し、高度を維持する。" },
            { type: "text", content: "メロディに対するミツハニーの反応はランダムだが、撮影で狙うのは一度上に上がってから前へ進むという動作。" },
            { type: "text", content: "ビークインが口元に手を添えるポーズを取ったところを撮影。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "公園(夜) Lv2",
            pose: "変動(1000)",
            position: "胴",
            friend: ["ビークイン"],
            others: "ミツハニー",
          },
          videos: [
            {
              name: "Quo",
              score: "5739",
              url: "https://www.youtube.com/watch?v=aHzluuRaE3w",
            },
          ],
          steps: [
            { type: "text", content: "花畑エリアに入ったら右手前にあるフラワーをオーブで点灯し、ビークインを呼び出す。" },
            { type: "text", content: "前方にいるミツハニーのうち1匹を、自身の方へと誘導する。この時ピジョットを使ってブレーキをかけることも有効。（ピジョットの出し方は開幕とビッパの巣付近に出現するピジョットにリンゴを与える）" },
            { type: "text", content: "誘導したミツハニーが元の場所に戻ろうとしている時に、ビークインにオーブを当てる。するとビークインとミツハニーが宙返りをするので、ビークインが写真に収まるように撮影。" },
          ]
        }
      ],
    }
  };