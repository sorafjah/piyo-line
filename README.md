# みんな、そろわない。

ひよこ・ひつじ・パンダの群れが指についてくる、見てめでる3Dアプリ。

- なぞる（行列→はなすとその線に並ぶ。続けてかくと2画目）／おしつづける（山）／ぐるぐる（うずまき→目を回す）／はらう（ころがる）／トン（ぴょん）／かたち9種
- 2本指：ひろげて近くへ、ひねって回す、上下で高さ。近くの子はなでられる。さわらないでいると、近くで見る→ひとりでに形を作る、をくりかえす
- 性格：1匹ずつちがう。ひつじは1匹動くとつられ、トンで驚いて逃げたり固まって倒れたりする。パンダはすぐ座って笹を食べ、でんぐりがえしで進む
- js/flock.js 群れの動き　js/shapes.js かたち　js/world.js 風景　js/fx.js マーク　js/audio.js 音（計算で作り、拍と音階にそろえる）　js/main.js 指・カメラ・ボタン
- js/chick.js ひよこ　js/sheep.js・js/sheep/ ひつじ（sorafjah/sheeps の部品）　js/panda.js・js/panda-data.js パンダ（sorafjah/pandas2 のアニメ版の形と骨）
- 毛は、画面にうつる近い子にだけ生やす
- tools/page.py が index.html を、tools/shots.py が説明の絵・ogp.jpg・icon.png を作る
- 書体 Zen Maru Gothic（SIL OFL 1.1、font/OFL.txt）、three.js（MIT）
