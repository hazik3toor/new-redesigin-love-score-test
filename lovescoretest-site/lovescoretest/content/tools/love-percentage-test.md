---
title: "Love Percentage Test: Check Your Love %"
slug: love-percentage-test
category: love-calculators
description: "Use this free love percentage test to estimate your relationship strength from 12 questions about communication, trust, affection, teamwork and shared values."
tool: >-
  <style>.lp-card label{display:inline-flex;align-items:center;gap:6px;margin:4px 14px 16px 0;font-weight:600;cursor:pointer}.lp-card input[type=radio]{width:auto;margin:0}.lp-card #lp-out{font-weight:700}</style><div class="card lp-card"><h2>Love Percentage Test</h2><p>Rate each statement for your relationship as it is today.</p><form id="lp-form"></form><button class="btn" id="lp-btn" type="button">Calculate my love percentage</button><p id="lp-out" aria-live="polite"></p></div>
  <script>
  (function(){var Q=["We communicate clearly and listen to each other.","We trust each other without constant checking.","We show affection in ways the other person values.","We handle money and practical decisions fairly.","We make time for each other even in busy weeks.","We can disagree without insults or silent treatment.","We share similar values about family, honesty and future plans.","We support each other during stress or bad days.","We enjoy ordinary time together, not only special dates.","We respect privacy, boundaries and friendships.","We apologise and change behaviour after mistakes.","We feel like a team when problems appear."];
  var f=document.getElementById('lp-form');Q.forEach(function(q,i){var d=document.createElement('div');d.innerHTML='<p><strong>'+(i+1)+'.</strong> '+q+'</p><label><input type="radio" name="q'+i+'" value="0"> Never</label> <label><input type="radio" name="q'+i+'" value="1"> Rarely</label> <label><input type="radio" name="q'+i+'" value="2"> Sometimes</label> <label><input type="radio" name="q'+i+'" value="3"> Usually</label> <label><input type="radio" name="q'+i+'" value="4"> Always</label>';f.appendChild(d);});
  document.getElementById('lp-btn').onclick=function(){var s=0,n=0;Q.forEach(function(q,i){var r=f.querySelector('input[name=q'+i+']:checked');if(r){s+=+r.value;n++;}});var o=document.getElementById('lp-out');if(n<Q.length){o.textContent='Please answer all 12 questions ('+n+' answered so far).';return;}var p=Math.round(s/48*100);var m=p>=85?'Excellent relationship health in your answers. Protect the habits behind this score: appreciation, honesty and repair.':p>=65?'A strong relationship with a few areas to strengthen. Your lowest answers are the best place to start.':p>=45?'A mixed picture. Affection may be there, but communication, trust or teamwork needs deliberate work.':'Your answers point to serious strain. Focus first on safety, respect and honest conversation; consider outside support if patterns do not change.';o.textContent='Your love percentage: '+p+'% - '+m;};})();
  </script>
faqs:
  - question: "How is the love percentage calculated?"
    answer: "Each of the 12 statements scores 0 to 4. Your total is converted to a percentage of the maximum score, so the result reflects your own answers about communication, trust, affection and teamwork."
  - question: "Is a love percentage scientifically accurate?"
    answer: "No percentage can measure love exactly. Treat this as a structured reflection that shows which relationship habits are strong and which need attention."
  - question: "How can we improve our percentage?"
    answer: "Start with your lowest-scoring area, agree one small change each, and review it after a few weeks. Small repeated actions change relationships more than one big gesture."
---

## What does a love percentage actually show?

People search for a love percentage because a number feels clear. Real relationships are not that tidy, so this test uses your number as a summary of 12 habits: communication, trust, affection, fairness, time, conflict, values, support, enjoyment, boundaries, repair and teamwork. The percentage is useful when you look at which habits pulled it up or down.

## How to get an honest result

Answer for a normal recent month, not your best holiday or your worst argument. If you and your partner would answer differently, that gap itself is information: try taking it separately and compare the three biggest differences without trying to win.

## Reading your percentage

- **85-100%:** Strong habits across the board. Keep doing the small things that created this score.
- **65-84%:** Healthy with clear growth areas. Usually one or two habits need attention, not everything.
- **45-64%:** Mixed. Affection alone is carrying too much; communication or trust needs work.
- **Below 45%:** Serious strain in your answers. Prioritise safety and respect, then honest conversation or counselling if needed.

## Improve the score that matters

Do not chase 100%. Pick one low area, such as listening without interrupting or making weekly time together, and practise it for a month. Then retake the test. For related checks, try the [love test](/love-test), the [couple compatibility test](/couple-compatibility-test), or the fun [love calculator by name](/love-calculator-by-name). The homepage [love calculator](/) gives a broader compatibility reflection.
