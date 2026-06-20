// Each day = one "Quest" in Spirit Academy. 5 Trials per quest: math, science, writing, empathy, logic.
// type "mc" = multiple choice (choices + answer string). type "text" = typed answer, graded by exact/numeric match.
window.DAYS_DATA = [

// ===================== WEEK 1 =====================
{
  id:1, month:1, week:1, title:"Welcome to Spirit Academy",
  flavor:"You've just been accepted into Spirit Academy, where trainee hunters sharpen their minds before they sharpen their blades. Today's trial: multiplication recall.",
  math:{ skill:"Multiplication facts (review)",
    problems:[
      {q:"7 × 8 = ?", type:"text", answer:"56"},
      {q:"9 × 6 = ?", type:"text", answer:"54"},
      {q:"A box holds 8 spirit orbs. How many orbs are in 6 boxes?", type:"text", answer:"48"},
      {q:"Which is greater: 7×9 or 8×8?", type:"mc", choices:["7×9","8×8","They're equal"], answer:"7×9"}
    ]},
  science:{ topic:"States of Matter",
    fact:"Matter exists mainly as a solid, liquid, or gas. Heat energy can change matter from one state to another — like ice melting into water, then evaporating into vapor.",
    problems:[
      {q:"Ice is an example of which state of matter?", type:"mc", choices:["Solid","Liquid","Gas"], answer:"Solid"},
      {q:"What happens to water when you heat it past 100°C?", type:"mc", choices:["It freezes","It becomes a gas (steam)","It disappears forever"], answer:"It becomes a gas (steam)"}
    ]},
  writing:{ prompt:"Describe the Spirit Academy training hall using all five senses. What do you see, hear, smell, feel, and maybe even taste in the air?", minWords:40},
  empathy:{ scenario:"On your first day, you notice a new student standing alone, looking nervous.",
    prompt:"Write what you would say or do to help them feel welcome. Why would that help?"},
  logic:{ problems:[
      {q:"What comes next in the pattern? 2, 4, 6, 8, __", type:"text", answer:"10"},
      {q:"Sort these by size, smallest to largest in your head: a cat, an ant, an elephant. Which is smallest?", type:"mc", choices:["Cat","Ant","Elephant"], answer:"Ant"}
    ]}
},
{
  id:2, month:1, week:1, title:"The Division Trial",
  flavor:"Master Kael says a true hunter splits resources fairly. Prove your division skills.",
  math:{ skill:"Division facts (review)",
    problems:[
      {q:"63 ÷ 7 = ?", type:"text", answer:"9"},
      {q:"72 ÷ 8 = ?", type:"text", answer:"9"},
      {q:"45 spirit gems are split evenly among 5 hunters. How many gems does each hunter get?", type:"text", answer:"9"},
      {q:"If 56 ÷ 7 = 8, then 8 × 7 = ?", type:"text", answer:"56"}
    ]},
  science:{ topic:"Simple Machines: Levers",
    fact:"A lever is a simple machine — a bar that pivots on a fixed point called a fulcrum. It helps you lift heavy things with less effort. A seesaw is a lever!",
    problems:[
      {q:"What is the fixed point of a lever called?", type:"mc", choices:["Fulcrum","Pulley","Wedge"], answer:"Fulcrum"},
      {q:"Which of these is an example of a lever?", type:"mc", choices:["A seesaw","A light bulb","A puddle"], answer:"A seesaw"}
    ]},
  writing:{ prompt:"Write a short scene: 'A Day in the Life of a Demon Hunter Trainee.' What does your character do from morning to night?", minWords:50},
  empathy:{ scenario:"Your training partner made a mistake during practice and looks embarrassed in front of the group.",
    prompt:"What could you say to them afterward that would help, without making them feel worse? Write your exact words."},
  logic:{ problems:[
      {q:"Riddle: I have a face but no eyes, hands but no fingers, and I tell you something important all day. What am I?", type:"mc", choices:["A clock","A book","A mirror"], answer:"A clock"},
      {q:"What comes next? 100, 90, 80, 70, __", type:"text", answer:"60"}
    ]}
},
{
  id:3, month:1, week:1, title:"Realm of Place Value",
  flavor:"To control your spirit energy, you must understand its scale. Today: place value and rounding.",
  math:{ skill:"Place value & rounding",
    problems:[
      {q:"In the number 4,827, what digit is in the hundreds place?", type:"text", answer:"8"},
      {q:"Round 3,462 to the nearest hundred.", type:"text", answer:"3500"},
      {q:"Round 6,749 to the nearest thousand.", type:"text", answer:"7000"},
      {q:"Which number is greater: 5,309 or 5,290?", type:"mc", choices:["5,309","5,290","Equal"], answer:"5,309"}
    ]},
  science:{ topic:"The Water Cycle",
    fact:"Water travels in a cycle: evaporation (water rises as vapor), condensation (vapor forms clouds), and precipitation (rain or snow falls back down).",
    problems:[
      {q:"What is it called when water vapor rises into the air?", type:"mc", choices:["Evaporation","Condensation","Precipitation"], answer:"Evaporation"},
      {q:"What is rain an example of?", type:"mc", choices:["Evaporation","Precipitation","Condensation"], answer:"Precipitation"}
    ]},
  writing:{ prompt:"Persuade a friend to join Spirit Academy with you. Give at least 3 reasons why it would be awesome.", minWords:40},
  empathy:{ scenario:"A teammate is upset because their idea was rejected during a team planning session.",
    prompt:"How can you acknowledge their feelings AND help the team move forward? Write what you'd say."},
  logic:{ problems:[
      {q:"Put these in order from smallest to largest: 245, 198, 302. What's the smallest?", type:"text", answer:"198"},
      {q:"A hunter trains every 3rd day starting on Day 1. Which days does she train in the first 12 days?", type:"text", answer:"1,4,7,10"}
    ]}
},
{
  id:4, month:1, week:1, title:"Fractions Awaken",
  flavor:"Spirit power can be split into equal shares. Time to learn fractions.",
  math:{ skill:"Intro to fractions & equivalence",
    problems:[
      {q:"If a pizza is cut into 8 equal slices and you eat 4, what fraction did you eat? (Write in lowest terms, like 1/2)", type:"text", answer:"1/2"},
      {q:"Which fraction is equivalent to 2/4?", type:"mc", choices:["1/2","1/4","3/4"], answer:"1/2"},
      {q:"Which is bigger: 1/3 or 1/4?", type:"mc", choices:["1/3","1/4","Equal"], answer:"1/3"}
    ]},
  science:{ topic:"Animal Classification",
    fact:"Scientists group animals by traits: mammals (fur, warm-blooded), reptiles (scales), amphibians (start in water), birds (feathers), and fish (gills).",
    problems:[
      {q:"A frog starts life in water and later lives on land. What class is it?", type:"mc", choices:["Mammal","Amphibian","Reptile"], answer:"Amphibian"},
      {q:"What do all mammals have that other animal classes don't?", type:"mc", choices:["Fur or hair","Scales","Gills"], answer:"Fur or hair"}
    ]},
  writing:{ prompt:"Compare and contrast two characters you imagine training at Spirit Academy — one brave and bold, one quiet and clever. How are they alike and different?", minWords:50},
  empathy:{ scenario:"You're working on a group project and one teammate isn't talking much.",
    prompt:"How could you invite them to share their ideas without putting them on the spot? Write your approach."},
  logic:{ problems:[
      {q:"Which shape doesn't belong: triangle, square, circle, dog?", type:"mc", choices:["Triangle","Square","Circle","Dog"], answer:"Dog"},
      {q:"If today is Tuesday, what day is it 10 days from now?", type:"mc", choices:["Thursday","Friday","Saturday"], answer:"Friday"}
    ]}
},
{
  id:5, month:1, week:1, title:"Boss Battle: Week 1 Trial",
  flavor:"Combine everything you've learned this week to face the Week 1 Trial Guardian!",
  math:{ skill:"Mixed review (multiplication, division, place value, fractions)",
    problems:[
      {q:"8 × 7 − 6 = ?", type:"text", answer:"50"},
      {q:"Round 7,861 to the nearest hundred.", type:"text", answer:"7900"},
      {q:"What is 3/6 written in lowest terms?", type:"text", answer:"1/2"},
      {q:"81 ÷ 9 + 4 = ?", type:"text", answer:"13"}
    ]},
  science:{ topic:"Week 1 Science Review",
    fact:"This week you explored matter, simple machines, animal classes, and the water cycle.",
    problems:[
      {q:"Steam is which state of matter?", type:"mc", choices:["Solid","Liquid","Gas"], answer:"Gas"},
      {q:"What do we call an animal that has feathers?", type:"mc", choices:["Mammal","Bird","Reptile"], answer:"Bird"}
    ]},
  writing:{ prompt:"Write the ending to this week's training arc: your trainee finally faces the Trial Guardian. What happens? How do they feel before, during, and after?", minWords:60},
  empathy:{ scenario:"Your whole team just finished a tough week of training, some did better than others.",
    prompt:"Write a short message to your team that encourages everyone, no matter how they performed."},
  logic:{ problems:[
      {q:"A Trial Guardian has 3 heads. Each head needs 2 crystals to defeat. How many crystals total?", type:"text", answer:"6"},
      {q:"Decode: if A=1, B=2, C=3... what word is 8-5-12-12-15?", type:"text", answer:"hello"}
    ]}
},

// ===================== WEEK 2 =====================
{
  id:6, month:1, week:2, title:"Comparing Fractions Realm",
  flavor:"Welcome to Week 2! New trainers, new powers. Today you'll compare fraction strength.",
  math:{ skill:"Comparing fractions",
    problems:[
      {q:"Which is greater: 3/5 or 2/5?", type:"mc", choices:["3/5","2/5","Equal"], answer:"3/5"},
      {q:"Which is greater: 1/2 or 3/8?", type:"mc", choices:["1/2","3/8","Equal"], answer:"1/2"},
      {q:"Order from smallest to largest: 1/4, 1/2, 1/8 — which is smallest?", type:"text", answer:"1/8"}
    ]},
  science:{ topic:"Plant Life Cycle",
    fact:"Plants grow through a cycle: seed, germination (sprouting), growth, flowering/pollination, and producing new seeds.",
    problems:[
      {q:"What is it called when a seed starts to sprout?", type:"mc", choices:["Germination","Pollination","Photosynthesis"], answer:"Germination"},
      {q:"What do flowers produce that can grow into new plants?", type:"mc", choices:["Seeds","Roots","Bark"], answer:"Seeds"}
    ]},
  writing:{ prompt:"Write step-by-step instructions for a brand-new trainee on 'How to Care for Your Spirit Companion Plant.' Use at least 4 clear steps.", minWords:40},
  empathy:{ scenario:"A friend tells you they're nervous about an upcoming test.",
    prompt:"Write a supportive response that shows you understand how they feel and offers real help (not just 'don't worry')."},
  logic:{ problems:[
      {q:"What comes next? 1, 1, 2, 3, 5, 8, __ (hint: add the two before it)", type:"text", answer:"13"},
      {q:"Which doesn't belong: apple, banana, carrot, grape?", type:"mc", choices:["Apple","Banana","Carrot","Grape"], answer:"Carrot"}
    ]}
},
{
  id:7, month:1, week:2, title:"Adding Spirit Fractions",
  flavor:"Combine fraction powers of the same kind to grow stronger.",
  math:{ skill:"Adding/subtracting fractions (like denominators)",
    problems:[
      {q:"1/5 + 2/5 = ?", type:"text", answer:"3/5"},
      {q:"3/8 + 4/8 = ?", type:"text", answer:"7/8"},
      {q:"5/6 − 2/6 = ?", type:"text", answer:"3/6"},
      {q:"4/9 + 3/9 = ?", type:"text", answer:"7/9"}
    ]},
  science:{ topic:"Forces: Push and Pull",
    fact:"A force is a push or a pull that can start, stop, speed up, slow down, or change the direction of an object.",
    problems:[
      {q:"Opening a door by pushing it is an example of what?", type:"mc", choices:["A push force","A pull force","No force"], answer:"A push force"},
      {q:"Gravity is a force that does what to objects?", type:"mc", choices:["Pulls them down","Pushes them up","Has no effect"], answer:"Pulls them down"}
    ]},
  writing:{ prompt:"Write your opinion: should Spirit Academy trainees be allowed to choose their own training partners, or should teachers assign them? Give 2 reasons for your opinion.", minWords:45},
  empathy:{ scenario:"Two of your teammates are arguing about whose idea was better.",
    prompt:"Write what you could say to help both people feel heard and find a fair solution."},
  logic:{ problems:[
      {q:"If 3 hunters can defeat 1 shadow beast in 6 minutes, how many minutes would it take 1 hunter alone if it just takes 3x longer? ", type:"text", answer:"18"},
      {q:"Spot the rule: 5→7, 8→10, 12→14. What's the rule?", type:"mc", choices:["Add 2","Multiply by 2","Subtract 2"], answer:"Add 2"}
    ]}
},
{
  id:8, month:1, week:2, title:"Decimal Spirit Energy",
  flavor:"Spirit energy can be measured in tenths and hundredths. Learn to read decimal power levels.",
  math:{ skill:"Intro to decimals (tenths & hundredths)",
    problems:[
      {q:"Write 'seven tenths' as a decimal.", type:"text", answer:"0.7"},
      {q:"Which is greater: 0.5 or 0.35?", type:"mc", choices:["0.5","0.35","Equal"], answer:"0.5"},
      {q:"What is 1/10 written as a decimal?", type:"text", answer:"0.1"},
      {q:"0.25 is the same as which fraction?", type:"mc", choices:["1/4","1/2","3/4"], answer:"1/4"}
    ]},
  science:{ topic:"Weather Patterns",
    fact:"Weather is caused by changes in temperature, air pressure, and moisture in the atmosphere. Meteorologists track patterns to predict storms.",
    problems:[
      {q:"What instrument measures temperature?", type:"mc", choices:["Thermometer","Barometer","Telescope"], answer:"Thermometer"},
      {q:"Clouds are made mostly of what?", type:"mc", choices:["Tiny water droplets","Smoke","Dust only"], answer:"Tiny water droplets"}
    ]},
  writing:{ prompt:"Write a dialogue (conversation) between two trainees arguing playfully about whose elemental power (fire, water, wind, or light) is the strongest. Use quotation marks correctly.", minWords:50},
  empathy:{ scenario:"You accidentally hurt a friend's feelings with a joke that didn't land well.",
    prompt:"Write an honest apology that takes responsibility, without making excuses."},
  logic:{ problems:[
      {q:"A cipher shifts each letter forward by 1 (A→B). Decode: 'IFMMP' (hint: shift back by 1)", type:"text", answer:"hello"},
      {q:"Which number doesn't belong: 4, 8, 15, 16, 12?", type:"mc", choices:["4","15","16","12"], answer:"15"}
    ]}
},
{
  id:9, month:1, week:2, title:"Measuring Trial",
  flavor:"A hunter must measure their equipment precisely. Today: measurement conversions.",
  math:{ skill:"Measurement conversions",
    problems:[
      {q:"How many inches are in 2 feet?", type:"text", answer:"24"},
      {q:"How many minutes are in 3 hours?", type:"text", answer:"180"},
      {q:"How many cups are in 1 pint (2 cups = 1 pint)? If you have 3 pints, how many cups is that?", type:"text", answer:"6"},
      {q:"Which is longer: 1 yard or 2 feet?", type:"mc", choices:["1 yard","2 feet","Equal"], answer:"1 yard"}
    ]},
  science:{ topic:"Sound & Light Energy",
    fact:"Sound travels in vibrations through air, water, or solids. Light travels in waves and can be reflected (bounced) or refracted (bent).",
    problems:[
      {q:"Sound is caused by what?", type:"mc", choices:["Vibrations","Gravity","Magnetism"], answer:"Vibrations"},
      {q:"A mirror works by doing what to light?", type:"mc", choices:["Reflecting it","Absorbing it","Creating it"], answer:"Reflecting it"}
    ]},
  writing:{ prompt:"Write a poem (4-8 lines, doesn't have to rhyme) about your spirit animal companion. What does it look like? How does it make you feel brave?", minWords:25},
  empathy:{ scenario:"A new trainee from another school is struggling to keep up and seems embarrassed to ask for help.",
    prompt:"Write how you would offer help in a way that respects their pride and makes asking feel safe."},
  logic:{ problems:[
      {q:"A path has 3 forks. At each fork you can go left or right. How many total possible paths are there?", type:"text", answer:"8"},
      {q:"Estimate: about how many minutes are in a full day (24 hours)? Round to the nearest hundred.", type:"text", answer:"1400"}
    ]}
},
{
  id:10, month:1, week:2, title:"Boss Battle: Week 2 Trial",
  flavor:"The Week 2 Guardian awaits — show off everything you've mastered: fractions, decimals, measurement, and more!",
  math:{ skill:"Mixed review (fractions, decimals, measurement)",
    problems:[
      {q:"2/6 + 3/6 = ?", type:"text", answer:"5/6"},
      {q:"Which is greater: 0.6 or 0.45?", type:"mc", choices:["0.6","0.45","Equal"], answer:"0.6"},
      {q:"How many inches in 3 feet?", type:"text", answer:"36"},
      {q:"Round 4.68 to the nearest whole number.", type:"text", answer:"5"}
    ]},
  science:{ topic:"Week 2 Science Review",
    fact:"This week you explored plant life cycles, forces, weather, and sound/light energy.",
    problems:[
      {q:"What force pulls objects toward the ground?", type:"mc", choices:["Gravity","Friction","Magnetism"], answer:"Gravity"},
      {q:"What do plants need to germinate?", type:"mc", choices:["Water, warmth, and sometimes light","Only darkness","Only cold air"], answer:"Water, warmth, and sometimes light"}
    ]},
  writing:{ prompt:"Write the finale of your Week 2 training arc: your trainee uses fractions, science knowledge, and teamwork to defeat the Guardian. Tell the full story with a beginning, middle, and end.", minWords:70},
  empathy:{ scenario:"After two weeks of training together, your whole squad has grown closer — but also had some disagreements.",
    prompt:"Write a reflection: what is one thing you've learned about working well with others so far?"},
  logic:{ problems:[
      {q:"Final riddle: The more you take, the more you leave behind. What am I?", type:"mc", choices:["Footsteps","Money","Time"], answer:"Footsteps"},
      {q:"A Guardian has 4 shields, each needing 5 hits to break. How many total hits to defeat it?", type:"text", answer:"20"}
    ]}
},

// ===================== WEEK 3 =====================
{
  id:11, month:1, week:3, title:"Multi-Digit Multiplication",
  flavor:"Your spirit power grows — now you'll multiply bigger numbers like a true Hunter strategist.",
  math:{ skill:"2-digit × 1-digit multiplication",
    problems:[
      {q:"23 × 4 = ?", type:"text", answer:"92"},
      {q:"56 × 3 = ?", type:"text", answer:"168"},
      {q:"A squad has 4 teams of 18 hunters each. How many hunters total?", type:"text", answer:"72"},
      {q:"32 × 5 = ?", type:"text", answer:"160"}
    ]},
  science:{ topic:"Ecosystems & Food Chains",
    fact:"In a food chain, energy flows from producers (plants) to consumers (animals). Decomposers break down dead matter and return nutrients to the soil.",
    problems:[
      {q:"What do we call living things that make their own food from sunlight?", type:"mc", choices:["Producers","Consumers","Decomposers"], answer:"Producers"},
      {q:"A mushroom that breaks down a fallen log is an example of a:", type:"mc", choices:["Producer","Decomposer","Predator"], answer:"Decomposer"}
    ]},
  writing:{ prompt:"Write a letter from your trainee to their family back home, describing the most exciting thing that happened during training this week.", minWords:50},
  empathy:{ scenario:"Your teammate keeps getting picked last for partner activities and you can tell it bothers them.",
    prompt:"What's one specific thing you could do or say to make them feel valued? Write it out."},
  logic:{ problems:[
      {q:"What comes next? 3, 9, 27, 81, __ (hint: multiply by 3)", type:"text", answer:"243"},
      {q:"Logic: All hunters wear cloaks. Mira wears a cloak. Is Mira definitely a hunter?", type:"mc", choices:["Yes","No, not necessarily","Cannot tell at all"], answer:"No, not necessarily"}
    ]}
},
{
  id:12, month:1, week:3, title:"Long Division Awakens",
  flavor:"Splitting bigger spirit hoards requires bigger division skills.",
  math:{ skill:"2-digit ÷ 1-digit division",
    problems:[
      {q:"84 ÷ 4 = ?", type:"text", answer:"21"},
      {q:"96 ÷ 6 = ?", type:"text", answer:"16"},
      {q:"75 spirit crystals are split among 5 hunters evenly. How many each?", type:"text", answer:"15"},
      {q:"What is the remainder when 38 is divided by 5?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Human Body Systems: Skeleton & Muscles",
    fact:"Your skeleton supports your body and protects organs, while muscles attach to bones and contract to create movement.",
    problems:[
      {q:"What system protects your organs and gives your body structure?", type:"mc", choices:["Skeletal system","Digestive system","Circulatory system"], answer:"Skeletal system"},
      {q:"Muscles work by doing what?", type:"mc", choices:["Contracting (shortening)","Growing bigger bones","Producing blood"], answer:"Contracting (shortening)"}
    ]},
  writing:{ prompt:"Write a how-to guide: 'How to Train Your Spirit Reflexes,' with at least 4 steps a younger trainee could follow.", minWords:45},
  empathy:{ scenario:"You and a friend disagree about which training exercise is more important.",
    prompt:"Write how you could disagree respectfully and still understand their point of view, even if you don't change your mind."},
  logic:{ problems:[
      {q:"A code uses numbers for letters: 3=C, 1=A, 20=T. Decode: 3-1-20", type:"text", answer:"cat"},
      {q:"If 4 hunters take 12 minutes to clear a room, about how long would 2 hunters take (twice the time)?", type:"text", answer:"24"}
    ]}
},
{
  id:13, month:1, week:3, title:"Geometry: Shapes & Angles",
  flavor:"Spirit barriers are built from geometric shapes. Learn their secrets.",
  math:{ skill:"Angles & 2D shapes",
    problems:[
      {q:"How many sides does a hexagon have?", type:"text", answer:"6"},
      {q:"A right angle measures how many degrees?", type:"text", answer:"90"},
      {q:"Which angle is smaller than a right angle?", type:"mc", choices:["Acute angle","Obtuse angle","Straight angle"], answer:"Acute angle"},
      {q:"How many degrees are in a straight line?", type:"text", answer:"180"}
    ]},
  science:{ topic:"Energy Types",
    fact:"Energy comes in many forms: kinetic (motion), potential (stored), thermal (heat), light, and sound. Energy can change from one form to another.",
    problems:[
      {q:"A ball sitting on top of a hill has what kind of energy?", type:"mc", choices:["Potential energy","Kinetic energy","Sound energy"], answer:"Potential energy"},
      {q:"A ball rolling downhill has what kind of energy?", type:"mc", choices:["Kinetic energy","Potential energy","Light energy"], answer:"Kinetic energy"}
    ]},
  writing:{ prompt:"Describe an imaginary spirit barrier shield using geometry words (hexagon, triangle, angles). What does it look like glowing in battle?", minWords:45},
  empathy:{ scenario:"Your team lost a friendly training match and some teammates are blaming each other.",
    prompt:"Write what a good team captain would say right after the loss to keep the team united."},
  logic:{ problems:[
      {q:"Which shape has the most sides: pentagon, hexagon, or octagon?", type:"mc", choices:["Pentagon","Hexagon","Octagon"], answer:"Octagon"},
      {q:"Pattern: square, pentagon, hexagon, __ (how many sides comes next?)", type:"text", answer:"7"}
    ]}
},
{
  id:14, month:1, week:3, title:"Decimal Operations",
  flavor:"Combine decimal spirit energies — addition and subtraction with decimals.",
  math:{ skill:"Adding & subtracting decimals",
    problems:[
      {q:"1.2 + 3.5 = ?", type:"text", answer:"4.7"},
      {q:"5.6 − 2.3 = ?", type:"text", answer:"3.3"},
      {q:"0.75 + 0.25 = ?", type:"text", answer:"1"},
      {q:"4.0 − 1.65 = ?", type:"text", answer:"2.35"}
    ]},
  science:{ topic:"Rocks & Minerals",
    fact:"Rocks are made of minerals and form in 3 main ways: igneous (cooled lava), sedimentary (layers pressed together), and metamorphic (changed by heat and pressure).",
    problems:[
      {q:"A rock formed from cooled lava is called:", type:"mc", choices:["Igneous","Sedimentary","Metamorphic"], answer:"Igneous"},
      {q:"Sedimentary rock usually forms from:", type:"mc", choices:["Layers of sediment pressed together","Volcanic eruptions only","Lightning strikes"], answer:"Layers of sediment pressed together"}
    ]},
  writing:{ prompt:"Write a short adventure scene where your trainee discovers a rare spirit crystal hidden in a cave. What does it look like and what powers might it have?", minWords:55},
  empathy:{ scenario:"A teammate gives you feedback on your training technique that's hard to hear, even though it's true.",
    prompt:"Write how you could respond to tough-but-fair feedback in a mature way."},
  logic:{ problems:[
      {q:"Estimate: 3.9 + 4.1 is closest to which whole number?", type:"text", answer:"8"},
      {q:"Riddle: What has many keys but can't open a single lock?", type:"mc", choices:["A piano","A treasure chest","A door"], answer:"A piano"}
    ]}
},
{
  id:15, month:1, week:3, title:"Boss Battle: Week 3 Trial",
  flavor:"The Realm 1 Guardian senses your growing power. Show your multiplication, division, geometry, and decimal mastery!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"34 × 2 = ?", type:"text", answer:"68"},
      {q:"63 ÷ 3 = ?", type:"text", answer:"21"},
      {q:"How many degrees in a right angle?", type:"text", answer:"90"},
      {q:"2.5 + 1.75 = ?", type:"text", answer:"4.25"}
    ]},
  science:{ topic:"Week 3 Science Review",
    fact:"This week: food chains, body systems, energy types, and rocks & minerals.",
    problems:[
      {q:"What energy does a moving object have?", type:"mc", choices:["Kinetic","Potential","Thermal"], answer:"Kinetic"},
      {q:"What protects your organs and supports your body?", type:"mc", choices:["Skeleton","Skin","Hair"], answer:"Skeleton"}
    ]},
  writing:{ prompt:"Write the climax of your story: your trainee faces the Realm 1 Guardian using geometry-shaped shields and decimal-powered spells. How do they win?", minWords:70},
  empathy:{ scenario:"Your whole squad is exhausted after three weeks of hard training.",
    prompt:"Write a short pep talk you'd give your team to keep spirits high without ignoring that everyone is tired."},
  logic:{ problems:[
      {q:"A Guardian splits into 3 copies, each needing 7 hits. Total hits needed?", type:"text", answer:"21"},
      {q:"Decode: shift each letter back by 2 (C→A). Decode 'JGNNQ'", type:"text", answer:"hello"}
    ]}
},

// ===================== WEEK 4 =====================
{
  id:16, month:1, week:4, title:"Fractions of Sets",
  flavor:"A true hunter can calculate exactly how much of a treasure hoard belongs to them.",
  math:{ skill:"Finding a fraction of a whole number",
    problems:[
      {q:"What is 1/2 of 18?", type:"text", answer:"9"},
      {q:"What is 1/3 of 21?", type:"text", answer:"7"},
      {q:"What is 3/4 of 20?", type:"text", answer:"15"},
      {q:"If a treasure hoard has 40 coins and you get 1/5 of it, how many coins do you get?", type:"text", answer:"8"}
    ]},
  science:{ topic:"Mixtures & Solutions",
    fact:"A mixture combines two or more substances that keep their own properties. A solution is a special mixture where one substance dissolves completely into another, like salt in water.",
    problems:[
      {q:"Salt dissolved in water is an example of a:", type:"mc", choices:["Solution","Solid block","Gas"], answer:"Solution"},
      {q:"Trail mix (nuts + raisins + chocolate) is an example of a:", type:"mc", choices:["Mixture","Solution","Chemical reaction"], answer:"Mixture"}
    ]},
  writing:{ prompt:"Write a persuasive paragraph convincing the Academy council why your team deserves a share of the treasure hoard you found. Use at least 2 strong reasons.", minWords:50},
  empathy:{ scenario:"You earned a reward but a teammate who helped a lot got overlooked.",
    prompt:"Write what you'd say to make sure they get credit too."},
  logic:{ problems:[
      {q:"If a treasure hoard of 60 coins is split into fourths, how big is each fourth?", type:"text", answer:"15"},
      {q:"Which doesn't belong: gold, silver, water, bronze?", type:"mc", choices:["Gold","Silver","Water","Bronze"], answer:"Water"}
    ]}
},
{
  id:17, month:1, week:4, title:"Perimeter & Area",
  flavor:"Mapping out training grounds requires knowing perimeter and area.",
  math:{ skill:"Perimeter and area of rectangles",
    problems:[
      {q:"A training field is 8m by 5m. What is its perimeter? (P = 2×(l+w))", type:"text", answer:"26"},
      {q:"What is the area of a rectangle 6m by 4m? (A = l×w)", type:"text", answer:"24"},
      {q:"A square has sides of 7cm. What is its perimeter?", type:"text", answer:"28"},
      {q:"A square has sides of 5cm. What is its area?", type:"text", answer:"25"}
    ]},
  science:{ topic:"Engineering Design Process",
    fact:"Engineers solve problems by following steps: Ask (define the problem), Imagine (brainstorm ideas), Plan (design it), Create (build it), and Improve (test and fix it).",
    problems:[
      {q:"What is the very first step of the engineering design process?", type:"mc", choices:["Ask — define the problem","Build the final product","Sell the idea"], answer:"Ask — define the problem"},
      {q:"After building something, what should an engineer always do?", type:"mc", choices:["Test and improve it","Never change it","Throw it away"], answer:"Test and improve it"}
    ]},
  writing:{ prompt:"Design your dream training ground and describe it. Include its shape, size, and at least 3 special features.", minWords:55},
  empathy:{ scenario:"You're designing a group project and two teammates want completely different layouts.",
    prompt:"Write how you'd help the group combine ideas instead of picking just one side."},
  logic:{ problems:[
      {q:"A garden is 10ft by 10ft. What's its area?", type:"text", answer:"100"},
      {q:"If you double the side length of a square, what happens to its perimeter?", type:"mc", choices:["It doubles too","It stays the same","It quadruples"], answer:"It doubles too"}
    ]}
},
{
  id:18, month:1, week:4, title:"Multi-Step Word Problems",
  flavor:"Real missions require combining several skills at once. Today: multi-step word problems.",
  math:{ skill:"Multi-step word problems",
    problems:[
      {q:"A hunter earns 15 coins per mission. After 4 missions, she spends 20 coins on gear. How many coins does she have left?", type:"text", answer:"40"},
      {q:"A team of 5 hunters each catch 8 spirit orbs, then lose 6 total. How many orbs do they have now?", type:"text", answer:"34"},
      {q:"A potion recipe needs 3 herbs per batch. If you have 27 herbs, how many full batches can you make?", type:"text", answer:"9"}
    ]},
  science:{ topic:"Electricity & Circuits Basics",
    fact:"Electricity flows through a circuit — a complete loop including a power source, wires, and a device like a light bulb. If the loop breaks, the circuit is 'open' and stops working.",
    problems:[
      {q:"What do we call a complete loop that electricity flows through?", type:"mc", choices:["A circuit","A magnet","A battery"], answer:"A circuit"},
      {q:"If a wire in a circuit is cut, what happens?", type:"mc", choices:["The circuit opens and stops working","Nothing changes","It gets stronger"], answer:"The circuit opens and stops working"}
    ]},
  writing:{ prompt:"Write a short story where your trainee has to solve a multi-step problem to power up an ancient spirit circuit and save the Academy.", minWords:60},
  empathy:{ scenario:"A teammate asks for your help right when you're busy with your own work.",
    prompt:"Write how you could be honest about your time while still being kind and helpful."},
  logic:{ problems:[
      {q:"A puzzle box opens only if you press buttons in order: 3rd, 1st, 4th, 2nd. If buttons are labeled A,B,C,D in order 1-4, what's the unlock sequence?", type:"text", answer:"C,A,D,B"},
      {q:"Estimate: 48 + 53 is closest to which round number (nearest ten)?", type:"text", answer:"100"}
    ]}
},
{
  id:19, month:1, week:4, title:"Data & Graphs",
  flavor:"Hunters track their training data to improve. Learn to read graphs and charts.",
  math:{ skill:"Reading bar graphs & line plots",
    problems:[
      {q:"If a bar graph shows Monday=5 quests, Tuesday=8 quests, Wednesday=3 quests, what is the total for all 3 days?", type:"text", answer:"16"},
      {q:"Using the same data, which day had the most quests?", type:"mc", choices:["Monday","Tuesday","Wednesday"], answer:"Tuesday"},
      {q:"If Thursday had 2 more quests than Wednesday (3), how many quests on Thursday?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Scientific Method Basics",
    fact:"Scientists ask a question, form a hypothesis (a testable guess), run an experiment, collect data, and draw a conclusion based on evidence.",
    problems:[
      {q:"A testable guess before an experiment is called a:", type:"mc", choices:["Hypothesis","Conclusion","Constant"], answer:"Hypothesis"},
      {q:"What should a conclusion be based on?", type:"mc", choices:["Evidence/data collected","Guessing","What sounds coolest"], answer:"Evidence/data collected"}
    ]},
  writing:{ prompt:"Imagine you tracked your own training for a week. Write a short report describing what you'd measure and why it would help you improve.", minWords:50},
  empathy:{ scenario:"Looking at team performance data, you notice one teammate's scores have been dropping all week.",
    prompt:"Write how you'd check in with them in a caring (not judgmental) way."},
  logic:{ problems:[
      {q:"If a graph shows a steady increase every day, what's a good prediction for tomorrow?", type:"mc", choices:["It will likely increase again","It will definitely drop to zero","No way to guess"], answer:"It will likely increase again"},
      {q:"5 hunters' scores: 10, 12, 8, 14, 6. What is the highest score?", type:"text", answer:"14"}
    ]}
},
{
  id:20, month:1, week:4, title:"Boss Battle: Month 1 Finale",
  flavor:"The Realm 1 Grand Guardian appears! Combine every skill from Month 1 to claim victory and advance to Realm 2.",
  math:{ skill:"Month 1 cumulative review",
    problems:[
      {q:"What is 1/4 of 32?", type:"text", answer:"8"},
      {q:"A rectangle is 9m by 3m. What is its area?", type:"text", answer:"27"},
      {q:"45 × 2 = ?", type:"text", answer:"90"},
      {q:"3.25 + 1.5 = ?", type:"text", answer:"4.75"}
    ]},
  science:{ topic:"Month 1 Science Grand Review",
    fact:"You've covered matter, simple machines, the water cycle, animals, plants, forces, weather, sound/light, food chains, body systems, energy, rocks, mixtures, engineering, circuits, and the scientific method!",
    problems:[
      {q:"What do we call a testable guess in an experiment?", type:"mc", choices:["Hypothesis","Fact","Opinion"], answer:"Hypothesis"},
      {q:"What kind of rock forms from cooled lava?", type:"mc", choices:["Igneous","Sedimentary","Metamorphic"], answer:"Igneous"}
    ]},
  writing:{ prompt:"Write the grand finale of your Month 1 saga: your trainee and their squad defeat the Realm 1 Grand Guardian using everything they've learned. Include a beginning, middle, climax, and resolution.", minWords:80},
  empathy:{ scenario:"Your whole squad has finished their first month of training together and it's time to celebrate.",
    prompt:"Write a reflection on how your squad has grown closer this month, and one thing you're proud of about how you treated others."},
  logic:{ problems:[
      {q:"The Grand Guardian has 5 shields, each needing 6 hits. Total hits needed to win?", type:"text", answer:"30"},
      {q:"Final riddle of Realm 1: What gets bigger the more you take away from it?", type:"mc", choices:["A hole","A cake","A book"], answer:"A hole"}
    ]}
},

// ===================== REALM 2 / MONTH 2 — WEEK 5 =====================
{
  id:21, month:2, week:5, title:"Realm 2: Multiplying Bigger Numbers",
  flavor:"Welcome to Realm 2! The trials get tougher — 2-digit by 2-digit multiplication awaits.",
  math:{ skill:"2-digit × 2-digit multiplication",
    problems:[
      {q:"23 × 12 = ?", type:"text", answer:"276"},
      {q:"15 × 14 = ?", type:"text", answer:"210"},
      {q:"A spirit army has 11 squads of 13 hunters each. How many hunters total?", type:"text", answer:"143"},
      {q:"20 × 25 = ?", type:"text", answer:"500"}
    ]},
  science:{ topic:"The Solar System",
    fact:"Our solar system has 8 planets orbiting the Sun. Mercury is closest, Neptune is farthest. Earth is the third planet from the Sun.",
    problems:[
      {q:"Which planet is closest to the Sun?", type:"mc", choices:["Mercury","Earth","Venus"], answer:"Mercury"},
      {q:"How many planets are in our solar system?", type:"text", answer:"8"}
    ]},
  writing:{ prompt:"Write a narrative about your trainee traveling to a new training realm shaped like a planet. Describe what they see when they arrive.", minWords:55},
  empathy:{ scenario:"You're joining a brand new squad in Realm 2 and don't know anyone yet.",
    prompt:"Write 3 things you could do in your first day to start building good relationships with your new teammates."},
  logic:{ problems:[
      {q:"Pattern: 1, 4, 9, 16, __ (hint: these are square numbers)", type:"text", answer:"25"},
      {q:"If Mercury orbits fastest and Neptune slowest, which planet likely takes the LONGEST to orbit the Sun?", type:"mc", choices:["Mercury","Neptune","Earth"], answer:"Neptune"}
    ]}
},
{
  id:22, month:2, week:5, title:"Dividing with Remainders",
  flavor:"Not every spirit hoard splits evenly. Learn to handle remainders.",
  math:{ skill:"Division with remainders",
    problems:[
      {q:"47 ÷ 5 = ? (write as quotient R remainder, like 9R2)", type:"text", answer:"9r2"},
      {q:"53 ÷ 6 = ?", type:"text", answer:"8r5"},
      {q:"If 38 hunters are split into groups of 5, how many full groups, and how many are left over? (write as 'X groups Y left')", type:"text", answer:"7 groups 3 left"}
    ]},
  science:{ topic:"The Moon & Its Phases",
    fact:"The Moon orbits Earth roughly every 28 days, and we see different 'phases' (new moon, crescent, full moon) depending on how much sunlit Moon faces us.",
    problems:[
      {q:"About how many days does it take the Moon to orbit Earth once?", type:"mc", choices:["28 days","1 day","365 days"], answer:"28 days"},
      {q:"When we can't see the Moon at all, that phase is called:", type:"mc", choices:["New moon","Full moon","Half moon"], answer:"New moon"}
    ]},
  writing:{ prompt:"Write a poem about the moon watching over Spirit Academy at night. 4-8 lines.", minWords:25},
  empathy:{ scenario:"A teammate is going through a hard time at home and seems distracted during training.",
    prompt:"Write how you'd check in with kindness, without prying too much."},
  logic:{ problems:[
      {q:"Riddle: I wax and wane but never speak, follow the night across the week. What am I?", type:"mc", choices:["The Moon","A clock","A star"], answer:"The Moon"},
      {q:"If a pattern of moon phases repeats every 28 days, how many full cycles happen in 84 days?", type:"text", answer:"3"}
    ]}
},
{
  id:23, month:2, week:5, title:"Unlike Denominators",
  flavor:"True fraction mastery means combining powers of different strengths — unlike denominators.",
  math:{ skill:"Adding fractions with unlike denominators",
    problems:[
      {q:"1/2 + 1/4 = ? (hint: convert 1/2 to 2/4 first)", type:"text", answer:"3/4"},
      {q:"1/3 + 1/6 = ? (hint: convert 1/3 to 2/6)", type:"text", answer:"3/6"},
      {q:"2/5 + 1/10 = ? (hint: convert 2/5 to 4/10)", type:"text", answer:"5/10"}
    ]},
  science:{ topic:"Stars & Constellations",
    fact:"Stars are giant balls of burning gas. Ancient cultures grouped stars into patterns called constellations, like Orion or the Big Dipper.",
    problems:[
      {q:"What are stars mostly made of?", type:"mc", choices:["Burning gas","Rock","Ice"], answer:"Burning gas"},
      {q:"A pattern of stars that forms a picture is called a:", type:"mc", choices:["Constellation","Galaxy","Comet"], answer:"Constellation"}
    ]},
  writing:{ prompt:"Invent your own constellation that represents Spirit Academy (like 'The Hunter' or 'The Phoenix'). Describe its shape and the legend behind it.", minWords:50},
  empathy:{ scenario:"Your team has members from very different backgrounds with different training styles.",
    prompt:"Write why having different perspectives on a team can actually make it stronger, with an example."},
  logic:{ problems:[
      {q:"If you combine 1/4 and 1/4 of a treasure map, what fraction do you have? ", type:"text", answer:"1/2"},
      {q:"Which doesn't belong: Orion, Big Dipper, Mars, Little Dipper?", type:"mc", choices:["Orion","Big Dipper","Mars","Little Dipper"], answer:"Mars"}
    ]}
},
{
  id:24, month:2, week:5, title:"Coordinate Plane Basics",
  flavor:"Navigate the Spirit Map using coordinates — your first steps into the coordinate plane.",
  math:{ skill:"Plotting points (x,y) in quadrant 1",
    problems:[
      {q:"On a coordinate plane, which number in (3,5) tells you how far to move right?", type:"mc", choices:["3","5"], answer:"3"},
      {q:"If you start at (0,0) and move 4 right and 2 up, what point are you at?", type:"text", answer:"(4,2)"},
      {q:"What is the point where the x-axis and y-axis cross called?", type:"mc", choices:["Origin","Quadrant","Intercept"], answer:"Origin"}
    ]},
  science:{ topic:"Maps & Navigation",
    fact:"Maps use a grid system and a compass rose (N, S, E, W) to help people find locations and directions accurately.",
    problems:[
      {q:"On a compass, which direction is opposite of North?", type:"mc", choices:["South","East","West"], answer:"South"},
      {q:"A grid system on a map helps you do what?", type:"mc", choices:["Find exact locations","Tell the weather","Measure temperature"], answer:"Find exact locations"}
    ]},
  writing:{ prompt:"Write directions for a treasure hunt around Spirit Academy using coordinate-style clues (e.g., 'go 3 steps east, 2 steps north').", minWords:45},
  empathy:{ scenario:"You're giving directions to a lost new student and they still seem confused.",
    prompt:"Write how you could explain it a different way, patiently, until they understand."},
  logic:{ problems:[
      {q:"If point A is at (2,3) and point B is at (2,7), are they on the same vertical line?", type:"mc", choices:["Yes","No"], answer:"Yes"},
      {q:"Estimate the distance pattern: (0,0),(2,0),(4,0),(6,0) — what point comes next?", type:"text", answer:"(8,0)"}
    ]}
},
{
  id:25, month:2, week:5, title:"Boss Battle: Week 5 Trial",
  flavor:"The Week 5 Guardian tests your multiplication, fractions, and coordinate skills!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"14 × 13 = ?", type:"text", answer:"182"},
      {q:"1/2 + 1/3 = ? (hint: common denominator 6: 3/6 + 2/6)", type:"text", answer:"5/6"},
      {q:"What point is 5 right and 0 up from the origin?", type:"text", answer:"(5,0)"},
      {q:"61 ÷ 7 = ? (write as XrY)", type:"text", answer:"8r5"}
    ]},
  science:{ topic:"Week 5 Science Review",
    fact:"This week: the solar system, the moon, stars/constellations, and maps/navigation.",
    problems:[
      {q:"Which is the third planet from the sun?", type:"mc", choices:["Earth","Mars","Venus"], answer:"Earth"},
      {q:"What tool helps you find direction on a map?", type:"mc", choices:["Compass rose","Thermometer","Calculator"], answer:"Compass rose"}
    ]},
  writing:{ prompt:"Write the next chapter of your saga: your trainee uses a star map and coordinates to navigate to the Week 5 Guardian's lair. What obstacles do they face along the way?", minWords:65},
  empathy:{ scenario:"Your squad has to navigate a tricky challenge together and tempers are starting to flare.",
    prompt:"Write what you'd say to calm the team down and refocus everyone on working together."},
  logic:{ problems:[
      {q:"The Guardian hides at point (6,8). If you're at (0,0), how many total steps (right+up) to reach it?", type:"text", answer:"14"},
      {q:"Riddle: The more there is, the less you see. What is it?", type:"mc", choices:["Darkness","Light","Sound"], answer:"Darkness"}
    ]}
},

// ===================== WEEK 6 =====================
{
  id:26, month:2, week:6, title:"Multiplying Fractions",
  flavor:"Combine fraction powers through multiplication for devastating new techniques.",
  math:{ skill:"Multiplying fractions by whole numbers",
    problems:[
      {q:"1/3 × 6 = ?", type:"text", answer:"2"},
      {q:"2/5 × 10 = ?", type:"text", answer:"4"},
      {q:"3/4 × 8 = ?", type:"text", answer:"6"},
      {q:"1/2 × 1/2 = ?", type:"text", answer:"1/4"}
    ]},
  science:{ topic:"The Digestive System",
    fact:"Food travels through your digestive system: mouth, esophagus, stomach, small intestine, and large intestine, breaking down nutrients your body needs.",
    problems:[
      {q:"Where does digestion begin?", type:"mc", choices:["The mouth","The stomach","The intestines"], answer:"The mouth"},
      {q:"What organ uses acid to break down food after the esophagus?", type:"mc", choices:["Stomach","Heart","Lungs"], answer:"Stomach"}
    ]},
  writing:{ prompt:"Write a funny narrative imagining you're a piece of food traveling through the digestive system on an adventure.", minWords:55},
  empathy:{ scenario:"A teammate has a food allergy and feels awkward mentioning it during a team snack break.",
    prompt:"Write how you'd make sure they feel comfortable and included without singling them out."},
  logic:{ problems:[
      {q:"If 1/4 of 20 trainees prefer fire magic, how many trainees is that?", type:"text", answer:"5"},
      {q:"Sequence puzzle: mouth, esophagus, ?, small intestine. What's missing?", type:"text", answer:"stomach"}
    ]}
},
{
  id:27, month:2, week:6, title:"Dividing Fractions (Intro)",
  flavor:"Split fraction-based power evenly among your squad.",
  math:{ skill:"Dividing a whole number by a unit fraction (intro)",
    problems:[
      {q:"How many 1/2s are in 3? (3 ÷ 1/2)", type:"text", answer:"6"},
      {q:"How many 1/4s are in 2? (2 ÷ 1/4)", type:"text", answer:"8"},
      {q:"How many 1/3s are in 4? (4 ÷ 1/3)", type:"text", answer:"12"}
    ]},
  science:{ topic:"The Circulatory System",
    fact:"Your heart pumps blood through blood vessels, delivering oxygen and nutrients to every part of your body.",
    problems:[
      {q:"What organ pumps blood through your body?", type:"mc", choices:["The heart","The liver","The stomach"], answer:"The heart"},
      {q:"Blood carries oxygen to your:", type:"mc", choices:["Whole body","Only your brain","Only your legs"], answer:"Whole body"}
    ]},
  writing:{ prompt:"Write an opinion piece: do you think a hunter's heart (their courage) matters more than their strength? Give 2 reasons.", minWords:50},
  empathy:{ scenario:"A friend is scared before a big challenge and their heart is racing (literally and figuratively).",
    prompt:"Write calming words you could say to help steady their nerves."},
  logic:{ problems:[
      {q:"If your heart beats about 70 times a minute, about how many times does it beat in 10 minutes?", type:"text", answer:"700"},
      {q:"Pattern: heart pumps blood to lungs, lungs add oxygen, blood returns to ___?", type:"mc", choices:["The heart","The stomach","The brain only"], answer:"The heart"}
    ]}
},
{
  id:28, month:2, week:6, title:"Triangles & Quadrilaterals",
  flavor:"Spirit shields come in many shapes — learn to classify triangles and quadrilaterals.",
  math:{ skill:"Classifying triangles & quadrilaterals",
    problems:[
      {q:"A triangle with all 3 sides equal is called:", type:"mc", choices:["Equilateral","Scalene","Isosceles"], answer:"Equilateral"},
      {q:"A quadrilateral with 4 equal sides and 4 right angles is a:", type:"mc", choices:["Square","Trapezoid","Rhombus (not a square)"], answer:"Square"},
      {q:"A triangle with exactly 2 equal sides is called:", type:"mc", choices:["Isosceles","Equilateral","Scalene"], answer:"Isosceles"}
    ]},
  science:{ topic:"Light & Color",
    fact:"White light is made of all colors of the rainbow. When light passes through a prism or raindrops, it splits into colors — that's how rainbows form.",
    problems:[
      {q:"A rainbow forms when light passes through what?", type:"mc", choices:["Water droplets","Solid rock","Metal"], answer:"Water droplets"},
      {q:"White light is actually made of:", type:"mc", choices:["All the colors combined","No color at all","Only blue light"], answer:"All the colors combined"}
    ]},
  writing:{ prompt:"Describe a magical rainbow-colored spirit shield shaped from triangles and squares. What powers does each shape give it?", minWords:50},
  empathy:{ scenario:"Everyone on your team has a 'shape' of strength — some bold like triangles, some steady like squares.",
    prompt:"Write about your own strength and one teammate's different strength, and how they complement each other."},
  logic:{ problems:[
      {q:"Which shape always has 4 right angles: square, rhombus, or trapezoid?", type:"mc", choices:["Square","Rhombus","Trapezoid"], answer:"Square"},
      {q:"How many triangles can you make by drawing one diagonal line in a square?", type:"text", answer:"2"}
    ]}
},
{
  id:29, month:2, week:6, title:"Percent Intro",
  flavor:"Spirit power can also be measured in percentages — a new way to compare strength.",
  math:{ skill:"Intro to percent (out of 100)",
    problems:[
      {q:"What percent is 50/100?", type:"text", answer:"50%"},
      {q:"What percent is 1/4? (hint: 1/4 = 25/100)", type:"text", answer:"25%"},
      {q:"If a hunter scores 80 out of 100 on a trial, what percent did they get?", type:"text", answer:"80%"}
    ]},
  science:{ topic:"Climate vs. Weather",
    fact:"Weather is what's happening outside right now (like rain today). Climate is the average weather pattern over many years in a region.",
    problems:[
      {q:"'It's sunny today' describes:", type:"mc", choices:["Weather","Climate"], answer:"Weather"},
      {q:"'This region is usually hot and dry every year' describes:", type:"mc", choices:["Climate","Weather"], answer:"Climate"}
    ]},
  writing:{ prompt:"Write an expository (informational) paragraph explaining the difference between weather and climate, in your own words, using a Spirit Academy example.", minWords:45},
  empathy:{ scenario:"Just like weather changes day to day, your mood changes too — but people sometimes judge you only by a bad day.",
    prompt:"Write about how you'd want to be understood on a bad day, and how you could extend that same understanding to others."},
  logic:{ problems:[
      {q:"If 100% is full spirit power and a hunter is at 75%, how much power do they have left to gain to reach full?", type:"text", answer:"25%"},
      {q:"Which is bigger: 60% or 3/5? (hint: 3/5 = 60%)", type:"mc", choices:["Equal","60% is bigger","3/5 is bigger"], answer:"Equal"}
    ]}
},
{
  id:30, month:2, week:6, title:"Boss Battle: Week 6 Trial",
  flavor:"Fractions, shapes, and percentages collide in this week's Guardian battle!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"2/3 × 9 = ?", type:"text", answer:"6"},
      {q:"How many 1/2s are in 5?", type:"text", answer:"10"},
      {q:"What percent is 3/4?", type:"text", answer:"75%"},
      {q:"A triangle with no equal sides is called:", type:"mc", choices:["Scalene","Equilateral","Isosceles"], answer:"Scalene"}
    ]},
  science:{ topic:"Week 6 Science Review",
    fact:"This week: digestion, circulation, light/color, and climate vs weather.",
    problems:[
      {q:"What pumps blood through your body?", type:"mc", choices:["The heart","The lungs","The stomach"], answer:"The heart"},
      {q:"What do we call the long-term weather pattern of a region?", type:"mc", choices:["Climate","Forecast","Temperature"], answer:"Climate"}
    ]},
  writing:{ prompt:"Write the next saga chapter: a Guardian made of living rainbow light challenges your trainee to a percent-based puzzle battle. How does your trainee solve it and win?", minWords:65},
  empathy:{ scenario:"Your team is at the halfway point of Realm 2 and motivation is dipping.",
    prompt:"Write a message reminding your team how far they've come and why finishing strong matters."},
  logic:{ problems:[
      {q:"The rainbow Guardian has 5 light orbs, each worth 20% of its power. How many orbs must you destroy to remove 100%?", type:"text", answer:"5"},
      {q:"Riddle: What can travel around the world while staying in one corner?", type:"mc", choices:["A stamp","A bird","A ship"], answer:"A stamp"}
    ]}
},

// ===================== WEEK 7 =====================
{
  id:31, month:2, week:7, title:"Order of Operations",
  flavor:"Spirit spells must be cast in the correct order, or chaos erupts. Learn PEMDAS.",
  math:{ skill:"Order of operations (PEMDAS, no exponents)",
    problems:[
      {q:"3 + 4 × 2 = ?", type:"text", answer:"11"},
      {q:"(3 + 4) × 2 = ?", type:"text", answer:"14"},
      {q:"10 − 2 × 3 = ?", type:"text", answer:"4"},
      {q:"(10 − 2) × 3 = ?", type:"text", answer:"24"}
    ]},
  science:{ topic:"Earth's Layers",
    fact:"Earth has 4 main layers: the crust (where we live), the mantle (hot, flowing rock), the outer core (liquid metal), and the inner core (solid metal).",
    problems:[
      {q:"Which layer of Earth do humans live on?", type:"mc", choices:["Crust","Mantle","Core"], answer:"Crust"},
      {q:"What is the innermost layer of Earth made of?", type:"mc", choices:["Solid metal","Liquid rock","Gas"], answer:"Solid metal"}
    ]},
  writing:{ prompt:"Write a story where casting a spell out of order causes a funny disaster at the Academy. What goes wrong, and how is it fixed?", minWords:55},
  empathy:{ scenario:"In group work, doing steps out of order caused a mess, and one teammate is getting blamed unfairly.",
    prompt:"Write how you'd step in to make sure the blame is shared fairly and the team learns calmly from the mistake."},
  logic:{ problems:[
      {q:"5 + 3 × (2 + 1) = ?", type:"text", answer:"14"},
      {q:"Why does order matter in math operations — give one real-life example where doing things in the wrong order causes a problem.", type:"text", answer:"open"}
    ]}
},
{
  id:32, month:2, week:7, title:"Intro to Variables",
  flavor:"A mystery spirit power 'x' hides in every equation. Learn to solve for it.",
  math:{ skill:"Solving simple one-step equations",
    problems:[
      {q:"x + 5 = 12. What is x?", type:"text", answer:"7"},
      {q:"x − 4 = 9. What is x?", type:"text", answer:"13"},
      {q:"3x = 21. What is x?", type:"text", answer:"7"},
      {q:"x ÷ 4 = 5. What is x?", type:"text", answer:"20"}
    ]},
  science:{ topic:"Volcanoes & Earthquakes",
    fact:"Volcanoes erupt when melted rock (magma) pushes up through Earth's crust. Earthquakes happen when giant rock plates beneath the crust shift suddenly.",
    problems:[
      {q:"Melted rock under the Earth's surface is called:", type:"mc", choices:["Magma","Lava","Ash"], answer:"Magma"},
      {q:"Earthquakes are usually caused by:", type:"mc", choices:["Shifting rock plates","Strong wind","Heavy rain"], answer:"Shifting rock plates"}
    ]},
  writing:{ prompt:"Write a descriptive scene of an erupting spirit volcano at the Academy's training grounds and how the trainees react.", minWords:55},
  empathy:{ scenario:"An unexpected 'eruption' of stress happens — a teammate suddenly snaps at the group during a stressful drill.",
    prompt:"Write how you'd respond in the moment, and how you might check in with them after things calm down."},
  logic:{ problems:[
      {q:"If x represents an unknown number of trainees and x + 3 = 10, how many trainees (x) are there?", type:"text", answer:"7"},
      {q:"Which is NOT a sign of an erupting volcano: smoke, lava, sudden snowfall?", type:"mc", choices:["Smoke","Lava","Sudden snowfall"], answer:"Sudden snowfall"}
    ]}
},
{
  id:33, month:2, week:7, title:"Negative Numbers Intro",
  flavor:"Some spirit energy dips below zero. Learn to navigate negative numbers.",
  math:{ skill:"Intro to negative numbers & number lines",
    problems:[
      {q:"Which is colder: -5°F or 3°F?", type:"mc", choices:["-5°F","3°F","Same"], answer:"-5°F"},
      {q:"On a number line, what is 3 less than 1? (1 - 3)", type:"text", answer:"-2"},
      {q:"What is -4 + 6?", type:"text", answer:"2"},
      {q:"What is -2 − 3?", type:"text", answer:"-5"}
    ]},
  science:{ topic:"Temperature & Thermometers",
    fact:"Thermometers measure temperature in degrees, often Fahrenheit (°F) or Celsius (°C). Water freezes at 0°C (32°F) and boils at 100°C (212°F).",
    problems:[
      {q:"At what Celsius temperature does water freeze?", type:"text", answer:"0"},
      {q:"At what Celsius temperature does water boil?", type:"text", answer:"100"}
    ]},
  writing:{ prompt:"Write a scene set in the Academy's icy 'Negative Zone' training realm, where temperatures drop below zero. How do trainees stay warm and focused?", minWords:55},
  empathy:{ scenario:"A teammate is having a rough ('below zero') emotional day and snaps at you unfairly.",
    prompt:"Write how you could respond without escalating things, while still standing up for yourself respectfully."},
  logic:{ problems:[
      {q:"If a hunter's energy is at -3 and they gain 8, what's their new energy?", type:"text", answer:"5"},
      {q:"Order from coldest to warmest: -10°, 5°, -2°. Which is coldest?", type:"text", answer:"-10"}
    ]}
},
{
  id:34, month:2, week:7, title:"Estimation & Rounding Mastery",
  flavor:"A wise hunter can estimate spirit power quickly without exact numbers.",
  math:{ skill:"Estimation strategies",
    problems:[
      {q:"Estimate: 489 + 512 (round each to nearest hundred first)", type:"text", answer:"1000"},
      {q:"Estimate: 78 × 21 (round to nearest ten: 80×20)", type:"text", answer:"1600"},
      {q:"Round 8,499 to the nearest thousand.", type:"text", answer:"8000"}
    ]},
  science:{ topic:"Conservation of Energy",
    fact:"Energy can't be created or destroyed, only changed from one form to another. This is called the law of conservation of energy.",
    problems:[
      {q:"According to this law, energy can be:", type:"mc", choices:["Changed from one form to another","Created from nothing","Destroyed completely"], answer:"Changed from one form to another"},
      {q:"A spinning windmill turns wind energy into:", type:"mc", choices:["Electrical energy","Nothing, it's lost","Sound only"], answer:"Electrical energy"}
    ]},
  writing:{ prompt:"Write an expository paragraph explaining, in your own words, why energy can't just disappear — use an example from your own life (like a swing or a bike).", minWords:45},
  empathy:{ scenario:"A teammate feels like all their effort in training is 'wasted' because they're not seeing results yet.",
    prompt:"Write an encouraging response explaining how effort is never really wasted, even when progress is slow (like energy, it transforms, it doesn't disappear)."},
  logic:{ problems:[
      {q:"Quick estimate: about how much is 297 + 305? (round to nearest hundred)", type:"text", answer:"600"},
      {q:"True or False: estimation is useful for checking if an exact answer makes sense.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:35, month:2, week:7, title:"Boss Battle: Week 7 Trial",
  flavor:"Order of operations, variables, negative numbers, and estimation all collide!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"4 + 6 × 2 = ?", type:"text", answer:"16"},
      {q:"x + 9 = 15. What is x?", type:"text", answer:"6"},
      {q:"-3 + 7 = ?", type:"text", answer:"4"},
      {q:"Estimate 612 + 398 to the nearest hundred each, then add.", type:"text", answer:"1000"}
    ]},
  science:{ topic:"Week 7 Science Review",
    fact:"This week: Earth's layers, volcanoes/earthquakes, temperature, and conservation of energy.",
    problems:[
      {q:"What is the outermost layer of Earth called?", type:"mc", choices:["Crust","Core","Mantle"], answer:"Crust"},
      {q:"Energy can change form but never:", type:"mc", choices:["Be destroyed","Move","Heat things"], answer:"Be destroyed"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your trainee must solve a variable-based puzzle lock buried deep in Earth's crust to access the Week 7 Guardian's chamber.", minWords:65},
  empathy:{ scenario:"Halfway through a tough week, two teammates had a small falling-out but haven't talked about it since.",
    prompt:"Write how you might gently help them reconnect before it becomes a bigger issue."},
  logic:{ problems:[
      {q:"The Guardian's vault needs x where 2x − 4 = 10. What is x?", type:"text", answer:"7"},
      {q:"Riddle: What has a neck but no head?", type:"mc", choices:["A bottle","A shirt","A road"], answer:"A bottle"}
    ]}
},

// ===================== WEEK 8 =====================
{
  id:36, month:2, week:8, title:"Multiplying Decimals",
  flavor:"Decimal spirit energy can be multiplied for amplified effects.",
  math:{ skill:"Multiplying decimals by whole numbers",
    problems:[
      {q:"0.5 × 4 = ?", type:"text", answer:"2"},
      {q:"1.2 × 3 = ?", type:"text", answer:"3.6"},
      {q:"2.5 × 2 = ?", type:"text", answer:"5"},
      {q:"0.25 × 4 = ?", type:"text", answer:"1"}
    ]},
  science:{ topic:"Adaptations & Survival",
    fact:"Animals have adaptations — special traits that help them survive, like camouflage, sharp claws, or thick fur for cold climates.",
    problems:[
      {q:"A polar bear's thick fur is an adaptation for:", type:"mc", choices:["Staying warm in cold climates","Swimming faster","Seeing in the dark"], answer:"Staying warm in cold climates"},
      {q:"Camouflage helps an animal:", type:"mc", choices:["Hide from predators or prey","Run faster","Breathe underwater"], answer:"Hide from predators or prey"}
    ]},
  writing:{ prompt:"Invent a spirit creature with 3 unique adaptations that help it survive in its environment. Describe it and explain why each adaptation helps.", minWords:55},
  empathy:{ scenario:"Everyone on your team has different 'adaptations' (strengths) — some are fast, some are clever, some are kind.",
    prompt:"Write about an adaptation/strength you have that helps your team, and one you admire in a teammate."},
  logic:{ problems:[
      {q:"If a creature's power doubles (×2) every level, and it starts at 1.5, what is its power at level 2?", type:"text", answer:"3"},
      {q:"Which is NOT an adaptation: sharp claws, thick fur, a backpack?", type:"mc", choices:["Sharp claws","Thick fur","A backpack"], answer:"A backpack"}
    ]}
},
{
  id:37, month:2, week:8, title:"Dividing Decimals",
  flavor:"Split decimal-based spirit fuel evenly among your squad.",
  math:{ skill:"Dividing decimals by whole numbers",
    problems:[
      {q:"4.8 ÷ 4 = ?", type:"text", answer:"1.2"},
      {q:"9.6 ÷ 3 = ?", type:"text", answer:"3.2"},
      {q:"7.5 ÷ 5 = ?", type:"text", answer:"1.5"}
    ]},
  science:{ topic:"Migration & Hibernation",
    fact:"Some animals migrate (travel long distances) to find food or warmth, while others hibernate (sleep through winter) to conserve energy.",
    problems:[
      {q:"A bear sleeping through winter to save energy is called:", type:"mc", choices:["Hibernation","Migration","Camouflage"], answer:"Hibernation"},
      {q:"Birds flying south for the winter is an example of:", type:"mc", choices:["Migration","Hibernation","Adaptation only"], answer:"Migration"}
    ]},
  writing:{ prompt:"Write a narrative about a spirit creature preparing to migrate across the realms before winter. What challenges does it face on the journey?", minWords:55},
  empathy:{ scenario:"A teammate is moving to a different training squad (like a migration) and the group is sad to see them go.",
    prompt:"Write a kind goodbye message your team could give them, focused on what you'll all remember."},
  logic:{ problems:[
      {q:"If a flock of 7.5 (rounded) spirit birds splits evenly into groups for a journey, and there are 15 birds total split into groups of 5, how many groups?", type:"text", answer:"3"},
      {q:"Which animal behavior saves energy by sleeping all winter?", type:"mc", choices:["Hibernation","Migration","Camouflage"], answer:"Hibernation"}
    ]}
},
{
  id:38, month:2, week:8, title:"Intro to Ratios",
  flavor:"Compare spirit power between two forces using ratios.",
  math:{ skill:"Intro to ratios",
    problems:[
      {q:"If there are 3 fire hunters for every 2 water hunters, write this ratio (fire:water).", type:"text", answer:"3:2"},
      {q:"A recipe ratio is 2 cups flour to 1 cup sugar. If you use 4 cups flour, how much sugar (keeping the ratio)?", type:"text", answer:"2"},
      {q:"In a team of 10, if the ratio of boys to girls is 1:1, how many girls are there?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Predator & Prey Relationships",
    fact:"Predators hunt and eat prey. This relationship keeps ecosystems balanced — if predators disappear, prey populations can grow too large.",
    problems:[
      {q:"An animal that hunts other animals for food is called a:", type:"mc", choices:["Predator","Prey","Producer"], answer:"Predator"},
      {q:"If all the predators disappeared from an ecosystem, what would likely happen to prey populations?", type:"mc", choices:["They'd grow too large","They'd disappear too","Nothing would change"], answer:"They'd grow too large"}
    ]},
  writing:{ prompt:"Write a balanced short story about a predator spirit creature and a prey spirit creature, showing both sides without making either one 'the villain.'", minWords:55},
  empathy:{ scenario:"In a debate-style class activity, two teammates take opposing sides and start to take it personally.",
    prompt:"Write how you'd remind them that disagreeing on ideas doesn't mean disliking each other."},
  logic:{ problems:[
      {q:"If the ratio of XP earned to quests done is always 20:1, how much XP from 5 quests?", type:"text", answer:"100"},
      {q:"True or False: predator-prey relationships help keep ecosystems balanced.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:39, month:2, week:8, title:"Probability Basics",
  flavor:"Even hunters must understand the odds — intro to probability.",
  math:{ skill:"Basic probability (likely, unlikely, certain)",
    problems:[
      {q:"If a bag has 5 red gems and 5 blue gems, what is the probability of pulling a red gem? (as a fraction)", type:"text", answer:"5/10"},
      {q:"If a die has 6 sides numbered 1-6, what is the probability of rolling a 4?", type:"text", answer:"1/6"},
      {q:"If a bag has only blue gems, is pulling a red gem certain, impossible, or likely?", type:"mc", choices:["Impossible","Certain","Likely"], answer:"Impossible"}
    ]},
  science:{ topic:"Genetics & Traits Basics",
    fact:"Living things inherit traits from their parents through genes, like eye color or fur pattern. Some traits are inherited, others are learned.",
    problems:[
      {q:"Eye color is an example of a trait that is:", type:"mc", choices:["Inherited from parents","Learned from school","Random each day"], answer:"Inherited from parents"},
      {q:"Knowing how to ride a bike is an example of a:", type:"mc", choices:["Learned skill","Inherited trait"], answer:"Learned skill"}
    ]},
  writing:{ prompt:"Write about a spirit creature that inherited a special trait from its parent. How did that trait help (or challenge) it during training?", minWords:50},
  empathy:{ scenario:"A teammate was born with a trait (like being shorter or needing glasses) that some others tease them about.",
    prompt:"Write what you'd say to stand up for them kindly and firmly."},
  logic:{ problems:[
      {q:"If you have a 1/4 chance of drawing a rare card, about how many draws would you expect to need to get one (on average)?", type:"text", answer:"4"},
      {q:"Which is more likely: rolling an even number on a 6-sided die, or rolling a 6 exactly?", type:"mc", choices:["Rolling an even number","Rolling a 6 exactly","Equal"], answer:"Rolling an even number"}
    ]}
},
{
  id:40, month:2, week:8, title:"Boss Battle: Realm 2 Finale",
  flavor:"The Realm 2 Grand Guardian rises! Combine ratios, probability, decimals, and more to claim victory!",
  math:{ skill:"Month 2 cumulative review",
    problems:[
      {q:"1.5 × 3 = ?", type:"text", answer:"4.5"},
      {q:"If the ratio of hunters to guardians is 4:1 and there are 4 guardians, how many hunters?", type:"text", answer:"16"},
      {q:"What is the probability of flipping heads on a fair coin?", type:"text", answer:"1/2"},
      {q:"8.4 ÷ 4 = ?", type:"text", answer:"2.1"}
    ]},
  science:{ topic:"Month 2 Science Grand Review",
    fact:"You explored space, body systems, light, climate, Earth's layers, energy conservation, adaptations, migration, predator-prey relationships, and genetics!",
    problems:[
      {q:"What organ system includes the heart and blood vessels?", type:"mc", choices:["Circulatory system","Digestive system","Skeletal system"], answer:"Circulatory system"},
      {q:"A trait passed down from parents is called:", type:"mc", choices:["Inherited","Learned","Random"], answer:"Inherited"}
    ]},
  writing:{ prompt:"Write the grand finale of Realm 2: your trainee and squad use ratios, probability, and everything they've learned this month to defeat the Realm 2 Grand Guardian. Include a clear beginning, middle, climax, and resolution.", minWords:85},
  empathy:{ scenario:"Realm 2 is complete and your squad has grown a lot — but also faced real conflicts this month.",
    prompt:"Write a reflection: what's one conflict your team handled well this month, and what did you learn about communication from it?"},
  logic:{ problems:[
      {q:"The Grand Guardian has a 1/5 chance of dropping a legendary item each hit. About how many hits before you'd expect one drop?", type:"text", answer:"5"},
      {q:"Final riddle of Realm 2: What has many keys, lives in your home, but plays no music?", type:"mc", choices:["A keyboard (computer)","A piano","A lock"], answer:"A keyboard (computer)"}
    ]}
},

// ===================== REALM 3 / MONTH 3 — WEEK 9 =====================
{
  id:41, month:3, week:9, title:"Realm 3: Algebraic Expressions",
  flavor:"Welcome to Realm 3! Here, spirit spells are written as algebraic expressions.",
  math:{ skill:"Writing & evaluating simple expressions",
    problems:[
      {q:"If x = 5, what is x + 7?", type:"text", answer:"12"},
      {q:"If y = 4, what is 3y?", type:"text", answer:"12"},
      {q:"Write an expression for 'a number n plus 8'.", type:"text", answer:"n+8"},
      {q:"If x = 6, what is 2x − 3?", type:"text", answer:"9"}
    ]},
  science:{ topic:"Elements & Compounds",
    fact:"An element is a pure substance made of one type of atom (like oxygen). A compound is two or more elements chemically combined (like water, H2O).",
    problems:[
      {q:"Water (H2O) is an example of a:", type:"mc", choices:["Compound","Element","Mixture only"], answer:"Compound"},
      {q:"Oxygen by itself is an example of a:", type:"mc", choices:["Element","Compound"], answer:"Element"}
    ]},
  writing:{ prompt:"Write a short story where your trainee discovers that spirit spells are secretly algebraic formulas. How do they 'solve' their first real spell?", minWords:55},
  empathy:{ scenario:"A new teammate from a different training academy speaks a different first language and is shy about it.",
    prompt:"Write 3 ways you could communicate and connect with them even with a language barrier."},
  logic:{ problems:[
      {q:"If n + 4 = 10, what is n?", type:"text", answer:"6"},
      {q:"Which is a compound: salt water, oxygen gas, or table salt (NaCl)?", type:"mc", choices:["Table salt (NaCl)","Oxygen gas","Salt water"], answer:"Table salt (NaCl)"}
    ]}
},
{
  id:42, month:3, week:9, title:"3D Shapes & Volume",
  flavor:"Spirit vaults are 3D — learn to calculate their volume.",
  math:{ skill:"Volume of rectangular prisms (V=l×w×h)",
    problems:[
      {q:"A vault is 4m long, 3m wide, 2m tall. What is its volume?", type:"text", answer:"24"},
      {q:"A box is 5cm × 5cm × 5cm. What is its volume?", type:"text", answer:"125"},
      {q:"A crate is 6 × 2 × 3. What is its volume?", type:"text", answer:"36"}
    ]},
  science:{ topic:"States of Matter Deep Dive: Density",
    fact:"Density measures how tightly packed matter is. Objects denser than water sink; less dense objects float. Ice floats because it's slightly less dense than liquid water.",
    problems:[
      {q:"Why does ice float on water?", type:"mc", choices:["It's less dense than water","It's heavier than water","It's a gas"], answer:"It's less dense than water"},
      {q:"An object that sinks in water is probably:", type:"mc", choices:["Denser than water","Less dense than water","The same density"], answer:"Denser than water"}
    ]},
  writing:{ prompt:"Describe a hidden 3D spirit vault filled with treasure. What shape is it, how big, and what's inside?", minWords:50},
  empathy:{ scenario:"A teammate feels 'small' (overlooked) compared to flashier teammates, even though their contributions matter just as much.",
    prompt:"Write how you'd point out their specific value to the team in a genuine way."},
  logic:{ problems:[
      {q:"If a vault's volume is 60 and its length×width is 12, what is its height?", type:"text", answer:"5"},
      {q:"Which has greater volume: a 2×2×2 box or a 3×3×1 box?", type:"mc", choices:["2×2×2 (=8)","3×3×1 (=9)","Equal"], answer:"3×3×1 (=9)"}
    ]}
},
{
  id:43, month:3, week:9, title:"Mean, Median & Mode",
  flavor:"Analyze your squad's training scores using statistics.",
  math:{ skill:"Mean, median, mode (intro)",
    problems:[
      {q:"Scores: 4, 6, 8. What is the mean (average)?", type:"text", answer:"6"},
      {q:"Scores: 2, 4, 4, 7, 9. What is the mode (most common)?", type:"text", answer:"4"},
      {q:"Scores (sorted): 3, 5, 8. What is the median (middle)?", type:"text", answer:"5"}
    ]},
  science:{ topic:"The Nervous System",
    fact:"Your nervous system (brain, spinal cord, nerves) sends electrical signals so your body can sense, think, and react quickly.",
    problems:[
      {q:"What organ is the control center of your nervous system?", type:"mc", choices:["The brain","The heart","The stomach"], answer:"The brain"},
      {q:"Nerves send signals using:", type:"mc", choices:["Electrical signals","Sound waves","Light beams"], answer:"Electrical signals"}
    ]},
  writing:{ prompt:"Write a report-style paragraph analyzing your squad's (imaginary) training scores this week. What does the average tell you about how the team is doing?", minWords:50},
  empathy:{ scenario:"One teammate's training score this week was way below 'average' and they feel discouraged comparing themselves to others.",
    prompt:"Write encouragement that focuses on their personal growth, not just comparing them to the group average."},
  logic:{ problems:[
      {q:"Scores: 5, 5, 5, 10. What's the mode?", type:"text", answer:"5"},
      {q:"If the mean of 3 numbers is 7, and two of them are 6 and 8, what is the third number?", type:"text", answer:"7"}
    ]}
},
{
  id:44, month:3, week:9, title:"Multi-Step Real-World Problems",
  flavor:"Real missions combine many skills — multi-step problems with money, time, and measurement.",
  math:{ skill:"Multi-step real-world word problems",
    problems:[
      {q:"A hunter buys 3 potions at $4 each and pays with a $20 bill. How much change do they get?", type:"text", answer:"8"},
      {q:"A training session starts at 2:00pm and lasts 1 hour 45 minutes. What time does it end?", type:"text", answer:"3:45pm"},
      {q:"A squad walks 3.5 miles, then 2.25 more miles. How far did they walk total?", type:"text", answer:"5.75"}
    ]},
  science:{ topic:"The Respiratory System",
    fact:"Your lungs take in oxygen and release carbon dioxide every time you breathe, supplying your blood (and body) with the oxygen it needs.",
    problems:[
      {q:"What gas do your lungs take in when you breathe?", type:"mc", choices:["Oxygen","Carbon dioxide","Nitrogen only"], answer:"Oxygen"},
      {q:"What gas do you breathe out?", type:"mc", choices:["Carbon dioxide","Oxygen only","Helium"], answer:"Carbon dioxide"}
    ]},
  writing:{ prompt:"Write a step-by-step planning guide for a full day of training (including time for meals, practice, and rest) — like a real schedule your trainee would follow.", minWords:50},
  empathy:{ scenario:"You and your teammates are planning a group schedule, but everyone wants different amounts of break time.",
    prompt:"Write how you'd negotiate a fair schedule that works for the whole group."},
  logic:{ problems:[
      {q:"If a mission takes 45 minutes and starts at 1:15pm, what time does it end?", type:"text", answer:"2:00pm"},
      {q:"A hunter has $15, spends $6, then earns $9. How much money now?", type:"text", answer:"18"}
    ]}
},
{
  id:45, month:3, week:9, title:"Boss Battle: Week 9 Trial",
  flavor:"Algebra, volume, statistics, and real-world math all collide in this Guardian battle!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"If x = 3, what is 4x + 2?", type:"text", answer:"14"},
      {q:"A box is 2×3×4. What is its volume?", type:"text", answer:"24"},
      {q:"Scores 6,7,8: what's the mean?", type:"text", answer:"7"},
      {q:"A trainee spends $12 of their $30. How much is left?", type:"text", answer:"18"}
    ]},
  science:{ topic:"Week 9 Science Review",
    fact:"This week: elements/compounds, density, the nervous system, and the respiratory system.",
    problems:[
      {q:"What system includes your brain and nerves?", type:"mc", choices:["Nervous system","Digestive system","Skeletal system"], answer:"Nervous system"},
      {q:"What do your lungs take in from the air?", type:"mc", choices:["Oxygen","Carbon dioxide","Smoke"], answer:"Oxygen"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your trainee must use an algebraic vault code and calculate volume to unlock the Week 9 Guardian's chamber.", minWords:65},
  empathy:{ scenario:"Your squad has been working hard for 9 weeks straight and someone suggests skipping a tough lesson to relax instead.",
    prompt:"Write how you'd balance respecting everyone's need for rest with still finishing what's important."},
  logic:{ problems:[
      {q:"The Guardian's vault needs 2x + 5 = 17. What is x?", type:"text", answer:"6"},
      {q:"Riddle: What word becomes shorter when you add two letters to it?", type:"mc", choices:["Short","Long","Tiny"], answer:"Short"}
    ]}
},

// ===================== WEEK 10 =====================
{
  id:46, month:3, week:10, title:"Adding & Subtracting Mixed Numbers",
  flavor:"Combine whole spirit power with fractional power — mixed numbers.",
  math:{ skill:"Adding/subtracting mixed numbers (like denominators)",
    problems:[
      {q:"1 1/4 + 2 1/4 = ?", type:"text", answer:"3 2/4"},
      {q:"3 2/5 − 1 1/5 = ?", type:"text", answer:"2 1/5"},
      {q:"2 1/3 + 1 1/3 = ?", type:"text", answer:"3 2/3"}
    ]},
  science:{ topic:"Galaxies & the Universe",
    fact:"Our solar system is part of the Milky Way galaxy, which contains billions of stars. The universe contains billions of galaxies.",
    problems:[
      {q:"What galaxy is our solar system part of?", type:"mc", choices:["The Milky Way","Andromeda","The Sombrero Galaxy"], answer:"The Milky Way"},
      {q:"A galaxy contains many:", type:"mc", choices:["Stars","Single planets only","Oceans"], answer:"Stars"}
    ]},
  writing:{ prompt:"Write a descriptive piece imagining your trainee traveling between galaxies to find a legendary spirit master. What wonders do they see?", minWords:55},
  empathy:{ scenario:"Looking up at the vast universe, a teammate says they feel 'small and unimportant.'",
    prompt:"Write something thoughtful you could say to help them see their own value, even in a huge universe."},
  logic:{ problems:[
      {q:"If a journey takes 2 1/2 days plus 1 1/2 more days, how many days total?", type:"text", answer:"4"},
      {q:"Pattern: Mercury, Venus, Earth, Mars — what comes next?", type:"text", answer:"jupiter"}
    ]}
},
{
  id:47, month:3, week:10, title:"Multiplying Mixed Numbers",
  flavor:"Amplify mixed-number spirit power through multiplication.",
  math:{ skill:"Multiplying mixed numbers by whole numbers",
    problems:[
      {q:"1 1/2 × 4 = ?", type:"text", answer:"6"},
      {q:"2 1/4 × 2 = ?", type:"text", answer:"4 1/2"},
      {q:"1 1/3 × 3 = ?", type:"text", answer:"4"}
    ]},
  science:{ topic:"Gravity",
    fact:"Gravity is a force that pulls objects toward each other. Earth's gravity keeps us on the ground and keeps the Moon orbiting Earth.",
    problems:[
      {q:"What force keeps the Moon orbiting Earth?", type:"mc", choices:["Gravity","Magnetism","Wind"], answer:"Gravity"},
      {q:"Why do objects fall down instead of floating away?", type:"mc", choices:["Earth's gravity pulls them","There's no air","Magnetism"], answer:"Earth's gravity pulls them"}
    ]},
  writing:{ prompt:"Write a narrative about a training exercise where trainees must fight against altered gravity (everything feels 1.5x heavier). How do they adapt?", minWords:55},
  empathy:{ scenario:"Some days everything feels '1.5x heavier' emotionally for a teammate, even if nothing obvious happened.",
    prompt:"Write how you'd check in supportively without assuming you know exactly what's wrong."},
  logic:{ problems:[
      {q:"If normal weight is 50 and gravity makes things 1.5x heavier, what's the new weight?", type:"text", answer:"75"},
      {q:"True or False: gravity only exists on Earth.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:48, month:3, week:10, title:"Intro to Coding Logic",
  flavor:"Spirit machines run on logical sequences, just like computer code. Learn the basics.",
  math:{ skill:"Sequencing & algorithmic thinking",
    problems:[
      {q:"If a robot's instructions are: move forward 3, turn right, move forward 2 — how many total forward steps does it take?", type:"text", answer:"5"},
      {q:"If a loop repeats 'jump' 4 times, how many jumps happen?", type:"text", answer:"4"},
      {q:"A sequence does: add 2, then double the result. Starting at 3, what's the final number?", type:"text", answer:"10"}
    ]},
  science:{ topic:"How Computers 'Think'",
    fact:"Computers follow precise step-by-step instructions called algorithms. They don't 'think' on their own — they follow exactly what they're programmed to do.",
    problems:[
      {q:"A step-by-step set of instructions a computer follows is called an:", type:"mc", choices:["Algorithm","Element","Ecosystem"], answer:"Algorithm"},
      {q:"Computers do what programmers tell them, or do they think for themselves?", type:"mc", choices:["They follow instructions exactly","They think completely independently"], answer:"They follow instructions exactly"}
    ]},
  writing:{ prompt:"Write step-by-step 'code' instructions (in plain English) for a spirit robot guardian to patrol the Academy halls and report intruders.", minWords:45},
  empathy:{ scenario:"A teammate gives instructions that are confusing, and the team ends up making mistakes because of it.",
    prompt:"Write how you'd kindly ask for clearer instructions without making them feel bad about it."},
  logic:{ problems:[
      {q:"A sequence: start at 2, then 'triple it, then add 1' — what's the result?", type:"text", answer:"7"},
      {q:"If 'repeat 3 times: add 5' starts at 0, what's the final number?", type:"text", answer:"15"}
    ]}
},
{
  id:49, month:3, week:10, title:"Logic Grids & Deduction",
  flavor:"True hunters use deduction to solve mysteries. Practice logic grid puzzles.",
  math:{ skill:"Deductive reasoning puzzles",
    problems:[
      {q:"Three hunters (Ana, Bo, Cal) each have a different power: fire, water, wind. Ana doesn't have fire or water. What power does Ana have?", type:"mc", choices:["Wind","Fire","Water"], answer:"Wind"},
      {q:"If all squares are rectangles, and this shape is a square, is it definitely a rectangle?", type:"mc", choices:["Yes","No","Cannot tell"], answer:"Yes"},
      {q:"If no cats are reptiles, and Whiskers is a cat, is Whiskers a reptile?", type:"mc", choices:["No","Yes","Cannot tell"], answer:"No"}
    ]},
  science:{ topic:"Investigating Evidence",
    fact:"Scientists and detectives both use evidence and logical reasoning to draw conclusions, ruling out possibilities one at a time.",
    problems:[
      {q:"If evidence rules out 2 of 3 suspects, what can you conclude?", type:"mc", choices:["The remaining suspect is most likely","Nothing can be concluded","All 3 are guilty"], answer:"The remaining suspect is most likely"},
      {q:"Good scientific conclusions are based on:", type:"mc", choices:["Evidence","Guessing","Popularity"], answer:"Evidence"}
    ]},
  writing:{ prompt:"Write a short mystery story where your trainee must use clues and deduction to figure out who stole a spirit relic from the Academy vault.", minWords:60},
  empathy:{ scenario:"You jumped to a conclusion about why a teammate seemed upset, but you were wrong about the reason.",
    prompt:"Write how you'd own that mistake and ask instead of assuming next time."},
  logic:{ problems:[
      {q:"Four suspects, only one lies. A says 'B did it.' B says 'I didn't do it.' C says 'A is lying.' If only one statement is false, who is most likely guilty? (Think it through; answer B or A)", type:"mc", choices:["B","A","C","D"], answer:"B"},
      {q:"If all Guardians wear gold armor, and this figure wears silver armor, is it a Guardian?", type:"mc", choices:["No","Yes","Cannot tell"], answer:"No"}
    ]}
},
{
  id:50, month:3, week:10, title:"Boss Battle: Week 10 Trial",
  flavor:"Mixed numbers, coding logic, and deduction collide in this milestone battle!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"2 1/2 + 1 1/2 = ?", type:"text", answer:"4"},
      {q:"1 1/4 × 2 = ?", type:"text", answer:"2 1/2"},
      {q:"A loop repeats 'add 3' five times starting at 0. Final number?", type:"text", answer:"15"},
      {q:"If no hunters fear shadows, and Kai fears shadows, is Kai a hunter?", type:"mc", choices:["No","Yes","Cannot tell"], answer:"No"}
    ]},
  science:{ topic:"Week 10 Science Review",
    fact:"This week: galaxies, gravity, computer algorithms, and evidence-based reasoning.",
    problems:[
      {q:"What force keeps planets orbiting the Sun?", type:"mc", choices:["Gravity","Wind","Magnetism"], answer:"Gravity"},
      {q:"A step-by-step computer instruction set is called a(n):", type:"mc", choices:["Algorithm","Galaxy","Hypothesis"], answer:"Algorithm"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your trainee uses deduction and a coded algorithm to solve the Week 10 Guardian's riddle vault.", minWords:65},
  empathy:{ scenario:"You're now halfway through Realm 3 — your squad has solved a lot of mysteries together but trust has been tested at times.",
    prompt:"Write about a time trusting a teammate's word (even without full proof) helped your team succeed."},
  logic:{ problems:[
      {q:"The Guardian's riddle: 'I'm tall when young, short when old.' What am I?", type:"mc", choices:["A candle","A tree","A mountain"], answer:"A candle"},
      {q:"If a vault code follows 'double then subtract 3' starting at 5, what's the result?", type:"text", answer:"7"}
    ]}
},

// ===================== WEEK 11 =====================
{
  id:51, month:3, week:11, title:"Comparing & Ordering Decimals",
  flavor:"Precisely rank spirit energy readings using decimals.",
  math:{ skill:"Comparing and ordering decimals",
    problems:[
      {q:"Order from least to greatest: 0.45, 0.4, 0.5 — what is least?", type:"text", answer:"0.4"},
      {q:"Which is greater: 0.625 or 0.62?", type:"mc", choices:["0.625","0.62","Equal"], answer:"0.625"},
      {q:"Order from greatest to least: 1.2, 1.02, 1.25 — what is greatest?", type:"text", answer:"1.25"}
    ]},
  science:{ topic:"Pollution & Conservation",
    fact:"Pollution (litter, chemicals, smoke) harms ecosystems. Conservation means protecting natural resources so they last for future generations.",
    problems:[
      {q:"Recycling helps reduce:", type:"mc", choices:["Pollution and waste","Gravity","Photosynthesis"], answer:"Pollution and waste"},
      {q:"Conservation means:", type:"mc", choices:["Protecting natural resources","Wasting resources","Ignoring nature"], answer:"Protecting natural resources"}
    ]},
  writing:{ prompt:"Write a persuasive letter to the Academy council asking them to start a recycling and conservation program for the training grounds. Give at least 2 strong reasons.", minWords:55},
  empathy:{ scenario:"A teammate litters by accident during an outdoor training session and looks embarrassed when you notice.",
    prompt:"Write how you'd handle it kindly while still caring about doing the right thing for the environment."},
  logic:{ problems:[
      {q:"If pollution levels are measured at 0.45, 0.3, and 0.6 in three areas, which area is cleanest (lowest)?", type:"text", answer:"0.3"},
      {q:"True or False: even small actions like recycling one bottle can add up to a big impact over time.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:52, month:3, week:11, title:"Friction & Motion",
  flavor:"Spirit sleds slow down due to friction. Learn the physics of motion.",
  math:{ skill:"Speed, distance, time relationships (intro)",
    problems:[
      {q:"If a hunter runs 20 miles in 4 hours, what is their speed in miles per hour?", type:"text", answer:"5"},
      {q:"If speed is 10 mph for 3 hours, how far did they travel?", type:"text", answer:"30"},
      {q:"If a trip is 60 miles at 20 mph, how many hours does it take?", type:"text", answer:"3"}
    ]},
  science:{ topic:"Friction",
    fact:"Friction is a force that resists motion between two surfaces touching each other. Rough surfaces create more friction than smooth ones.",
    problems:[
      {q:"Which surface creates more friction: ice or sandpaper?", type:"mc", choices:["Sandpaper","Ice","Same"], answer:"Sandpaper"},
      {q:"Friction generally does what to a moving object?", type:"mc", choices:["Slows it down","Speeds it up","Has no effect"], answer:"Slows it down"}
    ]},
  writing:{ prompt:"Write a narrative about a thrilling spirit-sled race down an icy mountain, describing how friction (or lack of it) affects the race.", minWords:55},
  empathy:{ scenario:"Progress in training sometimes feels slow, like there's 'friction' holding a teammate back, and they're frustrated.",
    prompt:"Write encouraging words about how pushing through resistance (friction) often leads to the most growth."},
  logic:{ problems:[
      {q:"If reducing friction lets a sled go from 10mph to 15mph, how much faster is that?", type:"text", answer:"5"},
      {q:"Which would slide farther on ice: a rubber-soled boot or a smooth metal blade?", type:"mc", choices:["Smooth metal blade","Rubber-soled boot","Same"], answer:"Smooth metal blade"}
    ]}
},
{
  id:53, month:3, week:11, title:"Cultural Awareness & Diversity",
  flavor:"Spirit Academy welcomes hunters from every realm and culture — today's trial is about understanding and respecting differences.",
  math:{ skill:"Data with categories (tally & bar charts)",
    problems:[
      {q:"If a tally shows: Fire ||||, Water |||, Wind ||| | — how many trainees chose Fire?", type:"text", answer:"4"},
      {q:"Using the same data, how many trainees total chose a power?", type:"text", answer:"11"},
      {q:"Which power was chosen the least?", type:"mc", choices:["Water","Fire","Wind"], answer:"Water"}
    ]},
  science:{ topic:"Biodiversity",
    fact:"Biodiversity means having many different species in an ecosystem. High biodiversity usually makes an ecosystem stronger and more resilient.",
    problems:[
      {q:"Biodiversity refers to:", type:"mc", choices:["A variety of different living species","Only one type of animal","The weather"], answer:"A variety of different living species"},
      {q:"An ecosystem with high biodiversity is usually:", type:"mc", choices:["More resilient/stable","Weaker","Unaffected either way"], answer:"More resilient/stable"}
    ]},
  writing:{ prompt:"Write about a Spirit Academy festival celebrating hunters from many different realms and cultures. Describe at least 3 different traditions trainees share with each other.", minWords:55},
  empathy:{ scenario:"A teammate from a different cultural background does something during a celebration that seems unfamiliar to you.",
    prompt:"Write how you'd respond with curiosity and respect instead of judgment."},
  logic:{ problems:[
      {q:"If biodiversity (variety) makes a team stronger, name one reason why a team with different skills beats a team where everyone has the same skill.", type:"text", answer:"open"},
      {q:"Tally check: |||| || means how many?", type:"text", answer:"6"}
    ]}
},
{
  id:54, month:3, week:11, title:"Giving & Receiving Feedback",
  flavor:"True growth requires honest feedback, given and received with respect.",
  math:{ skill:"Interpreting score improvements over time",
    problems:[
      {q:"A hunter's scores: Week1=60, Week2=70, Week3=85. How much did they improve from Week1 to Week3?", type:"text", answer:"25"},
      {q:"What is the average of 60, 70, 85? (round to nearest whole number)", type:"text", answer:"72"},
      {q:"If improvement was +10 each week starting at 50, what's the score after 3 weeks?", type:"text", answer:"80"}
    ]},
  science:{ topic:"Growth Mindset & the Brain",
    fact:"Your brain can grow and form new connections through practice — this is called neuroplasticity. Mistakes actually help your brain learn!",
    problems:[
      {q:"The brain's ability to grow and change with practice is called:", type:"mc", choices:["Neuroplasticity","Gravity","Photosynthesis"], answer:"Neuroplasticity"},
      {q:"According to growth mindset science, mistakes are:", type:"mc", choices:["A normal and helpful part of learning","Something to always avoid","Proof you can't improve"], answer:"A normal and helpful part of learning"}
    ]},
  writing:{ prompt:"Write about a time someone gave you feedback (helpful criticism) that actually helped you improve. How did it feel at first, and how do you feel about it now?", minWords:55},
  empathy:{ scenario:"You need to give a teammate feedback about something they could improve, but you're worried about hurting their feelings.",
    prompt:"Write the feedback you'd give using kind, specific, and helpful language (try the 'sandwich' method: something positive, the helpful suggestion, then encouragement)."},
  logic:{ problems:[
      {q:"If practice helps the brain grow new connections, what's one specific skill you've improved through repeated practice?", type:"text", answer:"open"},
      {q:"A score improves by 5 each week from 50. What's the score after 4 weeks?", type:"text", answer:"70"}
    ]}
},
{
  id:55, month:3, week:11, title:"Boss Battle: Week 11 Trial",
  flavor:"Decimals, friction, diversity, and feedback collide in this week's Guardian challenge!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"Which is greater: 0.7 or 0.65?", type:"mc", choices:["0.7","0.65","Equal"], answer:"0.7"},
      {q:"If speed is 15mph for 2 hours, how far traveled?", type:"text", answer:"30"},
      {q:"Tally |||| ||| = how many?", type:"text", answer:"8"},
      {q:"Scores 50,60,70 — what's the mean?", type:"text", answer:"60"}
    ]},
  science:{ topic:"Week 11 Science Review",
    fact:"This week: pollution/conservation, friction, biodiversity, and growth mindset/neuroplasticity.",
    problems:[
      {q:"What does conservation aim to protect?", type:"mc", choices:["Natural resources","Video games","Buildings only"], answer:"Natural resources"},
      {q:"What force slows down sliding objects?", type:"mc", choices:["Friction","Gravity","Light"], answer:"Friction"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your trainee must give honest feedback to a struggling squadmate right before the Week 11 Guardian battle. How does the feedback change the outcome?", minWords:65},
  empathy:{ scenario:"Your team has learned a lot about respecting differences and giving feedback this week, and now faces its toughest battle yet.",
    prompt:"Write a team huddle speech that brings together everything you've learned about respect and honest communication."},
  logic:{ problems:[
      {q:"The Guardian's weak point opens only when biodiversity (3 different power types) is used together. List 3 different power types you'd bring.", type:"text", answer:"open"},
      {q:"Riddle: What can you catch but not throw?", type:"mc", choices:["A cold","A ball","A fish"], answer:"A cold"}
    ]}
},

// ===================== WEEK 12 =====================
{
  id:56, month:3, week:12, title:"Factors & Multiples",
  flavor:"Every spirit number has hidden factor-allies. Discover factors and multiples.",
  math:{ skill:"Factors & multiples",
    problems:[
      {q:"List all factors of 12.", type:"text", answer:"1,2,3,4,6,12"},
      {q:"What is the greatest common factor (GCF) of 8 and 12?", type:"text", answer:"4"},
      {q:"What is the first common multiple of 3 and 4 (besides 0)?", type:"text", answer:"12"}
    ]},
  science:{ topic:"Symbiosis",
    fact:"Symbiosis is a close relationship between two species. In mutualism, both benefit (like bees and flowers). In parasitism, one benefits and harms the other.",
    problems:[
      {q:"Bees pollinating flowers while getting nectar is an example of:", type:"mc", choices:["Mutualism","Parasitism","Predation"], answer:"Mutualism"},
      {q:"A tick feeding on a dog, harming it, is an example of:", type:"mc", choices:["Parasitism","Mutualism","Producers"], answer:"Parasitism"}
    ]},
  writing:{ prompt:"Invent a mutualistic relationship between two spirit creatures at the Academy — describe how they help each other survive.", minWords:50},
  empathy:{ scenario:"You realize a friendship has become one-sided — you're always helping, but rarely receiving help back.",
    prompt:"Write how you'd bring this up honestly and kindly, aiming for a more balanced (mutualistic) friendship."},
  logic:{ problems:[
      {q:"Which number is a common multiple of both 4 and 6?", type:"mc", choices:["12","8","10"], answer:"12"},
      {q:"Is 17 a prime number (only divisible by 1 and itself)?", type:"mc", choices:["Yes","No"], answer:"Yes"}
    ]}
},
{
  id:57, month:3, week:12, title:"Prime & Composite Numbers",
  flavor:"Some spirit numbers stand alone (prime); others are built from smaller parts (composite).",
  math:{ skill:"Prime & composite numbers",
    problems:[
      {q:"Is 7 prime or composite?", type:"mc", choices:["Prime","Composite"], answer:"Prime"},
      {q:"Is 15 prime or composite?", type:"mc", choices:["Composite","Prime"], answer:"Composite"},
      {q:"List the prime numbers between 10 and 20.", type:"text", answer:"11,13,17,19"}
    ]},
  science:{ topic:"Chemical vs Physical Changes",
    fact:"A physical change (like melting ice) doesn't create a new substance. A chemical change (like burning wood) creates a new substance entirely.",
    problems:[
      {q:"Melting ice into water is what kind of change?", type:"mc", choices:["Physical change","Chemical change"], answer:"Physical change"},
      {q:"Burning paper into ash is what kind of change?", type:"mc", choices:["Chemical change","Physical change"], answer:"Chemical change"}
    ]},
  writing:{ prompt:"Write a story about a spirit alchemist trainee who must tell the difference between a physical and chemical transformation spell before it's too late.", minWords:55},
  empathy:{ scenario:"A teammate changed a lot this year (like a 'chemical change' — a real transformation), and another teammate keeps treating them like they're still the same as before.",
    prompt:"Write how you might gently help the second teammate see and appreciate the first one's growth."},
  logic:{ problems:[
      {q:"Which is a prime number: 21, 23, or 25?", type:"mc", choices:["23","21","25"], answer:"23"},
      {q:"True or False: all even numbers except 2 are composite.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:58, month:3, week:12, title:"Patterns in Number Sequences",
  flavor:"Spirit sequences follow hidden rules. Find the pattern to predict what's next.",
  math:{ skill:"Number patterns & rules",
    problems:[
      {q:"Find the rule and next number: 2, 5, 8, 11, __", type:"text", answer:"14"},
      {q:"Find the rule and next number: 1, 2, 4, 8, 16, __", type:"text", answer:"32"},
      {q:"Find the rule and next number: 100, 90, 81, __ (hint: subtract increasing amounts: -10, -9, -8...)", type:"text", answer:"73"}
    ]},
  science:{ topic:"Patterns in Nature",
    fact:"Nature is full of patterns: spirals in shells, hexagons in honeycombs, and repeating petals on flowers often follow mathematical sequences like the Fibonacci sequence.",
    problems:[
      {q:"Honeycombs are made of which repeating shape?", type:"mc", choices:["Hexagons","Triangles","Circles"], answer:"Hexagons"},
      {q:"A famous number pattern found in nature (like sunflower seeds) is called the:", type:"mc", choices:["Fibonacci sequence","Multiplication table","Periodic table"], answer:"Fibonacci sequence"}
    ]},
  writing:{ prompt:"Describe a spirit creature whose powers follow a repeating pattern (like growing stronger every 3rd day). How do trainees learn to predict and counter it?", minWords:50},
  empathy:{ scenario:"You notice a pattern: a teammate always gets quiet right before a big test, which might mean they're anxious.",
    prompt:"Write how noticing this pattern could help you support them better next time."},
  logic:{ problems:[
      {q:"What's the next shape in this pattern: triangle, square, triangle, square, __?", type:"text", answer:"triangle"},
      {q:"Find the next number: 3, 6, 12, 24, __", type:"text", answer:"48"}
    ]}
},
{
  id:59, month:3, week:12, title:"Intro to Coordinate Graphing (All Quadrants)",
  flavor:"Navigate the full Spirit Map, including negative coordinates.",
  math:{ skill:"Plotting points in all 4 quadrants",
    problems:[
      {q:"Point (-3, 4) is in which quadrant? (Quadrant 2 has negative x, positive y)", type:"text", answer:"2"},
      {q:"Point (5, -2) is in which quadrant? (Quadrant 4 has positive x, negative y)", type:"text", answer:"4"},
      {q:"What is the distance from (0,0) to (0,5) along the y-axis?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Magnetism",
    fact:"Magnets have a north and south pole. Like poles repel (push apart), opposite poles attract (pull together). Earth itself acts like a giant magnet.",
    problems:[
      {q:"Two north poles facing each other will:", type:"mc", choices:["Repel (push apart)","Attract (pull together)","Do nothing"], answer:"Repel (push apart)"},
      {q:"A north pole and south pole facing each other will:", type:"mc", choices:["Attract","Repel","Do nothing"], answer:"Attract"}
    ]},
  writing:{ prompt:"Write a scene where your trainee uses a magnetic spirit compass to navigate across all four quadrants of an enchanted map to find a hidden realm.", minWords:55},
  empathy:{ scenario:"Two teammates have personalities that 'repel' each other like magnets, causing tension in the group.",
    prompt:"Write how you'd help them find at least one thing in common to bridge the gap."},
  logic:{ problems:[
      {q:"If two magnets repel, are their facing poles the same or different?", type:"mc", choices:["Same","Different"], answer:"Same"},
      {q:"Point (-2,-3) is in which quadrant? (Quadrant 3 has negative x, negative y)", type:"text", answer:"3"}
    ]}
},
{
  id:60, month:3, week:12, title:"Boss Battle: Realm 3 Finale",
  flavor:"The Realm 3 Grand Guardian appears! Combine factors, primes, patterns, and graphing to claim total victory!",
  math:{ skill:"Month 3 cumulative review",
    problems:[
      {q:"What is the GCF of 16 and 20?", type:"text", answer:"4"},
      {q:"Is 29 prime or composite?", type:"mc", choices:["Prime","Composite"], answer:"Prime"},
      {q:"Find the next number: 5, 10, 20, 40, __", type:"text", answer:"80"},
      {q:"Point (3,-4) is in which quadrant?", type:"text", answer:"4"}
    ]},
  science:{ topic:"Month 3 Science Grand Review",
    fact:"You explored elements/compounds, density, the nervous & respiratory systems, galaxies, gravity, algorithms, pollution/conservation, friction, biodiversity, growth mindset, symbiosis, chemical/physical changes, patterns in nature, and magnetism!",
    problems:[
      {q:"What force pulls the Moon around the Earth?", type:"mc", choices:["Gravity","Magnetism","Friction"], answer:"Gravity"},
      {q:"Bees and flowers helping each other is called:", type:"mc", choices:["Mutualism","Parasitism","Pollution"], answer:"Mutualism"}
    ]},
  writing:{ prompt:"Write the grand finale of Realm 3: your trainee and squad combine number patterns, magnetism, and teamwork to defeat the Realm 3 Grand Guardian. Include a full story arc with rising tension and a satisfying resolution.", minWords:85},
  empathy:{ scenario:"Realm 3 complete — three months in, your squad has handled feedback, diversity, conflict, and tough battles together.",
    prompt:"Write a reflection on how your communication skills specifically have grown since Realm 1, with a real example."},
  logic:{ problems:[
      {q:"The Grand Guardian's core is protected by a prime-number lock. Which of these unlocks it: 21, 22, or 23?", type:"mc", choices:["23","21","22"], answer:"23"},
      {q:"Final riddle of Realm 3: What can you break without ever touching it?", type:"mc", choices:["A promise","A window","A stick"], answer:"A promise"}
    ]}
},

// ===================== WEEK 13 (transition week into Realm 4) =====================
{
  id:61, month:3, week:13, title:"Realm 4 Threshold: Ratios & Rates",
  flavor:"You stand at the threshold of the final realm. Today: ratios and unit rates.",
  math:{ skill:"Unit rates",
    problems:[
      {q:"If a hunter travels 60 miles in 3 hours, what is the unit rate (miles per hour)?", type:"text", answer:"20"},
      {q:"If 4 potions cost $12, what is the cost per potion (unit rate)?", type:"text", answer:"3"},
      {q:"If a printer prints 100 pages in 5 minutes, what's the unit rate per minute?", type:"text", answer:"20"}
    ]},
  science:{ topic:"Renewable vs Nonrenewable Energy",
    fact:"Renewable energy (solar, wind, water) can be replenished naturally. Nonrenewable energy (coal, oil, gas) takes millions of years to form and will eventually run out.",
    problems:[
      {q:"Solar power is an example of:", type:"mc", choices:["Renewable energy","Nonrenewable energy"], answer:"Renewable energy"},
      {q:"Coal is an example of:", type:"mc", choices:["Nonrenewable energy","Renewable energy"], answer:"Nonrenewable energy"}
    ]},
  writing:{ prompt:"Write a persuasive paragraph arguing why Spirit Academy should switch to renewable 'spirit-wind' power instead of old-fashioned 'crystal-coal' power. Give 2 reasons.", minWords:50},
  empathy:{ scenario:"You're starting the final stretch of your training journey and feeling a mix of excitement and nervousness.",
    prompt:"Write a journal entry expressing how you feel about almost reaching Realm 4, being honest about both excitement and worry."},
  logic:{ problems:[
      {q:"If a solar generator produces 5 units of energy per hour, how many units after 6 hours?", type:"text", answer:"30"},
      {q:"Which lasts longer without running out: a renewable or nonrenewable resource (in general)?", type:"mc", choices:["Renewable","Nonrenewable"], answer:"Renewable"}
    ]}
},
{
  id:62, month:3, week:13, title:"Proportional Reasoning",
  flavor:"If one squad needs 3 potions per hunter, how many does a bigger squad need? Learn proportions.",
  math:{ skill:"Solving proportions",
    problems:[
      {q:"If 2 hunters need 6 potions, how many potions do 5 hunters need (same rate)?", type:"text", answer:"15"},
      {q:"If a recipe for 4 people needs 2 cups of rice, how many cups for 8 people?", type:"text", answer:"4"},
      {q:"If 3 maps cost $9, how much would 7 maps cost?", type:"text", answer:"21"}
    ]},
  science:{ topic:"Scale Models",
    fact:"Scale models represent real things at a smaller (or larger) proportional size, like a model solar system or a map — keeping all proportions accurate.",
    problems:[
      {q:"A map scale shows 1 inch = 10 miles. How many miles does 3 inches represent?", type:"text", answer:"30"},
      {q:"Why do scientists use scale models of the solar system?", type:"mc", choices:["Real planets are too big to model at true size","They look nicer","It's required by law"], answer:"Real planets are too big to model at true size"}
    ]},
  writing:{ prompt:"Design a scale model of an imaginary Spirit Academy campus. Describe what's included and explain the scale you'd use (e.g., 1 inch = 10 feet).", minWords:50},
  empathy:{ scenario:"A younger trainee looks up to you and tries to copy everything you do, even mistakes.",
    prompt:"Write how you'd be a thoughtful role model for them, aware that your actions are 'scaled up' in their eyes."},
  logic:{ problems:[
      {q:"If 5 trainees eat 10 sandwiches, how many sandwiches would 12 trainees eat at the same rate?", type:"text", answer:"24"},
      {q:"A scale model uses 1cm = 2m. How many meters does 6cm represent?", type:"text", answer:"12"}
    ]}
},
{
  id:63, month:3, week:13, title:"Intro to Exponents",
  flavor:"Spirit power can grow exponentially — learn the basics of exponents.",
  math:{ skill:"Intro to exponents (squares & cubes)",
    problems:[
      {q:"What is 3² (3 squared)?", type:"text", answer:"9"},
      {q:"What is 2³ (2 cubed)?", type:"text", answer:"8"},
      {q:"What is 5²?", type:"text", answer:"25"}
    ]},
  science:{ topic:"Exponential Growth in Nature",
    fact:"Some populations grow exponentially — doubling again and again, like bacteria or rabbits — which can quickly become a very large number.",
    problems:[
      {q:"If bacteria double every hour starting at 1, how many after 3 hours? (1→2→4→8)", type:"text", answer:"8"},
      {q:"Exponential growth means a population:", type:"mc", choices:["Grows faster and faster over time","Stays exactly the same","Shrinks steadily"], answer:"Grows faster and faster over time"}
    ]},
  writing:{ prompt:"Write a story where a tiny spirit spore multiplies exponentially overnight, covering the whole Academy by morning. How do trainees deal with it?", minWords:55},
  empathy:{ scenario:"Kindness, like exponential growth, can spread quickly — one kind act inspires others to be kind too.",
    prompt:"Write about a small act of kindness you could start today that might 'multiply' through your friend group."},
  logic:{ problems:[
      {q:"What is 4² − 2³?", type:"text", answer:"8"},
      {q:"If a rumor doubles in people who hear it every day starting with 1 person, how many people on day 4? (1→2→4→8→16)", type:"text", answer:"16"}
    ]}
},
{
  id:64, month:3, week:13, title:"Reading & Interpreting Line Graphs",
  flavor:"Track your spirit power growth over time using line graphs.",
  math:{ skill:"Reading line graphs & trends",
    problems:[
      {q:"If a line graph shows power level rising from 10 to 20 to 35 over 3 weeks, is the trend increasing or decreasing?", type:"mc", choices:["Increasing","Decreasing","Staying flat"], answer:"Increasing"},
      {q:"Using the same data, how much did power increase from week 2 to week 3?", type:"text", answer:"15"},
      {q:"If the trend continues at the same pace (+15/week), what would week 4 be?", type:"text", answer:"50"}
    ]},
  science:{ topic:"Climate Change Basics",
    fact:"Earth's average temperature has been rising over the past century, largely due to greenhouse gases from human activity, affecting weather patterns and ecosystems worldwide.",
    problems:[
      {q:"What is the term for gases that trap heat in Earth's atmosphere?", type:"mc", choices:["Greenhouse gases","Noble gases","Inert gases"], answer:"Greenhouse gases"},
      {q:"A line graph showing rising global temperatures over decades shows a trend that is:", type:"mc", choices:["Increasing","Decreasing","Flat"], answer:"Increasing"}
    ]},
  writing:{ prompt:"Write an expository paragraph explaining a graph showing the Academy's 'spirit pollution' levels rising over the last 10 years, and suggest one solution.", minWords:50},
  empathy:{ scenario:"A teammate feels hopeless about a big problem (like climate change) because it feels too large to fix alone.",
    prompt:"Write encouraging words about how small individual actions can still matter, even with big global problems."},
  logic:{ problems:[
      {q:"If a graph trend is consistently increasing by 10 each period, and starts at 5, what is it after 4 periods?", type:"text", answer:"45"},
      {q:"True or False: a single graph data point is enough to be sure about a long-term trend.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:65, month:3, week:13, title:"Boss Battle: Week 13 Trial — Threshold Guardian",
  flavor:"The Threshold Guardian blocks the gate to Realm 4. Prove your mastery of ratios, exponents, and graphs to pass!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"If 4 hunters need 12 potions, how many do 6 hunters need (same rate)?", type:"text", answer:"18"},
      {q:"What is 3³?", type:"text", answer:"27"},
      {q:"A line graph rises from 20 to 50 over 3 weeks at a steady rate. What's the increase per week?", type:"text", answer:"10"},
      {q:"What is the unit rate if 50 miles take 2 hours?", type:"text", answer:"25"}
    ]},
  science:{ topic:"Week 13 Science Review",
    fact:"This week: renewable/nonrenewable energy, scale models, exponential growth, and climate trends.",
    problems:[
      {q:"Which is a renewable energy source?", type:"mc", choices:["Wind","Coal","Oil"], answer:"Wind"},
      {q:"A population that doubles repeatedly is growing:", type:"mc", choices:["Exponentially","Not at all","Backwards"], answer:"Exponentially"}
    ]},
  writing:{ prompt:"Write the climactic chapter: your trainee and squad face the Threshold Guardian using proportional reasoning and exponential spirit power to break through to Realm 4. Tell the full battle.", minWords:70},
  empathy:{ scenario:"You're about to enter the final realm of training, and your squad takes a moment to appreciate how far everyone has come.",
    prompt:"Write a heartfelt message to your squad about what you've appreciated most about training together so far."},
  logic:{ problems:[
      {q:"The Threshold Guardian's shield strength doubles each minute, starting at 2. After 4 minutes, what is it? (2,4,8,16)", type:"text", answer:"16"},
      {q:"Riddle: What goes up but never comes down?", type:"mc", choices:["Your age","A balloon","A kite"], answer:"Your age"}
    ]}
},

// ===================== REALM 4 / MONTH 4 — WEEK 14 =====================
{
  id:66, month:4, week:14, title:"Realm 4: Integer Operations",
  flavor:"You've entered Realm 4, the final training ground! Master positive and negative integers together.",
  math:{ skill:"Adding & subtracting integers",
    problems:[
      {q:"-5 + 8 = ?", type:"text", answer:"3"},
      {q:"6 − (-2) = ?", type:"text", answer:"8"},
      {q:"-7 + (-3) = ?", type:"text", answer:"-10"},
      {q:"-4 − 6 = ?", type:"text", answer:"-10"}
    ]},
  science:{ topic:"The Periodic Table (Intro)",
    fact:"The periodic table organizes all known elements by their properties. Each box shows an element's symbol, like 'O' for oxygen or 'Fe' for iron.",
    problems:[
      {q:"What is the chemical symbol for oxygen?", type:"text", answer:"O"},
      {q:"The periodic table organizes elements by their:", type:"mc", choices:["Properties","Color only","Alphabet only"], answer:"Properties"}
    ]},
  writing:{ prompt:"Write a narrative about your trainee discovering Realm 4's strange 'mirror energy' that can be positive or negative. How do they learn to control it?", minWords:55},
  empathy:{ scenario:"You're entering the final stretch of a long journey and feel a mix of confidence and self-doubt — like positive and negative energy inside you.",
    prompt:"Write a journal entry balancing both feelings honestly, and what helps you tip toward confidence."},
  logic:{ problems:[
      {q:"If a hunter's score goes -3, then +7, then -2, what's the total change?", type:"text", answer:"2"},
      {q:"True or False: subtracting a negative number is the same as adding a positive one.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:67, month:4, week:14, title:"Multiplying & Dividing Integers",
  flavor:"Combine positive and negative spirit forces through multiplication and division.",
  math:{ skill:"Multiplying & dividing integers",
    problems:[
      {q:"-3 × 4 = ?", type:"text", answer:"-12"},
      {q:"-6 × -2 = ?", type:"text", answer:"12"},
      {q:"-20 ÷ 4 = ?", type:"text", answer:"-5"},
      {q:"-15 ÷ -3 = ?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Chemical Reactions",
    fact:"A chemical reaction happens when substances combine to form new substances, often with signs like bubbling, color change, or heat release.",
    problems:[
      {q:"Which is a sign a chemical reaction might be happening?", type:"mc", choices:["Bubbling or color change","Nothing changes at all","The object gets lighter for no reason"], answer:"Bubbling or color change"},
      {q:"Baking soda + vinegar bubbling is an example of a:", type:"mc", choices:["Chemical reaction","Physical change only"], answer:"Chemical reaction"}
    ]},
  writing:{ prompt:"Write a scene where mixing two opposite spirit potions (positive and negative energy) creates an explosive chemical reaction. What happens, and how is it resolved?", minWords:55},
  empathy:{ scenario:"Two strong personalities on your team 'react' badly whenever they're paired together, like an unstable chemical mix.",
    prompt:"Write how you might pair them differently or help them find common ground so they react well together instead."},
  logic:{ problems:[
      {q:"What is -4 × -4?", type:"text", answer:"16"},
      {q:"True or False: a negative number times a negative number is always positive.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:68, month:4, week:14, title:"Surface Area",
  flavor:"Spirit shields need precise surface area calculations to cover a vault completely.",
  math:{ skill:"Surface area of rectangular prisms",
    problems:[
      {q:"A box is 2×3×4. Its surface area = 2(lw+lh+wh). What is the surface area? (2×3=6,2×4=8,3×4=12; sum=26; ×2=52)", type:"text", answer:"52"},
      {q:"A cube has sides of 3. What is the area of just ONE face?", type:"text", answer:"9"},
      {q:"A cube has sides of 3. What is its total surface area (6 faces)?", type:"text", answer:"54"}
    ]},
  science:{ topic:"Heat Transfer",
    fact:"Heat moves three ways: conduction (touching), convection (through liquids/gases), and radiation (through space, like sunlight).",
    problems:[
      {q:"Heat moving through direct touch is called:", type:"mc", choices:["Conduction","Convection","Radiation"], answer:"Conduction"},
      {q:"The Sun warming Earth through empty space is an example of:", type:"mc", choices:["Radiation","Conduction","Convection"], answer:"Radiation"}
    ]},
  writing:{ prompt:"Describe a spirit shield vault that must be perfectly covered in protective crystal plating, including how trainees calculate exactly how much material they need.", minWords:50},
  empathy:{ scenario:"A teammate radiates positive energy that 'warms up' the whole group, even on hard days.",
    prompt:"Write a thank-you note to that kind of teammate, naming specifically what they do that helps."},
  logic:{ problems:[
      {q:"A box is 1×1×6. What is its surface area? (faces: 1×1 twice, 1×6 four times = 2+24=26)", type:"text", answer:"26"},
      {q:"Which type of heat transfer needs no physical matter at all (works through empty space)?", type:"mc", choices:["Radiation","Conduction","Convection"], answer:"Radiation"}
    ]}
},
{
  id:69, month:4, week:14, title:"Two-Step Equations",
  flavor:"The final realm's locks require two-step equations to crack.",
  math:{ skill:"Two-step equations",
    problems:[
      {q:"2x + 3 = 11. What is x?", type:"text", answer:"4"},
      {q:"3x − 4 = 8. What is x?", type:"text", answer:"4"},
      {q:"5x + 5 = 30. What is x?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Robotics & Sensors",
    fact:"Robots use sensors (like cameras or touch sensors) to gather information about their environment, then use programmed logic to decide how to respond.",
    problems:[
      {q:"What do robots use to gather information about their surroundings?", type:"mc", choices:["Sensors","Magic","Guessing"], answer:"Sensors"},
      {q:"A robot deciding to stop because a sensor detected a wall is an example of:", type:"mc", choices:["Following programmed logic","Random luck","Magic"], answer:"Following programmed logic"}
    ]},
  writing:{ prompt:"Write a story about a two-step puzzle lock guarding the Academy's most powerful spirit robot ally. How does your trainee solve it?", minWords:55},
  empathy:{ scenario:"A teammate built something (a project, a plan) that didn't work on the first try, like a robot that malfunctioned.",
    prompt:"Write encouragement reminding them that even robots need several tries (debugging) before they work — failure is part of the process."},
  logic:{ problems:[
      {q:"4x − 6 = 10. What is x?", type:"text", answer:"4"},
      {q:"A robot's rule: 'if sensor sees wall, turn right.' If it sees a wall 3 times in a row, how many times does it turn?", type:"text", answer:"3"}
    ]}
},
{
  id:70, month:4, week:14, title:"Boss Battle: Week 14 Trial",
  flavor:"Integers, surface area, and equations collide as you face this week's Guardian!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"-8 + 5 = ?", type:"text", answer:"-3"},
      {q:"-6 × 3 = ?", type:"text", answer:"-18"},
      {q:"2x + 5 = 13. What is x?", type:"text", answer:"4"},
      {q:"A cube with side 2 has what surface area? (6 faces × 4 = 24)", type:"text", answer:"24"}
    ]},
  science:{ topic:"Week 14 Science Review",
    fact:"This week: the periodic table, chemical reactions, heat transfer, and robotics/sensors.",
    problems:[
      {q:"What is the chemical symbol for iron?", type:"text", answer:"Fe"},
      {q:"Heat transfer through liquids/gases moving is called:", type:"mc", choices:["Convection","Conduction","Radiation"], answer:"Convection"}
    ]},
  writing:{ prompt:"Write the saga's next chapter: your trainee combines integer-based spirit math and a spirit robot ally to defeat the Week 14 Guardian.", minWords:65},
  empathy:{ scenario:"You're in the final month of training and starting to think about what happens after the Academy.",
    prompt:"Write a reflection about one skill (academic OR personal) you're proud of building this summer."},
  logic:{ problems:[
      {q:"The Guardian's shield needs -3x + 9 = 0. What is x?", type:"text", answer:"3"},
      {q:"Riddle: What invention lets you look right through a wall?", type:"mc", choices:["A window","A hammer","A key"], answer:"A window"}
    ]}
},

// ===================== WEEK 15 =====================
{
  id:71, month:4, week:15, title:"Dividing Fractions Fully",
  flavor:"Master full fraction division using the 'flip and multiply' technique.",
  math:{ skill:"Dividing fractions by fractions",
    problems:[
      {q:"1/2 ÷ 1/4 = ? (flip 1/4 to 4/1, then multiply: 1/2 × 4/1)", type:"text", answer:"2"},
      {q:"2/3 ÷ 1/3 = ?", type:"text", answer:"2"},
      {q:"3/4 ÷ 1/2 = ?", type:"text", answer:"1 1/2"}
    ]},
  science:{ topic:"Cells: The Building Blocks of Life",
    fact:"All living things are made of cells — the basic unit of life. Some organisms are a single cell (like bacteria); others, like humans, have trillions.",
    problems:[
      {q:"What is the basic unit of all living things called?", type:"mc", choices:["A cell","An atom","A molecule"], answer:"A cell"},
      {q:"Bacteria are organisms made of how many cells?", type:"mc", choices:["One (single-celled)","Trillions","Zero"], answer:"One (single-celled)"}
    ]},
  writing:{ prompt:"Write a tiny adventure story imagining you've shrunk down to the size of a single cell exploring inside a spirit creature's body.", minWords:55},
  empathy:{ scenario:"Just like a body is made of trillions of tiny cells working together, your community is made of many people each playing a small but important role.",
    prompt:"Write about one 'small' role you play in your community (family, class, team) that actually matters a lot."},
  logic:{ problems:[
      {q:"1/3 ÷ 1/6 = ?", type:"text", answer:"2"},
      {q:"True or False: dividing by a fraction smaller than 1 makes the answer bigger than the original number.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:72, month:4, week:15, title:"Inequalities Intro",
  flavor:"Not all spirit power is exactly equal — learn to express 'greater than' and 'less than' with inequalities.",
  math:{ skill:"Intro to inequalities",
    problems:[
      {q:"Is the statement true: 5 > 3?", type:"mc", choices:["True","False"], answer:"True"},
      {q:"If x > 4, can x be 4?", type:"mc", choices:["No","Yes"], answer:"No"},
      {q:"Solve: x + 2 < 10. What's the largest whole number x could be?", type:"text", answer:"7"}
    ]},
  science:{ topic:"Comparing Animal Lifespans",
    fact:"Animals have very different lifespans: a mayfly may live one day, while a giant tortoise can live over 100 years. Lifespan often relates to size and metabolism.",
    problems:[
      {q:"Which likely has a LONGER lifespan: a mayfly or a giant tortoise?", type:"mc", choices:["Giant tortoise","Mayfly","Same"], answer:"Giant tortoise"},
      {q:"Lifespan can be related to an animal's:", type:"mc", choices:["Size and metabolism","Favorite color","Favorite food only"], answer:"Size and metabolism"}
    ]},
  writing:{ prompt:"Write a comparison piece: which spirit creature would you rather be — one with a short, intense life or a long, steady one? Explain your reasoning.", minWords:50},
  empathy:{ scenario:"You compare your own progress to a teammate's and feel like you're 'less than' them in some skill.",
    prompt:"Write a healthier way to think about the comparison, focusing on your own growth instead of ranking yourself against others."},
  logic:{ problems:[
      {q:"If x < 5 and x is a positive whole number, what's the largest value of x?", type:"text", answer:"4"},
      {q:"True or False: an inequality can have more than one correct answer.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:73, month:4, week:15, title:"Assertive Communication",
  flavor:"A true hunter speaks up clearly and respectfully. Practice assertive communication.",
  math:{ skill:"Word problems with inequalities",
    problems:[
      {q:"A vault holds at most 20 gems (≤20). If it already has 14, how many more can fit at most?", type:"text", answer:"6"},
      {q:"A hunter must score at least 70 (≥70) to pass. If they scored 65, how many more points do they need?", type:"text", answer:"5"}
    ]},
  science:{ topic:"How Voice & Sound Travel",
    fact:"Your voice is sound made by vibrating vocal cords. Sound waves travel through air to reach others' ears — clearer, more confident speech often projects sound waves more effectively.",
    problems:[
      {q:"What body part vibrates to create your voice?", type:"mc", choices:["Vocal cords","Eardrum only","Lungs only"], answer:"Vocal cords"},
      {q:"Sound waves need what to travel from your mouth to someone's ear?", type:"mc", choices:["A medium like air","Nothing at all","Only light"], answer:"A medium like air"}
    ]},
  writing:{ prompt:"Write a script (dialogue) where your trainee assertively (not aggressively) tells a teammate they need to be treated more fairly. Use 'I feel...' statements.", minWords:50},
  empathy:{ scenario:"A teammate keeps interrupting you during group discussions, and it's starting to bother you.",
    prompt:"Write exactly what you'd say to them, using assertive (clear, calm, respectful) language — not aggressive, not passive."},
  logic:{ problems:[
      {q:"A speech must be under 5 minutes (<5). If a draft is 7 minutes, how many minutes must be cut at minimum?", type:"text", answer:"2"},
      {q:"True or False: assertive communication means being honest and respectful at the same time.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:74, month:4, week:15, title:"Volume of Complex Shapes",
  flavor:"Combine multiple 3D shapes to find total volume of a spirit fortress.",
  math:{ skill:"Volume of combined rectangular prisms",
    problems:[
      {q:"A fortress is made of two boxes: one 2×2×2 (volume 8) and one 3×2×1 (volume 6). What's the total volume?", type:"text", answer:"14"},
      {q:"Two stacked cubes each with side 3 (volume 27 each) — total volume?", type:"text", answer:"54"}
    ]},
  science:{ topic:"Erosion & Weathering",
    fact:"Weathering breaks down rock over time (from wind, water, ice). Erosion moves the broken pieces somewhere else, shaping canyons, beaches, and valleys.",
    problems:[
      {q:"Wind and water slowly breaking down rock is called:", type:"mc", choices:["Weathering","Erosion","Evaporation"], answer:"Weathering"},
      {q:"The Grand Canyon was largely shaped by:", type:"mc", choices:["Erosion (by the river)","Volcanoes only","Earthquakes only"], answer:"Erosion (by the river)"}
    ]},
  writing:{ prompt:"Describe a spirit fortress built from combined geometric shapes that has slowly eroded over centuries, giving it an ancient, mysterious look.", minWords:55},
  empathy:{ scenario:"Like erosion shapes a canyon slowly, your character has changed slowly over the whole summer of training — sometimes change is gradual, not sudden.",
    prompt:"Write about one small habit or mindset that has changed gradually for you this summer."},
  logic:{ problems:[
      {q:"Three blocks each with volume 10 are combined. Total volume?", type:"text", answer:"30"},
      {q:"True or False: erosion happens instantly, not gradually.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:75, month:4, week:15, title:"Boss Battle: Week 15 Trial",
  flavor:"Fraction division, inequalities, assertive speech, and volume converge in this Guardian trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"3/5 ÷ 1/5 = ?", type:"text", answer:"3"},
      {q:"If x ≥ 6, can x be 5?", type:"mc", choices:["No","Yes"], answer:"No"},
      {q:"Two boxes, volumes 12 and 8 — combined volume?", type:"text", answer:"20"},
      {q:"A pass requires ≥75. A score of 68 needs how many more points to pass?", type:"text", answer:"7"}
    ]},
  science:{ topic:"Week 15 Science Review",
    fact:"This week: cells, animal lifespans, sound/voice, and erosion/weathering.",
    problems:[
      {q:"What's the basic unit of life called?", type:"mc", choices:["A cell","An atom","A rock"], answer:"A cell"},
      {q:"What process moves broken-down rock to a new location?", type:"mc", choices:["Erosion","Weathering","Photosynthesis"], answer:"Erosion"}
    ]},
  writing:{ prompt:"Write the next saga chapter: your trainee must assertively negotiate with an ancient eroded Guardian, using fraction-based logic to prove they're ready to pass.", minWords:65},
  empathy:{ scenario:"Your squad is just 2 weeks from finishing the entire 4-month journey, and nerves are rising.",
    prompt:"Write a confident, calming message to your squad about facing the final stretch together."},
  logic:{ problems:[
      {q:"The Guardian only opens if x > 10 and x < 15. Name one whole number that satisfies both.", type:"text", answer:"11,12,13,14"},
      {q:"Riddle: What can run but never walks, has a mouth but never talks?", type:"mc", choices:["A river","A clock","A snake"], answer:"A river"}
    ]}
},

// ===================== WEEK 16 =====================
{
  id:76, month:4, week:16, title:"Final Realm: Combining All Operations",
  flavor:"The final stretch begins! Combine every math operation you've learned in complex problems.",
  math:{ skill:"Multi-operation review problems",
    problems:[
      {q:"(8 + 4) ÷ 2 − 1 = ?", type:"text", answer:"5"},
      {q:"3² + 4 × 2 = ?", type:"text", answer:"17"},
      {q:"-5 + 3 × 4 = ?", type:"text", answer:"7"}
    ]},
  science:{ topic:"Final Frontier: Space Exploration",
    fact:"Humans have sent astronauts to the Moon and rovers to Mars. Space agencies like NASA continue exploring our solar system and beyond using satellites and telescopes.",
    problems:[
      {q:"What is the name of the U.S. space agency?", type:"text", answer:"NASA"},
      {q:"Which planet have rovers explored extensively?", type:"mc", choices:["Mars","Venus","Jupiter"], answer:"Mars"}
    ]},
  writing:{ prompt:"Write a story about your trainee's final mission: traveling to a distant spirit-realm 'planet' using everything they've learned this summer.", minWords:60},
  empathy:{ scenario:"You're nearing the end of a huge personal journey (this 4-month training), and it feels like reaching a new frontier.",
    prompt:"Write about what 'exploring new frontiers' means to you now, compared to how you felt on Day 1."},
  logic:{ problems:[
      {q:"6² ÷ 4 = ?", type:"text", answer:"9"},
      {q:"True or False: rovers on Mars are controlled directly and instantly by humans on Earth (no delay).", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:77, month:4, week:16, title:"Final Realm: Word Problem Mastery",
  flavor:"The toughest missions combine reading comprehension with multi-step math.",
  math:{ skill:"Complex multi-step word problems",
    problems:[
      {q:"A squad of 6 hunters each earn $15 per mission. After 4 missions, they split the total earnings evenly. How much does each hunter get? (Total = 6×15×4=360, split among 6 = 60)", type:"text", answer:"60"},
      {q:"A potion shop sells potions for $8, with a 25% discount today. What's the discounted price? (8 × 0.75)", type:"text", answer:"6"}
    ]},
  science:{ topic:"Final Review: The Scientific Method in Action",
    fact:"True scientists revisit their hypotheses, run new experiments, and refine their conclusions — science is never really 'finished,' it keeps growing.",
    problems:[
      {q:"If new evidence contradicts an old hypothesis, a good scientist should:", type:"mc", choices:["Update their hypothesis based on evidence","Ignore the new evidence","Stop doing science"], answer:"Update their hypothesis based on evidence"},
      {q:"Is science ever 'fully finished,' or does it keep growing with new discoveries?", type:"mc", choices:["It keeps growing","It's fully finished"], answer:"It keeps growing"}
    ]},
  writing:{ prompt:"Write a reflective essay: what is the hardest multi-step problem (math or in life) you've solved this summer, and how did you break it into smaller steps?", minWords:60},
  empathy:{ scenario:"A complex group project requires breaking a big goal into smaller jobs for different teammates.",
    prompt:"Write how you'd divide tasks fairly based on each person's strengths, and how you'd communicate the plan to the team."},
  logic:{ problems:[
      {q:"A 20% discount on a $40 item makes the new price what?", type:"text", answer:"32"},
      {q:"If a multi-step problem has 3 steps and you get step 2 wrong, what should you do?", type:"mc", choices:["Go back and fix step 2 before continuing","Skip straight to the final answer","Give up entirely"], answer:"Go back and fix step 2 before continuing"}
    ]}
},
{
  id:78, month:4, week:16, title:"Leadership & Responsibility",
  flavor:"As a senior trainee, younger hunters now look to you for leadership.",
  math:{ skill:"Budgeting & planning math",
    problems:[
      {q:"You're given $100 to plan a team event. Food costs $40, decorations $25. How much is left for activities?", type:"text", answer:"35"},
      {q:"If you split $35 evenly among 5 activity stations, how much per station?", type:"text", answer:"7"}
    ]},
  science:{ topic:"Teamwork in Engineering",
    fact:"Real-world engineering projects (like building bridges or spacecraft) require large teams of specialists working together, each contributing different expertise.",
    problems:[
      {q:"Why do big engineering projects need many different specialists?", type:"mc", choices:["No one person has all the needed skills","It's required by law","To make it look impressive"], answer:"No one person has all the needed skills"},
      {q:"Good engineering teamwork relies on:", type:"mc", choices:["Clear communication and shared goals","Everyone working totally alone","Avoiding all disagreement"], answer:"Clear communication and shared goals"}
    ]},
  writing:{ prompt:"Write about a time you took on a leadership role (even a small one) — what did you do, and what did you learn about responsibility?", minWords:55},
  empathy:{ scenario:"A younger trainee looks up to you and asks for advice about handling a conflict with a friend.",
    prompt:"Write the thoughtful advice you'd give them, drawing on what you've learned this summer about communication."},
  logic:{ problems:[
      {q:"A budget of $60 splits into 3 equal parts for 3 projects. How much per project?", type:"text", answer:"20"},
      {q:"True or False: good leaders make all decisions alone without asking the team.", type:"mc", choices:["False","True"], answer:"False"}
    ]}
},
{
  id:79, month:4, week:16, title:"Final Realm: Geometry Mastery",
  flavor:"Combine angles, area, and volume knowledge into one comprehensive geometry trial.",
  math:{ skill:"Comprehensive geometry review",
    problems:[
      {q:"A triangle has angles 60° and 70°. What is the third angle? (triangle angles sum to 180)", type:"text", answer:"50"},
      {q:"A rectangle has area 48 and width 6. What is its length?", type:"text", answer:"8"},
      {q:"A cube has volume 27. What is the length of one side? (3×3×3=27)", type:"text", answer:"3"}
    ]},
  science:{ topic:"Architecture & Structural Design",
    fact:"Architects use geometry to design stable buildings — triangles are especially strong shapes used in bridges and towers because they don't easily bend out of shape.",
    problems:[
      {q:"Why do engineers use triangles in bridges?", type:"mc", choices:["Triangles are very strong and stable shapes","Triangles look nicer","Triangles are cheaper to build"], answer:"Triangles are very strong and stable shapes"},
      {q:"Geometry is important in architecture because it helps with:", type:"mc", choices:["Designing stable, accurate structures","Choosing paint colors only","Naming buildings"], answer:"Designing stable, accurate structures"}
    ]},
  writing:{ prompt:"Design your own dream spirit fortress using specific geometric shapes for strength and beauty. Describe the structure in detail.", minWords:55},
  empathy:{ scenario:"Like a well-designed structure needs different shapes working together, your friend group needs different personalities to feel 'balanced.'",
    prompt:"Write about how your group of friends balances each other out, like a well-built structure."},
  logic:{ problems:[
      {q:"A triangle has angles 45° and 90°. What's the third angle?", type:"text", answer:"45"},
      {q:"Which shape is structurally strongest for bridges: triangle, square, or circle?", type:"mc", choices:["Triangle","Square","Circle"], answer:"Triangle"}
    ]}
},
{
  id:80, month:4, week:16, title:"Boss Battle: Week 16 Trial",
  flavor:"Multi-step operations, leadership, and geometry mastery collide in this powerful trial!",
  math:{ skill:"Mixed review",
    problems:[
      {q:"2³ + 5 = ?", type:"text", answer:"13"},
      {q:"A rectangle has area 36 and length 9. What's its width?", type:"text", answer:"4"},
      {q:"A 30% discount on $50 makes the new price what?", type:"text", answer:"35"},
      {q:"A triangle has angles 50° and 60°. Third angle?", type:"text", answer:"70"}
    ]},
  science:{ topic:"Week 16 Science Review",
    fact:"This week: space exploration, the scientific method, engineering teamwork, and architecture/geometry.",
    problems:[
      {q:"What shape is especially strong in bridge design?", type:"mc", choices:["Triangle","Circle","Oval"], answer:"Triangle"},
      {q:"Should scientists update their hypothesis when new evidence appears?", type:"mc", choices:["Yes","No"], answer:"Yes"}
    ]},
  writing:{ prompt:"Write the next-to-last saga chapter: your trainee, now a respected leader, guides their whole squad through the Week 16 Guardian's geometric labyrinth.", minWords:70},
  empathy:{ scenario:"With only one week of training left, your squad reflects on everyone's individual growth as leaders and teammates.",
    prompt:"Write about how you've grown as a leader (even in small ways) since the start of this journey."},
  logic:{ problems:[
      {q:"The Guardian's labyrinth has triangular rooms worth double points. If a normal room is worth 5, what are 3 triangular rooms worth?", type:"text", answer:"30"},
      {q:"Riddle: What building has the most stories (floors)?", type:"mc", choices:["A library","A skyscraper","A library (book stories pun) or skyscraper — accept skyscraper"], answer:"A library"}
    ]}
},

// ===================== WEEK 17 (FINAL WEEK) =====================
{
  id:81, month:4, week:17, title:"Final Week: Math Grand Review I",
  flavor:"The final week has arrived. Today: a grand review of fractions, decimals, and percents.",
  math:{ skill:"Fractions, decimals, percents review",
    problems:[
      {q:"Convert 3/4 to a decimal.", type:"text", answer:"0.75"},
      {q:"Convert 0.6 to a percent.", type:"text", answer:"60%"},
      {q:"What is 50% of 90?", type:"text", answer:"45"},
      {q:"Which is greatest: 0.8, 3/4, or 70%?", type:"mc", choices:["0.8","3/4","70%"], answer:"0.8"}
    ]},
  science:{ topic:"Final Science Capstone: Design Your Own Experiment",
    fact:"You now know the full scientific method: ask a question, hypothesize, test, observe, and conclude. Real scientists use this process for every discovery.",
    problems:[
      {q:"Design step: what should come right after forming a hypothesis?", type:"mc", choices:["Testing it with an experiment","Publishing it as fact immediately","Ignoring it"], answer:"Testing it with an experiment"},
      {q:"Name one topic from this summer you'd want to research further.", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write a personal essay: what is the most surprising or interesting thing you learned this summer across any subject, and why did it stick with you?", minWords:65},
  empathy:{ scenario:"You're about to graduate from this stage of training, and you want to thank someone who helped you along the way.",
    prompt:"Write a heartfelt thank-you message to a teacher, friend, or family member who supported you this summer."},
  logic:{ problems:[
      {q:"What is 25% of 200?", type:"text", answer:"50"},
      {q:"Order from least to greatest: 0.3, 1/2, 45% — which is least?", type:"text", answer:"0.3"}
    ]}
},
{
  id:82, month:4, week:17, title:"Final Week: Math Grand Review II",
  flavor:"Today: a grand review of algebra, geometry, and integers.",
  math:{ skill:"Algebra, geometry, integers review",
    problems:[
      {q:"Solve: 3x − 2 = 13. What is x?", type:"text", answer:"5"},
      {q:"A rectangle is 7×6. What's its area?", type:"text", answer:"42"},
      {q:"-9 + 4 = ?", type:"text", answer:"-5"},
      {q:"What is 5²?", type:"text", answer:"25"}
    ]},
  science:{ topic:"Final Science Capstone: Teach What You Know",
    fact:"One of the best ways to truly learn something is to teach it to someone else — explaining ideas in your own words strengthens your understanding.",
    problems:[
      {q:"Why does teaching something help you understand it better?", type:"mc", choices:["It forces you to organize and explain your own thinking","It doesn't actually help","Only teachers learn anything"], answer:"It forces you to organize and explain your own thinking"},
      {q:"Pick one science topic from this summer you could teach a friend in 2 minutes. Name it.", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write a 'teaching' paragraph explaining one math or science concept from this summer to an imaginary younger trainee, as clearly as you can.", minWords:60},
  empathy:{ scenario:"A younger sibling or friend wants you to teach them something you learned this summer.",
    prompt:"Write how you'd patiently explain a tricky concept to someone younger than you, step by step."},
  logic:{ problems:[
      {q:"Solve: 2x + 4 = 16. What is x?", type:"text", answer:"6"},
      {q:"True or False: explaining a concept out loud can reveal gaps in your own understanding.", type:"mc", choices:["True","False"], answer:"True"}
    ]}
},
{
  id:83, month:4, week:17, title:"Final Week: Empathy & Communication Capstone",
  flavor:"Spirit Academy's greatest hunters are remembered not just for power, but for character.",
  math:{ skill:"Statistics capstone: summarizing data",
    problems:[
      {q:"Your quest scores this summer: started at 60%, ended at 95%. How many percentage points did you improve?", type:"text", answer:"35"},
      {q:"If you completed 85 quests total this summer, and did 5 quests per week, how many weeks did that take?", type:"text", answer:"17"}
    ]},
  science:{ topic:"Final Science Capstone: How Science Connects Everything",
    fact:"Math, science, and critical thinking connect to nearly everything — from cooking to sports to art. Curiosity is the real engine behind all discovery.",
    problems:[
      {q:"What personal quality most drives scientific discovery?", type:"mc", choices:["Curiosity","Luck only","Memorizing facts only"], answer:"Curiosity"},
      {q:"Name one everyday activity (cooking, sports, art) where math or science secretly shows up.", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write a full personal reflection: how have you grown in empathy and communication specifically over these 4 months? Give at least 2 concrete examples.", minWords:70},
  empathy:{ scenario:"You've practiced empathy skills all summer — active listening, assertive communication, conflict resolution, giving feedback, and celebrating diversity.",
    prompt:"Write about the single empathy/communication skill you're most proud of improving, and how you plan to keep using it at school in the fall."},
  logic:{ problems:[
      {q:"If you practiced a skill for 45 minutes a day, 5 days a week, for 17 weeks, about how many total hours is that? (45×5×17 minutes ÷ 60)", type:"text", answer:"63.75"},
      {q:"Riddle: What grows stronger the more it is shared?", type:"mc", choices:["Kindness","A secret","Money"], answer:"Kindness"}
    ]}
},
{
  id:84, month:4, week:17, title:"Final Week: The Last Trial Before the Grand Guardian",
  flavor:"Tomorrow you face the Realm 4 Grand Guardian — the final boss of your entire summer journey. Prepare!",
  math:{ skill:"Final comprehensive math review",
    problems:[
      {q:"2/3 + 1/6 = ? (convert 2/3 to 4/6)", type:"text", answer:"5/6"},
      {q:"-12 ÷ -3 = ?", type:"text", answer:"4"},
      {q:"What is 4³?", type:"text", answer:"64"},
      {q:"Solve: 5x − 5 = 20. What is x?", type:"text", answer:"5"}
    ]},
  science:{ topic:"Final Review: Everything Is Connected",
    fact:"From atoms to ecosystems to galaxies, science shows everything is connected by patterns, energy, and cause-and-effect relationships.",
    problems:[
      {q:"Name one connection between two different science topics you learned this summer (e.g., energy and ecosystems).", type:"text", answer:"open"},
      {q:"What's one science fact from this summer you want to remember forever?", type:"text", answer:"open"}
    ]},
  writing:{ prompt:"Write the penultimate (second-to-last) chapter of your saga: your trainee spends the night before the final battle reflecting on their entire journey. What do they remember? What are they afraid of? What gives them courage?", minWords:75},
  empathy:{ scenario:"The night before a huge challenge, fear and excitement can feel almost identical in your body.",
    prompt:"Write about how you tell the difference between fear that's holding you back and excitement that's pushing you forward."},
  logic:{ problems:[
      {q:"The Grand Guardian has 4 phases, each needing double the hits of the last, starting at 5. Total hits needed? (5+10+20+40)", type:"text", answer:"75"},
      {q:"Final riddle before the Grand Guardian: What is full of holes but still holds water?", type:"mc", choices:["A sponge","A net","A cup"], answer:"A sponge"}
    ]}
},
{
  id:85, month:4, week:17, title:"GRAND FINALE: The Realm 4 Guardian & Graduation",
  flavor:"This is it — the final battle of your entire summer at Spirit Academy. Everything you've learned, all at once. Good luck, Hunter.",
  math:{ skill:"Ultimate cumulative review",
    problems:[
      {q:"3x + 7 = 22. What is x?", type:"text", answer:"5"},
      {q:"1/2 + 1/3 + 1/6 = ? (common denominator 6: 3/6+2/6+1/6)", type:"text", answer:"1"},
      {q:"-5 × -6 = ?", type:"text", answer:"30"},
      {q:"A box is 3×4×5. What's its volume?", type:"text", answer:"60"},
      {q:"What is 60% of 150?", type:"text", answer:"90"}
    ]},
  science:{ topic:"Graduation Science Showcase",
    fact:"Congratulations — you've explored matter, the solar system, ecosystems, the human body, geology, physics, chemistry, biology, and engineering this summer. Real scientists keep learning their whole lives, just like you will.",
    problems:[
      {q:"Of everything you studied this summer (space, body systems, energy, ecosystems, chemistry...), which was your favorite topic?", type:"text", answer:"open"},
      {q:"True or False: even after 'graduating,' real scientists (and hunters) never stop learning.", type:"mc", choices:["True","False"], answer:"True"}
    ]},
  writing:{ prompt:"Write the grand finale of your entire 4-month saga: your trainee defeats the Realm 4 Grand Guardian and graduates from Spirit Academy. Tell the complete story of the final battle and the graduation ceremony afterward. Make it epic!", minWords:100},
  empathy:{ scenario:"Graduation day has arrived. Your whole squad — who started as strangers 4 months ago — now stands together as a true team.",
    prompt:"Write your graduation speech to your squad: what do you want to tell them about what you've learned together, and what you hope for each other going forward?"},
  logic:{ problems:[
      {q:"The Grand Guardian's final form has 100 HP and you deal 15 damage per hit. How many hits to defeat it (round up)?", type:"text", answer:"7"},
      {q:"Final riddle of the whole saga: I am not alive, but I grow; I don't have lungs, but I need air; I don't have a mouth, but water kills me. What am I?", type:"mc", choices:["Fire","A plant","A robot"], answer:"Fire"}
    ]}
}
];
