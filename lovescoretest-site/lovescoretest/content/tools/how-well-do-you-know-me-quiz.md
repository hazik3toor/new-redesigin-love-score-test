---
title: "How Well Do You Know Me Quiz for Couples"
slug: how-well-do-you-know-me-quiz
category: couples-quiz
calculator: none
tool: >-
  <div id="hwy-app">
  <style>
  #hwy-app{--hwy-ink:#241332;--hwy-muted:#6b5b7a;--hwy-line:#f0dfe9;--hwy-brand:#be185d;--hwy-brand2:#7c3aed;--hwy-soft:#fdf2f8;--hwy-card:#fff;font-family:inherit;color:var(--hwy-ink);line-height:1.5;box-sizing:border-box;max-width:680px;margin:0 auto}
  #hwy-app *{box-sizing:border-box}
  #hwy-app .hwy-card{background:var(--hwy-card);border:1px solid var(--hwy-line);border-radius:24px;padding:0 20px 24px;box-shadow:0 14px 34px -16px rgba(190,24,93,.35);overflow:hidden}
  #hwy-app .hwy-head{margin:0 -20px 18px;padding:26px 20px 20px;background:linear-gradient(120deg,#fdf2f8,#f5f3ff);border-bottom:1px solid var(--hwy-line);text-align:center}
  #hwy-app .hwy-icon{width:58px;height:58px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--hwy-brand),var(--hwy-brand2));box-shadow:0 10px 22px -8px rgba(190,24,93,.55)}
  #hwy-app .hwy-icon svg{width:28px;height:28px}
  #hwy-app h2.hwy-h{margin:0;text-align:center;font-size:clamp(22px,5vw,28px);font-weight:900;letter-spacing:-.3px}
  #hwy-app .hwy-sub{margin:6px auto 0;max-width:460px;text-align:center;color:var(--hwy-muted);font-size:15px}
  #hwy-app .hwy-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 0}
  #hwy-app .hwy-chip{font-size:12.5px;font-weight:800;color:var(--hwy-brand);background:#fff;border:1px solid var(--hwy-line);border-radius:99px;padding:5px 12px}
  #hwy-app .hwy-progwrap{display:flex;align-items:center;gap:10px;margin:0 0 16px}
  #hwy-app .hwy-prog{flex:1;height:9px;border-radius:99px;background:var(--hwy-soft);overflow:hidden}
  #hwy-app .hwy-pct{font-size:13px;font-weight:900;color:var(--hwy-brand);min-width:38px;text-align:right}
  #hwy-app .hwy-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--hwy-brand),var(--hwy-brand2));transition:width .3s}
  #hwy-app .hwy-who{text-align:center;font-weight:800;color:var(--hwy-brand);font-size:14px;letter-spacing:.4px;text-transform:uppercase;margin:0 0 8px}
  #hwy-app .hwy-q{font-size:18px;font-weight:800;text-align:center;margin:0 0 16px}
  #hwy-app .hwy-opts{display:grid;gap:10px}
  #hwy-app .hwy-opt{width:100%;text-align:left;border:1.5px solid var(--hwy-line);background:#fff;border-radius:14px;padding:13px 15px;font:inherit;font-size:15.5px;font-weight:600;cursor:pointer}
  #hwy-app .hwy-opt:hover{border-color:var(--hwy-brand2);background:var(--hwy-soft)}
  #hwy-app .hwy-btn{display:flex;align-items:center;justify-content:center;width:100%;margin-top:14px;height:52px;border:0;border-radius:14px;background:linear-gradient(100deg,var(--hwy-brand),var(--hwy-brand2));color:#fff;font:inherit;font-size:16.5px;font-weight:800;cursor:pointer}
  #hwy-app .hwy-btn2{background:#fff;color:var(--hwy-brand);border:1.5px solid var(--hwy-line)}
  #hwy-app .hwy-score{font-size:34px;font-weight:900;text-align:center;margin:6px 0 0;background:linear-gradient(100deg,var(--hwy-brand),var(--hwy-brand2));-webkit-background-clip:text;background-clip:text;color:transparent;animation:hwy-pop .5s ease}
  @keyframes hwy-pop{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
  #hwy-app .hwy-band{text-align:center;font-weight:800;font-size:17px;margin:2px 0 14px}
  #hwy-app .hwy-talk{background:var(--hwy-soft);border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
  #hwy-app .hwy-note{text-align:center;color:var(--hwy-muted);font-size:13px;margin:14px 0 0}
  </style>
  <div class="hwy-card">
  <div class="hwy-head">
  <div class="hwy-icon"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9C.4 8.9 2.2 5 5.6 5c2 0 3.4 1.1 4.4 2.4h4C15 6.1 16.4 5 18.4 5 21.8 5 23.6 8.9 22 12c-2.5 4.4-10 9-10 9z" transform="scale(.92) translate(1,0)"/></svg></div>
  <h2 class="hwy-h">How Well Do You Know Me Quiz</h2>
  <p class="hwy-sub">Partner A answers in secret. Partner B guesses. See how many answers match.</p>
  <div class="hwy-chips"><span class="hwy-chip">8 prompts</span><span class="hwy-chip">Two players</span><span class="hwy-chip">About 3 minutes</span></div>
  </div>
  <div class="hwy-progwrap"><div class="hwy-prog"><i id="hwy-prog"></i></div><span class="hwy-pct" id="hwy-pct">0%</span></div>
  <div id="hwy-body"></div>
  <p class="hwy-note">For fun only. A score shows memory, not love.</p>
  </div>
  <script>
  (function(){
  var hwyQ=[
  {q:"My comfort drink?",o:["Coffee","Tea","Juice"]},
  {q:"My free Sunday?",o:["Home","Outdoors","Friends"]},
  {q:"My snack pick?",o:["Sweet","Salty","Fruit"]},
  {q:"My movie mood?",o:["Comedy","Romance","Action"]},
  {q:"My dream trip?",o:["Beach","City","Mountains"]},
  {q:"My stress fix?",o:["Music","Walk","Talk"]},
  {q:"My gift favorite?",o:["Note","Food","Experience"]},
  {q:"My morning style?",o:["Early","Slow","Late"]}
  ];
  var hwyBody=document.getElementById("hwy-body"),hwyProg=document.getElementById("hwy-prog"),hwyPct=document.getElementById("hwy-pct");
  function hwySetProg(p){hwyProg.style.width=p+"%";hwyPct.textContent=Math.round(p)+"%";}
  var hwyPhase=0,hwyIdx=0,hwyA=[],hwyB=[];
  function hwyRender(){
    hwySetProg((hwyPhase*8+hwyIdx)/16*100);
    var item=hwyQ[hwyIdx];
    var who=hwyPhase===0?"Partner A: your answers":"Partner B: guess Partner A";
    var html='<p class="hwy-who">'+who+' · '+(hwyIdx+1)+' of 8</p><p class="hwy-q">'+item.q+'</p><div class="hwy-opts">';
    for(var i=0;i<item.o.length;i++){html+='<button type="button" class="hwy-opt" data-v="'+i+'">'+item.o[i]+'</button>';}
    html+='</div>';
    hwyBody.innerHTML=html;
    var btns=hwyBody.querySelectorAll(".hwy-opt");
    for(var j=0;j<btns.length;j++){btns[j].addEventListener("click",function(){var v=parseInt(this.getAttribute("data-v"),10);if(hwyPhase===0){hwyA.push(v);}else{hwyB.push(v);}hwyIdx++;if(hwyIdx<8){hwyRender();}else if(hwyPhase===0){hwyHandoff();}else{hwyResult();}});}
  }
  function hwyHandoff(){
    hwySetProg(50);
    hwyBody.innerHTML='<p class="hwy-who">Pass the phone</p><p class="hwy-q">Partner B, your turn to guess.</p><button type="button" class="hwy-btn" id="hwy-start">Start guessing</button>';
    document.getElementById("hwy-start").addEventListener("click",function(){hwyPhase=1;hwyIdx=0;hwyRender();});
  }
  function hwyResult(){
    hwySetProg(100);
    var match=0,missed=[];
    for(var i=0;i<8;i++){if(hwyA[i]===hwyB[i]){match++;}else{missed.push(hwyQ[i].q);}}
    var band=match<=3?"Plenty to discover":match<=6?"You know the basics":"Mind readers";
    var talk=match<=3?"Misses are the fun part. Pick one missed prompt and ask for the story behind the real answer.":match<=6?"Solid memory, with a few surprises left. Talk through the missed prompts before you swap roles.":"Impressive recall. Swap roles and see whether Partner A guesses just as well.";
    var html='<div class="hwy-score">'+match+' of 8 matched</div><p class="hwy-band">'+band+'</p>';
    html+='<div class="hwy-talk"><strong>Talk prompts:</strong> '+talk+(missed.length?' Missed: '+missed.join(" "):' Nothing missed.')+'</div>';
    html+='<button type="button" class="hwy-btn" id="hwy-share">Share our result</button><button type="button" class="hwy-btn hwy-btn2" id="hwy-again">Play again</button>';
    hwyBody.innerHTML=html;
    document.getElementById("hwy-again").addEventListener("click",function(){hwyPhase=0;hwyIdx=0;hwyA=[];hwyB=[];hwyRender();});
    document.getElementById("hwy-share").addEventListener("click",function(){
      var txt="Our how well do you know me quiz result: "+match+" of 8 matched ("+band+")";
      if(navigator.share){navigator.share({title:"How Well Do You Know Me Quiz",text:txt,url:location.href});}
      else if(navigator.clipboard){navigator.clipboard.writeText(txt+" "+location.href);this.textContent="Copied!";}
    });
  }
  hwyRender();
  })();
  </script>
  </div>
tool_position: top
faqs:
  - question: "How do you play this quiz?"
    answer: >
      Partner A secretly answers eight short prompts about themselves. Then Partner B guesses the same eight answers. Each match earns one point, and the result shows your matches out of eight plus talk prompts.
  - question: "What does a low score mean?"
    answer: >
      A low score usually means some everyday details were never said out loud. It is not a verdict on your relationship. Use the missed prompts as conversation starters and swap roles for another round.
  - question: "Can we play on one phone?"
    answer: >
      Yes. Partner A answers first, then passes the phone at the handoff screen. Partner B guesses without seeing the saved answers. Everything runs locally in your browser, and nothing is stored or shared.
  - question: "How long does the quiz take?"
    answer: >
      Most couples finish in about three minutes: eight quick answers, eight guesses, and a result. The talk prompts afterward usually take longer than the quiz itself, which is exactly the point of playing.
  - question: "Is this quiz a compatibility test?"
    answer: >
      No. This quiz checks how well one partner remembers stated preferences and habits. It does not measure compatibility, trust or love. Treat it as entertainment and a light way to start good conversations.
description: "Play this free how well do you know me quiz for couples: Partner A answers 8 prompts in secret, Partner B guesses, and you see your matches out of 8."
menu_title: "How Well Do You Know Me Quiz"
date: 2026-11-27
updated: 2026-11-29
draft: false
focus_keyword: "how well do you know me quiz"
---

This **how well do you know me quiz** is a two-player game for couples who enjoy small surprises. Partner A answers eight short prompts in secret, Partner B guesses the same eight, and your result shows the matches plus talk prompts. Find more games like [would you rather questions for couples](/would-you-rather-questions-for-couples) on our [couples quiz](/couples-quiz) page.

![how well do you know me quiz](/images/how-well-do-you-know-me-quiz.webp "how well do you know me quiz")

## **What This Quiz Really Checks**

This quiz checks **memory** for stated details, not the depth of your love. A partner can adore you and still forget your **favorite** snack, because affection and recall are different skills in daily life together.

Good **guesses** come from paying **attention** during ordinary moments: orders, routines, complaints and jokes. When details repeat often, they stick. When life changes quietly, even close partners can miss the quiet update completely for months.

A **score** only counts matches between two sets of **answers**. It cannot measure kindness, loyalty or effort. Treat the number as a playful snapshot of what has been noticed, shared and remembered quite recently together.

Partners can still guess a drink order wrong after two years together. The miss sparked a funny story about a changed habit. That **conversation** can teach more than a perfect score ever could have offered.

Couples change over time, so yesterday's **answers** expire. New jobs, tastes and stresses rewrite small preferences. Replaying now and then keeps your **memory** fresh and gives both partners permission to gently update each other often.

## **How to Play Together**

Partner A answers eight short **prompts** first, choosing the option closest to real life. Keep the screen hidden, answer honestly, and resist explaining choices early. Secrets make the guessing round fair, quick and genuinely fun.

Then pass the phone at the handoff screen. Partner B **guesses** the same eight answers without hints. Gut feelings are welcome, because hesitation often reveals which details feel certain and which still feel shaky today.

Each match earns one **point**, and eight points means a perfect round. There are no half points here, since every prompt offers three clear options. Simple scoring keeps the game light for everyone playing together.

After the result, **swap** roles and play again. Partner B becomes the answerer, Partner A becomes the guesser. Two rounds feel fairer, and each person gets both the spotlight and the guessing chair each time.

Keep the mood playful throughout. Wrong **guesses** are invitations, not failures, and laughter matters more than winning. If a prompt feels too personal, laugh it off and move to the next **round** together without pressure.

## **Favorite Things and Daily Habits**

Everyday **favorites** make the friendliest opening questions. Drinks, snacks, films and weekend plans feel easy, yet partners often discover that one small preference changed months ago without anyone announcing the small update out loud clearly.

Daily **habits** reveal how someone actually lives. Morning style, stress fixes and free Sundays show rhythm better than grand statements. Noticing these patterns helps partners plan kinder surprises and avoid careless everyday friction at home.

A partner's stress fix may be a quiet walk, not advice. That tiny discovery can change evenings. Knowing a **habit** is useful only when it shapes how you respond on especially hard days together together.

Preferences also carry **stories**. A favorite film may recall a first date, and a comfort drink may echo childhood mornings. Ask why after guessing, because reasons turn trivia into **connection** for both partners involved here.

Try answering as your present self, not your old self. People outgrow songs, foods and routines. Honest **favorites** keep the game current, and updated **habits** give your partner fair material for guessing really well tonight.

## **Memories You Share Together**

Shared **memories** test a different kind of knowing. First meetings, trips, gifts and jokes live in both minds, yet each person stores the scene differently. Comparing versions often creates the best laughter of all sometimes.

A missed memory rarely means carelessness. Attention lands on different details: one remembers the place, the other remembers the feeling. **Stories** grow richer when both versions sit side by side without any argument afterward together.

Couples who retell favorite **moments** keep them alive. Small retellings at dinner or in the car refresh details gently. Then quiz answers feel easier, because shared history gets rehearsed through ordinary affectionate conversation together often.

Partners still mix up where they ate on early dates together. One remembers the menu, the other remembers the rain. Our mismatched **memories** became a running joke, and the joke itself feels like closeness now.

Use misses as doors, not scores. Ask what your partner noticed, what felt important, and what still glows. Those **stories** teach you how your partner experiences the same life you both thought you shared together.

## **Feelings, Dreams and Values**

Some prompts touch **feelings** beneath the fun. Dream trips, gift favorites and stress fixes hint at hopes, comfort and care. A guess can miss while the underlying wish still deserves a real hearing tonight together.

**Dreams** change as life changes. A beach plan may become a mountain plan after a busy year. Partners who ask again stay current, while partners who assume keep guessing from an outdated map daily together.

Researchers at the Gottman Institute describe detailed knowledge of a partner's world as building [love maps](https://www.gottman.com/blog/the-sound-relationship-house-build-love-maps/). That idea fits this game: **curiosity** keeps the map updated as **values** and everyday worries shift over time together.

Long research also links warm relationships with health and happiness, as Harvard's study summary explains in [relationships make us happy](https://news.harvard.edu/gazette/story/2023/02/work-out-daily-ok-but-how-socially-fit-are-you/). Small questions help couples practice **attention** before emotional distance quietly grows between partners over months.

Being asked matters, not assumed. When a partner checks a **dream** instead of guessing from habit, people truly feel seen. That simple **curiosity** often matters more than landing the correct answer first try every time.

## **How to Read Your Score**

Read your **matches** as a starting point, never a grade. Three matches can spark better talk than eight, because misses reveal topics nobody mentioned lately. The useful part begins after the number appears on screen.

Low scores usually mean details stayed unspoken. Nobody failed a **test** of love. Pick one missed prompt, ask for the story behind it, and let the answer update what you thought you knew well together.

Middle scores show solid basics with surprises left. That mix is normal for busy couples. If you want a broader fit check later, our [couple compatibility test](/couple-compatibility-test) explores values, money and everyday conflict styles together.

High scores show strong **recall**, and that deserves celebration. Still, swap roles before declaring victory. Guessing well in both directions feels fairer, and the second round often produces the funniest misses of all today together.

This quiz is entertainment, not professional advice or a relationship verdict. Enjoy the **matches**, laugh at the misses, and let each **score** start one honest conversation you might otherwise postpone for many months together together.