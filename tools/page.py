# index.html を作る
import os
cards=[('trace','なぞる','ついてくる。はなすと その線に ならぶ','M50 205C110 60 190 250 300 90'),('hold','おしつづける','あつまって 山になる',None),('spin','ぐるぐる まわす','うずをまいて 目もまわす','M180 85a62 62 0 1 1 -.1 0'),('sweep','さっと はらう','ころころ ころがる','M60 170L300 110'),('tap','トンと おす','みんなで ぴょん',None),('shape','かたち ボタン','ハートや ほしに。ひとりだけ おくれる',None),('cam','2本指で まわす','ひねると まわる。上下で 高さが かわる',None),('pet','ひろげて なでる','2本指で 近くへ。近くの子を なでられる',None)]
li=''
for k,t,d,p in cards:
    s=''
    if k=='trace':s=f'<path class="g" d="{p}"/><circle class="f" r="17"><animateMotion dur="2.6s" repeatCount="indefinite" path="{p}" calcMode="spline" keyPoints="0;1;1" keyTimes="0;.75;1" keySplines=".4 0 .5 1;0 0 1 1"/></circle>'
    if k=='spin':s=f'<path class="g" d="{p}"/><circle class="f" r="17"><animateMotion dur="1.1s" repeatCount="indefinite" path="{p}"/></circle>'
    if k=='sweep':s=f'<path class="g" d="{p}"/><circle class="f" r="17"><animateMotion dur="1.8s" repeatCount="indefinite" path="{p}" calcMode="spline" keyPoints="0;1;1" keyTimes="0;.25;1" keySplines=".3 0 .4 1;0 0 1 1"/></circle>'
    if k=='hold':s='<circle cx="180" cy="196" r="17" stroke-width="5"><animate attributeName="r" values="18;46;46" keyTimes="0;.8;1" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0" keyTimes="0;.8;1" dur="2.2s" repeatCount="indefinite"/></circle><circle class="f" cx="180" cy="196" r="17"/>'
    if k=='tap':s='<circle cx="180" cy="206" r="17" stroke-width="5"><animate attributeName="r" values="17;80" dur="1.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.5s" repeatCount="indefinite"/></circle><circle class="f" cx="180" cy="206" r="17"><animate attributeName="r" values="13;17;17" keyTimes="0;.15;1" dur="1.5s" repeatCount="indefinite"/></circle>'
    if k=='cam':s='<path class="g" d="M112 82a86 62 0 0 1 130 -4M248 190a86 62 0 0 1 -130 4"/><g><circle class="f" cx="118" cy="135" r="16"/><circle class="f" cx="242" cy="135" r="16"/><animateTransform attributeName="transform" type="rotate" values="-28 180 135;28 180 135;-28 180 135" dur="3s" repeatCount="indefinite"/></g>'
    li+=f'<li><figure><img src="img/{k}.jpg" alt="" width="360" height="270">'+(f'<svg viewBox="0 0 360 270" aria-hidden="true">{s}</svg>' if s else '')+f'</figure><b>{t}</b>{d}</li>\n'
who=''.join(f'<button data-k="{k}" aria-label="{n}"><img src="img/a-{k}.jpg" alt="" width="96" height="96"><span>{n}</span></button>' for k,n in[('mix','みんな'),('chick','ひよこ'),('sheep','ひつじ'),('panda','パンダ')])
open(os.path.dirname(os.path.abspath(__file__))+'/../index.html','w').write(f'''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>みんな、そろわない。</title>
<meta name="claude:search" content="3Dのひよこ・ひつじ・パンダの群れが指の動きについてくる、見てめでるアプリ。なぞると行列、長押しで山、ぐるぐるでうずまき、はらうところがる。ハートや星の形にも並ぶが、いつもひとりおくれる。緑のはらっぱの明るい画面。chick sheep panda flock toy, relaxing 3D animals.">
<meta name="description" content="ひよこ・ひつじ・パンダの群れが 指についてくる 3Dアプリ。ならんで、つみあがって、うずをまいて、ころがる。ハートになろうとして、ひとりだけ おくれてくる。">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta property="og:title" content="みんな、そろわない。"><meta property="og:description" content="ひよこも ひつじも パンダも、指についてくる。そろいそうで、そろわない。"><meta property="og:type" content="website"><meta property="og:url" content="https://sorafjah.github.io/piyo-line/"><meta property="og:image" content="https://sorafjah.github.io/piyo-line/ogp.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#8fd6b4"><link rel="icon" href="icon.png"><link rel="stylesheet" href="style.css">
<script type="importmap">{{"imports":{{"three":"./lib/three.module.min.js"}}}}</script>
</head><body class="sheet">
<canvas id="cv" aria-label="どうぶつたちの 3D画面"></canvas><div id="load" role="status">みんなを おこしています…</div>
<div id="side" class="who" role="group" aria-label="どうぶつを えらぶ">{who}</div><div id="top"><button id="bSnd" class="ic" aria-pressed="true" aria-label="音をけす"><svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path class="on" d="M15 9.200a4 4 0 0 1 0 5.600M17.600 6.800a7.500 7.500 0 0 1 0 10.400"/><path class="off" d="M15.500 9.500l5 5m0-5l-5 5"/></svg></button><button id="bHow" class="ic" aria-label="つかいかた">？</button></div>
<div id="tip" role="status"></div>
<nav id="bar"><button id="bShape"><svg viewBox="0 0 24 24"><path d="M12 20C2 13 4 5 8.500 5c2 0 3 1.300 3.500 2.500C12.500 6.300 13.500 5 15.500 5 20 5 22 13 12 20z" fill="currentColor"/></svg>かたち</button><button id="bMood"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.200" fill="currentColor"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/></svg>そら</button><button id="bView" aria-label="カメラの向きをかえる"><svg viewBox="0 0 24 24"><path d="M3.500 8.500h4L9 6h6l1.500 2.500h4v11h-17z"/><circle cx="12" cy="13.500" r="3.200"/></svg>むき</button><button id="bNum" aria-label="どうぶつの数をかえる"><svg viewBox="0 0 24 24"><circle cx="10.500" cy="14" r="6.500" fill="currentColor"/><circle cx="16" cy="7.500" r="4" fill="currentColor"/><path d="M20.500 7.500h1.500"/></svg><span><span id="nn">60匹</span></span></button></nav>
<main id="sheet"><div class="hero"><h1>みんな、<br>そろわない。</h1><button id="down">あそびかた <span aria-hidden="true">↓</span></button></div><section class="card"><p class="lead">指で 声をかけると、みんな がんばります。</p>
<ul>
{li}</ul><p class="more">「むき」ボタンでも カメラの向きを かえられます。<br>なにもしないで 見ているだけでも だいじょうぶ。</p><h2>だれと あそぶ？</h2><div class="who big" role="group" aria-label="だれと あそぶ">{who}</div><div class="foot"><button id="go">はじめる</button></div></section></main>
<script type="module" src="js/main.js"></script></body></html>
''')
