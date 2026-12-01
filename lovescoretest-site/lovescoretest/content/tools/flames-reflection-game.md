---
title: "FLAMES Reflection Game: Friendship and Communication Prompts"
slug: flames-reflection-game
category: love-calculators
calculator: none
tool: >-
  <div id="flr-app">
  <style>
  #flr-app{--flr-ink:#241332;--flr-muted:#6b5b7a;--flr-line:#f0dfe9;--flr-brand:#be185d;--flr-brand2:#7c3aed;--flr-soft:#fdf2f8;--flr-card:#fff;font-family:inherit;color:var(--flr-ink);line-height:1.5;box-sizing:border-box;max-width:680px;margin:0 auto}
  #flr-app *{box-sizing:border-box}
  #flr-app .flr-card{background:var(--flr-card);border:1px solid var(--flr-line);border-radius:24px;padding:0 20px 24px;box-shadow:0 14px 34px -16px rgba(190,24,93,.35);overflow:hidden}
  #flr-app .flr-head{margin:0 -20px 18px;padding:26px 20px 20px;background:linear-gradient(120deg,#fdf2f8,#f5f3ff);border-bottom:1px solid var(--flr-line);text-align:center}
  #flr-app .flr-icon{width:58px;height:58px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--flr-brand),var(--flr-brand2));box-shadow:0 10px 22px -8px rgba(190,24,93,.55)}
  #flr-app .flr-icon svg{width:28px;height:28px}
  #flr-app h2.flr-h{margin:0;text-align:center;font-size:clamp(22px,5vw,28px);font-weight:900;letter-spacing:-.3px}
  #flr-app .flr-sub{margin:6px auto 0;max-width:470px;text-align:center;color:var(--flr-muted);font-size:15px}
  #flr-app .flr-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 0}
  #flr-app .flr-chip{font-size:12.5px;font-weight:800;color:var(--flr-brand);background:#fff;border:1px solid var(--flr-line);border-radius:99px;padding:5px 12px}
  #flr-app .flr-progwrap{display:flex;align-items:center;gap:10px;margin:0 0 16px}
  #flr-app .flr-prog{flex:1;height:9px;border-radius:99px;background:var(--flr-soft);overflow:hidden}
  #flr-app .flr-pct{font-size:13px;font-weight:900;color:var(--flr-brand);min-width:38px;text-align:right}
  #flr-app .flr-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--flr-brand),var(--flr-brand2));transition:width .3s}
  #flr-app .flr-who{text-align:center;font-weight:800;color:var(--flr-brand);font-size:14px;letter-spacing:.4px;text-transform:uppercase;margin:0 0 8px}
  #flr-app .flr-q{font-size:18px;font-weight:800;text-align:center;margin:0 0 16px}
  #flr-app .flr-opts{display:grid;gap:10px}
  #flr-app .flr-opt{width:100%;text-align:left;border:1.5px solid var(--flr-line);background:#fff;border-radius:14px;padding:13px 15px;font:inherit;font-size:15.5px;font-weight:600;cursor:pointer}
  #flr-app .flr-opt:hover{border-color:var(--flr-brand2);background:var(--flr-soft)}
  #flr-app .flr-btn{display:flex;align-items:center;justify-content:center;width:100%;margin-top:14px;height:52px;border:0;border-radius:14px;background:linear-gradient(100deg,var(--flr-brand),var(--flr-brand2));color:#fff;font:inherit;font-size:16.5px;font-weight:800;cursor:pointer}
  #flr-app .flr-btn2{background:#fff;color:var(--flr-brand);border:1.5px solid var(--flr-line)}
  #flr-app .flr-band{text-align:center;font-weight:900;font-size:22px;margin:6px 0 8px}
  #flr-app .flr-bar{margin:0 0 10px}
  #flr-app .flr-bar span{display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;color:var(--flr-muted);margin:0 0 4px}
  #flr-app .flr-track{height:9px;border-radius:99px;background:var(--flr-soft);overflow:hidden}
  #flr-app .flr-fill{height:100%;width:0;background:linear-gradient(90deg,var(--flr-brand),var(--flr-brand2));transition:width .8s ease}
  #flr-app .flr-talk{background:var(--flr-soft);border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
  #flr-app .flr-note{text-align:center;color:var(--flr-muted);font-size:13px;margin:14px 0 0}
  </style>
  <div class="flr-card">
  <div class="flr-head">
  <div class="flr-icon"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9C.4 8.9 2.2 5 5.6 5c2 0 3.4 1.1 4.4 2.4h4C15 6.1 16.4 5 18.4 5 21.8 5 23.6 8.9 22 12c-2.5 4.4-10 9-10 9z"/></svg></div>
  <h2 class="flr-h">FLAMES Reflection Game</h2>
  <p class="flr-sub">Answer twelve short prompts and get one conversation theme to explore together.</p>
  <div class="flr-chips"><span class="flr-chip">Friendship</span><span class="flr-chip">Listening</span><span class="flr-chip">Appreciation</span><span class="flr-chip">Mutual respect</span><span class="flr-chip">Empathy</span><span class="flr-chip">Support</span></div>
  </div>
  <div class="flr-progwrap"><div class="flr-prog"><i id="flr-prog"></i></div><span class="flr-pct" id="flr-pct">0%</span></div>
  <div id="flr-body"></div>
  <p class="flr-note">For reflection only. This game suggests a conversation theme; it does not judge any relationship.</p>
  </div>
  <script>
  (function(){
  var flrQ=[
  {a:"Friendship",q:"We enjoy ordinary time together."},
  {a:"Friendship",q:"We can laugh without pressure."},
  {a:"Listening",q:"We hear each other fully."},
  {a:"Listening",q:"We ask before assuming."},
  {a:"Appreciation",q:"We notice helpful efforts."},
  {a:"Appreciation",q:"We say thanks clearly."},
  {a:"Mutual respect",q:"We honor each other's limits."},
  {a:"Mutual respect",q:"We speak without insults."},
  {a:"Empathy",q:"We consider each other's feelings."},
  {a:"Empathy",q:"We respond with patience."},
  {a:"Support",q:"We help during hard days."},
  {a:"Support",q:"We follow through reliably."}
  ];
  var flrThemes={
  "Friendship":"Talk about simple shared time: what ordinary moments help you both feel relaxed, included and at ease?",
  "Listening":"Talk about listening habits: when does each person feel heard, and what helps before either person responds?",
  "Appreciation":"Talk about appreciation: which efforts are easy to miss, and how can thanks be said more clearly?",
  "Mutual respect":"Talk about respect and limits: which boundaries matter most, and how can both people honor them consistently?",
  "Empathy":"Talk about empathy: how can each person show understanding before solving, judging or changing the subject?",
  "Support":"Talk about support: what help feels useful on hard days, and what follow-through builds trust over time?"
  };
  var flrOpts=[["Never",0],["Sometimes",1],["Often",2],["Always",3]];
  var flrBody=document.getElementById("flr-body"),flrProg=document.getElementById("flr-prog"),flrPct=document.getElementById("flr-pct");
  function flrSetProg(p){flrProg.style.width=p+"%";flrPct.textContent=Math.round(p)+"%";}
  var flrIdx=0,flrAns=[];
  function flrRender(){
    flrSetProg(flrIdx/12*100);
    var item=flrQ[flrIdx];
    var html='<p class="flr-who">Question '+(flrIdx+1)+' of 12 · '+item.a+'</p><p class="flr-q">'+item.q+'</p><div class="flr-opts">';
    for(var i=0;i<flrOpts.length;i++){html+='<button type="button" class="flr-opt" data-v="'+flrOpts[i][1]+'">'+flrOpts[i][0]+'</button>';}
    html+='</div>';
    flrBody.innerHTML=html;
    var btns=flrBody.querySelectorAll(".flr-opt");
    for(var j=0;j<btns.length;j++){btns[j].addEventListener("click",function(){flrAns.push(parseInt(this.getAttribute("data-v"),10));flrIdx++;if(flrIdx<12){flrRender();}else{flrResult();}});}
  }
  function flrResult(){
    flrSetProg(100);
    var areas={},order=[];
    for(var i=0;i<12;i++){var a=flrQ[i].a;if(!areas[a]){areas[a]=0;order.push(a);}areas[a]+=flrAns[i];}
    var theme=order[0];
    for(var m=1;m<order.length;m++){if(areas[order[m]]<areas[theme]){theme=order[m];}}
    var html='<p class="flr-band">Start with: '+theme+'</p>';
    for(var n=0;n<order.length;n++){var ap=Math.round(areas[order[n]]/6*100);html+='<div class="flr-bar"><span><span>'+order[n]+'</span><span>'+ap+'%</span></span><div class="flr-track"><div class="flr-fill" data-w="'+ap+'"></div></div></div>';}
    html+='<div class="flr-talk"><strong>Conversation theme:</strong> '+flrThemes[theme]+'</div>';
    html+='<button type="button" class="flr-btn" id="flr-share">Share my theme</button><button type="button" class="flr-btn flr-btn2" id="flr-again">Play again</button>';
    flrBody.innerHTML=html;
    var fills=flrBody.querySelectorAll(".flr-fill");
    setTimeout(function(){for(var f=0;f<fills.length;f++){fills[f].style.width=fills[f].getAttribute("data-w")+"%";}},60);
    document.getElementById("flr-again").addEventListener("click",function(){flrIdx=0;flrAns=[];flrRender();});
    document.getElementById("flr-share").addEventListener("click",function(){
      var txt="My FLAMES reflection theme: "+theme;
      if(navigator.share){navigator.share({title:"FLAMES Reflection Game",text:txt,url:location.href});}
      else if(navigator.clipboard){navigator.clipboard.writeText(txt+" "+location.href);this.textContent="Copied!";}
    });
  }
  flrRender();
  })();
  </script>
  </div>
tool_position: top
faqs:
  - question: "What does FLAMES stand for here?"
    answer: >
      In this reflection game, the letters stand for Friendship, Listening, Appreciation, Mutual respect, Empathy and Support. Each letter names a conversation theme, not an outcome for any two people.
  - question: "How does the FLAMES reflection game work?"
    answer: >
      You answer twelve short prompts about everyday interaction. The game groups your answers into six themes and suggests the theme with the lowest score as a starting point for conversation.
  - question: "Does this game judge a relationship?"
    answer: >
      No. The result only suggests a topic to discuss. It cannot measure feelings, compatibility or the quality of a relationship, and it should not replace honest conversation between the people involved.
  - question: "Who can use this reflection game?"
    answer: >
      Friends, partners, family members and married couples can use it as a light conversation starter. It works best when both people answer honestly and treat the theme as a prompt, not a verdict.
  - question: "What should we do with the suggested theme?"
    answer: >
      Use the theme for one calm conversation. Each person can share one example, one need and one small next step, then listen fully before responding or making any agreement together.
description: "Play the FLAMES reflection game with twelve short prompts on friendship, listening, appreciation, respect, empathy and support. Get one conversation theme."
menu_title: "FLAMES Reflection Game"
updated: 2026-12-01
date: 2026-12-01
draft: false
focus_keyword: "flames reflection game"
---
This **FLAMES reflection game** turns six familiar letters into six conversation themes: **Friendship**, **Listening**, **Appreciation**, **Mutual respect**, **Empathy** and **Support**. Answer twelve short prompts, then use the suggested theme for one calm, honest conversation together.

![FLAMES reflection game](/images/flames-reflection-game.webp "FLAMES reflection game")

## **What the FLAMES Reflection Game Means**

The letters now name **themes** for reflection rather than labels for people. **Friendship** asks about ease, **Listening** about attention, and **Appreciation** about noticed effort during ordinary days shared together by both people with patience today.

**Mutual respect** focuses on limits, tone and fairness. **Empathy** asks whether feelings are understood before solutions begin. **Support** looks at practical help, reliability and follow-through when days become difficult for either person with patience.

A theme is only a starting point for **conversation**. It does not describe a person, measure a bond or settle a disagreement. Both people still need honesty, patience and willingness to hear each other clearly.

The game keeps the familiar **FLAMES** letters while changing the task. Instead of counting names, you reflect on recent behavior. That shift keeps attention on choices people can discuss, understand and improve together in practice.

Use the result lightly and kindly. A low **theme** score can reveal a topic worth discussing, while a high score can remind you which habits already help connection feel steady, respectful and supportive over time.

## **How the Twelve Prompts Work**

Each **letter** has two short **prompts**. You answer with **Never**, **Sometimes**, **Often** or **Always**, based on recent everyday experience rather than hopes, memories or one unusually good or difficult day in practical terms over time.

Answer for the relationship you are reflecting on, not for an ideal version of it. Honest **answers** make the suggested **theme** more useful, because the game can only organize what you report for both people.

The **prompts** stay short on purpose. They ask about shared time, listening, thanks, limits, patience and help. These small behaviors often shape whether people feel respected, understood and supported in daily life together in practice.

No names are needed, and no spelling changes the result. The game responds to your **answers** only. That keeps the focus on interaction patterns that both people can notice and discuss calmly in calm moments.

If two people play, each person can answer separately first. Comparing **themes** afterward can show where experiences differ. Treat differences as information for conversation, not as proof that one person is right with patience today.

## **Reading Your Conversation Theme**

The suggested **theme** is the area with the lowest combined score. It marks a useful place to begin talking. It does not mean the relationship is weak, strong, suitable or unsuitable overall in daily life.

Look at all six **bars** before choosing what to discuss. A narrow gap may need only a small adjustment, while a wide gap can show one habit that deserves more attention and care in practice.

Start with examples, not accusations. Each person can name one recent moment, explain its effect and request one clear change. Specific **examples** keep the conversation practical, respectful and easier to answer honestly with honest care.

If the suggested **theme** feels sensitive, slow down. Choose a calm time, agree on listening turns and pause if voices rise. A useful conversation should leave both people clearer, not smaller or ashamed together today.

You may also choose a different **theme** if another topic matters more today. The game offers guidance, not instruction. Real priorities, safety and consent should guide what you discuss and when in practical everyday terms.

## **Friendship and Listening in Practice**

**Friendship** grows through ordinary ease: shared meals, small jokes, reliable plans and time without pressure. When ease fades, conversation can explore schedules, energy, expectations and simple ways to reconnect without forcing closeness with steady effort.

**Listening** means hearing words, feelings and requests before replying. It includes asking clarifying questions, summarizing gently and checking whether you understood. Quick defense can close a conversation before the real concern appears in calm moments.

Practice listening in turns. One person speaks for two minutes while the other only listens. Then the listener repeats the main point kindly. This simple **structure** can reduce interruption and misunderstanding significantly with patience today.

Friendship also needs freedom. People can enjoy time together while keeping personal rest, family duties and individual interests. Respecting separate needs protects shared time from becoming pressure, obligation or quiet resentment later in daily life.

When conversation becomes lighter, keep noticing what helped. A shared walk, honest update or small plan can rebuild ease. **Friendship** is supported by repeated kindness, not by one grand gesture alone for both people involved.

## **Appreciation Respect Empathy and Support**

**Appreciation** names effort before it becomes invisible. Thanking someone for cooking, listening, remembering or helping can make care feel recognized. Specific thanks usually land better than broad praise without examples or detail with honest care.

**Mutual respect** protects dignity during disagreement. It means honoring limits, avoiding insults and accepting a clear no. Respect also includes privacy, fairness with time and care with words spoken in anger without pressure or blame.

**Empathy** begins with curiosity about another person's experience. It asks what the moment felt like, what was needed and what would help now. Empathy can exist even when people disagree about facts for both people.

**Support** becomes real through follow-through. Promises matter less than repeated action: showing up, helping practically, checking in and repairing mistakes. Reliable support can make hard days feel shared rather than lonely with steady effort.

These four **themes** work together. Appreciation softens tone, respect protects boundaries, empathy improves understanding and support proves care through action. Discussing one theme often reveals a small step connected to another theme in calm moments.

## **Using Results With Care**

Treat the result as **reflection**, not measurement. Twelve prompts cannot capture history, character, safety, health, family pressure or private context. Only the people involved can judge what a conversation should change next with patience today.

Browse related tools from our [love calculators](/love-calculators) hub when you want another light prompt. Comparing themes can be fun, but avoid chasing a perfect score or treating answers like a final verdict in daily life.

For a playful question round, try [would you rather questions for couples](/would-you-rather-questions-for-couples). For knowledge prompts, use [how well do you know me quiz](/how-well-do-you-know-me-quiz) with the same calm, respectful approach during ordinary weeks in daily life.

If a conversation reveals fear, control or repeated harm, pause the game. Reflection tools are not support services. Seek trusted help, protect safety and prioritize respectful distance when either person feels unsafe with honest care.

End by choosing one small, clear step. It might be a listening turn, a thank-you habit, a boundary or a practical offer of help. Small agreed steps are easier to keep during ordinary weeks.
