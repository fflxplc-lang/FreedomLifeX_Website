/* The Finowise BOSS FQ assessment: one 20-question bank per age group, with the
   bands, analysis, action steps, index notes and milestone messages, copied from
   the BOSS LMS (public/index.html: FQ_STAGE_BANK, FQ_STAGES, defaultFqAssessment).
   Answers are best first and score 8 / 4 / 1 / 0 by position (website, from 18 Nov 2026; was 8 / 4 / 2 / 1). Keep in step with the LMS.
   insurance: which questions decide the life / health insurance action step, the outcome
   (ok / review / none) for each answer position, and where the step goes in the list.
   The step never quotes an amount; wording is in insuranceAdvice. */
window.FQ_BANK = {
 "weights": [
  8,
  4,
  1,
  0
 ],
 "sectionNotes": {
  "Awareness Index": {
   "under": "Money leaks invisible to you — tracking needed urgently.",
   "over": "You see leaks — now plug them with automation."
  },
  "Clarity Index": {
   "under": "No freedom number — you’re working without GPS.",
   "over": "Purpose getting clear — need exact corpus math."
  },
  "Preparedness Index": {
   "under": "Protection gap — one emergency can wipe savings.",
   "over": "Protection started — need to complete shield."
  },
  "Readiness Index": {
   "under": "No system — random investing = random results.",
   "over": "System exists — needs yearly expert review."
  }
 },
 "stages": [
  {
   "key": "FQ_YOUNG",
   "label": "Less Than 35 Years",
   "tagline": "First Salary to First Crore",
   "color": "#164B5E",
   "analysis": {
    "under": "Your biggest pain is {lowest}. Impulse spending + no goals = broke by 25. But you have time — the best compounding window of your life. Your peers spend on Swiggy & OTT, you can build a system that buys freedom.",
    "over": "Your biggest pain is {lowest}. You are ahead of 80% of the people at your stage. Fix this one index and you will hit your first crore 5 years early. Your peers spend on Swiggy & OTT, you can build a system that buys freedom."
   },
   "bands": [
    {
     "minPct": 80,
     "maxPct": 100,
     "category": "Future Crorepati",
     "color": "#3C9A5F",
     "note": "Top 5% mindset. You think like an owner, not a spender."
    },
    {
     "minPct": 60,
     "maxPct": 79,
     "category": "Smart Starter",
     "color": "#E8B93F",
     "note": "You have sparks of wealth — need system to scale."
    },
    {
     "minPct": 40,
     "maxPct": 59,
     "category": "Conscious Spender",
     "color": "#E8763F",
     "note": "Aware but trapped in lifestyle — need automation."
    },
    {
     "minPct": 0,
     "maxPct": 39,
     "category": "Impulse Explorer",
     "color": "#D0342C",
     "note": "Money controls you — time to take charge."
    }
   ],
   "actions": [
    "Start 40% auto-invest: 50% Nifty 50, 30% Flexi, 20% Liquid for emergency",
    "Build a 6-month emergency fund before increasing lifestyle spending",
    "Write 1Cr/3Cr/10Cr timeline & review monthly with LifeX"
   ],
   "questions": [
    {
     "q": "How do you track your monthly spending (shopping, food, UPI payments)?",
     "section": "Awareness Index",
     "a": [
      "I use an app or a written budget / Excel sheet to track it.",
      "I mentally track it and mostly stay in control.",
      "I just check my bank balance before buying something.",
      "I don't track it; I just spend until the account is empty."
     ]
    },
    {
     "q": "When you hear the word \"investing,\" what comes to your mind first?",
     "section": "Awareness Index",
     "a": [
      "Building long-term wealth (Equity/Mutual Funds).",
      "Saving tax through smart investments (ELSS, NPS, postal investments, life insurance policies).",
      "Low risk and safety of investment (like bank FDs, bonds, govt schemes).",
      "High and quick returns on investments (like crypto / stock trading)."
     ]
    },
    {
     "q": "According to you, what are the important steps to become rich and wealthy?",
     "section": "Awareness Index",
     "a": [
      "Set goals, start investing early and use the power of compounding to create wealth.",
      "The hustle—landing a massive package or building a startup.",
      "Catching that one viral crypto or stock right before it goes to the moon.",
      "Hardcore saving—cutting out all Swiggy, cafes, and weekend plans."
     ]
    },
    {
     "q": "Your salary/income comes on the 1st. By the 20th–25th, what usually happens?",
     "section": "Awareness Index",
     "a": [
      "I pay myself first — savings & SIP out before spending.",
      "I track everything in an app, mostly under control.",
      "Random Swiggy, trips, shopping — money just goes.",
      "Broke by the 20th, waiting for the next salary/income."
     ]
    },
    {
     "q": "When you make a big money decision, who or what influences you the most?",
     "section": "Awareness Index",
     "a": [
      "My own reading, calculations, and data.",
      "A professional expert or certified financial planner.",
      "Suggestions from friends or family members.",
      "YouTube, Instagram, or social media trends."
     ]
    },
    {
     "q": "What is your biggest and most inspiring financial goal right now?",
     "section": "Clarity Index",
     "a": [
      "Building a solid wealth base so that I can become Financially Independent and Retire Early (F.I.R.E.).",
      "Saving for a major lifestyle purchase (house purchase, car, travel, wedding).",
      "Just paying off my current bills or education loan.",
      "I am just enjoying my early earning years; no goals yet."
     ]
    },
    {
     "q": "At what age do you ideally want to achieve complete financial freedom?",
     "section": "Clarity Index",
     "a": [
      "Before age 40 (I want to be financially independent early).",
      "Around 45 to 50 years.",
      "Traditional retirement age (60 years).",
      "I haven't thought about it; it feels too far away."
     ]
    },
    {
     "q": "Have you figured out your \"Required Corpus for Financial Freedom\"—the amount you need so working becomes optional?",
     "section": "Clarity Index",
     "a": [
      "Yes, I know the exact number needed to fund my ideal lifestyle.",
      "I have a rough target in mind (like hitting my first ₹1 Crore or ₹5 Crores).",
      "No specific number; I am just hustling to make as much as possible right now.",
      "No idea; that feels way too far away to even think about."
     ]
    },
    {
     "q": "Why do you actually want money? Freedom, family, fame — clarity?",
     "section": "Clarity Index",
     "a": [
      "Freedom — Time freedom by 45, family secured.",
      "Mix of freedom + experiences, somewhat clear.",
      "To show off, keep up — not deeply thought.",
      "Don’t know why — haven’t thought about it; just because everyone wants money."
     ]
    },
    {
     "q": "Do you know your exact net worth right now (total savings/assets minus total loans)?",
     "section": "Clarity Index",
     "a": [
      "Yes, I track it regularly on an app or spreadsheet.",
      "Mostly, but it would take me a few hours to calculate.",
      "It would take a lot of digging; my accounts are everywhere.",
      "No, I have no idea where I stand financially."
     ]
    },
    {
     "q": "Who pays if you suddenly get a ₹10 Lakhs hospital bill tomorrow?",
     "section": "Preparedness Index",
     "a": [
      "My own personal health insurance policy.",
      "My company's corporate health insurance policy.",
      "My parents / family will have to pay for it.",
      "I may have to use my credit cards or would have to take a personal loan."
     ]
    },
    {
     "q": "How much of your monthly income goes to Credit Cards, BNPL (Buy Now Pay Later), or EMIs?",
     "section": "Preparedness Index",
     "a": [
      "0% (I only buy what I can pay for in cash).",
      "Less than 15% of my monthly take-home pay.",
      "15% to 30% of my monthly take-home pay.",
      "More than 30% (my salary/income vanishes on EMI day)."
     ]
    },
    {
     "q": "What usually delays your financial decisions today?",
     "section": "Preparedness Index",
     "a": [
      "Nothing; I take quick action and follow my plan.",
      "Overthinking—trying to find the 'perfect' fund or timing.",
      "Busyness—work and family push it to next month's to-do list.",
      "Confusion—financial jargon is too overwhelming."
     ]
    },
    {
     "q": "What % of income do you invest vs spend on your lifestyle to maintain your current standard of living?",
     "section": "Preparedness Index",
     "a": [
      "30% or more invested, 70% for lifestyle — disciplined.",
      "10-30% invest, rest for lifestyle.",
      "5-10% invest, mostly lifestyle & gadgets.",
      "0% — full lifestyle, YOLO."
     ]
    },
    {
     "q": "Do you have enough income protection in case of sudden death or disability?",
     "section": "Preparedness Index",
     "a": [
      "Yes, I have enough term life insurance and accidental cover (minimum 10 to 15 times my annual income).",
      "I have some term life insurance but no accidental insurance.",
      "I have some accidental insurance but not enough term life insurance.",
      "No insurance — I consider insurance a waste of money."
     ]
    },
    {
     "q": "Monthly income just hit your bank account. What is your immediate next move?",
     "section": "Readiness Index",
     "a": [
      "Over 20% goes straight into my investments automatically before I can touch it.",
      "I clear all my bills and lifestyle expenses first, then invest whatever is left.",
      "I spend on my lifestyle first and just save whatever is left at the end of the month.",
      "I spend it all; I rarely have anything left to save right now."
     ]
    },
    {
     "q": "When that first big salary/income hike or bonus hits your account, what’s your plan?",
     "section": "Readiness Index",
     "a": [
      "I increase my investments in the same ratio as my salary/income hike before I think about spending it.",
      "I bump up my savings a bit and increase my loan EMI / repay some loans.",
      "I repay some loans / increase my EMI and use the extra cash for travel, tech or lifestyle upgrades.",
      "Immediate lifestyle upgrade—hello, new iPhone on No-Cost EMI or a more expensive flat!"
     ]
    },
    {
     "q": "What is the biggest thing stopping you from investing more right now?",
     "section": "Readiness Index",
     "a": [
      "Nothing; my investments run automatically as per my financial / goal plan.",
      "Fear of losing money in the stock market.",
      "Waiting until I earn a bigger salary/income.",
      "Too much confusing advice on Instagram/YouTube, so I do nothing."
     ]
    },
    {
     "q": "Do you have an automated SIP system or manual random investing?",
     "section": "Readiness Index",
     "a": [
      "100% automated — Investments as per financial or goal plan, no emotion.",
      "Mostly automated, 1-2 manual.",
      "Manual — when I remember, when market looks good.",
      "No system — crypto tips & random stocks."
     ]
    },
    {
     "q": "If you continue like this, will you be rich and financially free by 45? Honest answer.",
     "section": "Readiness Index",
     "a": [
      "Yes — my trajectory is clear and compounding.",
      "Maybe — if I stay disciplined.",
      "Doubtful — same habits = same results.",
      "No — I know I'm off track."
     ]
    }
   ],
   "insurance": {
    "at": 2,
    "checks": [
     {
      "type": "life",
      "q": 14,
      "status": [
       "ok",
       "review",
       "review",
       "none"
      ]
     },
     {
      "type": "health",
      "q": 10,
      "status": [
       "ok",
       "review",
       "none",
       "none"
      ]
     }
    ]
   }
  },
  {
   "key": "FQ_YOUNGMARRIED",
   "label": "35 to 50 Years",
   "tagline": "EMI, Dreams & Family",
   "color": "#E85D26",
   "analysis": {
    "under": "EMI + family pressure is real. Your {lowest} at {Percent}% is leaking wealth. If you don't separate buckets now, you'll be EMI-trapped till 55. Spouse alignment is your superpower.",
    "over": "EMI + family pressure is real. Your {lowest} at {Percent}% is leaking wealth. You are balancing well — just need to accelerate wealth bucket to 30%. Spouse alignment is your superpower."
   },
   "bands": [
    {
     "minPct": 80,
     "maxPct": 100,
     "category": "Freedom Architect",
     "color": "#3C9A5F",
     "note": "You're building family freedom, not just EMI."
    },
    {
     "minPct": 60,
     "maxPct": 79,
     "category": "Balanced Builder",
     "color": "#E8B93F",
     "note": "Good balance — need to accelerate wealth."
    },
    {
     "minPct": 40,
     "maxPct": 59,
     "category": "EMI Juggler",
     "color": "#E8763F",
     "note": "Juggling EMI & dreams — plan leaking."
    },
    {
     "minPct": 0,
     "maxPct": 39,
     "category": "Stressed Provider",
     "color": "#D0342C",
     "note": "Provider pressure high — need blueprint urgently."
    }
   ],
   "actions": [
    "Create 3 buckets: Emergency 6M, Child edu 15k/m, Freedom 25% income",
    "Do spouse money date — align on 7Cr freedom by 50"
   ],
   "questions": [
    {
     "q": "When you make a big money decision, who or what influences you the most?",
     "section": "Awareness Index",
     "a": [
      "My own reading, calculations, and data.",
      "A professional expert or certified financial planner.",
      "Suggestions from friends or family members.",
      "YouTube, Instagram, or social media trends."
     ]
    },
    {
     "q": "Do you know your exact net worth right now (total savings/assets minus total loans)?",
     "section": "Awareness Index",
     "a": [
      "Yes, I track it regularly on an app or spreadsheet.",
      "Mostly, but it would take me a few hours to calculate.",
      "It would take a lot of digging; my accounts are everywhere.",
      "No, I have no idea where I stand financially."
     ]
    },
    {
     "q": "Which best describes how you manage your monthly salary/income?",
     "section": "Awareness Index",
     "a": [
      "I invest/save a fixed amount first, manage expenses with what's left.",
      "I keep expenses low so I can save whatever is left at month end.",
      "I usually spend most of my income and find it hard to save.",
      "I often spend more than I earn and rely on borrowing/credit cards."
     ]
    },
    {
     "q": "When your income increases (raise or business bump), how do you usually adjust your habits?",
     "section": "Awareness Index",
     "a": [
      "I deliberately increase investments proportionately before upgrading expenses.",
      "I save a portion, but lifestyle expenses also go up quite a bit.",
      "My expenses naturally rise to match, so my savings stay roughly the same.",
      "I upgrade lifestyle immediately, often taking on new EMIs for gadgets/cars."
     ]
    },
    {
     "q": "When you hear about a “hot new investment trend”, how do you handle it?",
     "section": "Awareness Index",
     "a": [
      "I ignore the hype and stick to my long-term financial plan.",
      "I research it thoroughly to see if it fits my strategic goals.",
      "I put a little money in, out of fear of missing out (FOMO).",
      "I jump in heavily so I don’t miss quick potential profits."
     ]
    },
    {
     "q": "How do you and your family handle major money decisions?",
     "section": "Clarity Index",
     "a": [
      "My spouse and I plan our goals and budget together seamlessly.",
      "We discuss it, but often have very different money priorities.",
      "I handle everything myself; my family isn't involved.",
      "Our parents or extended family mostly guide decisions."
     ]
    },
    {
     "q": "Do you know the exact amount (corpus) needed for your financial freedom/retirement?",
     "section": "Clarity Index",
     "a": [
      "Yes, calculated precisely factoring in future inflation.",
      "I have a rough target in mind (e.g., ₹2 Crores, ₹5 Crores).",
      "No, I am just saving as much as I can right now.",
      "I have no idea at all."
     ]
    },
    {
     "q": "When do you plan to achieve complete financial freedom (working by choice, not necessity)?",
     "section": "Clarity Index",
     "a": [
      "Within the next 10 years.",
      "Between 10 and 20 years from now.",
      "At standard retirement age (around 60 years).",
      "I haven't thought about a timeline yet."
     ]
    },
    {
     "q": "Do you know your Financially Independent & Retire Early (F.I.R.E.) magic number?",
     "section": "Clarity Index",
     "a": [
      "Yes — I know the exact SIP amount and years required to reach it.",
      "I have a rough idea (e.g., maybe 8–10 years).",
      "I have heard of F.I.R.E., but never calculated my specific number.",
      "I have never heard of or calculated a F.I.R.E. number."
     ]
    },
    {
     "q": "When you save or invest money, how do you organize it?",
     "section": "Clarity Index",
     "a": [
      "I map specific investments to specific life goals (education, retirement, home).",
      "Transferred to separate investments, but pooled generally for the future.",
      "Everything is mixed together in one or two bank accounts.",
      "No organized system; rarely have savings left to manage."
     ]
    },
    {
     "q": "If a sudden hospital bill of ₹10 Lakhs hits tomorrow, how will you pay?",
     "section": "Preparedness Index",
     "a": [
      "My personal dedicated family health policy covers it fully.",
      "My company's corporate health policy covers it (with some out-of-pocket).",
      "I'll have to break my FDs or sell my long-term mutual funds.",
      "I'll have to take a personal loan or borrow from family."
     ]
    },
    {
     "q": "Is your life insurance cover based on a scientific calculation or guesswork?",
     "section": "Preparedness Index",
     "a": [
      "Calculated via Human Life Value (HLV) & income replacement.",
      "Set once years ago, never recalculated with income growth.",
      "Based purely on what an agent or bank suggested.",
      "I don't currently have adequate pure protection cover."
     ]
    },
    {
     "q": "What percentage of your monthly income goes toward EMIs (home, car, personal loans)?",
     "section": "Preparedness Index",
     "a": [
      "0% (I am completely debt-free).",
      "Less than 30%.",
      "Between 30% and 50%.",
      "More than 50% (EMIs are putting a heavy strain on my budget)."
     ]
    },
    {
     "q": "When an unplanned expense hits, what actually happens?",
     "section": "Preparedness Index",
     "a": [
      "I draw from an emergency fund without disturbing anything else.",
      "I cut discretionary spending that month to absorb it.",
      "I reach for a credit card or short-term borrowing.",
      "I'm caught off guard and scramble to figure it out."
     ]
    },
    {
     "q": "How much of your monthly income do you actually save or invest?",
     "section": "Preparedness Index",
     "a": [
      "More than 30%.",
      "15% to 30%.",
      "5% to 15%.",
      "Less than 5% (or nothing at all)."
     ]
    },
    {
     "q": "What usually delays your financial decisions today?",
     "section": "Readiness Index",
     "a": [
      "Nothing; I take quick action and follow my plan.",
      "Overthinking—trying to find the 'perfect' fund or timing.",
      "Busyness—work and family push it to next month's to-do list.",
      "Confusion—financial jargon is too overwhelming."
     ]
    },
    {
     "q": "Suppose you suddenly received a large, unexpected sum (e.g., ₹1 Crore). What would be your immediate reflex?",
     "section": "Readiness Index",
     "a": [
      "Invest it strategically according to a goal-based financial blueprint.",
      "Immediately clear off outstanding loans and invest the remaining amount.",
      "Invest in traditional safe products with fixed returns (FDs/Gold).",
      "Invest in high-return products chasing quick aggressive growth."
     ]
    },
    {
     "q": "When investing money you won't need for 10 years, what is your primary focus?",
     "section": "Readiness Index",
     "a": [
      "Customised wealth-building strategies targeting inflation-beating equity returns.",
      "A structured portfolio with a careful balance of safety and growth.",
      "Guaranteed, fixed returns, even if they barely beat inflation.",
      "Complete safety of my original capital; I avoid market volatility."
     ]
    },
    {
     "q": "Do you have a written blueprint linking goals to investments?",
     "section": "Readiness Index",
     "a": [
      "Yes, and I follow it with discipline.",
      "Partly in place; some investments are mapped.",
      "Thinking about it, but nothing written on paper.",
      "No blueprint; investing is unorganized."
     ]
    },
    {
     "q": "How often do you review and adjust your financial plan?",
     "section": "Readiness Index",
     "a": [
      "Every 6 to 12 months with disciplined rebalancing.",
      "Occasionally, whenever a major life event occurs.",
      "Rarely; set it and forget it.",
      "Never reviewed since inception."
     ]
    }
   ],
   "insurance": {
    "at": 0,
    "checks": [
     {
      "type": "life",
      "q": 11,
      "status": [
       "ok",
       "review",
       "review",
       "none"
      ]
     },
     {
      "type": "health",
      "q": 10,
      "status": [
       "ok",
       "review",
       "none",
       "none"
      ]
     }
    ]
   }
  },
  {
   "key": "FQ_MARRIEDCHILD",
   "label": "50 to 60 Years",
   "tagline": "Peak Income, Peak Responsibility",
   "color": "#0A1931",
   "analysis": {
    "under": "Peak income but peak anxiety. {Lowest} at {Percent}% means one emergency or market crash can push retirement by 7 years. You need 3-bucket separation & Will today.",
    "over": "Peak income but peak anxiety. {Lowest} at {Percent}% means one emergency or market crash can push retirement by 7 years. You need 3-bucket separation & Will today."
   },
   "bands": [
    {
     "minPct": 80,
     "maxPct": 100,
     "category": "Legacy Leader",
     "color": "#3C9A5F",
     "note": "Peak income = peak wisdom. Legacy secured."
    },
    {
     "minPct": 60,
     "maxPct": 79,
     "category": "Responsible Guardian",
     "color": "#E8B93F",
     "note": "Responsible but retirement needs push."
    },
    {
     "minPct": 40,
     "maxPct": 59,
     "category": "Pressured Peak",
     "color": "#E8763F",
     "note": "Peak income but peak pressure — wealth not compounding."
    },
    {
     "minPct": 0,
     "maxPct": 39,
     "category": "Overwhelmed Provider",
     "color": "#D0342C",
     "note": "Income high, wealth low — urgent reset needed."
    }
   ],
   "actions": [
    "Separate buckets TODAY: Retirement 60%, Child edu 25%, Health 15% — don't mix",
    "Review asset allocation — move to 50:40:10 & create Will + estate note",
    "Build second income — rent / consulting to beat inflation"
   ],
   "questions": [
    {
     "q": "Do you know the exact total value of your accumulated wealth and net worth today?",
     "section": "Awareness Index",
     "a": [
      "Yes, I track my total net worth regularly.",
      "Roughly, I calculate it maybe once a year.",
      "Not really, my money is scattered across many old accounts and policies.",
      "No, I only track my monthly bank balance."
     ]
    },
    {
     "q": "If your salary/income stopped today, do you know exactly how much monthly income your current investments could generate?",
     "section": "Awareness Index",
     "a": [
      "Yes, I know the exact monthly amount my corpus would safely pay out.",
      "I have a rough guess, but haven't calculated the exact math.",
      "No, I just assume my salary/income, PF and FDs will somehow be enough.",
      "No idea; I’ve never thought of my savings as a monthly income source."
     ]
    },
    {
     "q": "Do you know exactly where your money goes every month?",
     "section": "Awareness Index",
     "a": [
      "Yes, I track my budget closely.",
      "I have a rough mental idea of my expenses.",
      "I only keep track of my major bills.",
      "No, I just spend until the money is gone."
     ]
    },
    {
     "q": "In the last 12 months, how often has money been a source of tension — with yourself or your family?",
     "section": "Awareness Index",
     "a": [
      "Rarely or never.",
      "Occasionally, around specific large capital decisions.",
      "Fairly often — it's a recurring undercurrent.",
      "Constantly — it affects day-to-day peace of mind."
     ]
    },
    {
     "q": "Your investment portfolio falls 20% in a month. How do you handle it?",
     "section": "Awareness Index",
     "a": [
      "See it as a buying opportunity and rebalance/invest more.",
      "Stay invested and change nothing; maintain long-term horizon.",
      "Feel anxious, but hold on and wait it out.",
      "Sell some or all of it to stop further paper loss."
     ]
    },
    {
     "q": "Which would you genuinely prefer?",
     "section": "Awareness Index",
     "a": [
      "A fixed 6–8% annualised return.",
      "12–14% annualised return, with downside volatility of 5–10%.",
      "15–18% annualised return, with downside volatility of 20–30%.",
      "None of the above."
     ]
    },
    {
     "q": "How would you rate your ability (not just willingness) to absorb a large investment loss without it affecting your lifestyle or goals?",
     "section": "Awareness Index",
     "a": [
      "Can fully absorb without impact.",
      "Manageable with minor adjustments.",
      "Significant stress on goals.",
      "Cannot absorb at all; causes crisis."
     ]
    },
    {
     "q": "Have you ever bought an insurance or investment product mainly because of pressure from an agent or relative, without fully understanding it?",
     "section": "Awareness Index",
     "a": [
      "No, never; I only buy what fits my written plan.",
      "Once or twice in the past, but learned my lesson.",
      "Yes, several traditional policies were bought this way.",
      "Yes, most of my investments are agent-driven."
     ]
    },
    {
     "q": "You are getting closer to retirement. Do you know your exact required corpus?",
     "section": "Clarity Index",
     "a": [
      "Yes, calculated precisely factoring in inflation and life expectancy.",
      "I have a rough target in mind (like ₹3 Crores or ₹5 Crores).",
      "No, I am just hoping my PF and savings will be enough.",
      "No, I haven't even started planning for it yet."
     ]
    },
    {
     "q": "How are you funding major upcoming expenses (like your child's higher education or wedding)?",
     "section": "Clarity Index",
     "a": [
      "From dedicated investment buckets I created years ago.",
      "I will use a mix of my general savings and some loans.",
      "I will have to break my retirement savings (PF or long-term FDs).",
      "I will have to take a heavy education or personal loan."
     ]
    },
    {
     "q": "Is your family fully aware of your assets, passwords, and nominees?",
     "section": "Clarity Index",
     "a": [
      "Yes, I have a clear Will and a shared financial diary.",
      "They know the basics, but not the exact account details.",
      "Only my spouse knows a little bit.",
      "No, if something happens to me, it would be a mess for them."
     ]
    },
    {
     "q": "If your income paused for six months, which one obligation (loan, EMI, commitment) would worry you most?",
     "section": "Clarity Index",
     "a": [
      "None; fully liquid emergency corpus covers all obligations.",
      "Home loan / property mortgage EMI.",
      "Children's private school or college tuition fees.",
      "Daily household running expenses and medical costs."
     ]
    },
    {
     "q": "What is your top financial priority as you head into your 50s/60s?",
     "section": "Clarity Index",
     "a": [
      "Retirement corpus security & guaranteed post-retirement income.",
      "Children's higher education and marriage funding.",
      "Becoming 100% debt-free before retirement.",
      "Wealth creation and legacy planning."
     ]
    },
    {
     "q": "If a major illness costs ₹20 Lakhs tomorrow, how will you handle it?",
     "section": "Preparedness Index",
     "a": [
      "My personal, high-cover health policy will handle it completely.",
      "I will use my company policy plus some personal savings.",
      "I will have to sell my investments or break my FDs.",
      "I will have to take a loan or borrow from family."
     ]
    },
    {
     "q": "If your active income stops tomorrow due to job loss or any other reason, how long could you manage?",
     "section": "Preparedness Index",
     "a": [
      "6+ months (liquid reserve intact).",
      "3 to 6 months.",
      "1 to 3 months.",
      "Less than 1 month."
     ]
    },
    {
     "q": "If something unexpected happened to you, how secure is your family's financial future?",
     "section": "Preparedness Index",
     "a": [
      "Completely secure — sufficient term cover & enough financial assets, family knows all assets.",
      "Partially secure — I have some policies and some investments; coverage may be insufficient.",
      "They would struggle, but they could manage somehow.",
      "Not secure at all — I don’t know how they would manage."
     ]
    },
    {
     "q": "You are likely in your peak earning years. What percentage of your income do you invest?",
     "section": "Readiness Index",
     "a": [
      "More than 30%.",
      "15% to 30%.",
      "5% to 15%.",
      "Less than 5%."
     ]
    },
    {
     "q": "What is your current loan/EMI status?",
     "section": "Readiness Index",
     "a": [
      "I am completely debt-free.",
      "I only have a manageable home loan left (under 20% of income).",
      "I am still paying off multiple loans (car, personal, home).",
      "My EMIs still consume more than 40% of my monthly income."
     ]
    },
    {
     "q": "What is the biggest thing stopping you from organizing your wealth / finances today?",
     "section": "Readiness Index",
     "a": [
      "Nothing; everything is perfectly organized and on track.",
      "No time; my career and family keep me completely occupied.",
      "It is too messy; my money is scattered across too many places.",
      "Worry; I feel it might be too late to fix past money mistakes."
     ]
    },
    {
     "q": "How often do you review and rebalance your investments?",
     "section": "Readiness Index",
     "a": [
      "Formally, once a year, with a qualified financial professional.",
      "Whenever market swings make headlines.",
      "Only when filing annual income tax returns.",
      "Never rebalanced; assets stay where originally put."
     ]
    }
   ],
   "insurance": {
    "at": 3,
    "checks": [
     {
      "type": "life",
      "q": 15,
      "status": [
       "ok",
       "review",
       "review",
       "none"
      ]
     },
     {
      "type": "health",
      "q": 13,
      "status": [
       "ok",
       "review",
       "none",
       "none"
      ]
     }
    ]
   }
  },
  {
   "key": "FQ_GOLDEN",
   "label": "Above 60 Years",
   "tagline": "Protect, Enjoy & Legacy",
   "color": "#164B5E",
   "analysis": {
    "under": "Protecting beats growing. Your {lowest} at {Percent}% is risking your legacy & health. You need income system, not just FD — inflation will eat pension by 40% in 10 years.",
    "over": "Protecting beats growing. Your {lowest} at {Percent}% is risking your legacy & health. You need income system, not just FD — inflation will eat pension by 40% in 10 years."
   },
   "bands": [
    {
     "minPct": 80,
     "maxPct": 100,
     "category": "Golden Guardian",
     "color": "#3C9A5F",
     "note": "Wealth protects health & legacy — you are free."
    },
    {
     "minPct": 60,
     "maxPct": 79,
     "category": "Wise Protector",
     "color": "#E8B93F",
     "note": "Wise but inflation & health need shield."
    },
    {
     "minPct": 40,
     "maxPct": 59,
     "category": "Anxious Retiree",
     "color": "#E8763F",
     "note": "Anxious about future — income system needed."
    },
    {
     "minPct": 0,
     "maxPct": 39,
     "category": "Vulnerable Senior",
     "color": "#D0342C",
     "note": "Vulnerable — need protection system now."
    }
   ],
   "actions": [
    "Create SWP ladder: Monthly income = dividend + rent + debt SWP, protect principal",
    "Close pending loans and keep debt-free certificates for each one",
    "Register Will + family meeting — legacy letter to children"
   ],
   "questions": [
    {
     "q": "How would you describe your financial status today?",
     "section": "Awareness Index",
     "a": [
      "Complete peace of mind — I am enjoying my life as I get a fixed monthly passive income for my lifestyle.",
      "I get some passive income and also do some part-time consulting or voluntary work to support my lifestyle.",
      "Dependence — depending on my children for routine expenses.",
      "I have to work, or am still working, to earn some income to survive."
     ]
    },
    {
     "q": "You are getting closer to retirement or are already retired. Do you know exactly how much corpus you need to maintain your current lifestyle for the rest of your life?",
     "section": "Awareness Index",
     "a": [
      "Yes, calculated precisely factoring in inflation and life expectancy.",
      "I have a rough idea in mind (like ₹3 Crores or ₹5 Crores).",
      "No, I am just hoping my current savings & investments will be enough.",
      "No, and I don’t have much savings or investments to depend on."
     ]
    },
    {
     "q": "Do you know exactly where all your money goes every month?",
     "section": "Awareness Index",
     "a": [
      "Yes, I track my budget closely.",
      "I have a rough mental idea of my expenses.",
      "I only keep track of my major bills.",
      "No, I just spend as it comes."
     ]
    },
    {
     "q": "Do you know exactly how many years your retirement savings will last?",
     "section": "Awareness Index",
     "a": [
      "Yes, my plan ensures I will never run out of money.",
      "I have a rough guess (maybe 10 to 15 years).",
      "I am just guessing and hoping the money doesn't run out.",
      "I have no idea at all."
     ]
    },
    {
     "q": "If bank FD interest rates drop suddenly, how does it affect you?",
     "section": "Awareness Index",
     "a": [
      "Not much; my income comes from several different sources.",
      "It pinches, but I can manage by cutting some expenses.",
      "It hurts a lot; my survival depends purely on fixed interest.",
      "It doesn't matter; I am just spending my main savings directly."
     ]
    },
    {
     "q": "Which statement best captures your overall relationship with money right now?",
     "section": "Awareness Index",
     "a": [
      "Money is a tool — I use it deliberately to live comfortably and peacefully.",
      "Money is a safety net — my main goal is absolute capital protection.",
      "Money is for living well now without worrying about the future.",
      "Money is a source of anxiety — I constantly fear running out of funds."
     ]
    },
    {
     "q": "How will you pay for a major old-age medical emergency?",
     "section": "Clarity Index",
     "a": [
      "I have a dedicated medical fund and also a sizeable health insurance cover.",
      "I have small basic insurance, but might need to use my regular savings.",
      "I will have to break my FDs or sell a property.",
      "I am entirely dependent on my children to pay the bills."
     ]
    },
    {
     "q": "What is the main purpose of your wealth / assets that you have built all these years?",
     "section": "Clarity Index",
     "a": [
      "To live comfortably, leave a legacy for family, and support charity.",
      "Just to make sure I don't run out of money before I die.",
      "To give it all to my children now, keeping very little for myself.",
      "I have no specific plan; it's just sitting there."
     ]
    },
    {
     "q": "What does the word \"retirement\" actually mean to you today?",
     "section": "Clarity Index",
     "a": [
      "I don’t have to work for money anymore and I am enjoying the second innings of my life.",
      "Retirement is just an age / stage of life.",
      "No more stress in life.",
      "Retirement or old age without enough passive income is a struggle because I have to depend on my children for everything."
     ]
    },
    {
     "q": "Which would you genuinely prefer?",
     "section": "Clarity Index",
     "a": [
      "A fixed 6–8% annualised return.",
      "12–14% annualised return, with downside volatility of 5–10%.",
      "15–18% annualised return, with downside volatility of 20–30%.",
      "None of the above."
     ]
    },
    {
     "q": "If you hadn't accumulated enough wealth, what's the one thing you'd change about your daily retired life?",
     "section": "Clarity Index",
     "a": [
      "Travel more freely without budget restrictions.",
      "Upgrade senior-friendly living arrangements and health amenities.",
      "Give larger philanthropic contributions.",
      "Content with current routine; no major change needed."
     ]
    },
    {
     "q": "If you suddenly need ₹5 to 10 Lakhs in cash within 48 hours for an unplanned emergency, what will you do?",
     "section": "Preparedness Index",
     "a": [
      "Easily withdraw it from my liquid funds or bank deposits.",
      "Break a major FD and lose some interest.",
      "Ask my children or family for help.",
      "Borrow money or pledge my gold."
     ]
    },
    {
     "q": "Where is the majority of your wealth kept invested today?",
     "section": "Preparedness Index",
     "a": [
      "A smart balance of debt and equity investments that pays a regular fixed monthly income and also has the potential to grow capital.",
      "Mostly traditional investments like property, bonds, Senior Citizen Savings Scheme (SCSS) and bank FDs.",
      "Stuck in physical real estate; I have very few liquid assets.",
      "Scattered randomly in FDs, savings accounts and physical cash."
     ]
    },
    {
     "q": "If your regular retirement cashflow stopped today, how long could you sustain your current lifestyle from liquid savings alone?",
     "section": "Preparedness Index",
     "a": [
      "12+ months without any stress.",
      "6 to 12 months.",
      "3 to 6 months.",
      "Less than 1 month."
     ]
    },
    {
     "q": "When an old FD or insurance policy matures, what is your immediate next step?",
     "section": "Readiness Index",
     "a": [
      "I actively reinvest it where it best serves my current income and tax needs.",
      "I just automatically renew the exact same FD out of habit.",
      "I leave it sitting idle in my savings bank account for months.",
      "I hand over the money to my children or ask them to manage or use it."
     ]
    },
    {
     "q": "Who actually monitors and manages your money today?",
     "section": "Readiness Index",
     "a": [
      "I manage it comfortably alongside a trusted financial professional.",
      "I manage it myself, but it's getting harder to track everything.",
      "My children manage it entirely for me.",
      "Nobody really monitors it; it's just lying in the bank."
     ]
    },
    {
     "q": "Does your family know exactly whom to contact for your financial matters if you aren't around?",
     "section": "Readiness Index",
     "a": [
      "Yes, we regularly meet our financial professional together.",
      "They know the bank or person's name, but haven't met them.",
      "No, I manage everything secretly by myself.",
      "No, I don't have any professional guiding me."
     ]
    },
    {
     "q": "Do you have an updated Will and correct nominations across all bank accounts and investments?",
     "section": "Readiness Index",
     "a": [
      "Yes, fully updated with joint holders, correct nominations, and a Will.",
      "Nominees updated in most places, but no written Will.",
      "Outdated nominees (e.g., deceased relatives still named).",
      "Never verified or updated nominations."
     ]
    },
    {
     "q": "Who else is involved in financial decisions in your household, and how aligned are you?",
     "section": "Readiness Index",
     "a": [
      "Self and spouse — completely transparent and aligned.",
      "Self, spouse and children — healthy mutual understanding.",
      "Self only — no shared visibility with family.",
      "Total disconnect; family is unaware of financial status."
     ]
    },
    {
     "q": "Be honest: what usually holds you back from taking necessary financial or estate steps?",
     "section": "Readiness Index",
     "a": [
      "Nothing; I take prompt action and keep everything in order.",
      "Procrastination — keep pushing legal/nomination paperwork to next month.",
      "Emotional hesitation regarding discussing inheritance with children.",
      "Confusion over legal jargon and taxation procedures."
     ]
    }
   ],
   "insurance": {
    "at": 2,
    "checks": [
     {
      "type": "health",
      "q": 6,
      "status": [
       "ok",
       "review",
       "none",
       "none"
      ]
     }
    ]
   }
  }
 ],
 "motivate": [
  {
   "section": "Awareness Index",
   "icon": "⚡",
   "title": "Amazing, {Name}! Awareness is 80% of wealth building.",
   "msg": "Most people never even see where money leaks. You just did. That's the real wealth skill."
  },
  {
   "section": "Clarity Index",
   "icon": "⚡",
   "title": "Clarity is Power - you're building your Financial GPS",
   "msg": "When you know your exact Freedom Number, every rupee gets a purpose. You're building your GPS."
  },
  {
   "section": "Preparedness Index",
   "icon": "⚡",
   "title": "Preparation is your superpower. Almost there!",
   "msg": "Emergency fund, insurance, allocation — boring but this is what makes rich stay rich."
  },
  {
   "section": "Readiness Index",
   "icon": "⚡",
   "title": "Readiness is where it all becomes real.",
   "msg": "A system beats willpower every time. This is the quadrant that turns intent into money."
  }
 ],
 "insuranceAdvice": {
  "ok": {
   "one": "Your {cover} insurance looks well planned. Keep reviewing it every year so it stays appropriate for your income, expenses, and financial needs.",
   "many": "Your {cover} insurance look well planned. Keep reviewing them every year so they stay appropriate for your income, expenses, and financial needs."
  },
  "review": {
   "one": "Please review your existing {cover} insurance policy to ensure that it is appropriate for your current income, expenses, and financial needs.",
   "many": "Please review your existing {cover} insurance policies to ensure that they are appropriate for your current income, expenses, and financial needs."
  },
  "none": {
   "one": "You may not have adequate {cover} insurance yet. Please speak with our team about cover that is appropriate for your current income, expenses, and financial needs.",
   "many": "You may not have adequate {cover} insurance yet. Please speak with our team about cover that is appropriate for your current income, expenses, and financial needs."
  }
 }
};
