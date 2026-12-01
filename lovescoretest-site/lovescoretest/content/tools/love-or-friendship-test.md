---
title: "Love or Friendship Test: Is It More Than Friends?"
slug: love-or-friendship-test
category: couples-quiz
calculator: none
tool: >-
  <div id="lof-app">
  <style>
  #lof-app{--lof-ink:#241332;--lof-muted:#6b5b7a;--lof-line:#f0dfe9;--lof-brand:#be185d;--lof-brand2:#7c3aed;--lof-soft:#fdf2f8;--lof-card:#fff;font-family:inherit;color:var(--lof-ink);line-height:1.5;box-sizing:border-box;max-width:680px;margin:0 auto}
  #lof-app *{box-sizing:border-box}
  #lof-app .lof-card{background:var(--lof-card);border:1px solid var(--lof-line);border-radius:24px;padding:0 20px 24px;box-shadow:0 14px 34px -16px rgba(190,24,93,.35);overflow:hidden}
  #lof-app .lof-head{margin:0 -20px 18px;padding:26px 20px 20px;background:linear-gradient(120deg,#fdf2f8,#f5f3ff);border-bottom:1px solid var(--lof-line);text-align:center}
  #lof-app .lof-icon{width:58px;height:58px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--lof-brand),var(--lof-brand2));box-shadow:0 10px 22px -8px rgba(190,24,93,.55)}
  #lof-app .lof-icon svg{width:28px;height:28px}
  #lof-app h2.lof-h{margin:0;text-align:center;font-size:clamp(22px,5vw,28px);font-weight:900;letter-spacing:-.3px}
  #lof-app .lof-sub{margin:6px auto 0;max-width:460px;text-align:center;color:var(--lof-muted);font-size:15px}
  #lof-app .lof-chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 0}
  #lof-app .lof-chip{font-size:12.5px;font-weight:800;color:var(--lof-brand);background:#fff;border:1px solid var(--lof-line);border-radius:99px;padding:5px 12px}
  #lof-app .lof-progwrap{display:flex;align-items:center;gap:10px;margin:0 0 16px}
  #lof-app .lof-prog{flex:1;height:9px;border-radius:99px;background:var(--lof-soft);overflow:hidden}
  #lof-app .lof-pct{font-size:13px;font-weight:900;color:var(--lof-brand);min-width:38px;text-align:right}
  #lof-app .lof-prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--lof-brand),var(--lof-brand2));transition:width .3s}
  #lof-app .lof-who{text-align:center;font-weight:800;color:var(--lof-brand);font-size:14px;letter-spacing:.4px;text-transform:uppercase;margin:0 0 8px}
  #lof-app .lof-q{font-size:18px;font-weight:800;text-align:center;margin:0 0 16px}
  #lof-app .lof-opts{display:grid;gap:10px}
  #lof-app .lof-opt{width:100%;text-align:left;border:1.5px solid var(--lof-line);background:#fff;border-radius:14px;padding:13px 15px;font:inherit;font-size:15.5px;font-weight:600;cursor:pointer}
  #lof-app .lof-opt:hover{border-color:var(--lof-brand2);background:var(--lof-soft)}
  #lof-app .lof-btn{display:flex;align-items:center;justify-content:center;width:100%;margin-top:14px;height:52px;border:0;border-radius:14px;background:linear-gradient(100deg,var(--lof-brand),var(--lof-brand2));color:#fff;font:inherit;font-size:16.5px;font-weight:800;cursor:pointer}
  #lof-app .lof-btn2{background:#fff;color:var(--lof-brand);border:1.5px solid var(--lof-line)}
  #lof-app .lof-score{font-size:34px;font-weight:900;text-align:center;margin:6px 0 0;background:linear-gradient(100deg,var(--lof-brand),var(--lof-brand2));-webkit-background-clip:text;background-clip:text;color:transparent}
  #lof-app .lof-band{text-align:center;font-weight:800;font-size:17px;margin:2px 0 14px}
  #lof-app .lof-bar{margin:0 0 10px}
  #lof-app .lof-bar span{display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;color:var(--lof-muted);margin:0 0 4px}
  #lof-app .lof-track{height:9px;border-radius:99px;background:var(--lof-soft);overflow:hidden}
  #lof-app .lof-fill{height:100%;width:0;background:linear-gradient(90deg,var(--lof-brand),var(--lof-brand2));transition:width .8s ease}
  #lof-app .lof-talk{background:var(--lof-soft);border-radius:14px;padding:12px 14px;font-size:14.5px;margin:14px 0 0}
  #lof-app .lof-note{text-align:center;color:var(--lof-muted);font-size:13px;margin:14px 0 0}
  </style>
  <div class="lof-card">
  <div class="lof-head">
  <div class="lof-icon"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 21s-7.5-4.6-10-9C.4 8.9 2.2 5 5.6 5c2 0 3.4 1.1 4.4 2.4h4C15 6.1 16.4 5 18.4 5 21.8 5 23.6 8.9 22 12c-2.5 4.4-10 9-10 9z" transform="scale(.92) translate(1,0)"/></svg></div>
  <h2 class="lof-h">Love or Friendship Test</h2>
  <p class="lof-sub">Think of one person and answer honestly about attention, attraction, jealousy and future thoughts.</p>
  <div class="lof-chips"><span class="lof-chip">12 questions</span><span class="lof-chip">One person</span><span class="lof-chip">About 2 minutes</span></div>
  </div>
  <div class="lof-progwrap"><div class="lof-prog"><i id="lof-prog"></i></div><span class="lof-pct" id="lof-pct">0%</span></div>
  <div id="lof-body"></div>
  <p class="lof-note">For fun and reflection only. This test cannot know what the other person feels.</p>
  </div>
  <script>
  (function(){
  var lofQ=[
  {a:"Attention",q:"I think about them often."},
  {a:"Attention",q:"Their message changes my mood."},
  {a:"Attention",q:"I look for time with them."},
  {a:"Attraction",q:"I want to be physically close."},
  {a:"Attraction",q:"I imagine kissing them."},
  {a:"Attraction",q:"Their touch feels special."},
  {a:"Jealousy",q:"Their dates bother me."},
  {a:"Jealousy",q:"I hide some feelings."},
  {a:"Jealousy",q:"I compare myself with others."},
  {a:"Future",q:"I picture us together."},
  {a:"Future",q:"I want more than friendship."},
  {a:"Future",q:"Losing them scares me."}
  ];
  var lofOpts=[["Not really",0],["Sometimes",1],["Often",2],["Strongly",3]];
  var lofBody=document.getElementById("lof-body"),lofProg=document.getElementById("lof-prog"),lofPct=document.getElementById("lof-pct");
  function lofSetProg(p){lofProg.style.width=p+"%";lofPct.textContent=Math.round(p)+"%";}
  var lofIdx=0,lofAns=[];
  function lofRender(){
    lofSetProg(lofIdx/12*100);
    var item=lofQ[lofIdx];
    var html='<p class="lof-who">Question '+(lofIdx+1)+' of 12</p><p class="lof-q">'+item.q+'</p><div class="lof-opts">';
    for(var i=0;i<lofOpts.length;i++){html+='<button type="button" class="lof-opt" data-v="'+lofOpts[i][1]+'">'+lofOpts[i][0]+'</button>';}
    html+='</div>';
    lofBody.innerHTML=html;
    var btns=lofBody.querySelectorAll(".lof-opt");
    for(var j=0;j<btns.length;j++){btns[j].addEventListener("click",function(){lofAns.push(parseInt(this.getAttribute("data-v"),10));lofIdx++;if(lofIdx<12){lofRender();}else{lofResult();}});}
  }
  function lofResult(){
    lofSetProg(100);
    var total=0,areas={},order=[];
    for(var i=0;i<12;i++){total+=lofAns[i];var a=lofQ[i].a;if(!areas[a]){areas[a]=0;order.push(a);}areas[a]+=lofAns[i];}
    var pct=Math.round(total/36*100);
    var band=pct<25?"Mostly friendship":pct<50?"Mixed feelings":pct<75?"Leaning romantic":"Strong romantic feelings";
    var talk=pct<25?"Your answers look calm and friendly. Enjoy the bond without forcing a label.":pct<50?"Some answers lean romantic, but friendship still explains much of the pattern. Watch consistency over time.":pct<75?"Several answers point beyond friendship. A gentle, honest conversation may help more than guessing.":"Your answers show strong romantic pull. Only a direct conversation can show whether it is mutual.";
    var html='<div class="lof-score">'+pct+'%</div><p class="lof-band">'+band+'</p>';
    for(var m=0;m<order.length;m++){var ap=Math.round(areas[order[m]]/9*100);html+='<div class="lof-bar"><span><span>'+order[m]+'</span><span>'+ap+'%</span></span><div class="lof-track"><div class="lof-fill" data-w="'+ap+'"></div></div></div>';}
    html+='<div class="lof-talk"><strong>Your snapshot:</strong> '+talk+'</div>';
    html+='<button type="button" class="lof-btn" id="lof-share">Share my result</button><button type="button" class="lof-btn lof-btn2" id="lof-again">Take the test again</button>';
    lofBody.innerHTML=html;
    var fills=lofBody.querySelectorAll(".lof-fill");
    setTimeout(function(){for(var f=0;f<fills.length;f++){fills[f].style.width=fills[f].getAttribute("data-w")+"%";}},60);
    document.getElementById("lof-again").addEventListener("click",function(){lofIdx=0;lofAns=[];lofRender();});
    document.getElementById("lof-share").addEventListener("click",function(){
      var txt="My love or friendship result: "+pct+"% ("+band+")";
      if(navigator.share){navigator.share({title:"Love or Friendship Test",text:txt,url:location.href});}
      else if(navigator.clipboard){navigator.clipboard.writeText(txt+" "+location.href);this.textContent="Copied!";}
    });
  }
  lofRender();
  })();
  </script>
  </div>
tool_position: top
faqs:
  - question: "Can a test tell if it is love or friendship?"
    answer: >
      No test can know your feelings for certain, and it cannot know what the other person feels. This love or friendship test only sorts the signs you report, such as attention, attraction, jealousy and future thoughts, into a simple result.
  - question: "What is the difference between love and friendship?"
    answer: >
      Friendship usually feels warm, steady and comfortable without romantic pull. Love often adds attraction, exclusivity, jealousy, and a wish for a shared future. The two can overlap, which is why patterns matter more than one moment.
  - question: "Can I take this test about my best friend?"
    answer: >
      Yes. Think of one friend and answer for how you feel now, not how you wish things were. If the result leans romantic, treat it as a prompt to reflect before risking an important friendship.
  - question: "Does jealousy always mean love?"
    answer: >
      No. Jealousy can come from fear of losing attention, habit, or insecurity. It becomes more meaningful when it appears with attraction, future thoughts, and a clear wish for more than friendship.
  - question: "What should I do if my result leans romantic?"
    answer: >
      Slow down and check whether the feelings stay consistent over time. If they do, a calm and honest conversation is kinder than silent guessing. Be ready to respect the answer, even if it is not the one you hoped for.
description: "Take this free love or friendship test to check attention, attraction, jealousy and future thoughts, and see if your feelings lean romantic. For fun only."
menu_title: "Love or Friendship Test"
date: 2026-11-30
draft: false
focus_keyword: love or friendship test
---
This free **love or friendship test** helps you sort warm **friendship** from romantic **feelings** by looking at **attention**, **attraction**, **jealousy**, and **future** thoughts. Think of one person, answer honestly, and read the result as a gentle mirror. If you are already in a relationship and doubt your own heart, our [do I still love him quiz](/do-i-still-love-him-quiz) fits better. This page is for fun and reflection, not professional advice.

![love or friendship test](/images/love-or-friendship-test.webp "love or friendship test")

## **What This Test Measures**

This **love or friendship test** looks at what your **feelings** do in daily life, not what you wish they meant. **Attention**, **attraction**, **jealousy**, and **future** thoughts each add one small clue, with patience and honesty.

Friendship and love share trust, laughter, comfort, and easy company, so shared joy alone cannot separate them. The useful clues are the extra reactions that friendship does not usually need or explain well, with care.

Answer for one person only, because mixed answers about different people blur every **signal**. Honest answers about recent weeks give a cleaner reading than memories of one perfect evening or one painful argument, over time.

The result describes your side of the bond, never the other person's hidden heart. Only their words and consistent actions can show whether your **feelings** are returned, welcomed, or simply not shared, with calm honesty.

Treat the score as a prompt for reflection, not a verdict on the **relationship**. A calm reading helps you name the pattern before you decide whether silence, patience, or honesty fits best, over several weeks.

## **Signs It May Be More Than Friendship**

Romantic **feelings** often bring extra **attention**, because one message can lift your mood and one silence can spoil your evening. That emotional swing is stronger than normal friendly interest in most ordinary weeks, in practice.

**Attraction** is another clear clue, especially when hugs, closeness, or imagined kissing feel charged rather than simple. Friends can enjoy touch, but romantic pull usually wants more closeness, more often, with one person, without pressure.

**Jealousy** matters when their dates sting, even while you smile and offer advice. Wanting them happy is friendly, but hoping their romance fails quietly points toward a wish for exclusivity and choice, in ordinary moments.

**Future** thoughts can reveal the direction of your heart, especially when ordinary plans keep placing them beside you. Picturing holidays, homes, or old age together suggests more than present comfort and shared jokes, with patience.

Hiding your **feelings** is also telling, because friendship rarely needs careful editing around one person. When you rehearse messages, hide disappointment, or fear losing them, the bond may already feel romantic inside, without forcing labels.

## **Signs It Is Probably Friendship**

Calm **comfort** is a strong friendship sign, because you can enjoy their company without needing constant contact. Missing them lightly is normal, while craving their attention daily points toward a different emotional pull, with respect.

Easy **trust** also fits friendship, especially when you can hear about their dates without pain. Supporting their happiness, even with someone else, usually means your care is generous rather than romantic, while watching real behavior.

Physical **closeness** can stay friendly when hugs feel warm but not charged or lingering. If touch brings comfort without desire, the bond may be affectionate, safe, and still clearly platonic in nature, with gentle patience.

Time apart gives another clue, because friends can separate for weeks and return without anxiety. Romantic **feelings** often protest distance, while friendship usually survives busy seasons, new routines, and changed plans, across ordinary weeks together.

A clear friendship also lets you be yourself without performance or fear. When you stop polishing every word and still feel chosen, the **relationship** may already be giving you what friendship promises, with steady care.

## **Why Feelings Get Confusing**

Love and friendship overlap because both grow through **trust**, shared jokes, loyalty, and time together. That overlap makes the middle zone feel messy, especially when one person becomes your safest daily person, with calm honesty.

Loneliness can imitate romance for a while, because attention feels warmer when life is empty. A kind friend may look like a partner simply because they arrive during a tender, uncertain season, over several weeks.

Habit also blurs the line, since repeated comfort can feel like certainty after many months. The question is whether you want this person, or only the familiar feeling they reliably bring you, in ordinary moments.

**Jealousy** can mislead too, because losing status, time, or importance hurts even without love. Separate wounded pride from romantic desire by asking what exactly feels threatened when they choose someone else, without blame or pressure.

Time usually clarifies what intensity hides, because real **feelings** stay fairly consistent across moods and distance. Watch the pattern for weeks, not hours, before naming the bond or risking the friendship, with care and consistency.

## **How the Scoring Works**

Each answer adds points across four areas: **Attention**, **Attraction**, **Jealousy**, and **Future**. Stronger answers raise the score, while calm answers keep the result closer to friendship and ordinary affection, with patience, honesty, care, and time.

The final percentage combines all twelve answers, so one dramatic moment cannot decide everything alone. Area bars show where the pull lives, which matters more than chasing one perfect total score today, without forcing labels.

Low scores suggest friendship, middle scores suggest mixed **feelings**, and high scores suggest romantic leanings. These bands are simple guides, not measurements of your heart or proof about anyone else's intentions, through calm, honest conversation.

Answer choices stay in your browser, and nothing is stored or sent anywhere by this page. Retaking the test later can help, because **feelings** change with distance, honesty, new experiences, and time, with gentle patience.

Compare areas before comparing yourself with anyone else, because your pattern is the useful part. High **Attraction** with low **Future** may mean crush energy, while balanced high scores suggest deeper romantic interest, with steady care.

## **What To Do With Your Result**

If the result leans romantic, slow down before confessing during an emotional high. Check whether the **feelings** remain steady after ordinary days, busy weeks, and honest reflection about what you truly want, with calm honesty.

A gentle conversation works better than hints, tests, or waiting for perfect signs. Say what you feel, keep it brief, and leave room for their answer without pressure, guilt, or dramatic promises, over several weeks.

Respect a no as information, not rejection of your worth or friendship history. Some friendships survive honesty beautifully, while others need space before comfort can return in a new, clearer shape, with patience and honesty.

If the result stays friendly, protect the bond by enjoying it without forcing labels. For more light reflection, browse our [couple quizzes](/couples-quiz) or compare shown affection with the [who loves more test](/who-loves-more-test), in ordinary moments.

Whatever the score says, choose kindness over certainty and honesty over guessing games. Feelings deserve patience, friendships deserve care, and clear words usually help more than another week of silent wondering alone, without forcing labels.
