// @ts-nocheck
/**
 * MVPKit site — light edition (Framer code component)
 *
 * Calm, light and minimal: a two-column hero with the community scene, the
 * community types as pills, the sticky two-sided product demo, three features,
 * an analytics and CRM section with the workflow illustration, a value
 * calculator, a collapsible FAQ and a closing intake form.
 * Deep and royal blue on white, with orange and amber as small pops of colour. The pixel rocket lifts off the hero and flies
 * down a rail on the left, colouring each title as it passes.
 *
 * Hero scene: a tilted 3D phone (three.js, loaded after first paint from
 * jsDelivr) linked by soft curves to three members. The members are images you
 * can swap in the property panel. Each plays one story in turn: new
 * connections, a nearby meetup alert and a badge unlocked.
 *
 * Intake form: sends straight to the address in "Email" through FormSubmit
 * (no account). After publishing, send one test and click "Activate form" in
 * the email FormSubmit sends you. To use your own service instead, set "Form
 * endpoint" to any URL that accepts a JSON POST.
 *
 * Place on the page with width = Fill and height = Fit content.
 * The page (and any frame around it) must not clip overflow, or the sticky devices can't stick.
 *
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1440
 */
import { createContext, useContext, useEffect, useRef, useState } from "react"
import { addPropertyControls, ControlType } from "./framer-shim.js"

const NAVY = "#031273",
    BLUE = "#0504AA",
    T1 = "#4F6BFF",
    T2 = "#C9D1FF",
    T3 = "#EEF1FF",
    AMBER = "#F59E0B",
    ORANGE = "#FF4800",
    SEA = "#D7F2FA"
const C = {
    navy: NAVY,
    blue: BLUE,
    t1: T1,
    t2: T2,
    t3: T3,
    w: "#FFFFFF",
    ink: NAVY,
    deep: NAVY,
    cream: T3,
    paper: "#FFFFFF",
    green: BLUE,
    orange: ORANGE,
    red: ORANGE,
    amber: AMBER,
    pink: T2,
    s1: T2,
    s2: "#A9BDFF",
    s3: T1,
}

const CSS = `
@font-face{font-family:"Geist";src:url(assets/fonts/Geist-Variable.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"Geist Mono";src:url(assets/fonts/GeistMono-Variable.woff2) format("woff2");font-weight:100 900;font-display:swap}

.mk{--navy:${NAVY};--blue:${BLUE};--t1:${T1};--t2:${T2};--t3:${T3};--amber:${AMBER};--orange:${ORANGE};--sea:${SEA};
  --txt:${NAVY};--soft:#4A5578;--mute:#6B7590;--dim:#9AA2B8;--ln:#E7EAF1;--sf:#F7F9FC;--sf2:#F1F4F9;
  --tc:${NAVY};--ta1:${BLUE};--ta2:${T1};
  --sans:"Geist",system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;
  --mono:"Geist Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;
  --pad:clamp(20px,4vw,56px);--max:1200px;--e:cubic-bezier(.16,1,.3,1);--navh:64px;
  position:relative;background:#fff;color:var(--txt);font-family:var(--sans);font-size:16px;line-height:1.55;letter-spacing:-.011em;
  -webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;overflow-x:clip;color-scheme:light}
.mk *,.mk *::before,.mk *::after{box-sizing:border-box}
.mk h1,.mk h2,.mk h3,.mk p,.mk ul,.mk ol,.mk figure{margin:0;padding:0}
.mk ul,.mk ol{list-style:none}
.mk a{color:inherit;text-decoration:none}
.mk button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}
.mk img{display:block;max-width:100%;height:auto}
.mk a:focus-visible,.mk button:focus-visible,.mk input:focus-visible,.mk summary:focus-visible{outline:2px solid var(--blue);outline-offset:3px;border-radius:10px}
.mk .wrap{width:100%;max-width:var(--max);margin:0 auto;padding-left:var(--pad);padding-right:var(--pad)}
.mk .ic{display:block;width:1em;height:1em;flex:none}
.mk .av{display:block;width:2em;height:2em;border-radius:50%;overflow:hidden;flex:none}
.mk .av svg{display:block;width:100%;height:100%}
.mk .stk{display:flex;align-items:center;flex:none}
.mk .stk .av{margin-left:-.45em;box-shadow:0 0 0 .14em #fff}
.mk .stk .av:first-child{margin-left:0}
.mk .mono{font-family:var(--mono);font-size:12.5px;font-weight:500;letter-spacing:0;color:var(--blue)}

/* type */
.mk .h2{font-size:clamp(30px,3.4vw,48px);line-height:1.06;font-weight:600;letter-spacing:-.04em;text-wrap:balance}
.mk .sub{margin-top:16px;font-size:clamp(16px,1.15vw,17.5px);line-height:1.6;color:var(--soft);max-width:34em;text-wrap:pretty}
.mk .sub.wide{max-width:42em;text-wrap:balance}
.mk section[id]{scroll-margin-top:var(--navh)}
.mk .center{text-align:center}
.mk .center .sub{margin-left:auto;margin-right:auto}
.mk .sec{padding-top:clamp(96px,11vw,160px)}

/* buttons */
.mk .btn{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 22px;border-radius:999px;font-size:15px;font-weight:550;white-space:nowrap;transition:background .2s,box-shadow .2s,color .2s}
.mk .btn .ic{width:15px;height:15px;transition:transform .3s var(--e)}
.mk .btn:hover .ic{transform:translateX(3px)}
.mk .btn.blue{background:var(--blue);color:#fff}
.mk .btn.blue:hover{background:var(--navy)}
.mk .btn.gh{color:var(--navy);box-shadow:inset 0 0 0 1px var(--ln)}
.mk .btn.gh:hover{box-shadow:inset 0 0 0 1px var(--navy)}
.mk .btn.sm{height:38px;padding:0 16px;font-size:14px}

/* nav */
.mk .nav{position:sticky;top:0;z-index:60;background:rgba(255,255,255,.88);-webkit-backdrop-filter:saturate(1.6) blur(14px);backdrop-filter:saturate(1.6) blur(14px);transition:box-shadow .3s}
.mk .nav.on{box-shadow:0 1px 0 var(--ln)}
.mk .nav-in{height:var(--navh);display:flex;align-items:center;gap:20px}
.mk .brand{display:inline-flex;align-items:center;gap:9px;font-size:19px;line-height:1;letter-spacing:-.045em;font-weight:500}
.mk .brand b{font-weight:750}
.mk .brand .rkt{display:block;width:14px;height:19px}
.mk .brand .rkt svg{display:block;width:100%;height:100%}
.mk .brand{transition:opacity .2s}
.mk .brand:hover{opacity:.85}
.mk .brand-logo{display:block;width:auto;max-width:200px;object-fit:contain;object-position:left center}
.mk .brand-ic{display:block;width:auto;object-fit:contain;transition:transform .5s var(--e)}
.mk .brand:hover .brand-ic,.mk .brand:hover .rkt{transform:translateY(-2px) rotate(-8deg)}
.mk .brand .rkt{transition:transform .5s var(--e)}
.mk .links{display:flex;gap:28px;margin-left:auto;font-size:14.5px;font-weight:500;color:var(--mute)}
.mk .links a{transition:color .2s}
.mk .links a:hover{color:var(--navy)}

/* hero */
.mk .hero-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(24px,5vw,80px);min-height:calc(88svh - var(--navh));padding-top:clamp(32px,6vh,72px);padding-bottom:clamp(40px,6vh,72px)}
.mk .hero h1{margin-top:0;font-size:clamp(40px,4.6vw,66px);line-height:1.02;font-weight:600;letter-spacing:-.05em;text-wrap:balance;max-width:10em}
.mk .hero .sub{margin-top:20px;max-width:33em;text-wrap:balance}
.mk .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}
.mk .specs{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:32px;font-size:14px;color:var(--mute)}
.mk .specs span{display:inline-flex;align-items:center;gap:7px}
.mk .specs .ic{width:14px;height:14px;color:var(--blue)}

/* community types, one quiet row */
.mk .types{padding:clamp(28px,4vw,44px) 0;border-top:1px solid var(--ln);border-bottom:1px solid var(--ln)}
.mk .types .lbl{text-align:center;font-size:clamp(20px,1.8vw,26px);font-weight:600;letter-spacing:-.03em;color:var(--navy);margin-bottom:22px}
.mk .tlist{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:980px;margin:0 auto;font-size:15px;font-weight:500;color:var(--navy)}
.mk .tlist li{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;padding:9px 16px 9px 13px;border-radius:999px;background:var(--sf2);box-shadow:inset 0 0 0 1px var(--ln);transition:background .25s,box-shadow .25s,transform .35s var(--e)}
.mk .tlist li:hover{background:#fff;box-shadow:inset 0 0 0 1px var(--t2),0 8px 18px -12px rgba(5,4,170,.35);transform:translateY(-2px)}
.mk .tlist .ic{width:16px;height:16px;color:var(--t1)}
.mk .tlist li:nth-child(3n+2) .ic{color:var(--orange)}
.mk .tlist li:nth-child(3n) .ic{color:var(--amber)}

/* product demo */
.mk .dg{display:grid;grid-template-columns:minmax(0,.74fr) minmax(0,1.26fr);gap:clamp(24px,4vw,72px);margin-top:clamp(16px,3vw,32px)}
.mk .steps{display:flex;flex-direction:column;padding-bottom:10vh}
.mk .step{min-height:84vh;display:flex;flex-direction:column;justify-content:center;padding:6vh 0;opacity:.28;transition:opacity .5s}
.mk .step.on{opacity:1}
.mk .tag{align-self:flex-start;display:inline-flex;align-items:center;gap:7px;font-family:var(--mono);font-size:12.5px;color:var(--blue)}
.mk .tag .ic{width:14px;height:14px}
.mk .step h3{font-size:clamp(26px,2.5vw,38px);line-height:1.08;font-weight:600;letter-spacing:-.04em;margin-top:14px;text-wrap:balance}
.mk .step>p{margin-top:14px;font-size:16px;line-height:1.6;color:var(--soft);max-width:28em}
.mk .sides{display:grid;gap:20px;margin-top:24px}
.mk .sides>div{padding-left:16px;border-left:2px solid var(--t2)}
.mk .sides b{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}
.mk .sides b .ic{width:16px;height:16px;color:var(--blue)}
.mk .sides p{margin-top:6px;font-size:15.5px;line-height:1.6;color:var(--soft);max-width:28em}
.mk .stage{position:sticky;top:calc(var(--navh) + 2vh);align-self:start;height:calc(100vh - var(--navh) - 4vh);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px}
.mk .sb{position:relative;width:min(100%,calc((100vh - var(--navh) - 4vh - 90px) * 1.16));aspect-ratio:1.16}
.mk .sb-bg{position:absolute;inset:6% 2% 0 6%;border-radius:28px;background:var(--sf);box-shadow:inset 0 0 0 1px var(--ln)}
.mk .desk{position:absolute;right:0;top:3%;width:88%;transition:transform 1.1s var(--e)}
.mk .dk-bez{position:relative;padding:1.2%;border-radius:16px;background:#121A33;box-shadow:0 30px 60px -36px rgba(10,26,68,.45)}
.mk .dk-scr{position:relative;aspect-ratio:16/10;border-radius:7px;overflow:hidden;background:#fff;container-type:inline-size}
.mk .dk-neck{width:13%;aspect-ratio:2;margin:0 auto;background:linear-gradient(90deg,#C3CAD9,#EEF1F6 50%,#C3CAD9);clip-path:polygon(14% 0,86% 0,100% 100%,0 100%)}
.mk .dk-foot{width:30%;aspect-ratio:22;margin:0 auto;border-radius:0 0 7px 7px;background:linear-gradient(#E1E5ED,#C3CAD9)}
.mk .phone{position:absolute;left:0;bottom:0;width:27%;z-index:2;transition:transform 1.1s var(--e)}
.mk .ph-bez{position:relative;padding:4.2%;border-radius:17%/8%;background:#121A33;box-shadow:0 30px 50px -26px rgba(10,26,68,.5)}
.mk .ph-scr{position:relative;aspect-ratio:9/19.3;border-radius:13.5%/6.3%;overflow:hidden;background:#fff;container-type:inline-size}
.mk .island{position:absolute;top:2.2%;left:50%;width:30%;height:3.4%;transform:translateX(-50%);background:#121A33;border-radius:99px;z-index:9}
.mk .sb[data-s="0"] .desk{transform:translate(3%,6%) scale(.9)}
.mk .sb[data-s="0"] .phone{transform:translate(-6%,-3%) rotate(-3deg)}
.mk .sdots{display:flex;gap:2px;padding:3px;border-radius:999px;background:var(--sf2);box-shadow:inset 0 0 0 1px var(--ln)}
.mk .dvp{position:absolute;z-index:4;display:inline-flex;align-items:center;gap:6px;padding:6px 12px 6px 9px;border-radius:999px;background:#fff;color:var(--navy);
  font-size:12.5px;font-weight:600;white-space:nowrap;box-shadow:0 0 0 1px var(--ln),0 10px 22px -12px rgba(10,26,68,.4);transition:box-shadow .4s,color .4s}
.mk .dvp .ic{width:13px;height:13px;color:var(--blue)}
.mk .dvp i{width:6px;height:6px;border-radius:50%;background:var(--orange);font-style:normal;animation:hs-blink 1.8s ease-in-out infinite}
.mk .sb:not([data-s="0"]) .dvp{opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s}
.mk .dvp{transition:opacity .4s,box-shadow .4s,color .4s}
.mk .dvp.team{right:4%;top:0;transform:translateY(-55%)}
.mk .dvp.members{left:6%;top:0;transform:translateY(-60%)}
.mk .sdots button{padding:7px 14px;border-radius:999px;font-size:13.5px;font-weight:550;color:var(--mute);transition:background .3s,color .3s,box-shadow .3s}
.mk .sdots button.on{background:#fff;color:var(--navy);box-shadow:0 1px 3px rgba(10,26,68,.12)}

/* app screens keep their own greys */
.mk .lay{--ln:#E4E8F1;--soft:#4A5578;--mute:#7A849E}
`

const CSS_S = `
/* screen layers */
.mk .lay{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .55s,visibility 0s .55s;color:var(--navy);letter-spacing:-.01em}
.mk .lay.on{opacity:1;visibility:visible;transition:opacity .55s}
.mk .dk-scr .lay{font-size:1.75cqw;padding:1.6em 1.8em;display:flex;flex-direction:column;gap:1.05em;background:#F8FAFF}
.mk .ph-scr .lay{font-size:5.8cqw;padding:3.3em 1.05em 4.6em;display:flex;flex-direction:column;gap:.8em}
.mk .lay b{font-weight:650}
.mk .dtop{display:flex;align-items:center;gap:.75em;flex:none}
.mk .dtop .lg{display:grid;place-items:center;width:2.3em;height:2.3em;border-radius:.65em;background:var(--t3)}
.mk .dtop .lg svg{width:1em;height:1.35em;display:block}
.mk .dtop .lg img{width:1.45em;height:1.45em;display:block;object-fit:contain}
.mk .dtop>b{font-size:1.45em;font-weight:700;letter-spacing:-.03em}
.mk .srch{margin-left:auto;display:flex;align-items:center;gap:.5em;width:13em;height:2.4em;padding:0 .9em;border-radius:.7em;background:#fff;box-shadow:inset 0 0 0 1px var(--ln);color:var(--mute);font-size:.85em}
.mk .dtop>.av{width:2.4em;height:2.4em}
.mk .row{display:grid;gap:1em;flex:none;min-height:0}
.mk .g1{flex:1;min-height:0}
.mk .card{position:relative;display:flex;flex-direction:column;gap:.7em;min-width:0;min-height:0;padding:1em 1.15em;border-radius:.9em;background:#fff;box-shadow:0 0 0 1px var(--ln)}
.mk .ch{display:flex;align-items:center;justify-content:space-between;gap:.6em;flex:none}
.mk .ch em{font-style:normal;font-size:.8em;color:var(--mute)}
.mk .kp{gap:.15em}
.mk .kp span{font-size:.8em;color:var(--mute)}
.mk .kp b{font-size:1.75em;font-weight:700;letter-spacing:-.04em;line-height:1.1;font-variant-numeric:tabular-nums}
.mk .kp:nth-child(1){background:var(--blue);color:#fff;box-shadow:none}
.mk .kp:nth-child(1) span{color:rgba(255,255,255,.72)}
.mk .kp:nth-child(1) .up{color:var(--t2)}
.mk .up{display:inline-flex;align-items:center;gap:.25em;font-style:normal;font-size:.76em;font-weight:600;color:var(--blue)}
.mk .up .ic{width:.9em;height:.9em}
.mk .fill{position:relative;flex:1;min-height:0;display:flex}
.mk .area{display:block;width:100%;height:100%}
.mk .bar{display:block;height:.5em;border-radius:9px;background:var(--t3);overflow:hidden}
.mk .bar i{display:block;height:100%;border-radius:9px;background:var(--blue)}
.mk .hb{display:grid;gap:.35em}
.mk .hb>span{display:flex;justify-content:space-between;font-size:.8em;color:var(--mute)}
.mk .hb em{font-style:normal;color:var(--navy);font-weight:600}
.mk .ma{display:flex;align-items:center;justify-content:space-between;margin-top:auto;font-size:.78em;color:var(--mute)}
.mk .seg{display:flex;padding:.2em;border-radius:.7em;background:var(--t3);flex:none}
.mk .seg i{font-style:normal;font-size:.78em;font-weight:500;padding:.35em .8em;border-radius:.55em;color:var(--mute)}
.mk .seg i.on{background:#fff;color:var(--navy);font-weight:600;box-shadow:0 1px 2px rgba(10,26,68,.12)}
.mk .chal{flex-direction:row;align-items:center;gap:.9em;background:var(--navy);color:#fff;box-shadow:none}
.mk .fl{display:grid;place-items:center;width:2.4em;height:2.4em;border-radius:.7em;background:var(--blue);color:#fff;flex:none}
.mk .fl .ic{width:1.2em;height:1.2em}
.mk .chal>div{flex:1;display:grid;gap:.45em;min-width:0}
.mk .chal>div b{font-size:.92em}
.mk .chal .bar{background:rgba(255,255,255,.16)}
.mk .chal .bar i{background:var(--t1)}
.mk .chal>em{font-style:normal;font-size:.78em;opacity:.72;white-space:nowrap}
.mk .chal .stk .av{box-shadow:0 0 0 .14em var(--navy)}
.mk .lbr{display:grid;grid-template-columns:2em 2.5em minmax(0,1fr) 8em 3.6em 3.4em;align-items:center;gap:.8em;padding:.45em .7em;border-radius:.7em}
.mk .lbr.top{background:var(--t3)}
.mk .lbr .av{width:2.5em;height:2.5em}
.mk .rk{display:grid;place-items:center;font-size:.85em;font-weight:700;color:var(--mute);font-family:var(--mono)}
.mk .medal{display:grid;place-items:center;width:1.9em;height:1.9em;border-radius:50%;color:var(--navy);font-size:.95em}
.mk .lbr.top .medal{color:#fff}
.mk .nm{display:grid;min-width:0}
.mk .nm b{font-size:.95em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mk .nm span{font-size:.75em;color:var(--mute)}
.mk .pts{font-size:.95em;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.mk .delta{justify-self:end;font-family:var(--mono);font-size:.76em;font-weight:600;color:var(--blue);background:var(--t3);padding:.25em .55em;border-radius:.5em}
.mk .hrow{display:flex;align-items:center;gap:.6em;padding:.55em .65em;border-radius:.7em;font-size:.82em;color:var(--soft)}
.mk .hrow .ic{color:var(--t1)}
.mk .hrow.on{background:var(--t3);color:var(--navy);font-weight:600}
.mk .hrow.on .ic{color:var(--blue)}
.mk .q{display:flex;align-items:center;gap:.6em;align-self:flex-end;max-width:80%;padding:.6em .9em .6em .6em;border-radius:1em 1em .3em 1em;background:var(--navy);color:#fff;font-size:.88em}
.mk .q .av{width:1.9em;height:1.9em}
.mk .a{display:flex;gap:.7em;align-items:flex-start}
.mk .spk{display:grid;place-items:center;width:2.1em;height:2.1em;border-radius:50%;background:var(--blue);color:#fff;flex:none}
.mk .spk .ic{width:1.1em;height:1.1em}
.mk .a-b{display:grid;gap:.45em;font-size:.88em}
.mk .a-b li{display:flex;align-items:center;gap:.55em;color:var(--soft)}
.mk .a-b li .ic{color:var(--blue)}
.mk .post{display:flex;gap:.8em;align-items:center;margin-left:2.8em;padding:.6em;border-radius:.9em;box-shadow:0 0 0 1px var(--ln)}
.mk .post-img{width:5.4em;height:3.6em;border-radius:.6em;overflow:hidden;flex:none}
.mk .post-img svg{width:100%;height:100%;display:block}
.mk .post div{display:grid;gap:.15em;font-size:.88em}
.mk .post span{font-size:.85em;color:var(--mute)}
.mk .acts{display:flex;align-items:center;gap:.5em;margin-top:auto}
.mk .chip2{font-style:normal;font-size:.78em;font-weight:500;padding:.45em .85em;border-radius:.6em;box-shadow:inset 0 0 0 1px var(--ln)}
.mk .btn2{margin-left:auto;font-size:.82em;font-weight:600;padding:.55em 1.1em;border-radius:.6em;background:var(--blue);color:#fff}
.mk .lgd{display:flex;gap:.8em}
.mk .lgd span{display:flex;align-items:center;gap:.3em;font-size:.72em;color:var(--mute)}
.mk .lgd i{width:.6em;height:.6em;border-radius:.2em}
.mk .sell{display:flex;align-items:center;gap:.7em;flex:1;min-height:0;font-size:.88em}
.mk .sell+.sell{border-top:1px solid var(--ln)}
.mk .th{display:grid;place-items:center;width:2.2em;height:2.2em;border-radius:.65em;flex:none}
.mk .th .ic{width:1.1em;height:1.1em}
.mk .sell b{margin-left:auto;font-variant-numeric:tabular-nums}
.mk .otoast{position:absolute;right:1.8em;top:4.6em;z-index:3;display:flex;align-items:center;gap:.6em;padding:.6em 1em .6em .6em;border-radius:.9em;background:var(--navy);color:#fff;box-shadow:0 12px 24px -10px rgba(10,26,68,.5)}
.mk .otoast .av{width:2.2em;height:2.2em}
.mk .otoast div{display:grid;gap:.05em;font-size:.82em}
.mk .otoast span{opacity:.72;font-size:.9em}
.mk .stb{position:absolute;top:1.15em;left:1.8em;right:1.5em;display:flex;justify-content:space-between;align-items:center;font-size:.78em}
.mk .stb span{display:flex;gap:.25em}
.mk .stb span i{width:.42em;height:.42em;border-radius:50%;background:var(--navy)}
.mk .pt{display:flex;align-items:center;justify-content:space-between;flex:none}
.mk .pt>b{font-size:1.6em;font-weight:700;letter-spacing:-.035em}
.mk .pnav{position:absolute;left:0;right:0;bottom:0;height:4em;display:flex;justify-content:space-around;align-items:center;border-top:1px solid var(--ln);background:#fff;padding-bottom:.7em}
.mk .pnav i{width:1.25em;height:1.25em;border-radius:.4em;background:var(--t2)}
.mk .pnav i.on{background:var(--blue);box-shadow:0 0 0 .45em var(--t3)}
.mk .pmap{position:relative;height:12.5em;border-radius:1.1em;overflow:hidden;flex:none}
.mk .pmap>svg{display:block;width:100%;height:100%}
.mk .mpin{position:absolute;width:2.2em;height:2.2em;margin:-1.1em 0 0 -1.1em;border-radius:50%;box-shadow:0 0 0 .2em #fff}
.mk .mpin .av{width:100%;height:100%}
.mk .me{position:absolute;left:49%;top:54%;width:1.1em;height:1.1em;margin:-.55em 0 0 -.55em;border-radius:50%;background:var(--blue);box-shadow:0 0 0 .22em #fff}
.mk .ntf{display:flex;align-items:center;gap:.65em;padding:.75em;border-radius:1em;background:var(--navy);color:#fff}
.mk .ni{display:grid;place-items:center;width:2.2em;height:2.2em;border-radius:.7em;background:var(--blue);color:#fff;flex:none}
.mk .ni .ic{width:1.15em;height:1.15em}
.mk .ntf div{flex:1;display:grid;gap:.1em;font-size:.85em}
.mk .ntf span{opacity:.72;font-size:.9em}
.mk .ntf em{font-style:normal;font-size:.7em;opacity:.7;align-self:flex-start}
.mk .pbtn{display:flex;align-items:center;justify-content:center;gap:.4em;padding:.85em;border-radius:99px;background:var(--blue);color:#fff;font-size:.88em;font-weight:600}
.mk .here{display:flex;align-items:center;gap:.6em;font-size:.8em;color:var(--mute)}
.mk .here b{color:var(--navy)}
.mk .prof{display:flex;align-items:center;gap:.9em}
.mk .avr{position:relative;width:5em;height:5em;flex:none}
.mk .avr>svg{position:absolute;inset:0;width:100%;height:100%}
.mk .avr .av{position:absolute;inset:.65em;width:auto;height:auto}
.mk .pinfo{display:grid;gap:.4em;justify-items:start}
.mk .pinfo b{font-size:1.1em}
.mk .pill2{font-size:.7em;font-weight:600;padding:.25em .7em;border-radius:99px;background:var(--navy);color:#fff}
.mk .xp>span{display:flex;justify-content:space-between;font-size:.72em;color:var(--mute);margin-bottom:.35em}
.mk .lbl{font-size:.75em;font-weight:600;color:var(--mute);margin-bottom:-.2em}
.mk .badges{display:grid;grid-template-columns:repeat(3,1fr);gap:.6em;justify-items:center}
.mk .bd{display:grid;place-items:center;width:3.4em;height:3.4em;border-radius:50%}
.mk .bd .ic{width:1.45em;height:1.45em}
.mk .bd.lk{border:1.5px dashed var(--t2);color:var(--t2)}
.mk .streak{display:flex;align-items:center;gap:.6em;padding:.65em;border-radius:1em;background:var(--t3);font-size:.82em}
.mk .streak .fl{width:2.1em;height:2.1em}
.mk .streak em{margin-left:auto;font-style:normal;font-weight:700;color:var(--blue)}
.mk .ptoast{position:absolute;left:.8em;right:.8em;top:3em;z-index:5;display:flex;align-items:center;gap:.6em;padding:.7em .8em;border-radius:1em;background:var(--navy);color:#fff;opacity:0}
.mk .ptoast .spk{width:2em;height:2em}
.mk .ptoast div{display:grid;font-size:.8em}
.mk .ptoast span{opacity:.72;font-size:.9em}
.mk .why{display:flex;align-items:center;gap:.45em;font-size:.75em;color:var(--blue);font-weight:600}
.mk .rec{display:flex;gap:.7em;align-items:center;padding:.6em;border-radius:1em;background:#fff;box-shadow:0 0 0 1px var(--ln)}
.mk .rt{display:grid;place-items:center;width:3.2em;height:3.2em;border-radius:.8em;color:var(--navy);flex:none}
.mk .rt .ic{width:1.4em;height:1.4em}
.mk .rec div{display:grid;gap:.1em;font-size:.85em;min-width:0}
.mk .rec span{color:var(--mute);font-size:.88em}
.mk .rec em{font-style:normal;font-size:.82em;color:var(--blue);font-weight:600}
.mk .ppl{display:grid;grid-template-columns:repeat(3,1fr);gap:.5em}
.mk .pp{display:grid;justify-items:center;gap:.3em;padding:.6em .2em;border-radius:1em;background:var(--t3);font-size:.8em}
.mk .pp .av{width:2.8em;height:2.8em}
.mk .hi{font-size:.85em;font-weight:600;color:#fff;background:var(--blue);padding:.2em .7em;border-radius:99px}
.mk .cart{position:relative;display:grid;place-items:center;width:2.2em;height:2.2em;border-radius:50%;background:var(--t3)}
.mk .cart .ic{width:1.1em;height:1.1em}
.mk .cart i{position:absolute;top:-.3em;right:-.35em;min-width:1.2em;height:1.2em;border-radius:.6em;background:var(--blue);color:#fff;font-size:.65em;font-style:normal;font-weight:700;display:grid;place-items:center}
.mk .prods{display:grid;grid-template-columns:1fr 1fr;gap:.7em}
.mk .prod{display:grid;gap:.3em}
.mk .prod .ph{position:relative;display:grid;place-items:center;height:6.4em;border-radius:1em;color:var(--navy);overflow:hidden}
.mk .prod .ph .ic{width:2.2em;height:2.2em}
.mk .prod span{font-size:.75em;color:var(--mute)}
.mk .added{position:absolute;top:.5em;right:.5em;display:grid;place-items:center;width:1.6em;height:1.6em;border-radius:50%;background:var(--navy);color:#fff;opacity:0}
.mk .added .ic{width:.9em;height:.9em}
.mk .tier{position:relative;display:grid;gap:.6em;padding:.95em;border-radius:1.1em;background:var(--navy);color:#fff}
.mk .tier .tt{display:flex;align-items:center;gap:.5em;font-size:.88em}
.mk .tier .tt .ic{color:var(--t1)}
.mk .tier .tt em{font-style:normal;opacity:.7;font-size:.85em}
.mk .tier .tp b{font-size:1.7em;font-weight:700;letter-spacing:-.04em}
.mk .tier .tp span{font-size:.75em;opacity:.75}
.mk .tbtn{position:absolute;right:.9em;bottom:1em;font-size:.78em;font-weight:600;padding:.45em 1.1em;border-radius:99px;background:#fff;color:var(--navy)}
.mk .buyers{display:flex;align-items:center;gap:.6em;font-size:.72em;color:var(--mute)}
.mk .buyers .av{width:2.2em;height:2.2em}

.mk .lay.on .bar i{animation:mk-w 1.1s var(--e) var(--d,.25s) both}
.mk .lay.on .delta{animation:mk-pop .5s var(--e) var(--d,.6s) both}
.mk .lay.on .draw{animation:mk-draw 1.5s var(--e) .3s both}
.mk .lay.on .grow{transform-box:fill-box;transform-origin:bottom;animation:mk-grow .9s var(--e) both}
.mk .lay.on .stg{animation:mk-up .5s var(--e) var(--d,.3s) both}
.mk .lay.on .otoast{animation:mk-toastR 4.4s var(--e) 1.2s both}
.mk .lay.on .ptoast{animation:mk-toast 3.8s var(--e) 1.3s both}
.mk .lay.on .added{animation:mk-pop .45s var(--e) 1.1s both}
.mk .lay.on .cart i{animation:mk-pop .45s var(--e) 1.35s both}
.mk .lay.on .arc{animation:mk-arc 1.3s var(--e) .3s both}
.mk .lay.on .me{animation:mk-walk 2.2s var(--e) .1s both}
.mk .lay.on .ntf{animation:mk-drop .6s var(--e) 1.4s both}
.mk .lay.on .mpin{animation:mk-pop .45s var(--e) .5s both}
.mk .lay.on .q{animation:mk-up .45s var(--e) .1s both}
@keyframes mk-w{from{width:0}}
@keyframes mk-pop{0%{transform:scale(0);opacity:0}60%{transform:scale(1.15);opacity:1}100%{transform:none;opacity:1}}
@keyframes mk-draw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes mk-grow{from{transform:scaleY(0)}}
@keyframes mk-up{from{opacity:0;transform:translateY(.8em)}to{opacity:1;transform:none}}
@keyframes mk-toast{0%{opacity:0;transform:translateY(-1.2em)}10%,82%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-.6em)}}
@keyframes mk-toastR{0%{opacity:0;transform:translateX(1.4em)}10%,84%{opacity:1;transform:none}100%{opacity:0;transform:translateX(.6em)}}
@keyframes mk-arc{from{stroke-dasharray:92 182}}
@keyframes mk-walk{from{transform:translate(-4em,3em)}to{transform:none}}
@keyframes mk-drop{from{opacity:0;transform:translateY(-2em) scale(.96)}to{opacity:1;transform:none}}

`
const CSS_B = `

/* vector illustrations */
.mk .hero-art{position:relative;container-type:inline-size;width:100%;max-width:560px;margin-left:auto;aspect-ratio:1}
.mk .wf svg{display:block;width:100%;height:auto;overflow:visible}
.mk .wf-click{transform-box:fill-box;transform-origin:center;animation:mk-click 2.4s ease-in-out infinite}
@keyframes mk-click{0%,60%,100%{opacity:0;transform:scale(.6)}70%{opacity:1;transform:scale(1)}90%{opacity:0;transform:scale(1.25)}}
.mk .wf-cur{animation:mk-cur 2.4s ease-in-out infinite}
@keyframes mk-cur{0%,100%{transform:translate(0,0)}60%{transform:translate(-4px,-4px)}70%{transform:translate(-2px,-2px)}}
/* features */
.mk .bento{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:clamp(36px,4vw,56px)}
.mk .bc .vis>*{transition:transform .5s var(--e)}
.mk .bc:hover .vis>*{transform:translateY(-4px) rotate(-.6deg)}
.mk .bc{display:flex;flex-direction:column;min-height:360px;padding:26px;border-radius:20px;background:var(--sf);box-shadow:inset 0 0 0 1px var(--ln)}
.mk .bc.w2{grid-column:span 2}
.mk .bc .vis{flex:1;min-height:180px;display:flex;align-items:center;justify-content:center;margin-bottom:22px}
.mk .bc h3{font-size:19px;font-weight:600;letter-spacing:-.025em;line-height:1.25}
.mk .bc p{margin-top:6px;font-size:15px;line-height:1.55;color:var(--soft);max-width:30em}
.mk .card2{background:#fff;border-radius:14px;box-shadow:0 0 0 1px var(--ln),0 8px 20px -14px rgba(10,26,68,.25)}
.mk .tierm{width:min(100%,280px);position:relative;padding-bottom:30px}
.mk .tierm .tc{position:relative;padding:18px}
.mk .tierm .tc .t{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--soft)}
.mk .tierm .tc .t .ic{width:15px;height:15px;color:var(--blue)}
.mk .tierm .tc .p{margin-top:14px;font-size:32px;font-weight:600;letter-spacing:-.045em}
.mk .tierm .tc .p span{font-size:14px;color:var(--mute);letter-spacing:0}
.mk .tierm .tc .j{position:absolute;right:16px;top:16px;padding:5px 13px;border-radius:99px;background:var(--blue);color:#fff;font-size:13px;font-weight:600}
.mk .tierm .od{position:absolute;left:-14px;bottom:0;display:flex;align-items:center;gap:10px;padding:9px 13px 9px 9px;font-size:13px}
.mk .tierm .od .av{width:28px;height:28px}
.mk .tierm .od div{display:grid;line-height:1.3}
.mk .tierm .od span{font-size:12px;color:var(--mute)}
.mk .ntfs{width:min(100%,290px);display:grid;padding-bottom:24px}
.mk .ntfs>div{position:relative;display:flex;align-items:center;gap:10px;padding:11px 12px;font-size:13.5px}
.mk .ntfs>div+div{margin-top:-46px}
.mk .ntfs>div:nth-child(1){z-index:3}
.mk .ntfs>div:nth-child(2){z-index:2;transform:translateY(11px) scale(.94)}
.mk .ntfs>div:nth-child(3){z-index:1;transform:translateY(22px) scale(.88)}
.mk .ntfs>div:nth-child(n+2)>*{visibility:hidden}
.mk .ntfs .ni{display:grid;place-items:center;width:32px;height:32px;border-radius:9px;background:var(--t3);color:var(--blue);flex:none}
.mk .ntfs .ni .ic{width:15px;height:15px}
.mk .ntfs div div{display:grid;line-height:1.3;flex:1}
.mk .ntfs span{font-size:12px;color:var(--mute)}
.mk .ntfs em{font-style:normal;font-family:var(--mono);font-size:11px;color:var(--dim);align-self:flex-start}
.mk .qrm{display:flex;align-items:center;gap:16px}
.mk .qrm .qr{width:112px;height:112px;padding:10px}
.mk .qrm .qr svg{display:block;width:100%;height:100%}
.mk .qrm .ok{display:grid;gap:8px;font-size:13.5px}
.mk .qrm .ok div{display:flex;align-items:center;gap:8px;padding:8px 12px}
.mk .qrm .ok .ic{width:14px;height:14px;color:var(--blue)}

/* analytics + crm with the workflow illustration */
.mk .crm{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(32px,5vw,80px);align-items:center}
.mk .checks{display:grid;gap:14px;margin-top:28px}
.mk .checks li{display:flex;gap:12px;align-items:flex-start;font-size:15.5px;line-height:1.55;color:var(--soft)}
.mk .checks li b{color:var(--navy);font-weight:600}
.mk .cb{display:grid;place-items:center;width:22px;height:22px;margin-top:1px;border-radius:50%;background:var(--t3);color:var(--blue);flex:none}
.mk .cb .ic{width:12px;height:12px}
.mk .shot{border-radius:24px;overflow:hidden;box-shadow:0 0 0 1px var(--ln),0 30px 60px -40px rgba(10,26,68,.35)}
.mk .shot img{width:100%}
.mk .kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;margin-top:32px;border-radius:14px;overflow:hidden;background:var(--ln);box-shadow:0 0 0 1px var(--ln)}
.mk .kpis div{padding:14px 16px;background:#fff}
.mk .kpis span{display:block;font-size:12.5px;color:var(--mute)}
.mk .kpis b{display:block;margin-top:2px;font-size:15px;font-weight:600}

/* calculator */
.mk .calc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5vw,80px);align-items:center;padding:clamp(28px,5vw,64px);border-radius:28px;background:var(--sf);box-shadow:inset 0 0 0 1px var(--ln)}
.mk .cc{padding:clamp(22px,3vw,32px);border-radius:20px;background:#fff;box-shadow:0 0 0 1px var(--ln),0 20px 40px -30px rgba(10,26,68,.3)}
.mk .rg{display:grid;gap:12px;padding:16px 0;border-bottom:1px solid var(--ln)}
.mk .rg:first-child{padding-top:0}
.mk .rg-h{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;color:var(--soft)}
.mk .rg-h b{color:var(--navy);font-family:var(--mono);font-size:13.5px;font-weight:500}
.mk input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:4px;margin:0;border-radius:9px;background:linear-gradient(90deg,var(--blue) var(--p),var(--ln) var(--p))}
.mk input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--blue);box-shadow:0 2px 6px rgba(5,4,170,.25);cursor:pointer}
.mk input[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:#fff;border:2px solid var(--blue);cursor:pointer}
.mk .res{margin-top:24px}
.mk .res-h{display:block;font-size:14.5px;font-weight:600;color:var(--navy)}
.mk .res-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
.mk .res-2>div{min-width:0;container-type:inline-size;padding:16px 18px 18px;border-radius:16px;background:var(--t3);box-shadow:inset 0 0 0 1px rgba(79,107,255,.14)}
.mk .res-2>div.yr{background:linear-gradient(140deg,var(--blue),#2F4DEB);box-shadow:0 16px 30px -18px rgba(5,4,170,.6);color:#fff}
.mk .res-2 span{display:block;font-size:13.5px;font-weight:500;color:var(--soft)}
.mk .res-2 .yr span{color:rgba(255,255,255,.78)}
.mk .res-2 b{display:block;margin-top:4px;font-size:min(44px,calc(100cqi / (var(--n,6) * .6)));line-height:1.05;font-weight:650;letter-spacing:-.045em;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mk .res-how{margin-top:12px;font-size:14.5px;color:var(--soft)}
.mk .res-how b{color:var(--navy);font-weight:600;font-variant-numeric:tabular-nums}
.mk .fine{margin-top:14px;padding-top:14px;border-top:1px solid var(--ln);font-size:12.5px;line-height:1.5;color:var(--mute)}
@media (max-width:420px){.mk .res-2{grid-template-columns:minmax(0,1fr)}}

/* faq, collapsed */
.mk .faqwrap{margin-top:clamp(72px,8vw,120px)}
.mk .faqd{max-width:760px;margin:0 auto}
.mk .faqd summary{display:flex;align-items:center;justify-content:space-between;gap:16px;cursor:pointer;list-style:none}
.mk .faqd summary::-webkit-details-marker{display:none}
.mk .faqd summary i{position:relative;width:26px;height:26px;border-radius:50%;background:var(--sf2);flex:none;transition:transform .3s var(--e),background .3s}
.mk .faqd summary i::before,.mk .faqd summary i::after{content:"";position:absolute;left:50%;top:50%;width:10px;height:1.5px;background:var(--navy);transform:translate(-50%,-50%)}
.mk .faqd summary i::after{transform:translate(-50%,-50%) rotate(90deg)}
.mk .faqd details[open]>summary i,.mk .faqd[open]>summary i{transform:rotate(45deg);background:var(--t3)}
.mk .faqd>summary{justify-content:center;gap:14px;width:fit-content;margin:0 auto;padding:14px 18px 14px 14px;border-radius:999px;background:var(--sf);box-shadow:inset 0 0 0 1px var(--ln);
  font-size:clamp(17px,1.4vw,20px);font-weight:600;letter-spacing:-.025em;color:var(--navy);transition:box-shadow .3s,background .3s,transform .4s var(--e)}
.mk .faqd>summary:hover{background:#fff;box-shadow:inset 0 0 0 1px var(--t2),0 14px 30px -18px rgba(5,4,170,.45);transform:translateY(-2px)}
.mk .faqd>summary .spark{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--blue);color:#fff;flex:none}
.mk .faqd>summary .spark .ic{width:16px;height:16px;transition:transform .6s var(--e)}
.mk .faqd>summary:hover .spark .ic{transform:rotate(90deg) scale(1.1)}
.mk .faqd>summary>i{background:#fff}
.mk .faqlist{margin-top:24px}
.mk .faqlist details{border-bottom:1px solid var(--ln)}
.mk .faqlist details:first-child{border-top:1px solid var(--ln)}
.mk .faqlist summary{padding:20px 0;font-size:17px;font-weight:550;letter-spacing:-.02em;color:var(--navy)}
.mk .faqlist details p{padding:0 48px 20px 0;font-size:15.5px;line-height:1.6;color:var(--soft)}

/* closing: call plus intake form */
.mk .closing{margin-top:clamp(56px,7vw,96px);padding:clamp(28px,5vw,64px);border-radius:28px;background:var(--t3);position:relative;overflow:hidden}
.mk .closing::before{content:"";position:absolute;right:-120px;top:-140px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(79,107,255,.16),rgba(79,107,255,0) 70%);pointer-events:none}
.mk .contact{position:relative;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(28px,5vw,72px);align-items:center}
.mk .closing .h2{max-width:12em}
.mk .perks{display:grid;gap:12px;margin-top:28px}
.mk .perks li{display:flex;align-items:center;gap:12px;font-size:15.5px;color:var(--soft)}
.mk .perks li .cb{background:#fff}
.mk .reach{margin-top:28px;font-size:14.5px;color:var(--mute)}
.mk .reach a{color:var(--blue);font-weight:550;text-decoration:underline;text-underline-offset:3px}
.mk .form{position:relative;display:grid;gap:14px;padding:clamp(22px,3vw,32px);border-radius:22px;background:#fff;box-shadow:0 0 0 1px rgba(10,26,68,.05),0 30px 60px -36px rgba(5,4,170,.4)}
.mk .frow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.mk .fld{display:grid;gap:7px;min-width:0;align-content:start}
.mk .fld>span{display:flex;justify-content:space-between;gap:8px;font-size:13.5px;font-weight:550;color:var(--navy)}
.mk .fld>span em{font-style:normal;font-weight:400;color:var(--dim)}
.mk .fld input,.mk .fld select,.mk .fld textarea{width:100%;min-width:0;font:inherit;font-size:15px;color:var(--navy);background:var(--sf);border:0;border-radius:12px;
  padding:12px 14px;box-shadow:inset 0 0 0 1px var(--ln);outline:none;transition:box-shadow .2s,background .2s;-webkit-appearance:none;appearance:none}
.mk .fld textarea{min-height:112px;resize:vertical;line-height:1.5}
.mk .fld input::placeholder,.mk .fld textarea::placeholder{color:var(--dim)}
.mk .fld input:hover,.mk .fld select:hover,.mk .fld textarea:hover{box-shadow:inset 0 0 0 1px var(--t2)}
.mk .fld input:focus,.mk .fld select:focus,.mk .fld textarea:focus{background:#fff;box-shadow:inset 0 0 0 1.5px var(--blue),0 0 0 4px rgba(79,107,255,.14)}
.mk .fld.bad input,.mk .fld.bad select,.mk .fld.bad textarea{box-shadow:inset 0 0 0 1.5px var(--orange)}
.mk .fld .err{font-size:12.5px;color:var(--orange);font-weight:500}
.mk .sel{position:relative}
.mk .sel select{padding-right:40px;cursor:pointer}
.mk .sel select:invalid{color:var(--dim)}
.mk .sel::after{content:"";position:absolute;right:16px;top:50%;width:8px;height:8px;margin-top:-6px;border-right:2px solid var(--navy);border-bottom:2px solid var(--navy);transform:rotate(45deg);pointer-events:none}
.mk .fsend{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:4px}
.mk .fsend p{font-size:12.5px;color:var(--mute)}
.mk .fsend .btn{border:0}
.mk .fsend .btn[disabled]{opacity:.7;cursor:progress}
.mk .fsend .btn .ic{width:15px;height:15px}
.mk .fsend .btn:hover .ic{transform:translate(3px,-3px)}
.mk .ferr{font-size:13.5px;color:var(--orange)}
.mk .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.mk .sent{display:grid;justify-items:center;text-align:center;gap:10px;padding:clamp(36px,5vw,64px) clamp(20px,3vw,32px)}
.mk .sent .big{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:var(--blue);color:#fff;animation:mk-pop .6s var(--e) both}
.mk .sent .big .ic{width:30px;height:30px}
.mk .sent h3{margin-top:8px;font-size:24px;font-weight:600;letter-spacing:-.035em}
.mk .sent p{max-width:24em;font-size:15.5px;color:var(--soft)}
.mk .sent button{margin-top:6px;font-size:14px;font-weight:550;color:var(--blue);text-decoration:underline;text-underline-offset:3px}
.mk .sent .conf{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:22px}
.mk .sent .conf i{position:absolute;top:-12px;width:8px;height:8px;border-radius:2px;animation:mk-fall 1.8s cubic-bezier(.3,.6,.5,1) var(--d) forwards;opacity:0}
@keyframes mk-fall{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--x),420px) rotate(var(--r))}}

/* footer */
.mk .foot{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:28px 40px;margin-top:clamp(48px,6vw,80px);padding-top:32px;padding-bottom:36px;border-top:1px solid var(--ln)}
.mk .foot-a{display:grid;gap:10px;align-content:start}
.mk .foot-a p{font-size:14px;color:var(--mute);max-width:26em}
.mk .foot-b{display:grid;grid-template-columns:repeat(3,auto);gap:10px 40px;font-size:14px}
.mk .foot-b a{color:var(--mute);transition:color .2s}
.mk .foot-b a:hover{color:var(--navy)}
.mk .copy{grid-column:1 / -1;font-family:var(--mono);font-size:12px;color:var(--dim)}

/* load-in + reveal */
.mk .rv{opacity:0;transform:translateY(12px);animation:mk-rv .9s var(--e) forwards;animation-delay:var(--d,0s)}
@keyframes mk-rv{to{opacity:1;transform:none}}
.mk .io{opacity:0;transform:translateY(16px);transition:opacity .8s var(--e),transform 1s var(--e)}
.mk .io.vis{opacity:1;transform:none}

/* rocket rail + titles that fill with colour as it passes */
@property --sweep{syntax:"<percentage>";inherits:false;initial-value:-8%}
.mk .rk-layer{position:absolute;inset:0;z-index:40;overflow:hidden;pointer-events:none}
.mk .rk-svg{position:absolute;left:0;top:0;overflow:visible}
.mk .rk-ship{position:absolute;left:0;top:0;width:20px;height:26px;will-change:transform;filter:drop-shadow(0 3px 5px rgba(5,4,170,.2))}
.mk .rk-ship svg,.mk .rk-ship img{display:block;width:100%;height:100%;object-fit:contain}
.mk .ttl-sweep{-webkit-text-fill-color:transparent;-webkit-background-clip:text;background-clip:text;
  background-image:linear-gradient(180deg,transparent 0%,transparent calc(var(--sweep) - 6%),var(--tc) calc(var(--sweep) + 6%),var(--tc) 100%),
  linear-gradient(100deg,var(--ta1) 0%,var(--ta2) 100%)}

/* scroll transitions and parallax */
.mk .hero{position:relative}
.mk .hero-copy{transform:translate3d(0,calc(var(--hp,0) * 80px),0);opacity:calc(1 - var(--hp,0) * 1.15);will-change:transform,opacity}
.mk .hero-par{width:100%;height:100%;transform:translate3d(0,calc(var(--hp,0) * -60px),0) scale(calc(1 + var(--hp,0) * .06));will-change:transform}
.mk [data-par]{transform:translate3d(0,var(--py,0px),0);will-change:transform}
.mk .io.zoom{transform:translateY(24px) scale(.96)}
.mk .io.zoom.vis{transform:none}
.mk .io-st>*{opacity:0;transform:translateY(22px);transition:opacity .8s var(--e),transform 1s var(--e);transition-delay:calc(var(--i,0) * 90ms)}
.mk .io-st.vis>*{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){
  .mk .io-st>*{opacity:1;transform:none}
  .mk .hero-copy,.mk .hero-par,.mk [data-par]{transform:none!important;opacity:1}
}
@media (max-width:1023px){
  .mk .calc,.mk .crm,.mk .contact{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:860px){
  .mk .bento{grid-template-columns:minmax(0,1fr)}
  .mk .bc{min-height:0}
}
@media (max-width:959px){
  .mk .links{display:none}
  .mk .nav .btn{margin-left:auto}
  .mk .hero-in{grid-template-columns:minmax(0,1fr);min-height:0}
  .mk .hero-art{margin:0 auto;max-width:460px}
  .mk .dg{grid-template-columns:minmax(0,1fr)}
  .mk .stage{order:-1;top:var(--navh);z-index:5;height:auto;padding:14px 0 12px;background:#fff;gap:14px}
  .mk .sb{width:min(100%,520px,calc(44vh * 1.16))}
  .mk .step{min-height:64vh;padding:4vh 0}
}
@media (max-width:720px){
  .mk .frow{grid-template-columns:minmax(0,1fr)}
  .mk .dvp{font-size:11px;padding:4px 9px 4px 7px}
  .mk .kpis{grid-template-columns:minmax(0,1fr)}
  .mk .sdots button{padding:6px 10px;font-size:12px}
  .mk .foot{grid-template-columns:minmax(0,1fr)}
  .mk .foot-b{grid-template-columns:repeat(2,auto)}
}
@media (prefers-reduced-motion:reduce){
  .mk *,.mk *::before,.mk *::after{animation:none!important;transition:none!important}
  .mk .rv,.mk .io{opacity:1;transform:none}
}
`

const CSS_PRO = `
/* =========================================================================
   Final design pass: flat and minimal. No drop shadows or glows; 1px hairlines
   instead, solid fills, consistent corner radii, no hover lifts or floating.
   ========================================================================= */
.mk{--hl:#E6E9F0;--hl2:#D5DBEA;--r-lg:20px;--r-md:14px;--r-sm:10px}
.mk .nav{background:rgba(255,255,255,.96)}
.mk .nav.on{box-shadow:inset 0 -1px 0 var(--hl)}

/* buttons */
.mk .btn.gh{box-shadow:inset 0 0 0 1px var(--hl2)}
.mk .btn.gh:hover{box-shadow:inset 0 0 0 1px var(--navy)}

/* community types */
.mk .tlist li{background:#fff;box-shadow:inset 0 0 0 1px var(--hl);transition:box-shadow .2s,color .2s}
.mk .tlist li:hover{background:#fff;box-shadow:inset 0 0 0 1px var(--hl2);transform:none}

/* product demo */
.mk .sb-bg{border-radius:var(--r-lg);background:#F8F9FC;box-shadow:inset 0 0 0 1px var(--hl)}
.mk .dk-bez,.mk .ph-bez{box-shadow:none}
.mk .sdots{background:#F4F6FA;box-shadow:inset 0 0 0 1px var(--hl)}
.mk .sdots button.on{box-shadow:inset 0 0 0 1px var(--hl2)}
.mk .dvp{box-shadow:inset 0 0 0 1px var(--hl2)}
.mk .dvp i{animation:none}
.mk .seg i.on{box-shadow:inset 0 0 0 1px var(--hl)}
.mk .otoast{box-shadow:none}
.mk .pnav i.on{box-shadow:none}

/* features */
.mk .bc{border-radius:var(--r-lg);background:#fff;box-shadow:inset 0 0 0 1px var(--hl)}
.mk .bc{min-height:0;padding:20px 20px 24px}
.mk .bc .vis{flex:none;height:220px;min-height:0;border-radius:var(--r-md);background:#F8F9FC;padding:20px}
.mk .bc h3{padding:0 4px}
.mk .bc p{padding:0 4px}
.mk .bc:hover .vis>*{transform:none}
.mk .card2{border-radius:var(--r-sm);box-shadow:inset 0 0 0 1px var(--hl)}

/* analytics */
.mk .shot{border-radius:var(--r-lg);box-shadow:inset 0 0 0 1px var(--hl)}

/* calculator */
.mk .calc{border-radius:24px;background:#F8F9FC;box-shadow:inset 0 0 0 1px var(--hl)}
.mk .cc{border-radius:var(--r-lg);box-shadow:inset 0 0 0 1px var(--hl)}
.mk input[type=range]::-webkit-slider-thumb{box-shadow:none}
.mk .res-2>div{border-radius:var(--r-md);box-shadow:inset 0 0 0 1px var(--hl)}
.mk .res-2>div.yr{background:var(--blue);box-shadow:none}

/* faq */
.mk .faqd>summary{background:#fff;box-shadow:inset 0 0 0 1px var(--hl)}
.mk .faqd>summary:hover{background:#fff;box-shadow:inset 0 0 0 1px var(--hl2);transform:none}
.mk .faqd>summary:hover .spark .ic{transform:none}

/* closing + form */
.mk .closing{border-radius:24px}
.mk .closing::before{display:none}
.mk .form{border-radius:var(--r-lg);box-shadow:inset 0 0 0 1px var(--hl)}
.mk .fld input,.mk .fld select,.mk .fld textarea{border-radius:var(--r-sm);box-shadow:inset 0 0 0 1px var(--hl)}
.mk .fld input:focus,.mk .fld select:focus,.mk .fld textarea:focus{box-shadow:inset 0 0 0 1.5px var(--blue)}
.mk .perks li .cb{box-shadow:inset 0 0 0 1px var(--hl)}

/* rocket */
.mk .rk-ship{filter:none}

/* hero scene */
.mk .hs-fb rect:first-child{display:none}
.mk .hs-who .bub{background:#F3F5FC;box-shadow:none}
.mk .hs-who.on .bub{background:#ECF0FD;box-shadow:inset 0 0 0 1.5px var(--t2)}
.mk .hs-hub{background:var(--blue);box-shadow:0 0 0 5px #fff}
.mk .hs-hub.on{scale:1.06;box-shadow:0 0 0 5px #fff,0 0 0 6.5px var(--t2)}
.mk .hs-node{box-shadow:inset 0 0 0 1px var(--hl);animation:none}
.mk .hs-card{border-radius:var(--r-md);opacity:1;box-shadow:inset 0 0 0 1px var(--hl)}
.mk .hs-card.on{transform:none;box-shadow:inset 0 0 0 1px var(--hl2)}
.mk .hs-card.on .dot{animation:none}
.mk .hs-plus{box-shadow:none}
.mk .hs.mob .hs-card{border-radius:18px}
`

/* =========================================================================
   Icons, rocket, avatars
   ========================================================================= */
const st = (d, w = 2.2) =>
    `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const ICON = {
    user: `<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5z"/>`,
    download: `<path d="M12 4v11M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    pin: `<path fill-rule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 4.5a2.5 2.5 0 1 0 .01 0z"/>`,
    compass: `<path fill-rule="evenodd" d="M12 2.5a9.5 9.5 0 1 0 .01 0zm4 5.5l-2.4 5.6L8 16l2.4-5.6z"/>`,
    cap: `<path d="M12 4L1.5 9 12 14l8.5-4v5.5h2V9zM5.5 12.6V16c1.6 1.6 3.9 2.5 6.5 2.5s4.9-.9 6.5-2.5v-3.4L12 15.7z"/>`,
    check: st("M5 12.5l4.5 4.5L19 7.5", 2.8),
    arrow: st("M5 12h14M13 6l6 6-6 6", 2.4),
    chat: `<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>`,
    users: `<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5z"/><circle cx="17" cy="9" r="2.8"/><path d="M15.8 13.6c3.4-.3 5.9 1.9 5.9 5.4h-4.6c0-2-.5-3.9-1.3-5.4z"/>`,
    trophy: `<path d="M7 3h10v6a5 5 0 0 1-10 0z"/>${st("M7 5H4v1.5A3.5 3.5 0 0 0 7.5 10M17 5h3v1.5A3.5 3.5 0 0 1 16.5 10", 1.8)}<path d="M10.5 13.5h3V17h-3z"/><rect x="7.5" y="17" width="9" height="3.5" rx="1.2"/>`,
    bell: `<path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z"/><path d="M9.5 18a2.5 2.5 0 0 0 5 0z"/>`,
    bag: `<path d="M5 8.5h14l-1.2 12H6.2z"/>${st("M9 10V7a3 3 0 0 1 6 0v3", 2)}`,
    sparkle: `<path d="M12 2.5c.8 5.3 3.2 7.7 8.5 8.5-5.3.8-7.7 3.2-8.5 8.5-.8-5.3-3.2-7.7-8.5-8.5 5.3-.8 7.7-3.2 8.5-8.5z"/>`,
    star: `<path d="M12 2.5l2.8 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3l-6.1 3.5 1.6-6.8L2.3 9.4l6.9-.6z"/>`,
    flame: `<path d="M12 2c1 4 6.5 6 6.5 12.2a6.5 6.5 0 0 1-13 0c0-3 1.8-5 3-6.2.2 2 1.2 3.2 2.4 3.4C10.6 7.6 10 5 12 2z"/>`,
    bolt: `<path d="M13.5 2L4.5 13.5h6.2L9.8 22l9.2-11.8h-6.2z"/>`,
    up: st("M7 17L17 7M9 7h8v8", 2.6),
    ticket: `<path d="M3 7h18v3.2a1.8 1.8 0 0 0 0 3.6V17H3v-3.2a1.8 1.8 0 0 0 0-3.6z"/>`,
    shirt: `<path d="M8 3l4 2 4-2 5 4-3 4-2-1.5V21H8V9.5L6 11 3 7z"/>`,
    lock: `<path fill-rule="evenodd" d="M7 10h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm5 3.6a1.6 1.6 0 1 0 .01 0z"/>${st("M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3", 2)}`,
    calendar: st(
        "M5.5 5h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3.5 10h17M8 3v4M16 3v4",
        2
    ),
    heart: `<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>`,
    search: `<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/>${st("M16 16l4 4", 2.2)}`,
    chart: `<rect x="3.5" y="13" width="4.5" height="7.5" rx="1.3"/><rect x="9.75" y="8.5" width="4.5" height="12" rx="1.3"/><rect x="16" y="3.5" width="4.5" height="17" rx="1.3"/>`,
    phone: `<path fill-rule="evenodd" d="M8 2h8a2.5 2.5 0 0 1 2.5 2.5v15A2.5 2.5 0 0 1 16 22H8a2.5 2.5 0 0 1-2.5-2.5v-15A2.5 2.5 0 0 1 8 2zm.5 3v12.5h7V5zM12 18.6a1 1 0 1 0 .01 0z"/>`,
    monitor: `<path fill-rule="evenodd" d="M4 3.5h16A1.5 1.5 0 0 1 21.5 5v10.5A1.5 1.5 0 0 1 20 17h-6v2h3v1.8H7V19h3v-2H4a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 4 3.5zm.5 2v9.5h15V5.5z"/>`,
    ear: `<path d="M12 2.5a7 7 0 0 0-7 7c0 2.4 1 3.7 2 5 .9 1.1 1.5 2 1.5 3.5a3.5 3.5 0 0 0 7 0h-2.2a1.3 1.3 0 0 1-2.6 0c0-2.3-1-3.6-1.9-4.8C8 12 7.2 11 7.2 9.5a4.8 4.8 0 0 1 9.6 0h2.2a7 7 0 0 0-7-7z"/>`,
    rocketI: `<path d="M12 2.5c3.5 2.6 5 6.5 4 11.5H8c-1-5 .5-8.9 4-11.5zm0 5a1.8 1.8 0 1 0 .01 0z"/><path d="M8 11l-3 4.5 3.2-.6zM16 11l3 4.5-3.2-.6zM10 15.5h4c0 2.6-1 4.6-2 6-1-1.4-2-3.4-2-6z"/>`,
    bulb: `<path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.6.5.8 1.1.8 1.8V17h6v-.9c0-.7.2-1.3.8-1.8A6.5 6.5 0 0 0 12 2.5zM9 18.5h6V20a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20z"/>`,
    grow: `<path d="M12 21v-8"/><path d="M12 13c0-5 3.5-8 8.5-8 0 5-3.5 8-8.5 8zM12 15c0-4-2.8-6.5-7-6.5 0 4 2.8 6.5 7 6.5z"/>${st("M12 21v-8", 2.4)}`,
}
const Ic = ({ n, cls = "" }) => (
    <svg
        className={"ic " + cls}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: ICON[n] }}
    />
)

/* pixel rocket, recoloured to the palette */
const ROCKET = (() => {
    const px = (c, cells) =>
        cells
            .map(
                ([x, y, w = 1]) =>
                    `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${c}"/>`
            )
            .join("")
    return `<svg viewBox="0 0 12 16" shape-rendering="crispEdges" aria-hidden="true">${px(
        C.deep,
        [
            [5, 0, 2],
            [4, 1, 4],
            [3, 2, 6],
            [3, 3, 1],
            [8, 3, 1],
        ]
    )}${px(C.blue, [
        [4, 3, 4],
        [3, 4, 6],
        [3, 5, 1],
        [8, 5, 1],
        [3, 6, 1],
        [8, 6, 1],
        [3, 7, 6],
        [3, 8, 6],
        [3, 9, 6],
        [4, 10, 4],
    ])}${px(C.deep, [
        [1, 8, 2],
        [9, 8, 2],
        [1, 9, 2],
        [9, 9, 2],
        [1, 10, 1],
        [10, 10, 1],
    ])}${px("#fff", [
        [4, 5, 4],
        [4, 6, 4],
    ])}${px(C.deep, [
        [5, 5, 2],
        [5, 6, 2],
    ])}${px(C.amber, [
        [4, 11, 4],
        [5, 12, 2],
        [5, 13, 1],
        [6, 14, 1],
    ])}</svg>`
})()
const Rocket = () => (
    <span className="rkt" dangerouslySetInnerHTML={{ __html: ROCKET }} />
)
/* your own logo and icon, shared with the app screens */
const BrandCtx = createContext({ logo: "", icon: "" })
/* the icon: your upload, or the pixel rocket */
const Mark = ({ size }) => {
    const { icon } = useContext(BrandCtx)
    return icon ? (
        <img
            className="brand-ic"
            src={icon}
            alt=""
            style={{ height: size, maxWidth: size * 1.6 }}
        />
    ) : (
        <Rocket />
    )
}
/* nav and footer brand: a full logo, or icon plus the name */
const Brand = ({ logo, height, withName, footer, href, onClick }) => (
    <a href={href} onClick={onClick} className="brand" aria-label="MVPKit home">
        {logo ? (
            <img
                className="brand-logo"
                src={logo}
                alt="MVPKit"
                style={{ height: footer ? Math.round(height * 0.9) : height }}
            />
        ) : (
            <Mark size={20} />
        )}
        {!logo || withName ? (
            <span>
                <b>MVP</b>kit
            </span>
        ) : null}
    </a>
)

/* =========================================================================
   Avatars (for the app screens)
   ========================================================================= */
/* minimal flat faces: one skin tone, one sweeping hair shape and a small smile */
const AV_SHAPES = {
    cap: { hair: "M-1 -1H33V13Q16 8.5 -1 13Z", m: [19, 20] },
    sweep: { hair: "M9 -1C16 3 23 9 24.5 17V33H33V-1Z", m: [12, 20.5] },
    side: {
        hair: "M-1 -1H33V19C27 11.5 17 5.5 3 3.5Q1 3.2 -1 3.5Z",
        m: [14, 22],
    },
    bob: { hair: "M-1 -1H33V33H24.5V15C20 10.5 9 9.5 -1 13Z", m: [11, 21.5] },
    long: {
        face: "M5 33V19C5 12.5 9.5 8.5 15 8.5S24.5 12.5 24.5 19V33Z",
        m: [14, 22],
    },
    fringe: {
        face: "M7 24V19C7 13.5 11 10.5 16 11.5C21 12.5 26 13.5 33 13.5V24Z",
        m: [18, 20.5],
    },
}
const AVS = [
    { s: "cap", sk: "#FFD9C6", hair: ORANGE },
    { s: "sweep", sk: "#F3D2C1", hair: T1 },
    { s: "bob", sk: "#8E5D4C", hair: NAVY },
    { s: "side", sk: "#E9C0A9", hair: BLUE },
    { s: "fringe", sk: "#FFD9C6", hair: AMBER },
    { s: "long", sk: "#E2B39A", hair: ORANGE },
    { s: "long", sk: "#F6D4C2", hair: NAVY },
    { s: "sweep", sk: "#B47D64", hair: AMBER },
]
function avParts(i, o = {}) {
    const a = { ...AVS[((i % 8) + 8) % 8], ...o },
        sh = AV_SHAPES[a.s]
    const dark = parseInt(a.sk.slice(1, 3), 16) < 190
    const mouth = dark ? "#4A2A22" : "#D9786A"
    // shapes with a face path sit the face over a hair-coloured circle; the rest put hair over skin
    return sh.face
        ? { bg: a.hair, d: sh.face, fill: a.sk, m: sh.m, mouth }
        : { bg: a.sk, d: sh.hair, fill: a.hair, m: sh.m, mouth }
}
const mouthD = ([x, y]) => `M${x - 2.4} ${y}h4.8a2.4 2.4 0 0 1-4.8 0z`
function avInner(i, o = {}) {
    const p = avParts(i, o)
    return `<rect width="32" height="32" fill="${p.bg}"/><path d="${p.d}" fill="${p.fill}"/><path d="${mouthD(p.m)}" fill="${p.mouth}"/>`
}
const Av = ({ i }) => (
    <span
        className="av"
        dangerouslySetInnerHTML={{
            __html: `<svg viewBox="0 0 32 32" aria-hidden="true">${avInner(i)}</svg>`,
        }}
    />
)
const Stack = ({ ids }) => (
    <span className="stk">
        {ids.map((i) => (
            <Av key={i} i={i} />
        ))}
    </span>
)

/* =========================================================================
   App screens shown on the devices
   ========================================================================= */
function Area({ vals, c = C.blue }) {
    const W = 300,
        H = 100,
        n = vals.length
    const pts = vals.map((v, k) => [(k * W) / (n - 1), H - (v / 100) * H])
    let d = `M${pts[0][0]},${pts[0][1]}`
    for (let k = 1; k < n; k++) {
        const [x0, y0] = pts[k - 1],
            [x1, y1] = pts[k],
            cx = (x0 + x1) / 2
        d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`
    }
    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="area"
        >
            <path d={`${d} L${W},${H} L0,${H}Z`} fill={c} fillOpacity=".16" />
            <path
                d={d}
                fill="none"
                stroke={c}
                strokeWidth="2.4"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    )
}
const ENG = [24, 30, 27, 38, 35, 44, 41, 52, 58, 55, 66, 74]
const STACK = [
    [22, 14, 8],
    [28, 16, 10],
    [24, 20, 9],
    [34, 18, 12],
    [30, 24, 14],
    [38, 22, 13],
    [42, 26, 16],
    [46, 30, 18],
]
const MapSvg = () => (
    <svg
        viewBox="0 0 240 160"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
    >
        <rect width="240" height="160" fill={C.cream} />
        <rect
            x="80"
            y="62"
            width="76"
            height="46"
            rx="8"
            fill={C.green}
            opacity=".25"
        />
        <rect
            x="178"
            y="98"
            width="62"
            height="62"
            rx="8"
            fill={C.pink}
            opacity=".4"
        />
        <rect width="58" height="40" rx="8" fill={C.amber} opacity=".35" />
        <g stroke="#fff" fill="none" strokeLinecap="round">
            <path
                d="M-10 52H250M-10 122H250M70-10V170M168-10V170"
                strokeWidth="7"
            />
            <path
                d="M-10 160L120 30 L250 0M0 88H70M120 122V170M168 80H250"
                strokeWidth="3.5"
            />
        </g>
        <circle
            cx="118"
            cy="86"
            r="36"
            fill={C.orange}
            fillOpacity=".1"
            stroke={C.orange}
            strokeWidth="1.4"
            strokeDasharray="4 3"
        />
    </svg>
)
const on = (a, b) => (a === b ? " on" : "")
const DLogo = () => {
    const { icon } = useContext(BrandCtx)
    return icon ? (
        <span className="lg">
            <img src={icon} alt="" />
        </span>
    ) : (
        <span className="lg" dangerouslySetInnerHTML={{ __html: ROCKET }} />
    )
}
const DTop = ({ t }) => (
    <div className="dtop">
        <DLogo />
        <b>{t}</b>
        <span className="srch">
            <Ic n="search" />
            Search members
        </span>
        <Av i={2} />
    </div>
)
const Kp = ({ l, v, d }) => (
    <div className="card kp">
        <span>{l}</span>
        <b>{v}</b>
        {d ? (
            <em className="up">
                <Ic n="up" />
                {d}
            </em>
        ) : null}
    </div>
)
const LB = [
    { n: "Maya Okafor", a: 6, l: 12, p: "2,480", d: 125, w: 96 },
    { n: "Jonas Keller", a: 3, l: 11, p: "2,355", d: 110, w: 90 },
    { n: "Priya Shah", a: 2, l: 11, p: "2,140", d: 96, w: 82 },
    { n: "Leo Martins", a: 4, l: 9, p: "1,910", d: 80, w: 73 },
    { n: "Aiko Tanaka", a: 0, l: 9, p: "1,620", d: 64, w: 62 },
    { n: "Sam Rivera", a: 5, l: 8, p: "1,385", d: 41, w: 53 },
]
const MEDAL = [C.blue, C.amber, C.pink]

function DeskScreens({ s }) {
    return (
        <>
            <div className={"lay" + on(s, 0)}>
                <DTop t="Dashboard" />
                <div
                    className="row"
                    style={{ gridTemplateColumns: "repeat(3,1fr)" }}
                >
                    <Kp l="Active members" v="8,412" d="38%" />
                    <Kp l="Retention" v="74%" d="6%" />
                    <Kp l="Events this month" v="26" d="4 new" />
                </div>
                <div
                    className="row g1"
                    style={{ gridTemplateColumns: "1.6fr 1fr" }}
                >
                    <div className="card">
                        <div className="ch">
                            <b>Engagement</b>
                            <em>Last 30 days</em>
                        </div>
                        <div className="fill draw">
                            <Area vals={ENG} />
                        </div>
                    </div>
                    <div className="card">
                        <div className="ch">
                            <b>By channel</b>
                        </div>
                        {[
                            ["App", 88, C.deep],
                            ["Push", 64, C.blue],
                            ["Email", 46, C.amber],
                        ].map(([l, w, c], k) => (
                            <div className="hb" key={l}>
                                <span>
                                    {l}
                                    <em>{w}%</em>
                                </span>
                                <span className="bar">
                                    <i
                                        style={{
                                            width: w + "%",
                                            background: c,
                                            "--d": 0.3 + k * 0.12 + "s",
                                        }}
                                    />
                                </span>
                            </div>
                        ))}
                        <div className="ma">
                            <span>Most active</span>
                            <Stack ids={[0, 3, 6, 1]} />
                        </div>
                    </div>
                </div>
            </div>

            <div className={"lay" + on(s, 1)}>
                <DTop t="Rewards" />
                <div className="card chal">
                    <span className="fl">
                        <Ic n="flame" />
                    </span>
                    <div>
                        <b>Weekly challenge: attend 3 meetups</b>
                        <span className="bar">
                            <i style={{ width: "68%" }} />
                        </span>
                    </div>
                    <Stack ids={[1, 7, 3]} />
                    <em>312 members in</em>
                </div>
                <div className="card g1">
                    <div className="ch">
                        <b>Leaderboard</b>
                        <span className="seg">
                            <i className="on">This week</i>
                            <i>Month</i>
                            <i>All time</i>
                        </span>
                    </div>
                    {LB.map((r, k) => (
                        <div
                            className={"lbr" + (k === 0 ? " top" : "")}
                            key={r.n}
                        >
                            <span className="rk">
                                {k < 3 ? (
                                    <span
                                        className="medal"
                                        style={{ background: MEDAL[k] }}
                                    >
                                        <b>{k + 1}</b>
                                    </span>
                                ) : (
                                    k + 1
                                )}
                            </span>
                            <Av i={r.a} />
                            <span className="nm">
                                <b>{r.n}</b>
                                <span>Level {r.l}</span>
                            </span>
                            <span className="bar">
                                <i
                                    style={{
                                        width: r.w + "%",
                                        "--d": 0.25 + k * 0.08 + "s",
                                    }}
                                />
                            </span>
                            <span className="pts">{r.p}</span>
                            <span
                                className="delta"
                                style={{ "--d": 0.7 + k * 0.08 + "s" }}
                            >
                                +{r.d}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className={"lay" + on(s, 2)}>
                <DTop t="Assistant" />
                <div
                    className="row g1"
                    style={{ gridTemplateColumns: ".82fr 1.5fr" }}
                >
                    <div className="card">
                        <div className="ch">
                            <b>Ask anything</b>
                            <em>New chat</em>
                        </div>
                        {[
                            "Who hasn’t checked in this month?",
                            "Draft the November newsletter",
                            "Summarise last week",
                            "Plan a beginner meetup",
                        ].map((t, k) => (
                            <div
                                className={"hrow" + (k === 3 ? " on" : "")}
                                key={t}
                            >
                                <Ic n="chat" />
                                <span>{t}</span>
                            </div>
                        ))}
                    </div>
                    <div className="card">
                        <div className="q">
                            <Av i={2} />
                            <span>
                                Plan a beginner paddle meetup for Saturday
                            </span>
                        </div>
                        <div className="a">
                            <span className="spk">
                                <Ic n="sparkle" />
                            </span>
                            <ul className="a-b">
                                <li className="stg" style={{ "--d": ".5s" }}>
                                    <b>Here’s a plan for Saturday</b>
                                </li>
                                {[
                                    [
                                        "calendar",
                                        "Saturday 9:00 at the Riverside dock",
                                    ],
                                    [
                                        "users",
                                        "Invite 24 beginners within 5 km",
                                    ],
                                    [
                                        "bell",
                                        "Send a reminder on Friday at 18:00",
                                    ],
                                ].map(([i, t], k) => (
                                    <li
                                        key={t}
                                        className="stg"
                                        style={{ "--d": 0.8 + k * 0.25 + "s" }}
                                    >
                                        <Ic n={i} />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="post stg" style={{ "--d": "1.7s" }}>
                            <div className="post-img">
                                <svg
                                    viewBox="0 0 120 80"
                                    preserveAspectRatio="xMidYMid slice"
                                >
                                    <rect
                                        width="120"
                                        height="80"
                                        fill={C.blue}
                                    />
                                    <circle
                                        cx="92"
                                        cy="22"
                                        r="9"
                                        fill={C.amber}
                                    />
                                    <path
                                        d="M0 52L30 30 52 46 74 26 120 52V80H0z"
                                        fill={C.amber}
                                    />
                                    <path d="M0 64h120v16H0z" fill={C.deep} />
                                </svg>
                            </div>
                            <div>
                                <b>Sunrise paddle for beginners</b>
                                <span>Boards provided, 8 spots left</span>
                            </div>
                        </div>
                        <div className="acts">
                            <i className="chip2">Edit</i>
                            <i className="chip2">Translate</i>
                            <span className="btn2">Publish and notify</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={"lay" + on(s, 3)}>
                <DTop t="Revenue" />
                <div
                    className="row"
                    style={{ gridTemplateColumns: "repeat(3,1fr)" }}
                >
                    <Kp l="Revenue" v="$48.2k" d="12%" />
                    <Kp l="Memberships" v="1,920" d="8%" />
                    <Kp l="Tickets sold" v="860" d="21%" />
                </div>
                <div
                    className="row g1"
                    style={{ gridTemplateColumns: "1.35fr 1fr" }}
                >
                    <div className="card">
                        <div className="ch">
                            <b>Revenue by stream</b>
                            <span className="lgd">
                                <span>
                                    <i style={{ background: C.deep }} />
                                    Members
                                </span>
                                <span>
                                    <i style={{ background: C.blue }} />
                                    Tickets
                                </span>
                                <span>
                                    <i style={{ background: C.amber }} />
                                    Merch
                                </span>
                            </span>
                        </div>
                        <div className="fill">
                            <svg
                                viewBox="0 0 196 110"
                                preserveAspectRatio="xMidYMax meet"
                                className="area"
                            >
                                {STACK.map(([a, m, t], k) => {
                                    const x = k * 24 + 4
                                    return (
                                        <g
                                            key={k}
                                            className="grow"
                                            style={{
                                                animationDelay: k * 0.06 + "s",
                                            }}
                                        >
                                            <rect
                                                x={x}
                                                y={108 - a}
                                                width="14"
                                                height={a}
                                                fill={C.deep}
                                            />
                                            <rect
                                                x={x}
                                                y={108 - a - m}
                                                width="14"
                                                height={m}
                                                fill={C.blue}
                                            />
                                            <rect
                                                x={x}
                                                y={108 - a - m - t}
                                                width="14"
                                                height={t + 3}
                                                rx="3"
                                                fill={C.amber}
                                            />
                                        </g>
                                    )
                                })}
                            </svg>
                        </div>
                    </div>
                    <div className="card">
                        <div className="ch">
                            <b>Top sellers</b>
                            <em>This month</em>
                        </div>
                        {[
                            [
                                "star",
                                "Gold membership",
                                "$9/mo",
                                C.green,
                                C.amber,
                            ],
                            ["ticket", "Event ticket", "$40", C.pink, C.ink],
                            ["shirt", "Club tee", "$24", C.amber, C.ink],
                            ["bag", "Tote bag", "$18", C.cream, C.ink],
                        ].map(([i, t, v, c, g]) => (
                            <div className="sell" key={t}>
                                <span
                                    className="th"
                                    style={{ background: c, color: g }}
                                >
                                    <Ic n={i} />
                                </span>
                                <span>{t}</span>
                                <b>{v}</b>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="otoast">
                    <Av i={5} />
                    <div>
                        <b>New order: $40</b>
                        <span>Sam bought a ticket</span>
                    </div>
                </div>
            </div>
        </>
    )
}

const PL = ({ act, t, right, nav, children }) => (
    <div className={"lay" + (act ? " on" : "")}>
        <div className="stb">
            <b>9:41</b>
            <span>
                <i />
                <i />
                <i />
            </span>
        </div>
        <div className="pt">
            <b>{t}</b>
            {right}
        </div>
        {children}
        <div className="pnav">
            {[0, 1, 2, 3].map((k) => (
                <i key={k} className={k === nav ? "on" : ""} />
            ))}
        </div>
    </div>
)
function PhoneScreens({ s }) {
    return (
        <>
            <PL act={s === 0} t="Nearby" nav={1}>
                <div className="pmap">
                    <MapSvg />
                    <span className="mpin" style={{ left: "80%", top: "22%" }}>
                        <Av i={1} />
                    </span>
                    <span className="mpin" style={{ left: "20%", top: "66%" }}>
                        <Av i={5} />
                    </span>
                    <span className="me" />
                </div>
                <div className="ntf">
                    <span className="ni">
                        <Ic n="bell" />
                    </span>
                    <div>
                        <b>You’re 2 min away</b>
                        <span>Saturday paddle meetup</span>
                    </div>
                    <em>now</em>
                </div>
                <div className="pbtn">
                    <Ic n="check" />
                    Check in, +50 XP
                </div>
                <div className="here">
                    <Stack ids={[0, 3, 6]} />
                    <span>
                        <b>18</b> members here now
                    </span>
                </div>
            </PL>
            <PL act={s === 1} t="Profile" nav={3}>
                <div className="prof">
                    <div className="avr">
                        <svg viewBox="0 0 64 64">
                            <circle
                                cx="32"
                                cy="32"
                                r="29"
                                fill="none"
                                stroke={C.ink}
                                strokeOpacity=".1"
                                strokeWidth="4"
                            />
                            <circle
                                className="arc"
                                cx="32"
                                cy="32"
                                r="29"
                                fill="none"
                                stroke={C.green}
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeDasharray="150 182"
                                transform="rotate(-90 32 32)"
                            />
                        </svg>
                        <Av i={6} />
                    </div>
                    <div className="pinfo">
                        <b>Maya Okafor</b>
                        <span className="pill2">Level 12</span>
                    </div>
                </div>
                <div className="xp">
                    <span>
                        <span>XP to level 13</span>
                        <span>2,480 / 3,000</span>
                    </span>
                    <span className="bar">
                        <i style={{ width: "82%" }} />
                    </span>
                </div>
                <div className="lbl">Badges</div>
                <div className="badges">
                    {[
                        ["star", C.green, C.amber],
                        ["flame", C.orange, C.cream],
                        ["bolt", C.amber, C.ink],
                        ["check", C.pink, C.ink],
                        ["sparkle", C.blue, C.cream],
                    ].map(([i, c, g]) => (
                        <span
                            className="bd"
                            key={i}
                            style={{ background: c, color: g }}
                        >
                            <Ic n={i} />
                        </span>
                    ))}
                    <span className="bd lk">
                        <Ic n="lock" />
                    </span>
                </div>
                <div className="streak">
                    <span className="fl">
                        <Ic n="flame" />
                    </span>
                    <b>7-day streak</b>
                    <em>+50 XP</em>
                </div>
                <div className="ptoast">
                    <span className="spk">
                        <Ic n="star" />
                    </span>
                    <div>
                        <b>Badge unlocked</b>
                        <span>Early bird, +50 XP</span>
                    </div>
                </div>
            </PL>
            <PL
                act={s === 2}
                t="For you"
                nav={2}
                right={
                    <span className="spk">
                        <Ic n="sparkle" />
                    </span>
                }
            >
                <div className="why">
                    <Ic n="sparkle" />
                    Picked from your 3 paddles this month
                </div>
                {[
                    [
                        "Sunrise paddle",
                        "Sat 9:00, Riverside",
                        "8 going",
                        C.pink,
                        "heart",
                    ],
                    [
                        "Trail run 5k",
                        "Sun 8:30, North park",
                        "14 going",
                        C.amber,
                        "flame",
                    ],
                ].map(([t, m, g, c, i], k) => (
                    <div
                        className="rec stg"
                        key={t}
                        style={{ "--d": 0.3 + k * 0.2 + "s" }}
                    >
                        <span className="rt" style={{ background: c }}>
                            <Ic n={i} />
                        </span>
                        <div>
                            <b>{t}</b>
                            <span>{m}</span>
                            <em>{g}</em>
                        </div>
                    </div>
                ))}
                <div className="lbl">People to meet</div>
                <div className="ppl">
                    {[
                        [1, "Jonas"],
                        [4, "Leo"],
                        [7, "Ines"],
                    ].map(([a, nme], k) => (
                        <div
                            className="pp stg"
                            key={nme}
                            style={{ "--d": 0.8 + k * 0.15 + "s" }}
                        >
                            <Av i={a} />
                            <b>{nme}</b>
                            <span className="hi">Say hi</span>
                        </div>
                    ))}
                </div>
            </PL>
            <PL
                act={s === 3}
                t="Store"
                nav={0}
                right={
                    <span className="cart">
                        <Ic n="bag" />
                        <i>2</i>
                    </span>
                }
            >
                <span className="seg">
                    <i className="on">Shop</i>
                    <i>Tickets</i>
                    <i>Membership</i>
                </span>
                <div className="prods">
                    <div className="prod">
                        <span className="ph" style={{ background: C.pink }}>
                            <Ic n="shirt" />
                            <em className="added">
                                <Ic n="check" />
                            </em>
                        </span>
                        <b>$24</b>
                        <span>Club tee</span>
                    </div>
                    <div className="prod">
                        <span className="ph" style={{ background: C.amber }}>
                            <Ic n="ticket" />
                        </span>
                        <b>$40</b>
                        <span>Summer social</span>
                    </div>
                </div>
                <div className="tier">
                    <div className="tt">
                        <Ic n="star" />
                        <b>Gold</b>
                        <em>Membership</em>
                    </div>
                    <div className="tp">
                        <b>$9</b>
                        <span> / month</span>
                    </div>
                    <span className="tbtn">Join</span>
                </div>
                <div className="buyers">
                    <Stack ids={[5, 2, 0]} />
                    <span>Sam, Ines and 38 others joined Gold</span>
                </div>
            </PL>
        </>
    )
}

/* =========================================================================
   Calculator
   ========================================================================= */
function Range({ label, out, value, min, max, step, set }) {
    const p = ((value - min) / (max - min)) * 100
    return (
        <label className="rg">
            <span className="rg-h">
                <span>{label}</span>
                <b>{out}</b>
            </span>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => set(Number(e.target.value))}
                style={{ "--p": p + "%" }}
            />
        </label>
    )
}
function Calc() {
    const [m, setM] = useState(5000)
    const [p, setP] = useState(8)
    const [pr, setPr] = useState(9)
    const payers = Math.round((m * p) / 100)
    const mo = payers * pr
    const $ = (n) => "$" + Math.round(n).toLocaleString("en-US")
    return (
        <div className="cc">
            <Range
                label="Members in your community"
                out={m.toLocaleString("en-US")}
                value={m}
                min={100}
                max={50000}
                step={100}
                set={setM}
            />
            <Range
                label="How many pay for a membership"
                out={p + "%"}
                value={p}
                min={1}
                max={30}
                step={1}
                set={setP}
            />
            <Range
                label="Membership price per month"
                out={"$" + pr}
                value={pr}
                min={2}
                max={50}
                step={1}
                set={setPr}
            />
            <div className="res" aria-live="polite">
                <span className="res-h">
                    Your community’s membership revenue
                </span>
                <div className="res-2">
                    <div>
                        <span>Every month</span>
                        <b style={{ "--n": $(mo).length }}>{$(mo)}</b>
                    </div>
                    <div className="yr">
                        <span>Every year</span>
                        <b style={{ "--n": $(mo * 12).length }}>{$(mo * 12)}</b>
                    </div>
                </div>
                <p className="res-how">
                    <b>{payers.toLocaleString("en-US")}</b> paying members ×{" "}
                    <b>${pr}</b> a month
                </p>
            </div>
            <p className="fine">
                Counts membership fees from your community only. Tickets, merch
                and sponsorships aren’t included. An estimate from your inputs,
                not a forecast.
            </p>
        </div>
    )
}

/* =========================================================================
   Rocket: lifts off the hero phone, flies down the left rail, colours titles
   ========================================================================= */
function initRocket(root, opt = {}) {
    let alive = true
    const uid = "rk" + Math.random().toString(36).slice(2, 8)
    const layer = document.createElement("div")
    layer.className = "rk-layer"
    layer.setAttribute("aria-hidden", "true")
    layer.innerHTML = `<svg class="rk-svg" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="${uid}-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T2}"/><stop offset="1" stop-color="${BLUE}"/></linearGradient>
<mask id="${uid}-m" maskUnits="userSpaceOnUse"><path class="rk-mask" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/></mask></defs>
<g mask="url(#${uid}-m)"><path class="rk-fly" fill="none" stroke="${T1}" stroke-opacity=".75" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0.1 8"/><path class="rk-line" fill="none" stroke="url(#${uid}-g)" stroke-width="1.5"/></g></svg>
<div class="rk-ship">${opt.icon ? `<img alt="" src="${opt.icon}"/>` : ROCKET}</div>`
    root.appendChild(layer)
    const svg = layer.querySelector(".rk-svg"),
        grad = layer.querySelector("linearGradient"),
        mask = layer.querySelector(".rk-mask"),
        fly = layer.querySelector(".rk-fly"),
        line = layer.querySelector(".rk-line"),
        rk = layer.querySelector(".rk-ship")
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
    let G = null,
        titles = []
    /* The flight: lift off the start point, arc out around the right of the
       hero art, sweep left underneath the hero copy, then turn down the rail. */
    function measure() {
        if (!alive) return
        const rr = root.getBoundingClientRect()
        const W = root.clientWidth,
            H = root.offsetHeight
        const q = (s) => s && root.querySelector(s)
        const hero = q(opt.hero || ".hero"),
            start = q(opt.start || ".rk-start, .hn-phone"),
            art = q(opt.art || ".hero-art"),
            footer = q(opt.footer || ".foot"),
            col = q(opt.col || ".dg")
        if (!hero || !footer || !col) return
        const R = (el) => {
            const b = el.getBoundingClientRect()
            return {
                l: b.left - rr.left,
                t: b.top - rr.top,
                r: b.right - rr.left,
                b: b.bottom - rr.top,
                w: b.width,
                h: b.height,
            }
        }
        const hr = R(hero),
            gutter = R(col).l
        const railX = Math.max(10, gutter - Math.min(40, gutter / 2))
        const ar = art
            ? R(art)
            : { l: W * 0.6, t: hr.t, r: W - 24, b: hr.b, w: W * 0.4, h: hr.h }
        const s0 = start ? clamp(R(start).w * 0.24, 22, 44) : 26
        const s1 = W < 600 ? 16 : 22
        let sx, sy
        if (start) {
            const pr = R(start)
            sx = pr.l + pr.w * 0.5
            sy = pr.t - s0 * 0.55
        } else {
            sx = ar.l + ar.w * 0.5
            sy = ar.t + 20
        }
        const rx = Math.min(W - 16, ar.r + 22),
            by = hr.b - 26,
            rad = 56,
            railTop = by + rad,
            railBottom = Math.max(railTop + 10, R(footer).t - 8),
            up = Math.max(30, Math.min(130, sy - hr.t - 20)),
            my = clamp(ar.t + ar.h * 0.55, sy, by - 60)
        const f = (n) => n.toFixed(1)
        const curve =
            `M${f(sx)} ${f(sy)}` +
            `C${f(sx)} ${f(sy - up)} ${f(rx)} ${f(sy - up)} ${f(rx)} ${f(my)}` +
            `C${f(rx)} ${f(by)} ${f(rx)} ${f(by)} ${f(rx - 90)} ${f(by)}` +
            `L${f(railX + rad)} ${f(by)}` +
            `C${f(railX)} ${f(by)} ${f(railX)} ${f(by)} ${f(railX)} ${f(railTop)}`
        svg.setAttribute("width", W)
        svg.setAttribute("height", H)
        svg.setAttribute("viewBox", `0 0 ${W} ${H}`)
        fly.setAttribute("d", curve)
        line.setAttribute("d", `M${f(railX)} ${f(railTop)}V${f(railBottom)}`)
        mask.setAttribute("d", curve + `V${f(railBottom)}`)
        grad.setAttribute("x1", railX)
        grad.setAttribute("x2", railX)
        grad.setAttribute("y1", railTop)
        grad.setAttribute("y2", railBottom)
        const curveLen = fly.getTotalLength(),
            total = mask.getTotalLength()
        G = { railTop, railBottom, curveLen, total, s0, s1 }
        titles = [...root.querySelectorAll(".sw")]
        titles.forEach((t) => t.classList.add("ttl-sweep"))
        update()
    }
    function update() {
        if (!G || !alive) return
        const rr = root.getBoundingClientRect(),
            vh = window.innerHeight
        const scrolled = -rr.top,
            mid = scrolled + vh * 0.5
        const t = clamp(scrolled / Math.max(1, G.railTop - vh * 0.5), 0, 1)
        const e = t * t * (3 - 2 * t)
        const len =
            t < 1
                ? G.curveLen * e
                : G.curveLen + clamp(mid - G.railTop, 0, G.total - G.curveLen)
        const p = mask.getPointAtLength(len),
            a = mask.getPointAtLength(Math.max(0, len - 3)),
            b = mask.getPointAtLength(Math.min(G.total, len + 3))
        const ang =
            len < 1
                ? 0
                : (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + 90
        const s = G.s0 + (G.s1 - G.s0) * Math.min(1, len / G.curveLen)
        const w = opt.icon ? s : s * 0.75
        rk.style.width = w.toFixed(1) + "px"
        rk.style.height = s.toFixed(1) + "px"
        rk.style.transform = `translate3d(${(p.x - w / 2).toFixed(1)}px,${(p.y - s / 2).toFixed(1)}px,0) rotate(${(opt.spin === false ? 0 : ang).toFixed(1)}deg)`
        // the path draws itself behind the rocket
        mask.style.strokeDasharray = `${len.toFixed(1)} ${G.total + 40}`
        const onRail = len >= G.curveLen - 1,
            ry = p.y + rr.top
        for (const el of titles) {
            const r = el.getBoundingClientRect()
            const qq = onRail
                ? clamp((ry - r.top) / Math.max(1, r.height), 0, 1)
                : 0
            const pct = Math.round((-8 + qq * 116) * 2) / 2 + "%"
            if (el.style.getPropertyValue("--sweep") !== pct)
                el.style.setProperty("--sweep", pct)
        }
    }
    let raf = 0,
        mt
    const onScroll = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(update)
    }
    const onResize = () => {
        clearTimeout(mt)
        mt = setTimeout(measure, 80)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    const ro = new ResizeObserver(onResize)
    ro.observe(root)
    if (document.fonts && document.fonts.ready)
        document.fonts.ready.then(measure)
    measure()
    const t1 = setTimeout(measure, 700),
        t2 = setTimeout(measure, 1600)
    return () => {
        alive = false
        cancelAnimationFrame(raf)
        clearTimeout(mt)
        clearTimeout(t1)
        clearTimeout(t2)
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("resize", onResize)
        ro.disconnect()
        layer.remove()
    }
}

/* =========================================================================
   Default people for the hero, cut from the illustration set.
   Replace them from the Framer property panel (Person 1 to 3).
   ========================================================================= */
const PERSON_A = "assets/person-1.webp"
const PERSON_B = "assets/person-2.webp"
const PERSON_C = "assets/person-3.webp"

const CSS_H = `
/* hero scene */
.mk .hero-art{max-width:640px}
.mk .hs{position:relative;width:100%;height:100%}
.mk .hs-stage{position:absolute;left:0;top:0;width:820px;height:820px;transform-origin:0 0}
.mk .hs-base,.mk .hs-gl,.mk .hs-links{position:absolute;left:0;top:0;width:820px;height:820px;display:block}
.mk .hs-links{pointer-events:none;overflow:visible}
.mk .hs-base{transition:opacity .9s ease,scale .9s var(--e)}
.mk .hs-fb{transition:opacity .9s ease}
.mk .hs-gl{opacity:0;pointer-events:none;transition:opacity .9s ease}
.mk .hs-stage.live .hs-gl{opacity:1}
.mk .hs-stage.live .hs-fb{opacity:0}
.mk .hn-phone{position:absolute;border-radius:34px;cursor:pointer;-webkit-tap-highlight-color:transparent}

/* people, each in a soft disc */
.mk .hs-who{position:absolute;cursor:pointer;scale:1;transition:opacity .6s,scale .5s var(--e)}
.mk .hs-who .bub{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 50% 42%,#F4F7FF 0%,#EAF0FF 70%,#E4EBFF 100%);
  box-shadow:0 0 0 0 rgba(79,107,255,0),0 0 0 0 rgba(79,107,255,0);transition:box-shadow .6s ease,background .6s ease}
.mk .hs-who.on .bub{background:radial-gradient(circle at 50% 42%,#EEF2FF 0%,#DFE7FF 70%,#D6E0FF 100%);box-shadow:0 0 0 1.5px rgba(79,107,255,.45),0 0 0 12px rgba(79,107,255,.07)}
.mk .hs-who .fig{position:absolute;left:50%;bottom:var(--fb,-8%);width:var(--fw,120%);translate:-50% 0;transform-origin:50% 100%}
.mk .hs-who .fig img{display:block;width:100%;height:auto;max-width:none;pointer-events:none;user-select:none;-webkit-user-drag:none;
  -webkit-mask-image:linear-gradient(180deg,#000 70%,transparent 100%);mask-image:linear-gradient(180deg,#000 70%,transparent 100%)}
.mk .hs-who.flip .fig img{transform:scaleX(-1)}
.mk .hs-who:hover{scale:1.05}

/* hubs on the lines, small floating nodes */
.mk .hs-hub{position:absolute;display:grid;place-items:center;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;scale:1;
  background:linear-gradient(140deg,#6680FF,#2F4DEB);box-shadow:0 0 0 6px #fff,0 16px 30px -12px rgba(47,77,235,.55);
  transition:box-shadow .5s,opacity .6s,scale .75s cubic-bezier(.3,1.45,.5,1)}
.mk .hs-hub>svg{display:block;width:24px;height:24px}
.mk .hs-hub.on{scale:1.1;box-shadow:0 0 0 6px #fff,0 0 0 9px rgba(79,107,255,.28),0 16px 30px -12px rgba(47,77,235,.55)}
.mk .hs-node{position:absolute;display:grid;place-items:center;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:#fff;scale:1;
  box-shadow:0 0 0 1px rgba(10,26,68,.05),0 12px 26px -10px rgba(10,26,68,.28);transition:opacity .6s,scale .75s cubic-bezier(.3,1.45,.5,1);animation:hs-bob 6s ease-in-out infinite}
.mk .hs-node svg{display:block;width:19px;height:19px}

/* notification cards */
.mk .hs-card{position:absolute;display:flex;align-items:center;gap:12px;padding:11px 20px 11px 11px;border-radius:20px;background:#fff;color:var(--navy);white-space:nowrap;
  font-size:17px;line-height:1.3;letter-spacing:-.015em;opacity:.92;scale:1;pointer-events:none;
  box-shadow:0 1px 2px rgba(10,26,68,.05),0 18px 40px -16px rgba(47,77,235,.28);
  transition:opacity .6s ease,box-shadow .6s ease,transform .6s var(--e),scale .7s cubic-bezier(.3,1.35,.5,1)}
.mk .hs-card.on{opacity:1;transform:translateY(-3px);box-shadow:0 1px 2px rgba(10,26,68,.05),0 24px 48px -16px rgba(47,77,235,.36)}
.mk .hs-card b{display:block;font-weight:600}
.mk .hs-card small{display:block;margin-top:1px;font-size:14.5px;color:var(--mute)}
.mk .hs-card .hs-ic{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:50%;background:var(--t3)}
.mk .hs-card .hs-ic svg{display:block;width:21px;height:21px}
.mk .hs-card.bump .hs-ic{animation:hs-icb .7s cubic-bezier(.3,1.6,.5,1)}
.mk .hs-card .faces{display:flex;flex:none}
.mk .hs-card .faces span{display:block;width:32px;height:32px;margin-left:-10px;border-radius:50%;border:2px solid #fff;background-size:cover}
.mk .hs-card .faces span:first-child{margin-left:0}
.mk .hs-card .xprow{display:flex;align-items:center;gap:8px;margin-top:4px}
.mk .hs-xp{display:block;width:96px;height:6px;border-radius:9px;overflow:hidden;background:var(--t3)}
.mk .hs-xp i{display:block;height:100%;width:60%;border-radius:9px;background:var(--amber);transition:width 1.1s cubic-bezier(.3,1.3,.5,1)}
.mk .hs-card .dot{width:7px;height:7px;flex:none;margin-left:4px;border-radius:50%;background:var(--orange);opacity:0;transition:opacity .4s}
.mk .hs-card.on .dot{opacity:1;animation:hs-blink 1.6s ease-in-out infinite}

/* effects */
.mk .hs-fx{position:absolute;left:0;top:0;pointer-events:none}
.mk .hs-ping{position:absolute;border:1.5px solid var(--orange);border-radius:50%;animation:hs-ping 1.8s cubic-bezier(.2,.7,.3,1) forwards}
.mk .hs-plus{position:absolute;padding:3px 10px;border-radius:12px;background:var(--orange);color:#fff;font-size:14px;font-weight:600;box-shadow:0 8px 18px -8px rgba(10,26,68,.5);animation:hs-rise 1.5s cubic-bezier(.2,.8,.3,1) forwards}
.mk .hs-conf{position:absolute;left:0;top:0}
.mk .hs-fl{stroke-dasharray:2 30;animation:hs-flow 2.4s linear infinite}
.mk .hs-links .hs-rg,.mk .hs-links .hs-fl{transition:opacity .8s ease}
.mk .hs-links .ln{transition:stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)}

/* intro */
.mk .hs-stage.intro .hs-who,.mk .hs-stage.intro .hs-hub,.mk .hs-stage.intro .hs-node{opacity:0;scale:.6}
.mk .hs-stage.intro .hs-card{opacity:0;scale:.92}
.mk .hs-stage.intro .hs-base{opacity:0;scale:.96}
.mk .hs-stage.intro .hs-rg,.mk .hs-stage.intro .hs-fl{opacity:0}
.mk .hs-stage.intro .ln{stroke-dashoffset:var(--len)}
.mk .hs-stage.paused,.mk .hs-stage.paused *{animation-play-state:paused!important}

/* small screens: fewer things, bigger cards */
.mk .hs.mob .hs-node{display:none}
.mk .hs.mob .hs-card:not(.on){opacity:0}
.mk .hs.mob .hs-card{font-size:23px;padding:14px 26px 14px 14px;border-radius:26px}
.mk .hs.mob .hs-card small{font-size:19px}
.mk .hs.mob .hs-card .hs-ic{width:56px;height:56px}

@keyframes hs-bob{50%{transform:translateY(-5px)}}
@keyframes hs-flow{to{stroke-dashoffset:-32}}
@keyframes hs-icb{40%{transform:scale(1.15)}}
@keyframes hs-blink{50%{opacity:.25}}
@keyframes hs-ping{from{transform:scale(1);opacity:.9}to{transform:scale(1.35);opacity:0}}
@keyframes hs-rise{0%{transform:translateY(6px);opacity:0}20%{transform:none;opacity:1}75%{opacity:1}100%{transform:translateY(-36px);opacity:0}}
@media (max-width:959px){.mk .hero-art{max-width:540px}}
`

/* =========================================================================
   Hero scene: a tilted 3D phone in the middle, three members in soft discs,
   curved connections between them and live notifications.
   People are images: swap them in the Framer property panel.
   ========================================================================= */
const THREE_URL =
    new URL("assets/vendor/three.module.js", document.baseURI).href
const PHONE_BLUE = "#2F4FEA"
const HS = {
    W: 820,
    P: [415, 428], // phone centre
    PW: 176,
    PH: 350,
    PS: 1.14, // phone scale
    TILT: -7, // phone tilt in degrees (matches the 3D pose)
    // centre x, centre y, disc diameter
    who: { a: [150, 178, 212], b: [700, 500, 216], c: [156, 656, 216] },
    // figure width and bottom offset inside the disc
    fig: {
        a: ["118%", "-9%"],
        b: ["134%", "-7%"],
        c: ["132%", "-9%"],
    },
    bend: { a: 34, b: -40, c: -34 },
    cards: { conn: [6, 338], loc: [446, 74], badge: [432, 730] },
    nodes: [
        ["heart", 612, 272],
        ["pin", 338, 768],
    ],
}
const HS_ICON = {
    users: `<svg viewBox="0 0 24 24" fill="#fff">${ICON.users}</svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="#fff">${ICON.pin}</svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="#fff" style="color:#fff">${ICON.trophy}</svg>`,
    nheart: `<svg viewBox="0 0 24 24" fill="${T1}">${ICON.heart}</svg>`,
    npin: `<svg viewBox="0 0 24 24" fill="${BLUE}">${ICON.pin}</svg>`,
    cpin: `<svg viewBox="0 0 24 24" fill="#fff">${ICON.pin}</svg>`,
    cstar: `<svg viewBox="0 0 24 24" fill="#fff">${ICON.star}</svg>`,
}

function chipSVG(i) {
    return (
        "data:image/svg+xml;utf8," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${avInner(i)}</svg>`
        )
    )
}
const FACES = [0, 3, 4, 2, 6]
const NAMES = ["Maya", "Theo", "Priya", "Sam", "Jonas", "Lena"]
const BADGES = ["Early bird", "Explorer", "Connector"]

function initHero(host, people) {
    const RM =
        window.matchMedia &&
        matchMedia("(prefers-reduced-motion: reduce)").matches
    let alive = true
    const W = HS.W,
        P = HS.P,
        K = ["a", "b", "c"]
    const cardHTML = {
        conn: `<div class="faces"></div><div><b><span class="cname">Maya</span> joined your circle</b><small><span class="ccount">12</span> connections this week</small></div><i class="dot"></i>`,
        loc: `<span class="hs-ic" style="background:${ORANGE}">${HS_ICON.cpin}</span><div><b>Paddle meetup, <span class="ft">500</span> ft away</b><small>Starts in 10 min</small></div><i class="dot"></i>`,
        badge: `<span class="hs-ic" style="background:${AMBER}">${HS_ICON.cstar}</span><div><b>Badge unlocked: <span class="bname">Early bird</span></b><small class="xprow"><span class="hs-xp"><i></i></span>+50 XP</small></div><i class="dot"></i>`,
    }
    const pl = P[0] - HS.PW / 2,
        pt = P[1] - HS.PH / 2,
        PSC = `translate(${P[0]} ${P[1]}) scale(${HS.PS}) translate(${-P[0]} ${-P[1]})`
    host.innerHTML = `<div class="hs-stage">
<svg class="hs-base" viewBox="0 0 ${W} ${W}" aria-hidden="true">
<defs><radialGradient id="hs-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#EEF2FF"/><stop offset=".7" stop-color="#F4F7FF"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<circle cx="${P[0]}" cy="${P[1]}" r="270" fill="url(#hs-glow)"/>
<g class="hs-fb" transform="${PSC} rotate(${HS.TILT} ${P[0]} ${P[1]})"><rect x="${pl + 6}" y="${pt + 8}" width="${HS.PW}" height="${HS.PH}" rx="34" fill="#C9D3FF"/><rect x="${pl}" y="${pt}" width="${HS.PW}" height="${HS.PH}" rx="34" fill="${PHONE_BLUE}"/><rect x="${pl + 8}" y="${pt + 8}" width="${HS.PW - 16}" height="${HS.PH - 16}" rx="27" fill="#fff"/><rect x="${P[0] - 30}" y="${pt + 18}" width="60" height="15" rx="7.5" fill="${PHONE_BLUE}"/></g></svg>
<svg class="hs-links" viewBox="0 0 ${W} ${W}" aria-hidden="true"></svg>
<canvas class="hs-gl"></canvas>
<span class="hn-phone" aria-hidden="true"></span>
${K.map((k) => `<div class="hs-who${people[k].flip ? " flip" : ""}" data-k="${k}"><span class="bub"></span><span class="fig"><img alt="" draggable="false" src="${people[k].src}"/></span></div>`).join("")}
${["conn", "loc", "badge"].map((c) => `<div class="hs-card" data-c="${c}">${cardHTML[c]}</div>`).join("")}
<div class="hs-fx"></div></div>`
    const $ = (s) => host.querySelector(s)
    const stage = $(".hs-stage"),
        fxl = $(".hs-fx"),
        links = $(".hs-links"),
        cv = $(".hs-gl")
    const whoEls = {},
        hubs = {},
        cards = {}
    K.forEach((k, i) => {
        const w = $(`.hs-who[data-k="${k}"]`),
            p = HS.who[k],
            d = p[2]
        whoEls[k] = w
        Object.assign(w.style, {
            width: d + "px",
            height: d + "px",
            left: p[0] - d / 2 + "px",
            top: p[1] - d / 2 + "px",
        })
        w.style.setProperty("--fw", HS.fig[k][0])
        w.style.setProperty("--fb", HS.fig[k][1])
    })
    ;["conn", "loc", "badge"].forEach((c) => {
        cards[c] = $(`.hs-card[data-c="${c}"]`)
        cards[c].style.left = HS.cards[c][0] + "px"
        cards[c].style.top = HS.cards[c][1] + "px"
    })
    const setFaces = (o) => {
        cards.conn.querySelector(".faces").innerHTML = [0, 1, 2]
            .map((i) => {
                const f = FACES[(o + i) % FACES.length]
                return `<span style="background-image:url('${chipSVG(f)}')"></span>`
            })
            .join("")
    }
    setFaces(0)
    const ph = $(".hn-phone")
    Object.assign(ph.style, {
        left: pl + "px",
        top: pt + "px",
        width: HS.PW + "px",
        height: HS.PH + "px",
        transform: `scale(${HS.PS}) rotate(${HS.TILT}deg)`,
    })

    /* ---- connection curves, hubs, small nodes ---- */
    const spokes = {}
    let h = `<ellipse class="hs-rg" cx="${P[0]}" cy="${P[1]}" rx="338" ry="238" transform="rotate(-14 ${P[0]} ${P[1]})" fill="none" stroke="${T1}" stroke-opacity=".32" stroke-width="1.3"/>`
    h += `<ellipse class="hs-rg" cx="${P[0] - 20}" cy="${P[1] + 10}" rx="236" ry="330" transform="rotate(24 ${P[0]} ${P[1]})" fill="none" stroke="${T1}" stroke-opacity=".2" stroke-width="1.2"/>`
    const HUB = { a: "users", b: "pin", c: "trophy" }
    K.forEach((k) => {
        const A = HS.who[k],
            dx = A[0] - P[0],
            dy = A[1] - P[1],
            dd = Math.hypot(dx, dy),
            ux = dx / dd,
            uy = dy / dd
        const t = Math.min(
            ((HS.PW * HS.PS) / 2 + 8) / Math.max(1e-3, Math.abs(ux)),
            ((HS.PH * HS.PS) / 2 + 8) / Math.max(1e-3, Math.abs(uy))
        )
        const sx = P[0] + ux * t,
            sy = P[1] + uy * t,
            ex = A[0] - ux * (A[2] / 2 + 8),
            ey = A[1] - uy * (A[2] / 2 + 8),
            b = HS.bend[k],
            cx = (sx + ex) / 2 - uy * b,
            cy = (sy + ey) / 2 + ux * b
        const d = `M${sx.toFixed(1)} ${sy.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
        h += `<path class="ln" data-k="${k}" d="${d}" fill="none" stroke="${T1}" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>`
        h += `<path class="hs-fl" d="${d}" fill="none" stroke="${BLUE}" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>`
        const e = document.createElement("div")
        e.className = "hs-hub"
        // a point on the curve, nearer the member than the phone
        const q = 0.62,
            hx = (1 - q) * (1 - q) * sx + 2 * (1 - q) * q * cx + q * q * ex,
            hy = (1 - q) * (1 - q) * sy + 2 * (1 - q) * q * cy + q * q * ey
        e.style.left = hx + "px"
        e.style.top = hy + "px"
        e.innerHTML = HS_ICON[HUB[k]]
        stage.insertBefore(e, whoEls.a)
        hubs[k] = e
    })
    HS.nodes.forEach(([ic, x, y], i) => {
        const e = document.createElement("div")
        e.className = "hs-node"
        e.innerHTML = HS_ICON["n" + ic]
        e.style.left = x + "px"
        e.style.top = y + "px"
        e.style.animationDelay = -i * 2 + "s"
        stage.insertBefore(e, whoEls.a)
    })
    links.innerHTML = h + `<g class="pk"></g>`
    links.querySelectorAll(".ln").forEach((l) => {
        spokes[l.dataset.k] = l
        const len = l.getTotalLength()
        l.style.setProperty("--len", len.toFixed(1))
        l.style.strokeDasharray = len.toFixed(1)
    })

    /* ---- scaling ---- */
    let scale = 1
    const fit = () => {
        const w = host.clientWidth || W
        scale = w / W
        stage.style.transform = `scale(${scale})`
        host.classList.toggle("mob", w < 470)
        if (R3) sizeGL()
    }
    const ro = new ResizeObserver(fit)
    ro.observe(host)

    /* ---- packets + fx ---- */
    const packets = []
    function packet(path, dur, cb) {
        const g = links.querySelector(".pk")
        if (!g || !path) return cb && cb()
        const c = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "circle"
        )
        c.setAttribute("r", "5.5")
        c.setAttribute("fill", ORANGE)
        c.setAttribute("stroke", "#fff")
        c.setAttribute("stroke-width", "2")
        g.appendChild(c)
        packets.push({ el: c, path, len: path.getTotalLength(), t: 0, dur, cb })
    }
    function stepPackets(dt) {
        for (let i = packets.length - 1; i >= 0; i--) {
            const p = packets[i]
            p.t += dt / p.dur
            const u = Math.min(1, p.t),
                e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2
            const pt2 = p.path.getPointAtLength(e * p.len)
            p.el.setAttribute("cx", pt2.x)
            p.el.setAttribute("cy", pt2.y)
            if (u >= 1) {
                p.el.remove()
                packets.splice(i, 1)
                p.cb && p.cb()
            }
        }
    }
    const later = []
    const after = (ms, f) => later.push(setTimeout(() => alive && f(), ms))
    function ping(k) {
        const p = HS.who[k]
        for (let i = 0; i < 2; i++)
            after(i * 450, () => {
                const d = document.createElement("div"),
                    s = p[2] + 18
                d.className = "hs-ping"
                Object.assign(d.style, {
                    width: s + "px",
                    height: s + "px",
                    left: p[0] - s / 2 + "px",
                    top: p[1] - s / 2 + "px",
                })
                fxl.appendChild(d)
                after(1900, () => d.remove())
            })
    }
    function plus(k, txt) {
        const p = HS.who[k],
            d = document.createElement("div")
        d.className = "hs-plus"
        d.textContent = txt
        d.style.left = p[0] + p[2] * 0.12 + "px"
        d.style.top = p[1] - p[2] / 2 - 10 + "px"
        fxl.appendChild(d)
        after(1600, () => d.remove())
    }
    const confs = []
    function confetti(k) {
        const p = HS.who[k],
            cols = [ORANGE, AMBER, T1, BLUE]
        for (let i = 0; i < 14; i++) {
            const d = document.createElement("div"),
                s = 5 + Math.random() * 4,
                round = Math.random() < 0.4
            d.className = "hs-conf"
            Object.assign(d.style, {
                width: s + "px",
                height: (round ? s : s * 0.55) + "px",
                background: cols[i % 4],
                borderRadius: round ? "50%" : "2px",
            })
            fxl.appendChild(d)
            const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.6,
                v = 170 + Math.random() * 140
            confs.push({
                el: d,
                x: p[0],
                y: p[1] - p[2] * 0.25,
                vx: Math.cos(a) * v,
                vy: Math.sin(a) * v,
                r: Math.random() * 360,
                vr: (Math.random() - 0.5) * 720,
                t: 0,
            })
        }
    }
    function stepConf(dt) {
        for (let i = confs.length - 1; i >= 0; i--) {
            const c = confs[i]
            c.t += dt
            c.vy += 900 * dt
            c.vx *= Math.pow(0.4, dt)
            c.x += c.vx * dt
            c.y += c.vy * dt
            c.r += c.vr * dt
            c.el.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) rotate(${c.r.toFixed(0)}deg)`
            c.el.style.opacity = Math.max(0, 1 - Math.max(0, c.t - 0.6) * 2.2)
            if (c.t > 1.2) {
                c.el.remove()
                confs.splice(i, 1)
            }
        }
    }

    /* ---- story ---- */
    const STORIES = [
        { k: "a", c: "conn", s: 0 },
        { k: "b", c: "loc", s: 1 },
        { k: "c", c: "badge", s: 2 },
    ]
    let si = -1,
        st = 0,
        DUR = 6.2,
        storyOn = false,
        nameI = 0,
        bI = 0,
        count = 12
    const SCR = {
        state: 0,
        prev: 0,
        tt: 1,
        t: 0,
        xp: 0.6,
        xpT: 0.6,
        newRow: 0,
        ft: 500,
    }
    function go(i, byHover) {
        if (i === 0 && si === 2) DUR = 9
        si = i
        st = 0
        const S = STORIES[i]
        K.forEach((k) => {
            whoEls[k].classList.toggle("on", k === S.k)
            hubs[k].classList.toggle("on", k === S.k)
        })
        if (SCR.state !== S.s) {
            SCR.prev = SCR.state
            SCR.state = S.s
            SCR.tt = 0
        }
        SCR.t = 0
        packet(spokes[S.k], 1.1, () => arrive(i))
    }
    function arrive(i) {
        const S = STORIES[i],
            el = cards[S.c]
        Object.keys(cards).forEach((c) =>
            cards[c].classList.toggle("on", c === S.c)
        )
        el.classList.remove("bump")
        void el.offsetWidth
        el.classList.add("bump")
        if (i === 0) {
            nameI = (nameI + 1) % NAMES.length
            count++
            el.querySelector(".cname").textContent = NAMES[nameI]
            el.querySelector(".ccount").textContent = count
            setFaces(nameI)
            SCR.newRow = performance.now()
            plus("a", "+1")
        } else if (i === 1) {
            ping("b")
            const t0 = performance.now(),
                ft = el.querySelector(".ft")
            const tick = () => {
                if (!alive) return
                const u = Math.min(1, (performance.now() - t0) / 900)
                SCR.ft =
                    Math.round((650 - 150 * (1 - Math.pow(1 - u, 3))) / 10) * 10
                ft.textContent = SCR.ft
                if (u < 1) requestAnimationFrame(tick)
            }
            tick()
        } else {
            confetti("c")
            bI = (bI + 1) % BADGES.length
            el.querySelector(".bname").textContent = BADGES[bI]
            const x = 0.45 + Math.random() * 0.1,
                bar = el.querySelector(".hs-xp i")
            bar.style.width = x * 100 + "%"
            SCR.xp = x
            after(250, () => {
                bar.style.width = (x + 0.28) * 100 + "%"
                SCR.xpT = x + 0.28
                plus("c", "+50 XP")
            })
        }
    }
    K.forEach((k, i) => {
        whoEls[k].addEventListener("pointerenter", () => {
            if (storyOn && (si !== i || st > 2)) go(i, true)
        })
    })

    /* ---- phone screen ---- */
    const SC = document.createElement("canvas")
    SC.width = 664
    SC.height = 1360
    const sx = SC.getContext("2d")
    const FONT = '"Geist", system-ui, -apple-system, "Segoe UI", sans-serif'
    const TX2 = "#6B7590"
    const rr = (c, x, y, w, h, r) => {
        c.beginPath()
        c.moveTo(x + r, y)
        c.arcTo(x + w, y, x + w, y + h, r)
        c.arcTo(x + w, y + h, x, y + h, r)
        c.arcTo(x, y + h, x, y, r)
        c.arcTo(x, y, x + w, y, r)
        c.closePath()
    }
    const ease = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 3)
    const back = (u) => {
        u = Math.max(0, Math.min(1, u))
        return 1 + 2.4 * Math.pow(u - 1, 3) + 1.4 * Math.pow(u - 1, 2)
    }
    const text = (c, s, x, y, sz, w, col, al) => {
        c.font = `${w} ${sz}px ${FONT}`
        c.fillStyle = col || NAVY
        c.textAlign = al || "left"
        c.fillText(s, x, y)
    }
    const bar = (c, x, y, w, h, col) => {
        rr(c, x, y, w, h, h / 2)
        c.fillStyle = col
        c.fill()
    }
    const pathCache = {}
    const P2 = (d) => pathCache[d] || (pathCache[d] = new Path2D(d))
    function face(c, x, y, r, i) {
        const p = avParts(i)
        c.save()
        c.beginPath()
        c.arc(x, y, r, 0, 7)
        c.clip()
        c.translate(x - r, y - r)
        c.scale((2 * r) / 32, (2 * r) / 32)
        c.fillStyle = p.bg
        c.fillRect(-1, -1, 34, 34)
        c.fillStyle = p.fill
        c.fill(P2(p.d))
        c.fillStyle = p.mouth
        c.fill(P2(mouthD(p.m)))
        c.restore()
    }
    const ringW = (c, x, y, r) => {
        c.beginPath()
        c.arc(x, y, r, 0, 7)
        c.fillStyle = "#fff"
        c.fill()
    }
    function drawConn(c) {
        text(c, "Your circle", 64, 300, 34, 500, TX2)
        rr(c, 64, 326, 536, 176, 36)
        c.fillStyle = BLUE
        c.fill()
        text(c, String(count), 100, 448, 104, 600, "#fff")
        text(
            c,
            "connections",
            100 + (count > 99 ? 196 : 128),
            440,
            30,
            500,
            "rgba(255,255,255,.8)"
        )
        for (let i = 0; i < 3; i++) {
            const f = FACES[(nameI + i) % 5]
            ringW(c, 476 + i * 36, 414, 33)
            face(c, 476 + i * 36, 414, 28, f)
        }
        const nr = (performance.now() - SCR.newRow) / 1000,
            ins = SCR.newRow ? ease(nr / 0.7) : 1
        for (let j = 0; j < 4; j++) {
            const y = 540 + (j - 1 + ins) * 148
            if (j === 0 && ins < 1) c.globalAlpha = ins
            const hl = j === 0 && nr < 3.4
            rr(c, 64, y, 536, 126, 30)
            c.fillStyle = hl ? "#FFF3EC" : "#F6F8FC"
            c.fill()
            const f = FACES[(nameI + 5 - j) % 5]
            face(c, 128, y + 63, 38, f)
            text(
                c,
                NAMES[(nameI + NAMES.length - j) % NAMES.length],
                186,
                y + 57,
                32,
                600
            )
            bar(c, 186, y + 76, 130 + ((j * 37) % 90), 14, "#E2E7F2")
            rr(c, 456, y + 40, 114, 48, 24)
            if (hl) {
                c.fillStyle = ORANGE
                c.fill()
                text(c, "New", 513, y + 73, 26, 600, "#fff", "center")
            } else {
                c.fillStyle = "#fff"
                c.fill()
                text(c, "Say hi", 513, y + 73, 25, 500, NAVY, "center")
            }
            c.globalAlpha = 1
        }
    }
    function drawLoc(c, t) {
        c.save()
        rr(c, 64, 250, 536, 560, 40)
        c.fillStyle = "#EAF8FC"
        c.fill()
        c.clip()
        c.fillStyle = SEA
        ;[
            [90, 280, 170, 140],
            [300, 270, 260, 110],
            [90, 470, 120, 200],
            [380, 520, 200, 130],
            [250, 660, 320, 140],
        ].forEach((b) => {
            rr(c, b[0], b[1], b[2], b[3], 22)
            c.fill()
        })
        c.strokeStyle = "#fff"
        c.lineWidth = 24
        c.lineCap = "round"
        c.beginPath()
        c.moveTo(40, 440)
        c.lineTo(640, 410)
        c.moveTo(240, 240)
        c.lineTo(300, 840)
        c.moveTo(40, 700)
        c.quadraticCurveTo(400, 640, 640, 760)
        c.stroke()
        const px = 420,
            py = 470,
            mv = ease(t / 2.4),
            ux = 150 + (px - 150) * mv * 0.55,
            uy = 720 + (py - 720) * mv * 0.55
        c.setLineDash([2, 16])
        c.lineWidth = 8
        c.strokeStyle = "rgba(3,18,115,.4)"
        c.beginPath()
        c.moveTo(ux, uy)
        c.quadraticCurveTo(300, 540, px, py + 30)
        c.stroke()
        c.setLineDash([])
        const pr = (t * 0.9) % 1
        c.beginPath()
        c.ellipse(px, py + 34, 26 + pr * 80, 10 + pr * 30, 0, 0, 7)
        c.strokeStyle = `rgba(255,72,0,${(1 - pr) * 0.6})`
        c.lineWidth = 5
        c.stroke()
        const bo = Math.abs(Math.sin(t * 4.5)) * Math.max(0, 1 - t / 1.6) * 26
        c.save()
        c.translate(px, py - bo)
        c.beginPath()
        c.moveTo(0, 30)
        c.bezierCurveTo(-30, -10, -56, -40, -56, -80)
        c.arc(0, -80, 56, Math.PI, 0)
        c.bezierCurveTo(56, -40, 30, -10, 0, 30)
        c.closePath()
        c.fillStyle = ORANGE
        c.fill()
        c.beginPath()
        c.arc(0, -80, 21, 0, 7)
        c.fillStyle = "#fff"
        c.fill()
        c.restore()
        c.beginPath()
        c.arc(ux, uy, 26, 0, 7)
        c.fillStyle = "#fff"
        c.fill()
        c.beginPath()
        c.arc(ux, uy, 17, 0, 7)
        c.fillStyle = NAVY
        c.fill()
        c.restore()
        text(c, "Paddle meetup", 64, 885, 46, 600)
        text(c, SCR.ft + " ft away · starts in 10 min", 64, 933, 29, 400, TX2)
        for (let i = 3; i >= 0; i--) {
            ringW(c, 96 + i * 48, 1008, 34)
            face(c, 96 + i * 48, 1008, 29, FACES[i])
        }
        text(c, "+18 going", 316, 1019, 28, 500, TX2)
        rr(c, 64, 1066, 536, 90, 45)
        c.fillStyle = BLUE
        c.fill()
        text(c, "Check in, +50 XP", 332, 1124, 32, 600, "#fff", "center")
    }
    function star(c, x, y, R, r) {
        c.beginPath()
        for (let i = 0; i < 10; i++) {
            const a = -Math.PI / 2 + (i * Math.PI) / 5,
                q = i % 2 ? r : R
            c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q)
        }
        c.closePath()
    }
    function drawBadge(c, t) {
        const cx = 332,
            cy = 520,
            s = back(t / 0.8)
        const gg = c.createRadialGradient(cx, cy, 40, cx, cy, 300)
        gg.addColorStop(0, "rgba(245,158,11,.18)")
        gg.addColorStop(1, "rgba(245,158,11,0)")
        c.fillStyle = gg
        c.fillRect(0, 220, 664, 620)
        c.save()
        c.translate(cx, cy)
        c.scale(s, s)
        c.rotate(Math.sin(t * 1.6) * 0.03)
        c.fillStyle = NAVY
        c.beginPath()
        c.moveTo(-80, 60)
        c.lineTo(-116, 226)
        c.lineTo(-70, 198)
        c.lineTo(-42, 246)
        c.lineTo(-10, 90)
        c.closePath()
        c.fill()
        c.beginPath()
        c.moveTo(80, 60)
        c.lineTo(116, 226)
        c.lineTo(70, 198)
        c.lineTo(42, 246)
        c.lineTo(10, 90)
        c.closePath()
        c.fill()
        c.beginPath()
        c.arc(0, 0, 148, 0, 7)
        c.fillStyle = AMBER
        c.fill()
        c.beginPath()
        c.arc(0, 0, 112, 0, 7)
        c.fillStyle = "#fff"
        c.fill()
        star(c, 0, 6, 74, 32)
        c.fillStyle = NAVY
        c.fill()
        c.restore()
        c.globalAlpha = ease((t - 0.25) / 0.6)
        text(c, BADGES[bI], 332, 880, 52, 600, NAVY, "center")
        text(c, "3 meetups before 9am", 332, 928, 28, 400, TX2, "center")
        SCR.xp += (SCR.xpT - SCR.xp) * 0.05
        bar(c, 84, 990, 496, 26, T3)
        c.save()
        rr(c, 84, 990, 496, 26, 13)
        c.clip()
        c.fillStyle = AMBER
        c.fillRect(84, 990, 496 * Math.min(1, SCR.xp), 26)
        c.restore()
        text(c, "Level 12", 84, 1070, 27, 600)
        text(
            c,
            Math.round(2000 + SCR.xp * 1000) + " / 3,000 XP",
            580,
            1070,
            27,
            400,
            TX2,
            "right"
        )
        c.globalAlpha = 1
    }
    const DRAW = [drawConn, drawLoc, drawBadge]
    function drawScreen(dt) {
        const c = sx
        SCR.t += dt
        SCR.tt = Math.min(1, SCR.tt + dt / 0.6)
        c.clearRect(0, 0, 664, 1360)
        rr(c, 0, 0, 664, 1360, 112)
        c.fillStyle = "#E3E9FF"
        c.fill()
        c.save()
        rr(c, 16, 16, 632, 1328, 98)
        c.clip()
        c.fillStyle = "#fff"
        c.fillRect(0, 0, 664, 1360)
        text(c, "9:41", 80, 96, 29, 600)
        c.fillStyle = NAVY
        for (let i = 0; i < 4; i++)
            c.fillRect(520 + i * 14, 84 - i * 6, 9, 10 + i * 6)
        rr(c, 586, 72, 44, 24, 7)
        c.lineWidth = 3
        c.strokeStyle = NAVY
        c.stroke()
        c.fillRect(591, 77, 28, 14)
        rr(c, 252, 40, 160, 44, 22)
        c.fillStyle = "#0B1230"
        c.fill()
        text(c, ["Circle", "Nearby", "Rewards"][SCR.state], 64, 198, 52, 600)
        face(c, 562, 180, 30, 1)
        const e = back(SCR.tt)
        if (SCR.tt < 1) {
            c.save()
            c.translate(-200 * ease(SCR.tt), 0)
            c.globalAlpha = 1 - ease(SCR.tt)
            DRAW[SCR.prev](c, SCR.t + 5)
            c.restore()
        }
        c.save()
        c.globalAlpha = Math.min(1, SCR.tt * 2)
        c.translate(200 * (1 - e), 0)
        DRAW[SCR.state](c, SCR.t)
        c.restore()
        c.globalAlpha = 1
        rr(c, 252, 1302, 160, 10, 5)
        c.fillStyle = NAVY
        c.fill()
        c.restore()
    }

    /* ---- three.js: the phone, held still at a gentle tilt ---- */
    let R3 = false,
        THREE,
        renderer,
        scene,
        camera,
        phone,
        tex
    const FOV = 32
    let D = 1
    function sizeGL() {
        renderer.setPixelRatio(
            Math.max(0.5, Math.min(window.devicePixelRatio || 1, 2) * scale)
        )
        renderer.setSize(W, W, false)
        cv.style.width = cv.style.height = W + "px"
    }
    function init3D(T) {
        THREE = T
        try {
            renderer = new THREE.WebGLRenderer({
                canvas: cv,
                antialias: true,
                alpha: true,
            })
        } catch (e) {
            return
        }
        renderer.setClearColor(0x000000, 0)
        scene = new THREE.Scene()
        camera = new THREE.PerspectiveCamera(FOV, 1, 10, 8000)
        D = W / 2 / Math.tan((FOV * Math.PI) / 360)
        camera.position.set(0, 0, D)
        camera.lookAt(0, 0, 0)
        scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d1ff, 0.7))
        const d1 = new THREE.DirectionalLight(0xffffff, 0.55)
        d1.position.set(-0.5, 0.8, 1)
        scene.add(d1)
        const d2 = new THREE.DirectionalLight(0xc9d1ff, 0.45)
        d2.position.set(0.9, -0.3, 0.4)
        scene.add(d2)
        phone = new THREE.Group()
        scene.add(phone)
        const pw = HS.PW,
            phh = HS.PH
        const sh = new THREE.Shape(),
            x0 = -pw / 2,
            y0 = -phh / 2,
            cr = 32
        sh.moveTo(x0 + cr, y0)
        sh.lineTo(x0 + pw - cr, y0)
        sh.quadraticCurveTo(x0 + pw, y0, x0 + pw, y0 + cr)
        sh.lineTo(x0 + pw, y0 + phh - cr)
        sh.quadraticCurveTo(x0 + pw, y0 + phh, x0 + pw - cr, y0 + phh)
        sh.lineTo(x0 + cr, y0 + phh)
        sh.quadraticCurveTo(x0, y0 + phh, x0, y0 + phh - cr)
        sh.lineTo(x0, y0 + cr)
        sh.quadraticCurveTo(x0, y0, x0 + cr, y0)
        const pg = new THREE.ExtrudeGeometry(sh, {
            depth: 14,
            bevelEnabled: true,
            bevelThickness: 4,
            bevelSize: 4,
            bevelSegments: 4,
            curveSegments: 20,
        })
        pg.center()
        phone.add(
            new THREE.Mesh(
                pg,
                new THREE.MeshStandardMaterial({
                    color: 0x2f4fea,
                    roughness: 0.5,
                    metalness: 0.08,
                })
            )
        )
        ;[
            [-1, 60, 40],
            [-1, 0, 26],
            [1, 40, 54],
        ].forEach((b) => {
            const m = new THREE.Mesh(
                new THREE.BoxGeometry(4, b[2], 7),
                new THREE.MeshStandardMaterial({
                    color: 0x2440d8,
                    roughness: 0.4,
                    metalness: 0.2,
                })
            )
            m.position.set(b[0] * (pw / 2 + 3.5), b[1] + 40, 0)
            phone.add(m)
        })
        tex = new THREE.CanvasTexture(SC)
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy()
        const scr = new THREE.Mesh(
            new THREE.PlaneGeometry(166, 340),
            new THREE.MeshBasicMaterial({ map: tex, transparent: true })
        )
        scr.position.z = 11.3
        phone.add(scr)
        // a fixed, friendly pose: turned a touch to show its right edge, tilted clockwise
        phone.position.set(P[0] - W / 2, W / 2 - P[1], 30)
        phone.rotation.set(-0.1, -0.32, (HS.TILT * Math.PI) / 180)
        phone.scale.setScalar(HS.PS)
        R3 = true
        sizeGL()
        stage.classList.add("live")
    }

    /* ---- input ---- */
    ph.addEventListener("click", () => storyOn && go((si + 1) % 3))

    /* ---- intro + visibility ---- */
    let vis = true,
        introDone = false
    function intro() {
        if (introDone) return
        introDone = true
        if (RM) {
            stage.classList.remove("intro")
            storyOn = true
            go(0)
            return
        }
        const seq = []
        const add = (el, d) => {
            if (el) {
                el.style.transitionDelay = d + "s"
                seq.push(el)
            }
        }
        add($(".hs-base"), 0)
        add(cv, 0)
        links
            .querySelectorAll(".hs-rg")
            .forEach((e, i) => add(e, 0.1 + i * 0.12))
        K.forEach((k, i) => {
            add(whoEls[k], 0.35 + i * 0.14)
            add(spokes[k], 0.6 + i * 0.12)
            add(hubs[k], 1.0 + i * 0.12)
        })
        stage
            .querySelectorAll(".hs-node")
            .forEach((e, i) => add(e, 1.3 + i * 0.1))
        links.querySelectorAll(".hs-fl").forEach((e) => add(e, 1.4))
        ;["conn", "loc", "badge"].forEach((c, i) =>
            add(cards[c], 1.6 + i * 0.12)
        )
        void stage.offsetWidth
        stage.classList.remove("intro")
        after(3200, () => seq.forEach((e) => (e.style.transitionDelay = "")))
        after(2300, () => {
            storyOn = true
            go(0)
        })
    }
    stage.classList.add("intro")
    const io = new IntersectionObserver(
        (en) => {
            vis = en[0].isIntersecting
            stage.classList.toggle("paused", !vis)
            if (vis) intro()
        },
        { threshold: 0.2 }
    )
    io.observe(host)
    fit()

    /* ---- load three.js after first paint ---- */
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300))
    idle(() => {
        import(/* @vite-ignore */ THREE_URL)
            .then((m) => alive && init3D(m))
            .catch(() => {})
    })

    /* ---- loop ---- */
    let raf = 0,
        last = performance.now()
    function frame(n) {
        raf = requestAnimationFrame(frame)
        const raw = Math.min(1, (n - last) / 1000),
            dt = Math.min(0.05, raw)
        last = n
        if (!vis) return
        if (storyOn) {
            st += raw
            if (st > DUR) go((si + 1) % 3)
        }
        stepPackets(dt)
        stepConf(dt)
        drawScreen(dt)
        if (R3) {
            tex.needsUpdate = true
            renderer.render(scene, camera)
        }
    }
    if (RM) {
        drawScreen(0)
        const wait = setInterval(() => {
            if (R3) {
                clearInterval(wait)
                tex.needsUpdate = true
                renderer.render(scene, camera)
            }
        }, 200)
        later.push(wait)
    } else raf = requestAnimationFrame(frame)

    return () => {
        alive = false
        cancelAnimationFrame(raf)
        later.forEach((t) => {
            clearTimeout(t)
            clearInterval(t)
        })
        io.disconnect()
        ro.disconnect()
        if (renderer) renderer.dispose()
        host.innerHTML = ""
    }
}

/* Framer image controls hand over either a string or { src } */
const imgSrc = (v, d) => (v && (typeof v === "string" ? v : v.src)) || d

function HeroScene({ people }) {
    const ref = useRef(null)
    const key =
        people.a.src +
        people.b.src +
        people.c.src +
        people.a.flip +
        people.b.flip +
        people.c.flip
    useEffect(
        () => (ref.current ? initHero(ref.current, people) : undefined),
        [key]
    )
    return (
        <div
            ref={ref}
            className="hs"
            role="img"
            aria-label="Your app on a phone at the centre, linked to three members: one making new connections, one getting a nearby meetup alert, one unlocking a badge."
        />
    )
}

/* =========================================================================
   Workflow illustration: the automated member journey
   ========================================================================= */
function WorkflowArt() {
    const ink = NAVY
    const Node = ({ x, y, w, h, label, top }) => {
        const lw = label.length * 6.4 + 22
        return (
            <g>
                <rect
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx="12"
                    fill={T2}
                    stroke={ink}
                    strokeWidth="2.2"
                />
                {[0, 1, 2, 3]
                    .slice(0, Math.max(1, Math.floor((h - 24) / 16)))
                    .map((k) => (
                        <rect
                            key={k}
                            x={x + 14}
                            y={y + 18 + k * 16}
                            width={(w - 28) * (k % 2 ? 0.6 : 0.9)}
                            height="5"
                            rx="2.5"
                            fill="#fff"
                            fillOpacity=".85"
                        />
                    ))}
                <g
                    transform={`translate(${x + w / 2} ${top ? y - 18 : y + h + 18})`}
                >
                    <rect
                        x={-lw / 2}
                        y="-11"
                        width={lw}
                        height="22"
                        rx="8"
                        fill="#fff"
                        stroke="#E1E7F4"
                    />
                    <text
                        textAnchor="middle"
                        y="4"
                        fontSize="11.5"
                        fill="#5A6178"
                        fontFamily="Geist, system-ui, sans-serif"
                    >
                        {label}
                    </text>
                </g>
            </g>
        )
    }
    const links = [
        "M210 220 H226 Q236 220 236 230 V335 Q236 345 246 345 H250",
        "M310 300 V215 Q310 205 320 205 H380",
        "M445 270 V330",
        "M550 375 H560 Q570 375 570 365 V250 Q570 240 580 240",
        "M645 290 V380",
    ]
    return (
        <svg
            viewBox="0 0 760 540"
            role="img"
            aria-label="Automated member journey: new member, check-in, badge, engagement score, sync to CRM and win-back email"
        >
            <defs>
                <clipPath id="mk-br">
                    <rect x="30" y="30" width="700" height="470" rx="22" />
                </clipPath>
                <pattern
                    id="mk-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                >
                    <path
                        d="M24 0H0V24"
                        fill="none"
                        stroke="#E2E9F8"
                        strokeWidth="1"
                    />
                </pattern>
            </defs>
            <path
                d="M-10 130 C 60 -10, 360 -10, 520 20 S 790 60, 780 260 S 700 560, 420 550 S -50 520, -30 330Z"
                fill={T3}
            />
            <g transform="rotate(-1.5 380 265)">
                <g clipPath="url(#mk-br)">
                    <rect
                        x="30"
                        y="30"
                        width="700"
                        height="470"
                        fill="#F4F7FF"
                    />
                    <rect
                        x="30"
                        y="84"
                        width="700"
                        height="416"
                        fill="url(#mk-grid)"
                    />
                    <rect x="30" y="30" width="700" height="54" fill={BLUE} />
                    <line
                        x1="30"
                        y1="84"
                        x2="730"
                        y2="84"
                        stroke={ink}
                        strokeWidth="2.2"
                    />
                </g>
                <rect
                    x="30"
                    y="30"
                    width="700"
                    height="470"
                    rx="22"
                    fill="none"
                    stroke={ink}
                    strokeWidth="2.5"
                />
                <circle cx="68" cy="57" r="9" fill="#fff" fillOpacity=".5" />
                <circle cx="96" cy="57" r="9" fill="#fff" fillOpacity=".75" />
                <circle cx="124" cy="57" r="9" fill="#fff" />

                {/* connectors */}
                <g
                    fill="none"
                    stroke={ink}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                >
                    {links.map((d, k) => (
                        <path key={k} d={d} />
                    ))}
                    <path d="M90 220 H70 Q60 220 60 230 V300" />
                    <path d="M445 140 V112 Q445 102 455 102 H530" />
                    <path d="M214 196h10M214 205h6M494 160h10M494 169h6M714 214h10M714 223h6" />
                </g>
                <circle cx="60" cy="300" r="7" fill={ink} />
                {links.map((d, k) => (
                    <circle
                        key={"m" + k}
                        r="5"
                        fill={T1}
                        stroke={ink}
                        strokeWidth="1.6"
                    >
                        <animateMotion
                            dur="2.6s"
                            begin={k * 0.5 + "s"}
                            repeatCount="indefinite"
                            path={d}
                        />
                    </circle>
                ))}

                <Node x={90} y={170} w={120} h={100} label="New member" top />
                <Node x={250} y={300} w={120} h={90} label="Check-in" />
                <Node x={380} y={140} w={110} h={130} label="Award badge" top />
                <Node x={430} y={330} w={120} h={90} label="Engagement score" />
                <Node x={580} y={190} w={130} h={100} label="Sync to CRM" top />
                <Node x={590} y={380} w={110} h={74} label="Win-back email" />

                {/* bulb */}
                <g transform="translate(150 345)">
                    <path
                        d="M0 -42v-7M-26 -30l-5-5M26 -30l5-5M-35 -10h-7M35 -10h7"
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                    <path
                        d="M-16 -10a16 16 0 1 1 32 0c0 7-5 10-7 15h-18c-2-5-7-8-7-15z"
                        fill={T1}
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                    />
                    <circle
                        cy="-10"
                        r="5.5"
                        fill="none"
                        stroke={ink}
                        strokeWidth="2"
                    />
                    <path
                        d="M-8 10h16M-6 16h12"
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                </g>
                {/* people */}
                <g transform="translate(290 148)" stroke={ink} strokeWidth="2">
                    <circle cx="-15" cy="-4" r="7" fill={T1} />
                    <circle cx="15" cy="-4" r="7" fill={T1} />
                    <path d="M-27 16c0-9 5-13 12-13s12 4 12 13z" fill={T1} />
                    <path d="M3 16c0-9 5-13 12-13s12 4 12 13z" fill={T1} />
                    <circle cy="-10" r="9" fill={BLUE} />
                    <path d="M-15 20c0-12 6-17 15-17s15 5 15 17z" fill={BLUE} />
                </g>
                {/* rocket */}
                <g transform="translate(330 446) rotate(38)">
                    <path
                        d="M0-30c10 8 14 22 10 38h-20c-4-16 0-30 10-38z"
                        fill={BLUE}
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                    />
                    <circle
                        cy="-8"
                        r="5"
                        fill="#fff"
                        stroke={ink}
                        strokeWidth="2"
                    />
                    <path
                        d="M-10 0l-9 12 9-2zM10 0l9 12-9-2z"
                        fill={NAVY}
                        stroke={ink}
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M-5 9q5 14 10 0"
                        fill={T1}
                        stroke={ink}
                        strokeWidth="2"
                    />
                </g>
                {/* target */}
                <g transform="translate(528 250)">
                    <circle r="20" fill="#fff" stroke={ink} strokeWidth="2.2" />
                    <circle r="13" fill={BLUE} stroke={ink} strokeWidth="2" />
                    <circle r="5.5" fill="#fff" stroke={ink} strokeWidth="2" />
                    <path
                        d="M0 0l17-17"
                        stroke={ink}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                    />
                    <path
                        d="M14-21l4 4 6-2-4-4z"
                        fill={NAVY}
                        stroke={ink}
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                    />
                </g>
                {/* trophy */}
                <g transform="translate(660 130)">
                    <path
                        d="M0 -36v-6M-20 -28l-4-4M20 -28l4-4"
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                    <path
                        d="M-14-20h28v10a14 14 0 0 1-28 0z"
                        fill={T1}
                        stroke={ink}
                        strokeWidth="2.2"
                    />
                    <path
                        d="M-14-16h-7a7 7 0 0 0 9 10M14-16h7a7 7 0 0 1-9 10"
                        fill="none"
                        stroke={ink}
                        strokeWidth="2"
                    />
                    <path
                        d="M-3 4h6v8h-6z"
                        fill={T1}
                        stroke={ink}
                        strokeWidth="2"
                    />
                    <rect
                        x="-12"
                        y="12"
                        width="24"
                        height="8"
                        rx="2"
                        fill={NAVY}
                        stroke={ink}
                        strokeWidth="2"
                    />
                    <path
                        d="M0-16l2 4 4.4.5-3.2 3 .9 4.3L0-6.4l-4.1 2.2.9-4.3-3.2-3 4.4-.5z"
                        fill="#fff"
                    />
                </g>
                {/* cursor clicking the last step */}
                <g transform="translate(688 446)">
                    <path
                        className="wf-click"
                        d="M-8 -14l-4-6M-14 -6l-7-2M2 -16l1-7"
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                    <path
                        className="wf-cur"
                        d="M0 0L0 30L8 22L14 35L20 32L14 20L25 20Z"
                        fill={BLUE}
                        stroke={ink}
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                    />
                </g>
            </g>
        </svg>
    )
}

/* =========================================================================
   Page data
   ========================================================================= */
/* deterministic little QR-like pattern */
const QR = () => {
    let seed = 11
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    let d = ""
    const inF = (x, y) =>
        (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12)
    for (let y = 0; y < 21; y++)
        for (let x = 0; x < 21; x++)
            if (!inF(x, y) && rnd() > 0.52) d += `M${x} ${y}h1v1h-1z`
    const f = (x, y) =>
        `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
    return (
        <svg viewBox="0 0 21 21" shapeRendering="crispEdges" aria-hidden="true">
            <path
                fill={NAVY}
                fillRule="evenodd"
                d={f(0, 0) + f(14, 0) + f(0, 14)}
            />
            <path fill={NAVY} d={d} />
        </svg>
    )
}

/* =========================================================================
   Intake form
   ========================================================================= */
const GOALS = [
    "General",
    "Community Engagement",
    "Product/Brand Growth",
    "AI Integrations",
    "N/A",
]
const EMPTY = {
    name: "",
    company: "",
    email: "",
    phone: "",
    goal: "",
    message: "",
}
function IntakeForm({ endpoint, email }) {
    const [v, setV] = useState(EMPTY)
    const [bad, setBad] = useState({})
    const [state, setState] = useState("idle") // idle | sending | sent | error
    const set = (k) => (e) => {
        const val = e.target.value
        setV((o) => ({ ...o, [k]: val }))
        if (bad[k]) setBad((b) => ({ ...b, [k]: false }))
    }
    const check = () => {
        const b = {
            name: !v.name.trim(),
            company: !v.company.trim(),
            email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()),
            goal: !v.goal,
            message: !v.message.trim(),
        }
        setBad(b)
        return !Object.values(b).some(Boolean)
    }
    const submit = async (e) => {
        e.preventDefault()
        if (e.currentTarget.elements.namedItem("website")?.value) return // bot
        if (!check()) return
        const data = {
            Name: v.name.trim(),
            Company: v.company.trim(),
            Email: v.email.trim(),
            Phone: v.phone.trim() || "-",
            Goal: v.goal,
            Message: v.message.trim(),
        }
        // With no endpoint set, send straight to your email through FormSubmit
        // (formsubmit.co): free, no account. The very first message sends you a
        // one-time "Activate form" email; click it and every message after that
        // lands in your inbox.
        const to = (email || "info@mvpkit.com").trim()
        const url =
            endpoint || "https://formsubmit.co/ajax/" + encodeURIComponent(to)
        setState("sending")
        try {
            const r = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    ...data,
                    _replyto: data.Email,
                    _subject: "New enquiry from " + data.Name,
                    _template: "table",
                    _captcha: "false",
                }),
            })
            let ok = r.ok
            try {
                const j = await r.clone().json()
                if (j && (j.success === false || j.success === "false"))
                    ok = false
            } catch (e) {}
            setState(ok ? "sent" : "error")
        } catch (err) {
            setState("error")
        }
    }
    const first = v.name.trim().split(" ")[0]
    if (state === "sent")
        return (
            <div className="form sent" aria-live="polite">
                <span className="conf" aria-hidden="true">
                    {Array.from({ length: 22 }, (_, i) => (
                        <i
                            key={i}
                            style={{
                                left: 4 + ((i * 37) % 92) + "%",
                                background: [ORANGE, AMBER, T1, BLUE][i % 4],
                                borderRadius: i % 3 ? "2px" : "50%",
                                "--d": (i % 7) * 0.08 + "s",
                                "--x": ((i * 53) % 120) - 60 + "px",
                                "--r": ((i * 97) % 540) - 270 + "deg",
                            }}
                        />
                    ))}
                </span>
                <span className="big">
                    <Ic n="check" />
                </span>
                <h3>Thanks{first ? ", " + first : ""}! Message received.</h3>
                <p>
                    We’ll read it properly and get back to you within one
                    business day.
                </p>
                <button
                    type="button"
                    onClick={() => {
                        setV(EMPTY)
                        setState("idle")
                    }}
                >
                    Send another
                </button>
            </div>
        )
    const F = ({ k, label, opt, children }) => (
        <label className={"fld" + (bad[k] ? " bad" : "")}>
            <span>
                {label}
                {opt ? <em>Optional</em> : null}
            </span>
            {children}
            {bad[k] ? (
                <span className="err">
                    {k === "email"
                        ? "That email doesn’t look quite right"
                        : k === "goal"
                          ? "Pick the closest one"
                          : "Please fill this in"}
                </span>
            ) : null}
        </label>
    )
    return (
        <form className="form" onSubmit={submit} noValidate>
            <input
                className="hp"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
            />
            <div className="frow">
                {F({
                    k: "name",
                    label: "Your name",
                    children: (
                        <input
                            name="name"
                            autoComplete="name"
                            placeholder="Alex Morgan"
                            value={v.name}
                            onChange={set("name")}
                        />
                    ),
                })}
                {F({
                    k: "company",
                    label: "Company name",
                    children: (
                        <input
                            name="company"
                            autoComplete="organization"
                            placeholder="Riverside Paddle Club"
                            value={v.company}
                            onChange={set("company")}
                        />
                    ),
                })}
            </div>
            <div className="frow">
                {F({
                    k: "email",
                    label: "Email",
                    children: (
                        <input
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="alex@club.com"
                            value={v.email}
                            onChange={set("email")}
                        />
                    ),
                })}
                {F({
                    k: "phone",
                    label: "Phone",
                    opt: true,
                    children: (
                        <input
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+1 555 123 4567"
                            value={v.phone}
                            onChange={set("phone")}
                        />
                    ),
                })}
            </div>
            {F({
                k: "goal",
                label: "What is your goal?",
                children: (
                    <span className="sel">
                        <select
                            name="goal"
                            required
                            value={v.goal}
                            onChange={set("goal")}
                        >
                            <option value="" disabled>
                                Choose the closest one
                            </option>
                            {GOALS.map((g) => (
                                <option key={g} value={g}>
                                    {g}
                                </option>
                            ))}
                        </select>
                    </span>
                ),
            })}
            {F({
                k: "message",
                label: "Tell us about your community",
                children: (
                    <textarea
                        name="message"
                        rows={4}
                        placeholder="Who are your members, and what would you love them to do more of?"
                        value={v.message}
                        onChange={set("message")}
                    />
                ),
            })}
            <div className="fsend">
                <p>We reply within one business day. No spam, ever.</p>
                <button
                    type="submit"
                    className="btn blue"
                    disabled={state === "sending"}
                >
                    {state === "sending" ? "Sending…" : "Send"}
                    <Ic n="up" />
                </button>
            </div>
            {state === "error" ? (
                <p className="ferr" role="alert">
                    Something went wrong sending that. Try again, or write to{" "}
                    {email || "info@mvpkit.com"}.
                </p>
            ) : null}
        </form>
    )
}

/* =========================================================================
   Page
   ========================================================================= */
const STEP_NAMES = ["Overview", "Gamification", "AI", "Monetization"]
const TYPES_A = [
    ["flame", "Running clubs", "Weekly runs, streaks and a leaderboard"],
    ["compass", "Outdoor clubs", "Trips, check-ins and meetups nearby"],
    ["star", "Brands", "Insiders who feel like part of it"],
    ["sparkle", "Creators", "Memberships, drops and live sessions"],
    ["bolt", "Fitness studios", "Classes, passes and progress"],
]
const TYPES_B = [
    ["heart", "Nonprofits", "Supporters who rally and give"],
    ["users", "Associations", "Members, events and renewals"],
    ["ticket", "Events and festivals", "Energy that lasts after the day"],
    ["trophy", "Sports teams", "Fixtures, fans and merch"],
    ["cap", "Alumni networks", "Mentors, meetups and reunions"],
]
const FAQ = [
    [
        "What is MVPKit?",
        "A fully branded community app for your members and one dashboard for your team, without the cost, delays and complexity of traditional development.",
    ],
    [
        "Why start with an MVP?",
        "An MVP isn’t a smaller product. It’s the smartest place to start: launch what matters, learn from real members, then grow what works.",
    ],
    [
        "What can members do in the app?",
        "Check in at events, earn badges and climb leaderboards, get activities and people recommended to them, and buy memberships, tickets and merch.",
    ],
    [
        "What does our team get?",
        "One dashboard for members, events, shop and campaigns. See who’s active, what’s working and where to focus next, and keep your other tools in sync.",
    ],
    [
        "How do we get started?",
        "Book a strategy call. We start by listening: who your members are and what keeps them coming back.",
    ],
]

export default function MVPKitLight(props) {
    const {
        ctaLink = "",
        email = "info@mvpkit.com",
        formEndpoint = "",
        showCalculator = true,
        showFaq = true,
        person1,
        person2,
        person3,
        flip1 = false,
        flip2 = false,
        flip3 = false,
        logo,
        logoHeight = 28,
        logoName = false,
        icon,
        iconSpin = true,
        aboutLink = "",
        aboutLabel = "About",
        style,
    } = props
    const logoSrc = imgSrc(logo, "")
    const iconSrc = imgSrc(icon, "")
    const people = {
        a: { src: imgSrc(person1, PERSON_A), flip: flip1 },
        b: { src: imgSrc(person2, PERSON_B), flip: flip2 },
        c: { src: imgSrc(person3, PERSON_C), flip: flip3 },
    }
    const root = useRef(null)
    const [step, setStep] = useState(0)
    const [scrolled, setScrolled] = useState(false)
    const [faqOpen, setFaqOpen] = useState(false)
    const mail = "mailto:" + (email || "info@mvpkit.com")
    const cta = ctaLink || "#contact"

    useEffect(() => {
        const r = root.current
        if (!r) return
        let raf = 0
        const still =
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
        r.querySelectorAll(".io-st").forEach((g) =>
            [...g.children].forEach((c, i) => c.style.setProperty("--i", i))
        )
        const run = () => {
            raf = 0
            setScrolled(window.scrollY > 24)
            const line =
                window.innerHeight * (window.innerWidth < 960 ? 0.82 : 0.62)
            let a = 0
            r.querySelectorAll(".step").forEach((el, i) => {
                const b = el.getBoundingClientRect()
                if (b.top + b.height / 2 < line) a = i
            })
            setStep(a)
            // hero depth and parallax
            const vh = window.innerHeight
            if (still) return
            const hero = r.querySelector(".hero")
            if (hero) {
                const hp = Math.min(
                    1,
                    Math.max(
                        0,
                        -hero.getBoundingClientRect().top /
                            (hero.offsetHeight * 0.85)
                    )
                )
                hero.style.setProperty("--hp", hp.toFixed(4))
            }
            r.querySelectorAll("[data-par]").forEach((el) => {
                const b = el.getBoundingClientRect()
                if (b.bottom < -200 || b.top > vh + 200) return
                const c = b.top + b.height / 2 - vh / 2
                if (el.dataset.par)
                    el.style.setProperty(
                        "--py",
                        (-c * parseFloat(el.dataset.par)).toFixed(1) + "px"
                    )
            })
        }
        const go = () => {
            if (!raf) raf = requestAnimationFrame(run)
        }
        run()
        window.addEventListener("scroll", go, { passive: true })
        window.addEventListener("resize", go)
        let io = null
        const els = r.querySelectorAll(".io, .io-st")
        if (typeof IntersectionObserver === "undefined")
            els.forEach((e) => e.classList.add("vis"))
        else {
            io = new IntersectionObserver(
                (es) =>
                    es.forEach((en) => {
                        if (en.isIntersecting) {
                            en.target.classList.add("vis")
                            io.unobserve(en.target)
                        }
                    }),
                { rootMargin: "0px 0px -10% 0px" }
            )
            els.forEach((e) => io.observe(e))
        }
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", go)
            window.removeEventListener("resize", go)
            if (io) io.disconnect()
        }
    }, [])

    useEffect(
        () =>
            root.current
                ? initRocket(root.current, { icon: iconSrc, spin: iconSpin })
                : undefined,
        [iconSrc, iconSpin]
    )

    // smooth scroll to an in-page section, offset by the sticky nav
    const toId = (id) => (e) => {
        const el = root.current && root.current.querySelector("#" + id)
        if (!el) return
        e.preventDefault()
        if (id === "faq") setFaqOpen(true)
        el.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    const jump = (k) => {
        const el = root.current && root.current.querySelectorAll(".step")[k]
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
    }

    return (
        <BrandCtx.Provider value={{ logo: logoSrc, icon: iconSrc }}>
            <div ref={root} className="mk" style={{ ...style, width: "100%" }}>
                <style
                    dangerouslySetInnerHTML={{
                        __html: CSS + CSS_S + CSS_B + CSS_H + CSS_PRO,
                    }}
                />

                <header className={"nav" + (scrolled ? " on" : "")}>
                    <div className="wrap nav-in">
                        <Brand
                            href="#top"
                            onClick={toId("top")}
                            logo={logoSrc}
                            height={logoHeight}
                            withName={logoName}
                        />
                        <nav className="links" aria-label="Main">
                            <a href="#product" onClick={toId("product")}>
                                Product
                            </a>
                            <a href="#features" onClick={toId("features")}>
                                Features
                            </a>
                            <a href="#analytics" onClick={toId("analytics")}>
                                Analytics
                            </a>
                            <a href="#faq" onClick={toId("faq")}>
                                FAQ
                            </a>
                            {aboutLink ? (
                                <a href={aboutLink}>{aboutLabel}</a>
                            ) : null}
                        </nav>
                        <a
                            className="btn blue sm"
                            href={cta}
                            onClick={ctaLink ? undefined : toId("contact")}
                        >
                            Book a call
                        </a>
                    </div>
                </header>

                <main id="top">
                    {/* hero */}
                    <section className="hero">
                        <div className="wrap hero-in">
                            <div className="hero-copy">
                                <h1 className="rv" style={{ "--d": "0s" }}>
                                    Your community deserves a home
                                </h1>
                                <p className="sub rv" style={{ "--d": ".08s" }}>
                                    Launch your custom branded app that engages
                                    your audience without the hassle of
                                    traditional development.
                                </p>
                                <div
                                    className="actions rv"
                                    style={{ "--d": ".16s" }}
                                >
                                    <a
                                        className="btn blue"
                                        href="#product"
                                        onClick={toId("product")}
                                    >
                                        Explore features
                                        <Ic n="arrow" />
                                    </a>
                                </div>
                            </div>
                            <div className="hero-art">
                                <div className="hero-par">
                                    <HeroScene people={people} />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* community types */}
                    <section className="types">
                        <div className="wrap">
                            <p className="lbl">
                                Built for every kind of community
                            </p>
                            <ul className="tlist">
                                {[...TYPES_A, ...TYPES_B].map(([i, t]) => (
                                    <li key={t}>
                                        <Ic n={i} />
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* product demo */}
                    <section id="product" className="sec">
                        <div className="wrap">
                            <div className="center io">
                                <span className="mono">Product tour</span>
                                <h2 className="h2 sw" style={{ marginTop: 12 }}>
                                    Two sides of one community.
                                </h2>
                                <p className="sub wide">
                                    A branded app your members love, and one
                                    dashboard your team runs it from.
                                </p>
                            </div>
                            <div className="dg">
                                <div className="steps">
                                    <article className={"step" + on(step, 0)}>
                                        <span className="tag">
                                            <Ic n="sparkle" />
                                            Overview
                                        </span>
                                        <h3>
                                            A member’s Saturday, and your
                                            Monday.
                                        </h3>
                                        <div className="sides">
                                            <div>
                                                <b>
                                                    <Ic n="phone" />
                                                    For your members
                                                </b>
                                                <p>
                                                    Saturday morning. A member
                                                    walks past your venue and
                                                    their phone buzzes. One tap
                                                    to check in. A badge earned.
                                                    A friend invited by QR code.
                                                </p>
                                            </div>
                                            <div>
                                                <b>
                                                    <Ic n="monitor" />
                                                    For your team
                                                </b>
                                                <p>
                                                    One dashboard for members,
                                                    events, shop and campaigns.
                                                    See who’s active, what’s
                                                    working and where to focus
                                                    next.
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                    <article className={"step" + on(step, 1)}>
                                        <span className="tag">
                                            <Ic n="trophy" />
                                            Gamification
                                        </span>
                                        <h3>Make showing up the fun part.</h3>
                                        <p>
                                            Every check-in earns XP. Badges and
                                            streaks keep members coming back,
                                            and the weekly leaderboard shows
                                            who’s climbing, with avatars and
                                            this week’s gains.
                                        </p>
                                    </article>
                                    <article className={"step" + on(step, 2)}>
                                        <span className="tag">
                                            <Ic n="sparkle" />
                                            AI enablement
                                        </span>
                                        <h3>
                                            An assistant for every member and
                                            your team.
                                        </h3>
                                        <p>
                                            Members see activities and people
                                            picked for them. Your team asks for
                                            a meetup plan and gets the details,
                                            the post and the reminders ready to
                                            publish.
                                        </p>
                                    </article>
                                    <article className={"step" + on(step, 3)}>
                                        <span className="tag">
                                            <Ic n="bag" />
                                            Monetization
                                        </span>
                                        <h3>Turn engagement into revenue.</h3>
                                        <p>
                                            Memberships, tickets and merch in
                                            one store. Orders show up live on
                                            your dashboard, broken down by
                                            stream.
                                        </p>
                                    </article>
                                </div>
                                <div className="stage">
                                    <div
                                        className="sdots"
                                        role="tablist"
                                        aria-label="Product tour"
                                    >
                                        {STEP_NAMES.map((nme, k) => (
                                            <button
                                                key={nme}
                                                role="tab"
                                                aria-selected={k === step}
                                                className={
                                                    k === step ? "on" : ""
                                                }
                                                onClick={() => jump(k)}
                                            >
                                                {nme}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="sb" data-s={step}>
                                        <span className="sb-bg" />
                                        <div className="desk">
                                            <span className="dvp team">
                                                <Ic n="monitor" />
                                                For your team
                                            </span>
                                            <div className="dk-bez">
                                                <div className="dk-scr">
                                                    <DeskScreens s={step} />
                                                </div>
                                            </div>
                                            <div className="dk-neck" />
                                            <div className="dk-foot" />
                                        </div>
                                        <div className="phone">
                                            <span className="dvp members">
                                                <Ic n="phone" />
                                                For your members
                                                <i />
                                            </span>
                                            <div className="ph-bez">
                                                <div className="ph-scr">
                                                    <i className="island" />
                                                    <PhoneScreens s={step} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* features */}
                    <section
                        id="features"
                        className="sec"
                        style={{ paddingTop: "clamp(32px,5vw,72px)" }}
                    >
                        <div className="wrap">
                            <div className="center io">
                                <span className="mono">Features</span>
                                <h2 className="h2 sw" style={{ marginTop: 12 }}>
                                    Everything your community needs.
                                </h2>
                            </div>
                            <div className="bento io-st">
                                <article className="bc">
                                    <div className="vis">
                                        <div className="tierm">
                                            <div className="tc card2">
                                                <div className="t">
                                                    <Ic n="star" />
                                                    Gold membership
                                                </div>
                                                <div className="p">
                                                    $9<span> / month</span>
                                                </div>
                                                <span className="j">Join</span>
                                            </div>
                                            <div className="od card2">
                                                <Av i={5} />
                                                <div>
                                                    <b>New order: $40</b>
                                                    <span>
                                                        Sam bought a ticket
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <h3>Monetization</h3>
                                    <p>
                                        Memberships, merch, tickets and
                                        sponsors, sold in the app and tracked in
                                        one place.
                                    </p>
                                </article>
                                <article className="bc">
                                    <div className="vis">
                                        <div className="qrm">
                                            <div className="qr card2">
                                                <QR />
                                            </div>
                                            <div className="ok">
                                                <div className="card2">
                                                    <Ic n="check" />
                                                    Checked in
                                                </div>
                                                <div className="card2">
                                                    <Ic n="users" />
                                                    Friend invited
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <h3>Events and invites</h3>
                                    <p>
                                        One-tap check-ins and QR invites turn
                                        every member into a recruiter.
                                    </p>
                                </article>
                                <article className="bc">
                                    <div className="vis">
                                        <div className="ntfs">
                                            <div className="card2">
                                                <span className="ni">
                                                    <Ic n="pin" />
                                                </span>
                                                <div>
                                                    <b>You’re 2 min away</b>
                                                    <span>
                                                        Saturday paddle meetup
                                                    </span>
                                                </div>
                                                <em>now</em>
                                            </div>
                                            <div className="card2">
                                                <span className="ni">
                                                    <Ic n="bell" />
                                                </span>
                                                <div>
                                                    <b>Starts in 15 min</b>
                                                    <span>Bring a friend</span>
                                                </div>
                                                <em>5m</em>
                                            </div>
                                            <div className="card2">
                                                <span className="ni">
                                                    <Ic n="flame" />
                                                </span>
                                                <div>
                                                    <b>Keep your streak</b>
                                                    <span>
                                                        One check-in to go
                                                    </span>
                                                </div>
                                                <em>1h</em>
                                            </div>
                                        </div>
                                    </div>
                                    <h3>Smart alerts</h3>
                                    <p>
                                        Personal pings at the right moment, like
                                        when a member is a two-minute walk from
                                        tonight’s meetup.
                                    </p>
                                </article>
                            </div>
                        </div>
                    </section>

                    {/* analytics + crm */}
                    <section id="analytics" className="sec">
                        <div className="wrap crm">
                            <div className="io">
                                <span className="mono">
                                    Smart analytics and CRM
                                </span>
                                <h2 className="h2 sw" style={{ marginTop: 12 }}>
                                    Know every member. Automate the follow-up.
                                </h2>
                                <p className="sub">
                                    Every check-in, purchase and streak becomes
                                    a signal. Build journeys that react to what
                                    members actually do, and keep your CRM in
                                    sync without exporting a single spreadsheet.
                                </p>
                                <ul className="checks">
                                    <li>
                                        <span className="cb">
                                            <Ic n="check" />
                                        </span>
                                        <span>
                                            <b>See who’s active</b>, what they
                                            love and where to focus next.
                                        </span>
                                    </li>
                                    <li>
                                        <span className="cb">
                                            <Ic n="check" />
                                        </span>
                                        <span>
                                            <b>Trigger journeys</b> from real
                                            behaviour: welcome, reward, win
                                            back.
                                        </span>
                                    </li>
                                    <li>
                                        <span className="cb">
                                            <Ic n="check" />
                                        </span>
                                        <span>
                                            <b>Sync members and orders</b> with
                                            the tools you already use.
                                        </span>
                                    </li>
                                </ul>
                            </div>
                            <div className="io zoom">
                                <div className="wf" data-par=".07">
                                    <WorkflowArt />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* calculator */}
                    {showCalculator ? (
                        <section className="sec">
                            <div className="wrap">
                                <div className="calc io zoom">
                                    <div>
                                        <span className="mono">
                                            Membership revenue
                                        </span>
                                        <h2
                                            className="h2 sw"
                                            style={{ marginTop: 12 }}
                                        >
                                            What could your community earn?
                                        </h2>
                                        <p className="sub">
                                            Move the sliders to see what paid
                                            memberships in your community could
                                            bring in, every month and every
                                            year.
                                        </p>
                                    </div>
                                    <Calc />
                                </div>
                            </div>
                        </section>
                    ) : null}

                    {/* faq */}
                    {showFaq ? (
                        <section id="faq" className="wrap faqwrap">
                            <details
                                className="faqd"
                                open={faqOpen}
                                onToggle={(e) =>
                                    setFaqOpen(e.currentTarget.open)
                                }
                            >
                                <summary>
                                    <span className="spark">
                                        <Ic n="sparkle" />
                                    </span>
                                    See how MVPKit can help you
                                    <i aria-hidden="true" />
                                </summary>
                                <div className="faqlist">
                                    {FAQ.map(([q, a]) => (
                                        <details key={q}>
                                            <summary>
                                                {q}
                                                <i aria-hidden="true" />
                                            </summary>
                                            <p>{a}</p>
                                        </details>
                                    ))}
                                </div>
                            </details>
                        </section>
                    ) : null}

                    {/* closing: intake form */}
                    <section id="contact" className="wrap">
                        <div className="closing io zoom">
                            <div className="contact">
                                <div>
                                    <span className="mono">Let’s talk</span>
                                    <h2
                                        className="h2"
                                        style={{ marginTop: 12 }}
                                    >
                                        Your community is already out there.
                                        Let’s give it a home.
                                    </h2>
                                    <ul className="perks">
                                        {[
                                            "A friendly 30-minute strategy call",
                                            "A first plan for what to launch",
                                            "No commitment, no hard sell",
                                        ].map((t) => (
                                            <li key={t}>
                                                <span className="cb">
                                                    <Ic n="check" />
                                                </span>
                                                {t}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="reach">
                                        Prefer email? Write to{" "}
                                        <a href={mail}>
                                            {email || "info@mvpkit.com"}
                                        </a>
                                    </p>
                                </div>
                                <IntakeForm
                                    endpoint={formEndpoint}
                                    email={email}
                                />
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="wrap">
                    <div className="foot">
                        <div className="foot-a">
                            <Brand
                                href="#top"
                                onClick={toId("top")}
                                logo={logoSrc}
                                height={logoHeight}
                                withName={logoName}
                                footer
                            />
                            <p>
                                Branded community apps that grow your community,
                                brand and sales.
                            </p>
                        </div>
                        <nav className="foot-b" aria-label="Footer">
                            <a href="#product" onClick={toId("product")}>
                                Product
                            </a>
                            <a href="#features" onClick={toId("features")}>
                                Features
                            </a>
                            <a href="#analytics" onClick={toId("analytics")}>
                                Analytics
                            </a>
                            <a href="#faq" onClick={toId("faq")}>
                                FAQ
                            </a>
                            {aboutLink ? (
                                <a href={aboutLink}>{aboutLabel}</a>
                            ) : null}
                            <a href="#contact" onClick={toId("contact")}>
                                Contact
                            </a>
                            <a href={mail}>{email || "info@mvpkit.com"}</a>
                        </nav>
                        <p className="copy">
                            © {new Date().getFullYear()} MVPKit
                        </p>
                    </div>
                </footer>
            </div>
        </BrandCtx.Provider>
    )
}

addPropertyControls(MVPKitLight, {
    ctaLink: { type: ControlType.Link, title: "Call link" },
    logo: { type: ControlType.ResponsiveImage, title: "Logo" },
    logoHeight: {
        type: ControlType.Number,
        title: "Logo height",
        defaultValue: 28,
        min: 16,
        max: 56,
        step: 1,
        unit: "px",
        hidden: (p) => !p.logo,
    },
    logoName: {
        type: ControlType.Boolean,
        title: "Name beside",
        defaultValue: false,
        description: "Show “MVPkit” next to the logo, for icon-only logos.",
        hidden: (p) => !p.logo,
    },
    icon: {
        type: ControlType.ResponsiveImage,
        title: "Rocket icon",
        description:
            "Flies down the page and sits in the app dashboard. Square, transparent PNG or SVG works best.",
    },
    iconSpin: {
        type: ControlType.Boolean,
        title: "Flip in flight",
        defaultValue: true,
        description:
            "Turns the icon to point down as it flies. Off for icons that shouldn’t turn.",
        hidden: (p) => !p.icon,
    },
    aboutLink: { type: ControlType.Link, title: "About link" },
    aboutLabel: {
        type: ControlType.String,
        title: "About label",
        defaultValue: "About",
        hidden: (p) => !p.aboutLink,
    },
    formEndpoint: {
        type: ControlType.String,
        title: "Form endpoint",
        placeholder: "https://formspree.io/f/…",
        description:
            "Optional. Leave empty to send straight to the Email above (via FormSubmit; confirm the one-time activation email after your first test).",
    },
    person1: { type: ControlType.ResponsiveImage, title: "Person 1" },
    flip1: { type: ControlType.Boolean, title: "Flip 1", defaultValue: false },
    person2: { type: ControlType.ResponsiveImage, title: "Person 2" },
    flip2: { type: ControlType.Boolean, title: "Flip 2", defaultValue: false },
    person3: { type: ControlType.ResponsiveImage, title: "Person 3" },
    flip3: { type: ControlType.Boolean, title: "Flip 3", defaultValue: false },
    email: {
        type: ControlType.String,
        title: "Email",
        defaultValue: "info@mvpkit.com",
    },
    showCalculator: {
        type: ControlType.Boolean,
        title: "Calculator",
        defaultValue: true,
    },
    showFaq: { type: ControlType.Boolean, title: "FAQ", defaultValue: true },
})
