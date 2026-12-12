const no = 29;

export default {
    id: "eevee",
    name: "イーブイ",
    en: "Eevee",
    no,
    groups: ["公園", "キャンプ", "抜け道", ],
    stars: {
      1: [
        {
          image: `/npshs/img/${no}/poke1.png`,
          info: {
            area: "キャンプ(研究所)",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "アブリー、ピカチュウ、ヤブクロン",
          },
          videos: [
            {
              name: "quo",
              score: "5158",
              url: "https://www.youtube.com/watch?v=OtlOKMkoAb8",
            },
          ],
          steps: [
            { type: "text", content: "テーブルの上のヤブクロンに早めにリンゴをぶつけ、イーブイを待機状態にしておく。" },
            { type: "text", content: "イーブイをフラワーの方へ誘導し、前足を伸ばすランダムモーションを取ったところを撮影する。" },
            { type: "text", content: "ピカチュウやアブリーを誘導して写真に収めることも可能。アブリーはウソッキーの左にある花畑に3匹存在し、オーブを当てることで飛び出させることができる。" },
            { type: "text", content: "アブリーはメロディを流して、こちら側に振り向かせると他のポケモン点を多く稼げる。他のポケモン点を稼ぐ場合、★2イーブイの動画が参考になるので、そちらも参照するといい。" },
          ]
        }
      ],

      2: [
        {
          image: `/npshs/img/${no}/poke2.png`,
          info: {
            area: "キャンプ(研究所)",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "アブリー、ピカチュウ",
          },
          videos: [
            {
              name: "Quentin",
              score: "5067",
              url: "https://www.youtube.com/watch?v=cs7LPS97Z3g",
            },
          ],
          steps: [
            { type: "text", content: "テーブルの上のヤブクロンに早めにリンゴをぶつけ、イーブイを待機状態にしておく。" },
            { type: "text", content: "イーブイをフラワーの方へ誘導し、リンゴをぶつけたところを撮影する。ぶつけた時の輪のエフェクトが消え、イーブイが首を振り始めた瞬間がハイスコアを狙うタイミング。" },
            { type: "text", content: "ピカチュウやアブリーを誘導して写真に収めることも可能。アブリーはウソッキーの左にある花畑に3匹存在し、オーブを当てることで飛び出させることができる。" },
            { type: "text", content: "アブリーはメロディを流して、こちら側に振り向かせると他のポケモン点を多く稼げる。アブリーがいる場合、イーブイにリンゴを2回ぶつけるのがおすすめで、1回目に合わせてメロディを流しておくと、2回目のタイミングでアブリーのポーズがよくなる。" },
          ]
        }
      ],

      3: [
        {
          image: `/npshs/img/${no}/poke3a.png`,
          info: {
            area: "公園(イルミナ)",
            pose: "変動(1000)",
            position: "首",
            friend: [""],
            others: "ニンフィア、メガニウム",
          },
          videos: [
            {
              name: "Quentin",
              score: "5430",
              url: "https://www.youtube.com/watch?v=oMuHIHJfb4Q",
            },
          ],
          steps: [
            { type: "text", content: "イーブイはメガニウムが正面（左）側にいる時のみ出現するので、右側に出た場合はリトライ。" },
            { type: "text", content: "他のポケモン点を稼ぐ場合、右の草むらにいるニンフィアにオーブを当てて起こし、イーブイと共に誘導する。" },
            { type: "text", content: "最初のフラワーの傍でメガニウムが喜ぶ動作を取ったら、イーブイをコースに沿って誘導し、2つ目のフラワーを少し過ぎたあたりまで誘導する。イーブイが立ち止まったらサーチを行い、新しいリンゴに気づかせる。イーブイは視野が狭いため、リンゴはなるべく近くに置くようにする。" },
            { type: "text", content: "メガニウムは崖を通り過ぎたタイミングでオーブを当てると、イルミナ状態となり数秒間その場に留めることができる。またサーチでも少しの間動きを止めることができる。これら足止めで位置調整。" },
            { type: "text", content: "イーブイがリンゴを食べて喜んだところを撮影。フラワーが2つ入るようにする。" },
          ]
        },
        {
          image: `/npshs/img/${no}/poke3b.png`,
          info: {
            area: "抜け道(夜)",
            pose: "変動(800)",
            position: "頭",
            friend: ["ピカチュウ"],
            others: "ミツハニー、ビビヨン",
          },
          videos: [
            {
              name: "黒歌鳥",
              score: "5408",
              url: "https://www.youtube.com/watch?v=y6BCKDw228I",
            },
          ],
          steps: [
            { type: "text", content: "終盤の花畑エリア、ピカチュウの横で眠っているイーブイにリンゴを当てて撮影。リンゴを当てた後、エフェクトの輪がほとんど消えかかる頃がポーズ800点。" },
            { type: "text", content: "イーブイとピカチュウの間にリンゴを投げることで両方にぶつけることができ、ピカチュウにもぶつけることで他のポケモン点が増加する。" },
          ]
        }
      ],

      4: [
        {
          image: `/npshs/img/${no}/poke4.png`,
          info: {
            area: "キャンプ(入口)",
            pose: "変動(1000)",
            position: "頭",
            friend: [""],
            others: "アブリー、ムーランド",
          },
          videos: [
            {
              name: "だれか",
              score: "4624",
              url: "https://x.com/someone_kuro/status/1829947921535803513",
            },
            {
              name: "だれか",
              score: "",
              url: "https://www.youtube.com/watch?v=SSon3sD6wdQ",
            },
            {
              name: "黒歌鳥",
              score: "4462",
              url: "https://www.youtube.com/watch?v=SS8_t0bt6aE",
            },
          ],
          steps: [
            { type: "text", content: "4500点以上を本格的に狙うならジャイロが必須となる。" },
            { type: "text", content: "★上級者向け：フラワーを点灯してアブリーを引き寄せたら誘導。研究所前の花畑にいる2匹目のアブリーと合流させ、研究所の入口に誘導して待機させておく。研究所の中に入った後、連れてきたアブリーを研究所内に誘導することができ、他のポケモン点をさらに稼ぐことができる。" },
            { type: "text", content: "分岐を選択肢、研究所の中に入る前にネオワン号を左に寄せておく。" },
            { type: "text", content: "ポインタを即座にムーランドへと合わせたらズームしつつオーブを投げて、即座にサーチを使用。" },
            { type: "text", content: "テレビをサーチしてアブリーを出現させる。" },
            { type: "text", content: "足元にリンゴを投げてイーブイを手前に誘導。ネオワン号のブレーキになる。" },
            { type: "text", content: "イーブイの鳴き声が聞こえたらアブリーにオーブを当てる。" },
            { type: "text", content: "アブリーの鳴き声が2回聞こえたらイーブイにオーブを当てて撮影。" },
            { type: "text", content: "とにかく研究所内を進みすぎないことがハイスコアでは重要となり、動作の合間に後ろを向いている時間を差し込み、極力減速を試みる必要がある。" },
          ]
        }
      ],
    }
  };