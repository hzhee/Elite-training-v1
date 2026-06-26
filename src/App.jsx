import { useState } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const WEEK_PLAN = [
  {
    dayNum: 1, label: "MON", name: "Easy Run + Lower Body Strength",
    type: "aerobic", color: "#2a7a4a", colorDim: "#0d2a1a",
    objective: "Rebuild aerobic base. Load lower body with joint-friendly strength work.",
    science: "Zone 2 running stimulates mitochondrial biogenesis — the process of creating new mitochondria in slow-twitch muscle fibers. This directly raises your aerobic ceiling over weeks. Running economy gains come from repetition at easy pace, not hard pace. Lower body strength prevents the 3 most common running injuries: runner's knee, IT band syndrome, and shin splints.",
    run: { type: "Easy Run", duration: "25–30 min", zone: "Zone 2", hrRange: "130–148 bpm (65–75% HRmax)", pace: "6:30–7:30 /km", rpe: "3–4/10 — hold full conversation", cadence: "170–175 spm", breathing: "4:4 rhythm (4 steps inhale, 4 exhale). Nasal breathing preferred." },
    schedule: [
      { t: "17:00", block: "Readiness Check", detail: "Rate energy 1–10. Check resting HR. Drink 400ml water now." },
      { t: "17:05", block: "Joint Mobility (5 min)", detail: "Ankle circles 20/dir · Hip circles 10/dir · Thoracic rotation 8/side · Neck rolls 5/dir" },
      { t: "17:10", block: "Dynamic Warm-Up (15 min)", detail: "Full drill sequence — see Warm-Up tab" },
      { t: "17:25", block: "Easy Run 25–30 min", detail: "Zone 2 strictly. If HR climbs above 148, slow down or walk-run." },
      { t: "17:55", block: "Cool-Down Walk (5 min)", detail: "HR must fall below 120 before stretching" },
      { t: "18:00", block: "Lower Body Strength (20 min)", detail: "See Strength tab" },
      { t: "18:20", block: "Core (8 min)", detail: "See Core tab" },
      { t: "18:28", block: "Static Stretching + Foam Roll (15 min)", detail: "See Cool-Down tab" },
      { t: "18:43", block: "Post-Session Nutrition", detail: "Eat within 45 min. See Nutrition tab." },
    ],
    strength: [
      { name: "Bodyweight Squats", sets: "3×15", science: "Quad + glute strength reduces knee loading during the landing phase of running." },
      { name: "Romanian Deadlift (bodyweight)", sets: "3×12", science: "Trains hamstring eccentric strength — the #1 predictor of hamstring injury prevention." },
      { name: "Glute Bridge", sets: "3×20 (2s hold)", science: "Activates gluteus maximus — your primary hip extensor and power generator in running." },
      { name: "Step-Ups", sets: "3×12/leg", science: "Single-leg loaded movement mimics running mechanics better than bilateral squats." },
      { name: "Single-Leg Calf Raise", sets: "3×15/leg (3s eccentric)", science: "Slow eccentric loading is the gold standard for Achilles tendon strengthening." },
      { name: "Wall Sit", sets: "2×45s", science: "Isometric quad endurance — directly transfers to maintaining pace in late-race fatigue." },
    ],
    core: [
      { name: "Dead Bug", sets: "3×8/side", science: "Trains lumbar stability under limb load — essential for efficient arm-leg coordination in running." },
      { name: "Front Plank", sets: "3×40s", science: "Prevents pelvic drop during single-leg stance phase — reduces hip and knee injury risk." },
      { name: "Bird Dog", sets: "3×10/side (2s hold)", science: "Diagonal pattern mirrors contralateral running movement — directly specific strength." },
    ],
    videos: [
      { title: "Easy Run Pace & Heart Rate Explained", channel: "The Run Experience", url: "https://www.youtube.com/watch?v=Yq4gXLDwTYM", why: "Teaches Zone 2 feel and how to actually run slow enough — hardest skill for new runners." },
      { title: "Strength Training for Runners", channel: "Strength Running", url: "https://www.youtube.com/watch?v=wXsVNPflH5s", why: "Jason Fitzgerald explains exactly which lower body exercises transfer to running performance." },
      { title: "Running Warm Up Routine", channel: "James Dunne", url: "https://www.youtube.com/watch?v=sQDmzPxFOQA", why: "Full dynamic warm-up sequence with running-specific drills and activation." },
    ],
    nutrition: { pre: "Banana + dates (2–3) + lemon water, 60–90 min before", post: "2–3 eggs + rice + seasonal fruit + 500ml milk or curd", note: "High carb pre, protein+carb post within 45 min." },
  },
  {
    dayNum: 2, label: "TUE", name: "Speed Drills + Intervals + Core",
    type: "vo2max", color: "#c8542a", colorDim: "#2a1008",
    objective: "Raise VO2 max ceiling. Build neuromuscular speed and mechanical efficiency.",
    science: "6×400m at VO2 max intensity forces cardiac output to maximum, triggering adaptations in stroke volume, capillary density, and oxygen extraction. Running drills before intervals prime neuromuscular firing patterns, improving mechanics under fatigue. This session creates the highest aerobic adaptation signal of the week.",
    run: { type: "6×400m Intervals", duration: "~30 min total (including recovery)", zone: "Zone 5 reps / Zone 1 recovery", hrRange: "Reps: 180–192 bpm. Recovery jog: <130 bpm.", pace: "400m target: ~1:45–2:05. Recovery: 90s easy jog.", rpe: "Reps: 8–9/10. Recovery: 3/10.", cadence: "Reps: 185–195 spm. Recovery: 168 spm.", breathing: "2:1 rhythm during reps (2 steps in, 1 out). Mouth open. Deep belly breaths." },
    schedule: [
      { t: "17:00", block: "Readiness Check", detail: "Fatigue >7/10 or soreness >4/10 = replace with easy run today." },
      { t: "17:05", block: "Easy Jog 10 min", detail: "Very slow warm-up jog before drills." },
      { t: "17:15", block: "Running Drills (10 min)", detail: "High knees · Butt kicks · A skips · B skips · Bounding · Carioca — 2×20m each" },
      { t: "17:25", block: "4×100m Strides", detail: "Build from 70% to 90% effort. Full recovery walk between each." },
      { t: "17:35", block: "6×400m Intervals", detail: "Hard effort each rep. 90s easy jog recovery. Stop if form collapses." },
      { t: "18:05", block: "Cool-Down Jog 5 min + Walk 5 min", detail: "Heart rate must come down slowly." },
      { t: "18:15", block: "Core (12 min)", detail: "Core work while HR is still slightly elevated — builds race-specific core endurance." },
      { t: "18:27", block: "Static Stretch + Foam Roll (15 min)", detail: "Priority: calves, hip flexors, IT band tonight." },
      { t: "18:42", block: "Post-Session Nutrition", detail: "Highest protein+carb day — see Nutrition." },
    ],
    strength: [
      { name: "Split Squats", sets: "3×10/leg", science: "Single-leg power — mirrors push-off mechanics in sprint intervals." },
      { name: "Hip Thrusts", sets: "3×15", science: "Maximum glute activation — drives hip extension velocity in fast running." },
      { name: "Nordic Curl Negatives", sets: "3×5 (very slow)", science: "Evidence base: 51% reduction in hamstring injury risk (Petersen et al., 2011)." },
      { name: "Lateral Band Walk", sets: "3×15/direction", science: "Hip abductor strength prevents inward knee collapse and IT band overload during speed work." },
    ],
    core: [
      { name: "Hollow Body Hold", sets: "3×30s", science: "Anterior core bracing — maintains trunk stiffness during arm drive at high speed." },
      { name: "Side Plank", sets: "3×30s/side", science: "Lateral core stability prevents hip drop — hip drop wastes 10–15% of each stride's energy." },
      { name: "Mountain Climbers", sets: "3×20 (controlled)", science: "Dynamic hip flexion under core load — mimics leg drive mechanics." },
      { name: "Leg Raises", sets: "3×12", science: "Lower abdominal strength stabilizes the pelvis during high-cadence running." },
    ],
    videos: [
      { title: "How to Run 400m Intervals", channel: "The Run Experience", url: "https://www.youtube.com/watch?v=zBqO4oCMOXY", why: "Explains pacing strategy for track intervals — most runners go out too hard on rep 1." },
      { title: "Running Drills for Speed", channel: "James Dunne", url: "https://www.youtube.com/watch?v=PmPFfRxT8ew", why: "Correct A skip, B skip, and bounding mechanics directly improve interval running economy." },
      { title: "Nordic Hamstring Curl Tutorial", channel: "Squat University", url: "https://www.youtube.com/watch?v=1ApWbFXbVOE", why: "The single most evidence-backed hamstring injury prevention exercise — technique matters." },
    ],
    nutrition: { pre: "Oats + banana + 2 dates (75–90 min before). Highest carb pre-session of the week.", post: "Chicken/fish 150g + rice + sweet potato + coconut water immediately after.", note: "Post-interval glycogen depletion is high — eat within 30 min if possible." },
  },
  {
    dayNum: 3, label: "WED", name: "Tempo Run + Mobility + Stability",
    type: "threshold", color: "#c8a020", colorDim: "#2a1e00",
    objective: "Raise lactate threshold. Improve stability and injury resilience.",
    science: "Tempo running at lactate threshold teaches the body to clear lactate as fast as it produces it — the primary determinant of race performance at 5K–marathon. Running at 'comfortably hard' effort for 15–20 min creates a powerful enzymatic adaptation in the muscle cells. Stability work targets the deep stabilizers that fatigue during tempo efforts, reducing compensations that lead to injury.",
    run: { type: "Continuous Tempo 15–20 min", duration: "35 min total (10 min easy + 15-20 min tempo + 5 min easy)", zone: "Zone 3–4", hrRange: "158–176 bpm (80–88% HRmax)", pace: "5:00–5:45 /km. 3–4 words max mid-sentence.", rpe: "6–7/10. Comfortably hard — sustainable for 60 min theoretically.", cadence: "178–182 spm", breathing: "3:2 rhythm (3 steps inhale, 2 exhale). Rhythmic and deliberate." },
    schedule: [
      { t: "17:00", block: "Readiness Check + Hydration", detail: "400ml water. If yesterday's intervals left soreness >5/10, drop tempo to easy run." },
      { t: "17:05", block: "Dynamic Warm-Up (15 min)", detail: "Full drill sequence. Extra time on hip flexors today." },
      { t: "17:20", block: "Easy Jog 10 min", detail: "Zone 1–2. Settle the body. Don't start tempo cold." },
      { t: "17:30", block: "Tempo Run 15–20 min", detail: "Zone 3–4. Consistent pace. Don't start too fast — first km should feel almost too easy." },
      { t: "17:50", block: "Easy Jog 5 min Cool-Down", detail: "Bring HR below 140 before stopping." },
      { t: "17:55", block: "Stability + Mobility (20 min)", detail: "See Strength tab — stability focus today." },
      { t: "18:15", block: "Extended Static Stretch (20 min)", detail: "Longer holds today: 45–60s each. Full body." },
      { t: "18:35", block: "Foam Roll (10 min)", detail: "IT band, glutes, thoracic spine priority." },
      { t: "18:45", block: "Post-Session Nutrition", detail: "See Nutrition tab." },
    ],
    strength: [
      { name: "Single-Leg Balance Progressions", sets: "3×45s/leg (eyes closed wk3+)", science: "Proprioceptive training reduces ankle sprain risk and improves ground contact efficiency." },
      { name: "Monster Walks — Resistance Band", sets: "3×15 forward + 15 lateral", science: "Activates gluteus medius — the hip stabilizer most commonly weak in runners." },
      { name: "Clamshells", sets: "3×20/side", science: "Isolated hip external rotation strength — prevents inward knee collapse under fatigue." },
      { name: "Bulgarian Split Squat", sets: "3×8/leg (slow — 4s eccentric)", science: "High eccentric load on quads and hip flexors — builds deceleration strength." },
      { name: "Ankle Hops", sets: "3×20", science: "Stiff ankle reactive strength — improves ground contact time and elastic energy return." },
    ],
    core: [
      { name: "Pallof Press (band)", sets: "3×12/side", science: "Anti-rotation core stability — the most running-specific core exercise. Prevents trunk rotation waste." },
      { name: "Dead Bug", sets: "3×10/side", science: "Lumbar stability with moving limbs — directly mirrors bilateral running coordination." },
      { name: "Side Plank Hip Lift", sets: "3×10/side", science: "Hip abductor + lateral core combined — addresses the pelvic drop pattern seen in tired runners." },
    ],
    videos: [
      { title: "Tempo Run: How to Do It Right", channel: "Strength Running", url: "https://www.youtube.com/watch?v=T5lBWR-xbdI", why: "Most runners run tempo too hard. Jason explains the exact physiological feel and pacing strategy." },
      { title: "Hip Mobility for Runners", channel: "James Dunne", url: "https://www.youtube.com/watch?v=sQDmzPxFOQA", why: "Tempo runs shorten hip flexors — this routine restores full stride length immediately post-run." },
      { title: "Pallof Press Technique", channel: "Squat University", url: "https://www.youtube.com/watch?v=AH_QZLm_0-s", why: "Proper setup and progression for the most evidence-backed anti-rotation core exercise." },
    ],
    nutrition: { pre: "Light rice + curd OR peanut butter toast (75 min before). Medium carb.", post: "Paneer/eggs + oats or rice + seasonal fruit + 500ml milk.", note: "Turmeric in milk before bed tonight — reduces systemic inflammation from two hard days." },
  },
  {
    dayNum: 4, label: "THU", name: "Recovery Day",
    type: "recovery", color: "#4a6a8a", colorDim: "#0a1520",
    objective: "Full physiological adaptation. Zero aerobic stress. Active recovery only.",
    science: "Adaptation does not happen during training — it happens during recovery. Mitochondria multiply, capillaries grow, tendons remodel, and muscle fibers repair during rest. Skipping recovery days forces incomplete adaptations. Three hard days in a row suppresses immune function and elevates cortisol, both of which block performance gains. This is a mandatory training day.",
    run: { type: "No Running", duration: "0 min", zone: "N/A", hrRange: "N/A", pace: "N/A", rpe: "N/A", cadence: "N/A", breathing: "Box breathing 4-4-4-4 for 5 min before sleep." },
    schedule: [
      { t: "17:00", block: "20-Minute Gentle Walk", detail: "Outdoor if possible. No pace target. Promotes circulation without stress." },
      { t: "17:20", block: "Full Body Foam Roll (15 min)", detail: "Slow and thorough. See Cool-Down tab for order." },
      { t: "17:35", block: "Extended Mobility Session (25 min)", detail: "See Strength tab — full mobility flow." },
      { t: "18:00", block: "Static Stretching (20 min)", detail: "45–60s holds. Full body. No rushing." },
      { t: "18:20", block: "Breathing Practice (10 min)", detail: "Box breathing 4-4-4-4. Activates parasympathetic recovery system." },
    ],
    strength: [
      { name: "90/90 Hip Flow", sets: "5 min continuous", science: "Rotational hip mobility — restores full range of motion lost from three days of linear running." },
      { name: "World's Greatest Stretch", sets: "5/side (hold 3s each)", science: "Single movement that mobilizes ankle, hip, thoracic spine simultaneously." },
      { name: "Cat-Camel", sets: "3×10 (slow)", science: "Spinal decompression — reverses lumbar compression from running impact load." },
      { name: "Pigeon Pose", sets: "60s/side", science: "Deep hip external rotation stretch — targets piriformis and deep glute complex." },
      { name: "Calf Raises (bodyweight)", sets: "2×15/leg", science: "Gentle Achilles and calf tissue stimulation — maintains tendon health without loading stress." },
    ],
    core: [
      { name: "Diaphragmatic Breathing Drill", sets: "5 min", science: "Retrains breathing mechanics for running. Nasal breathing at rest improves nasal breathing capacity during runs." },
    ],
    videos: [
      { title: "Full Body Recovery Routine for Runners", channel: "The Running Channel", url: "https://www.youtube.com/watch?v=UtgBJXIFmWM", why: "Guided recovery session specifically for post-3-day run block. Foam roll + mobility combined." },
      { title: "Hip Flexor Stretching Routine", channel: "Bob & Brad", url: "https://www.youtube.com/watch?v=M1Y5-KLqSCo", why: "Hip flexors are always the most compressed area after Monday–Wednesday. This fixes it." },
      { title: "Box Breathing for Recovery", channel: "Precision Movement", url: "https://www.youtube.com/watch?v=KHqv5vkfFzM", why: "Activates parasympathetic nervous system — lowers cortisol and accelerates tissue repair." },
    ],
    nutrition: { pre: "N/A — eat normal meals, no timing required", post: "Anti-inflammatory focus all day. Turmeric + ginger + garlic in meals. Beetroot. Pomegranate.", note: "Lower carbs today (no training demand). Higher fats and protein for tissue repair." },
  },
  {
    dayNum: 5, label: "FRI", name: "Long Run + Strength",
    type: "endurance", color: "#2a7a4a", colorDim: "#0d2a1a",
    objective: "Build aerobic infrastructure. Train fat metabolism. Mental toughness.",
    science: "The long run is the most important session in any endurance program. It increases cardiac stroke volume, builds Type I muscle fiber density, teaches fat oxidation (sparing glycogen), and strengthens connective tissue. The final 10 minutes at moderate pace teaches the body to run on tired legs — a race-specific adaptation. Never skip the long run. Never run it too fast.",
    run: { type: "Progressive Long Run", duration: "45–50 min", zone: "Zone 2 → Zone 3 last 10 min", hrRange: "Zone 2: 130–148. Zone 3 finish: 148–160.", pace: "First 35 min: 6:30–7:30 /km. Last 10 min: 5:45–6:15 /km.", rpe: "Start 3/10. Finish 5–6/10.", cadence: "172–178 spm. Focus on consistency.", breathing: "4:4 easy first half. 3:3 or 3:2 as pace picks up. Belly breathing throughout." },
    schedule: [
      { t: "17:00", block: "Readiness Check", detail: "Most important check of the week. Energy <5/10 = run easy only, no progression." },
      { t: "17:05", block: "Dynamic Warm-Up (15 min)", detail: "Full routine. Extra hip flexor and calf work today." },
      { t: "17:20", block: "Long Run 45–50 min", detail: "Carry water if route >35 min. First half very easy. Second half build slightly." },
      { t: "18:10", block: "Cool-Down Walk 5 min", detail: "Do not stop abruptly. Walk until HR < 120." },
      { t: "18:15", block: "Strength (15 min — abbreviated)", detail: "Only key exercises — legs are tired. Focus on upper chain + core." },
      { t: "18:30", block: "Full Static Stretch + Foam Roll (20 min)", detail: "Thorough tonight. Legs up the wall 10 min after." },
      { t: "18:50", block: "Post-Run Nutrition", detail: "Most important post-run meal of the week. See Nutrition." },
    ],
    strength: [
      { name: "Hip Thrusts", sets: "3×15", science: "Glute activation post-long run reinforces the hip extension pattern before fatigue wipes motor memory." },
      { name: "Nordic Curl Negatives", sets: "3×5", science: "Hamstring tendon stimulation post-long run maintains Achilles-hamstring chain resilience." },
      { name: "Lateral Band Walk", sets: "2×15", science: "Hip abductor maintenance — prevents gait degradation in the final miles of long runs." },
    ],
    core: [
      { name: "Front Plank", sets: "3×50s", science: "Lumbar stabilization — maintains upright posture in late long run when fatigue causes forward lean." },
      { name: "Russian Twists", sets: "3×20", science: "Rotational strength — arm drive efficiency drops in fatigued long runs; this maintains it." },
      { name: "Hollow Hold", sets: "3×30s", science: "Anterior chain stiffness training — prevents the 'sitting into hips' collapse pattern." },
    ],
    videos: [
      { title: "How to Run Your Long Run", channel: "Global Triathlon Network", url: "https://www.youtube.com/watch?v=hSCb-yM5X8I", why: "GTN explains progressive long run pacing and why going easy enough is the hardest skill to master." },
      { title: "Post Long Run Stretching Routine", channel: "The Run Experience", url: "https://www.youtube.com/watch?v=mFDCFMFpkNo", why: "Specific 15-min post-long run recovery stretch — addresses the tight areas that accumulate over distance." },
      { title: "Foam Rolling for Runners", channel: "E3 Rehab", url: "https://www.youtube.com/watch?v=E7mQ3j-InoA", why: "Explains which foam rolling actually helps recovery vs which is placebo — evidence-based approach." },
    ],
    nutrition: { pre: "Largest pre-run meal: oats + 2 bananas + dates (90 min before). Critical fueling.", post: "Full meal within 45 min: chicken or fish + rice + sweet potato + vegetables + coconut water.", note: "Highest protein+carb day of the week. Muscle glycogen fully depleted. Beetroot or pomegranate for nitrate-based recovery." },
  },
  {
    dayNum: 6, label: "SAT", name: "Hill Repeats + Plyometrics",
    type: "power", color: "#8a2a8a", colorDim: "#1a0a1a",
    objective: "Build running power, stride force, and neuromuscular explosiveness.",
    science: "Hill running increases muscle recruitment (particularly glutes and calves) 25–30% vs flat running at equivalent effort. It builds strength-specific running fitness without the impact forces of flat speed work, making it joint-friendly while developing power. Plyometrics improve the stretch-shortening cycle — the elastic energy storage and release in the Achilles tendon and arch — directly improving running economy by 3–7%.",
    run: { type: "8×100m Hill Repeats", duration: "~30 min (including walk-down recovery)", zone: "Zone 4–5 uphill / Zone 1 walk-down", hrRange: "Uphill: 170–185 bpm. Walk-down: let it fall fully.", pace: "Effort-based, not pace. Drive hard up, float down.", rpe: "7–8/10 uphill. 1/10 walk-down.", cadence: "Short quick steps uphill — 180+ spm.", breathing: "Deep belly breathing on the walk-down recovery. 2:1 uphill." },
    schedule: [
      { t: "17:00", block: "Readiness Check", detail: "Two hard sessions already this week. Soreness >5/10 = replace with easy run." },
      { t: "17:05", block: "Dynamic Warm-Up (15 min)", detail: "Add extra calf/ankle activation before hills." },
      { t: "17:20", block: "Easy Flat Jog 10 min", detail: "Find hill. Preview the route." },
      { t: "17:30", block: "8×Hill Repeats", detail: "All-out uphill, full walk-down recovery. Stop if form breaks." },
      { t: "18:00", block: "Plyometric Circuit", detail: "See Strength tab." },
      { t: "18:15", block: "Cool-Down Jog 5 min + Walk 5 min", detail: "" },
      { t: "18:25", block: "Static Stretch + Foam Roll (20 min)", detail: "Calf and Achilles priority after hills." },
    ],
    strength: [
      { name: "Box Jumps (step-up if no box)", sets: "3×8", science: "Maximum power output training — develops fast-twitch motor unit recruitment." },
      { name: "Jump Lunges", sets: "3×8/leg", science: "Explosive single-leg power — directly mimics push-off mechanics in fast running." },
      { name: "Pogo Hops", sets: "3×20", science: "Stiff-ankle plyometric — trains the Achilles spring mechanism. Improves running economy." },
      { name: "Bounding", sets: "4×20m", science: "Extends ground contact time and stride length — neuromuscular pattern for hill running." },
      { name: "Lateral Hops", sets: "3×10/side", science: "Frontal-plane control — prevents lateral instability during fatigue on late-race hills." },
    ],
    core: [
      { name: "Hollow Body Hold", sets: "3×35s", science: "Trunk stiffness for power transfer — prevents energy leakage during explosive movements." },
      { name: "Plank with Leg Lift", sets: "3×8/leg", science: "Anti-extension under dynamic load — mimics running posture maintenance during hill drive." },
    ],
    videos: [
      { title: "Hill Running Technique", channel: "James Dunne", url: "https://www.youtube.com/watch?v=o3Y-xz4IYAA", why: "Correct uphill mechanics — most runners lean back and heel strike uphill, losing 30% of effort." },
      { title: "Plyometric Training for Runners", channel: "Strength Running", url: "https://www.youtube.com/watch?v=9p4pF-bVMiU", why: "Jason Fitzgerald explains why and how plyometrics specifically improve running economy." },
      { title: "Calf Strengthening for Runners", channel: "E3 Rehab", url: "https://www.youtube.com/watch?v=6_TjLvHetuc", why: "Critical after hill sessions — Achilles tendon load is 2× higher uphill. This prevents tendinopathy." },
    ],
    nutrition: { pre: "Oats + banana + coconut water (75 min before). High carb for explosive work.", post: "Eggs 3–4 + sweet potato + milk + seasonal fruit. Fast protein for explosive tissue repair.", note: "Soreness tomorrow is expected. Turmeric milk before bed mandatory." },
  },
  {
    dayNum: 7, label: "SUN", name: "Recovery Run + Mobility + Stretching",
    type: "recovery", color: "#4a6a8a", colorDim: "#0a1520",
    objective: "Flush lactate from Saturday. Restore full range of motion. Prepare for Week 2.",
    science: "A short easy run 24 hours after hard work increases blood flow to recovering muscles, accelerating lactate clearance and delivering nutrients to repairing tissue — without adding meaningful stress. This is called active recovery and is more effective than complete rest for muscle repair. The extended mobility session targets every adaptation-limiting tightness pattern that accumulated across the week.",
    run: { type: "Easy Recovery Run", duration: "20–25 min", zone: "Zone 1", hrRange: "115–128 bpm (60–68% HRmax)", pace: "7:30–9:00 /km. Slower is better today. Walk breaks are fine.", rpe: "2–3/10. Barely feels like running.", cadence: "168–172 spm. Focus on relaxation.", breathing: "Nasal only if possible. If you can't breathe nasally, slow down." },
    schedule: [
      { t: "17:00", block: "Weekly Review (10 min)", detail: "How many km? Any soreness? What improved? Write 3 lines." },
      { t: "17:10", block: "Light Warm-Up (5 min)", detail: "Just leg swings and hip circles. Keep it minimal." },
      { t: "17:15", block: "Easy Recovery Jog 20 min", detail: "Zone 1 only. This is not training. It is recovery movement." },
      { t: "17:35", block: "Extended Mobility (30 min)", detail: "Longest mobility session of the week — see Strength tab." },
      { t: "18:05", block: "Full Static Stretch (20 min)", detail: "60s holds today. Full body." },
      { t: "18:25", block: "Foam Roll (15 min)", detail: "Most thorough of the week. Weekly decompression." },
    ],
    strength: [
      { name: "Pigeon Pose", sets: "90s/side", science: "Deep hip capsule mobility — counteracts the hip flexion bias of a full week of running." },
      { name: "Couch Stretch", sets: "60s/side", science: "Hip flexor release — directly improves stride length for the coming week." },
      { name: "Standing Figure-4 Stretch", sets: "60s/side", science: "Piriformis and external rotator release — prevents sciatic irritation from weekly volume." },
      { name: "Ankle Mobility Drill", sets: "20/side", science: "Ankle dorsiflexion is the #1 limiting factor in squat depth and running mechanics." },
      { name: "Thoracic Rotation", sets: "10/side", science: "Arm drive originates from thoracic rotation — stiff upper back kills running economy." },
    ],
    core: [
      { name: "Diaphragmatic Breathing", sets: "5 min", science: "Weekly reset of breathing mechanics. Full diaphragm use improves VO2 by 5–8%." },
      { name: "Cat-Camel", sets: "3×12", science: "Spinal segmental mobility — clears the compressive loads from a full week of running impact." },
    ],
    videos: [
      { title: "Weekly Mobility Routine for Runners", channel: "The Movement Fix", url: "https://www.youtube.com/watch?v=5L9pBHMrwGo", why: "A full 30-min mobility reset designed specifically for the end of a training week." },
      { title: "Foam Rolling Full Routine for Runners", channel: "The Running Channel", url: "https://www.youtube.com/watch?v=UtgBJXIFmWM", why: "Systematic full-body foam roll from feet to thoracic — best weekly decompression routine." },
      { title: "End of Week Running Review Tips", channel: "Global Triathlon Network", url: "https://www.youtube.com/watch?v=hSCb-yM5X8I", why: "How to assess your week and plan next week's adjustments like a coached athlete." },
    ],
    nutrition: { pre: "Light snack only if needed. This run is too short to require fueling.", post: "Anti-inflammatory focus: turmeric milk + nuts + seasonal fruits. Lighter overall today.", note: "Sleep 9–10h tonight. Weekly adaptation peaks the night after the final session of the week." },
  },
];

const WARMUP_DRILLS = [
  { drill: "Brisk Walk", time: "2 min", cue: "Arms swinging, posture tall, wake up the joints" },
  { drill: "Easy Jog", time: "3 min", cue: "Shoulders relaxed, jaw unclenched, belly breathing" },
  { drill: "Leg Swings (front/back)", time: "15 reps/leg", cue: "Straight leg, controlled arc, don't force range" },
  { drill: "Leg Swings (lateral)", time: "15 reps/leg", cue: "Hip internal and external rotation combined" },
  { drill: "Hip Circles", time: "10/direction", cue: "Large, deliberate circles — full hip capsule activation" },
  { drill: "High Knees", time: "20m", cue: "Drive knee to hip height, quick ground contact, arms match legs" },
  { drill: "Butt Kicks", time: "20m", cue: "Heel to glute, lean slightly forward, don't bounce" },
  { drill: "A Skips", time: "20m", cue: "Drive knee up + hop, arms drive opposite, land on ball of foot" },
  { drill: "B Skips", time: "20m", cue: "A skip + extend leg forward at peak height — hamstring activation" },
  { drill: "Carioca", time: "20m/direction", cue: "Rotational hip opener — cross behind and in front alternating" },
  { drill: "Bounding", time: "20m", cue: "Exaggerated stride, maximal push-off, feel the elastic rebound" },
  { drill: "Ankle Hops", time: "20 reps", cue: "Stiff ankle, minimal knee bend — trains Achilles spring" },
  { drill: "Toe Walks", time: "15m", cue: "Full plantarflexion, intrinsic foot activation" },
  { drill: "Heel Walks", time: "15m", cue: "Dorsiflexed, tibialis anterior activation — shin splint prevention" },
  { drill: "Monster Walks (band)", time: "10/direction", cue: "Band above knees, hip-width stance, lateral and forward" },
  { drill: "World's Greatest Stretch", time: "3/side", cue: "Lunge + rotation + reach — hold 3s at end range" },
];

const COOLDOWN_STRETCHES = [
  { name: "Hamstring (lying or standing)", time: "45s/side", science: "Prevents proximal hamstring tendinopathy — most common issue after interval work." },
  { name: "Quad stretch (standing)", time: "40s/side", science: "Releases rectus femoris — the quad that also flexes the hip, limiting stride extension." },
  { name: "Hip Flexor Lunge", time: "50s/side", science: "Reverses the chronic shortening from running's repetitive hip flexion." },
  { name: "Calf on wall (straight leg)", time: "40s/side", science: "Gastrocnemius stretch — tightness here pulls on Achilles and plantar fascia." },
  { name: "Calf on wall (bent knee)", time: "40s/side", science: "Soleus stretch — deeper calf muscle, critical for Achilles health." },
  { name: "Glute stretch (lying figure-4)", time: "45s/side", science: "Releases piriformis and deep rotators — prevents sciatic irritation." },
  { name: "Piriformis cross-body stretch", time: "40s/side", science: "Tight piriformis mimics sciatic pain. Common in high-mileage runners." },
  { name: "Groin / Butterfly", time: "45s", science: "Adductor tightness causes asymmetric stride — a leading cause of IT band issues." },
  { name: "Child's Pose", time: "45s", science: "Lumbar decompression + hip and ankle mobility combined." },
  { name: "Cat-Camel", time: "10 reps", science: "Spinal segmental mobility — reverses compressive loading from impact." },
  { name: "Thoracic Rotation (seated)", time: "8/side", science: "Arm drive requires thoracic rotation. Stiffness here kills upper body efficiency." },
  { name: "Shoulder cross-body", time: "25s/side", science: "Arm swing originates at the shoulder — tension here creates upper body tension during running." },
  { name: "Neck side tilt", time: "20s/side", science: "Cervical tension creates downstream thoracic tightness. Don't skip this." },
];

const FOAM_ROLL_ORDER = [
  "Calves — 30s each leg (slow, pause on knots)",
  "Hamstrings — 30s each leg",
  "IT band / lateral quad — 30s each",
  "Quads — 30s each leg",
  "Hip flexors / front hip — 30s each side",
  "Glutes (sit on roller, cross one leg) — 30s each",
  "Thoracic spine — 8–10 slow rolls",
];

const INJURY_CHECKS = [
  { site: "Shins", signal: "Aching on front/inside of shin during or after runs", flag: "shin" },
  { site: "Achilles", signal: "Morning stiffness, pain above heel, creaking", flag: "achilles" },
  { site: "Heel / Arch", signal: "Sharp pain with first steps of the day", flag: "plantar" },
  { site: "Kneecap", signal: "Pain under or around kneecap on descents or stairs", flag: "knee" },
  { site: "Outer Knee", signal: "Sharp lateral knee pain at a consistent point in runs", flag: "itband" },
  { site: "Calf", signal: "Tight pulling sensation or cramping mid-run", flag: "calf" },
  { site: "Hip", signal: "Groin or lateral hip tightness limiting stride length", flag: "hip" },
  { site: "Fatigue Level", signal: "Overall heaviness, resting HR elevated >5 bpm above normal", flag: "fatigue" },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────

export default function EliteRunner() {
  const [week, setWeek] = useState(1);
  const [activeDayIdx, setActiveDayIdx] = useState(0);
  const [tab, setTab] = useState("schedule");
  const [injuryFlags, setInjuryFlags] = useState({});

  const isDeload = week % 4 === 0;
  const day = WEEK_PLAN[activeDayIdx];

  const typeColors = {
    aerobic: "#2a7a4a", vo2max: "#c8542a", threshold: "#c8a020",
    recovery: "#4a6a8a", endurance: "#2a7a4a", power: "#8a2a8a",
  };
  const accent = typeColors[day.type];

  const anyInjury = Object.values(injuryFlags).some(Boolean);

  const TABS = [
    { id: "schedule", label: "📋 Schedule" },
    { id: "warmup", label: "🔥 Warm-Up" },
    { id: "run", label: "🏃 Run" },
    { id: "strength", label: "💪 Strength" },
    { id: "cooldown", label: "🧘 Cool-Down" },
    { id: "nutrition", label: "🍽️ Nutrition" },
    { id: "videos", label: "▶️ Videos" },
    { id: "injury", label: "⚕️ Injury" },
    { id: "review", label: "📈 Review" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, sans-serif", background: "#080808", minHeight: "100vh", color: "#ddd8cc", maxWidth: 920, margin: "0 auto", paddingBottom: 60 }}>

      {/* ── Header ── */}
      <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
          <div>
            <p style={{ margin: 0, fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#555" }}>Olympic Long Distance Protocol · Evening</p>
            <h1 style={{ margin: "4px 0 0", fontSize: 20, fontWeight: 900, letterSpacing: "-0.03em", color: "#f0ece0" }}>Elite Runner <span style={{ color: accent }}>Training System</span></h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "center" }}>
              <p style={{ margin: 0, fontSize: 9, color: "#444", textTransform: "uppercase", letterSpacing: "0.12em" }}>Week</p>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <Btn onClick={() => setWeek(Math.max(1, week - 1))} label="−" accent={accent} />
                <span style={{ fontSize: 22, fontWeight: 900, color: accent, minWidth: 30, textAlign: "center" }}>{week}</span>
                <Btn onClick={() => setWeek(week + 1)} label="+" accent={accent} />
              </div>
            </div>
          </div>
        </div>
        {isDeload && (
          <div style={{ marginTop: 12, background: "#1a1400", border: `1px solid #5a4500`, borderRadius: 6, padding: "8px 12px", fontSize: 12, color: "#d4a832", display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span>⚡</span>
            <span><strong>DELOAD WEEK</strong> — Mileage reduced 25%. Intensity reduced. Extra foam rolling and mobility for each session. Your body makes its biggest adaptations during deload weeks.</span>
          </div>
        )}
      </div>

      {/* ── Day Selector ── */}
      <div style={{ padding: "14px 20px 0", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 6 }}>
          {WEEK_PLAN.map((d, i) => {
            const isActive = activeDayIdx === i;
            const c = typeColors[d.type];
            return (
              <button key={i} onClick={() => { setActiveDayIdx(i); setTab("schedule"); }}
                style={{ flex: "0 0 auto", padding: "10px 14px", borderRadius: 8, border: "none", cursor: "pointer", background: isActive ? `${c}22` : "#111", outline: isActive ? `1px solid ${c}` : "1px solid #1a1a1a", transition: "all 0.15s" }}>
                <p style={{ margin: 0, fontSize: 10, fontWeight: 800, color: isActive ? c : "#444", letterSpacing: "0.08em" }}>{d.label}</p>
                <p style={{ margin: "2px 0 0", fontSize: 9, color: isActive ? `${c}cc` : "#333", whiteSpace: "nowrap" }}>{d.type.toUpperCase()}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Day Banner ── */}
      <div style={{ padding: "14px 20px 0" }}>
        <div style={{ background: "#0e0e0e", border: `1px solid #222`, borderLeft: `3px solid ${accent}`, borderRadius: 10, padding: "16px 18px" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ flex: 1 }}>
              <p style={{ margin: 0, fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accent }}>Day {day.dayNum} · {day.name}</p>
              <h2 style={{ margin: "4px 0 6px", fontSize: 16, fontWeight: 800, color: "#f0ece0", letterSpacing: "-0.02em" }}>{day.objective}</h2>
              <p style={{ margin: 0, fontSize: 12, color: "#666", lineHeight: 1.6 }}>{day.science}</p>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
            {[
              { l: "Type", v: day.run.type },
              { l: "Duration", v: day.run.duration },
              { l: "RPE", v: day.run.rpe },
            ].map((c, i) => (
              <div key={i} style={{ background: `${accent}11`, border: `1px solid ${accent}33`, borderRadius: 6, padding: "5px 10px" }}>
                <span style={{ fontSize: 9, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{c.l} </span>
                <span style={{ fontSize: 11, color: "#ccc", fontWeight: 600 }}>{c.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div style={{ padding: "14px 20px 0", overflowX: "auto" }}>
        <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1a1a1a" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ flex: "0 0 auto", padding: "8px 12px 10px", background: "none", border: "none", borderBottom: tab === t.id ? `2px solid ${accent}` : "2px solid transparent", color: tab === t.id ? accent : "#444", fontSize: 11, fontWeight: tab === t.id ? 700 : 500, cursor: "pointer", transition: "all 0.15s", letterSpacing: "0.02em" }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab Content ── */}
      <div style={{ padding: "18px 20px 0" }}>

        {tab === "schedule" && (
          <div>
            <Heading title="90-Minute Minute-by-Minute Schedule" sub="17:00 – 18:30 evening block" accent={accent} />
            <p style={{ fontSize: 12, color: "#555", marginBottom: 16 }}>All times are from 17:00 start. Adjust if your training starts later.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {day.schedule.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: 0 }}>
                  <div style={{ width: 52, flexShrink: 0, paddingTop: 14, paddingRight: 10, textAlign: "right" }}>
                    <span style={{ fontSize: 10, fontWeight: 700, color: accent }}>{s.t}</span>
                  </div>
                  <div style={{ width: 1, background: "#1e1e1e", margin: "0 12px", flexShrink: 0 }} />
                  <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "10px 14px", flex: 1, marginBottom: 0 }}>
                    <p style={{ margin: "0 0 3px", fontWeight: 700, fontSize: 13, color: "#e8e4d8" }}>{s.block}</p>
                    {s.detail && <p style={{ margin: 0, fontSize: 11, color: "#666", lineHeight: 1.5 }}>{s.detail}</p>}
                  </div>
                </div>
              ))}
            </div>
            {/* Readiness Check */}
            <div style={{ marginTop: 18, background: "#0a0a0a", border: `1px solid #222`, borderRadius: 8, padding: "14px 16px" }}>
              <p style={{ margin: "0 0 8px", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: accent }}>⚡ Recovery Readiness Check</p>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: "#666", lineHeight: 2 }}>
                <li>Energy level 1–10: <strong style={{ color: "#ccc" }}>&lt;4 → replace today's workout with easy run or rest</strong></li>
                <li>Resting HR vs baseline: <strong style={{ color: "#ccc" }}>+5 bpm or more → reduce intensity</strong></li>
                <li>Muscle soreness: <strong style={{ color: "#ccc" }}>&gt;5/10 → modify to recovery session</strong></li>
                <li>Sleep last night: <strong style={{ color: "#ccc" }}>&lt;6h → reduce volume 25%</strong></li>
                <li>Pain check: <strong style={{ color: "#ccc" }}>Any pain &gt;3/10 → see Injury tab</strong></li>
              </ul>
            </div>
          </div>
        )}

        {tab === "warmup" && (
          <div>
            <Heading title="Pre-Run Warm-Up Protocol" sub="15–20 minutes — mandatory before every session" accent={accent} />
            <p style={{ fontSize: 12, color: "#555", marginBottom: 16, lineHeight: 1.6 }}>
              Science: warm-up raises core temperature by 1–2°C, which increases muscle contractile speed by ~10%, improves tendon elasticity by ~30%, and activates motor patterns needed for efficient running. Injury risk drops ~50% with a proper warm-up vs. none.
            </p>
            {WARMUP_DRILLS.map((d, i) => (
              <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 7, padding: "10px 13px", marginBottom: 6 }}>
                <div style={{ minWidth: 22, height: 22, background: `${accent}22`, border: `1px solid ${accent}44`, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: accent, flexShrink: 0 }}>{i + 1}</div>
                <div>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#e0dcd0" }}>{d.drill} <span style={{ color: accent, fontWeight: 600, fontSize: 12 }}>· {d.time}</span></p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#666" }}>{d.cue}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "run" && (
          <div>
            <Heading title={`Running Workout: ${day.run.type}`} sub={day.run.duration} accent={accent} />
            {day.run.type === "No Running" ? (
              <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 10, padding: 24, textAlign: "center" }}>
                <p style={{ fontSize: 40, margin: "0 0 10px" }}>🛌</p>
                <p style={{ fontWeight: 800, fontSize: 16, color: "#e8e4d8", margin: "0 0 10px" }}>Complete Rest Day</p>
                <p style={{ color: "#555", fontSize: 13, lineHeight: 1.7, margin: 0 }}>Adaptation happens here. Mitochondria multiply. Tendons remodel. Muscle fibers repair. Protect this day fiercely. A short gentle walk (20 min max) is acceptable if you feel restless.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { l: "❤️ Heart Rate Zone", v: day.run.zone, sub: day.run.hrRange },
                  { l: "⏱️ Pace Target", v: isDeload ? "Add 30–45 sec/km to all pace targets during deload" : day.run.pace },
                  { l: "📊 RPE", v: day.run.rpe },
                  { l: "👟 Cadence", v: day.run.cadence },
                  { l: "🌬️ Breathing", v: day.run.breathing },
                ].map((item, i) => (
                  <div key={i} style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "13px 15px" }}>
                    <p style={{ margin: "0 0 5px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{item.l}</p>
                    <p style={{ margin: 0, fontSize: 13, color: "#c8c4b8", fontWeight: 600, lineHeight: 1.4 }}>{item.v}</p>
                    {item.sub && <p style={{ margin: "4px 0 0", fontSize: 11, color: "#555" }}>{item.sub}</p>}
                  </div>
                ))}
                <div style={{ background: `${accent}11`, border: `1px solid ${accent}33`, borderRadius: 8, padding: "13px 15px" }}>
                  <p style={{ margin: "0 0 8px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>💧 Hydration During Run</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#888", lineHeight: 1.6 }}>
                    Under 30 min: drink 400ml before, nothing needed during.
                    30–60 min: sip 100–150ml water every 15–20 min.
                    Over 60 min or hot weather: coconut water or lemon+salt water during run.
                    Post-run: 500–700ml water immediately. Pale yellow urine = good hydration.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "strength" && (
          <div>
            <Heading title="Strength, Core & Stability" sub="Running-specific resistance work" accent={accent} />
            {day.strength.length === 0 ? (
              <p style={{ color: "#555", fontSize: 13 }}>Rest day — mobility only.</p>
            ) : (
              <>
                <SectionLabel label="Strength Exercises" accent={accent} />
                {day.strength.map((ex, i) => <ExCard key={i} ex={ex} i={i} accent={accent} />)}
                <div style={{ marginTop: 18 }}>
                  <SectionLabel label="Core Work" accent={accent} />
                  {day.core.map((ex, i) => <ExCard key={i} ex={ex} i={i} accent={accent} />)}
                </div>
                <div style={{ marginTop: 18, background: `${accent}11`, border: `1px solid ${accent}33`, borderRadius: 8, padding: "14px 16px" }}>
                  <p style={{ margin: "0 0 8px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em" }}>🦶 Foot + Ankle + Knee Stability (every session)</p>
                  <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: "#777", lineHeight: 2 }}>
                    <li><strong style={{ color: "#bbb" }}>Toe spreads:</strong> 3×15 (hold 2s) — intrinsic foot strength</li>
                    <li><strong style={{ color: "#bbb" }}>Ankle ABCDs:</strong> Write alphabet with each foot — full ankle mobility</li>
                    <li><strong style={{ color: "#bbb" }}>Single-leg balance:</strong> 45s/leg, progress to eyes closed week 3</li>
                    <li><strong style={{ color: "#bbb" }}>Terminal knee extension (band):</strong> 3×15 — VMO activation, prevents runner's knee</li>
                  </ul>
                </div>
              </>
            )}
          </div>
        )}

        {tab === "cooldown" && (
          <div>
            <Heading title="Cool-Down Protocol" sub="Mandatory 15–20 min post-every session" accent={accent} />
            <SectionLabel label="Static Stretching (45s each)" accent={accent} />
            {COOLDOWN_STRETCHES.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 10, background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 7, padding: "10px 13px", marginBottom: 5 }}>
                <span style={{ fontSize: 11, color: accent, fontWeight: 800, minWidth: 18 }}>{i + 1}</span>
                <div>
                  <p style={{ margin: 0, fontSize: 13, color: "#e0dcd0", fontWeight: 600 }}>{s.name} <span style={{ color: "#555", fontWeight: 400 }}>· {s.time}</span></p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#555", fontStyle: "italic" }}>{s.science}</p>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 18 }}>
              <SectionLabel label="Foam Rolling Order" accent={accent} />
              {FOAM_ROLL_ORDER.map((r, i) => (
                <div key={i} style={{ display: "flex", gap: 10, background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 7, padding: "9px 13px", marginBottom: 5 }}>
                  <span style={{ fontSize: 11, color: accent, fontWeight: 800, minWidth: 18 }}>{i + 1}</span>
                  <p style={{ margin: 0, fontSize: 12, color: "#aaa" }}>{r}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "nutrition" && (
          <div>
            <Heading title="Nutrition Protocol" sub="Food is training. Treat it that way." accent={accent} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { l: "🍌 Pre-Run (60–90 min before)", v: day.nutrition.pre },
                { l: "🍽️ Post-Run (within 45 min)", v: day.nutrition.post },
                { l: "📝 Coach Note", v: day.nutrition.note },
              ].map((n, i) => (
                <div key={i} style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "13px 15px" }}>
                  <p style={{ margin: "0 0 5px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{n.l}</p>
                  <p style={{ margin: 0, fontSize: 13, color: "#c0bcb0", lineHeight: 1.6 }}>{n.v}</p>
                </div>
              ))}
              <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "13px 15px" }}>
                <p style={{ margin: "0 0 8px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>📊 Daily Macro Targets (per kg bodyweight)</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {[
                    { l: "Protein", v: "1.6–1.8 g/kg", src: "Eggs, milk, curd, paneer, chicken, fish" },
                    { l: "Carbs", v: "5–7 g/kg", src: "Rice, oats, banana, sweet potato, dates" },
                    { l: "Fats", v: "0.8–1.0 g/kg", src: "Nuts, seeds, coconut, peanut butter" },
                    { l: "Water", v: "3–3.5 L/day", src: "Lemon water, coconut water, plain water" },
                  ].map((m, i) => (
                    <div key={i} style={{ flex: "1 1 140px", background: `${accent}0e`, border: `1px solid ${accent}22`, borderRadius: 6, padding: "10px 12px" }}>
                      <p style={{ margin: "0 0 4px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase" }}>{m.l}</p>
                      <p style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 800, color: "#ddd" }}>{m.v}</p>
                      <p style={{ margin: 0, fontSize: 11, color: "#555" }}>{m.src}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "13px 15px" }}>
                <p style={{ margin: "0 0 8px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>🌿 Natural Recovery Foods</p>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: "#777", lineHeight: 2 }}>
                  <li><strong style={{ color: "#bbb" }}>Turmeric milk (haldi doodh):</strong> curcumin reduces CRP and IL-6 (inflammation markers)</li>
                  <li><strong style={{ color: "#bbb" }}>Beetroot:</strong> dietary nitrates improve blood flow and VO2 efficiency</li>
                  <li><strong style={{ color: "#bbb" }}>Pomegranate:</strong> ellagitannins reduce DOMS onset and severity</li>
                  <li><strong style={{ color: "#bbb" }}>Ginger:</strong> 6-gingerol inhibits COX-2 pathway — similar mechanism to ibuprofen, natural</li>
                  <li><strong style={{ color: "#bbb" }}>Spinach:</strong> nitrates + iron — directly supports hemoglobin production for endurance</li>
                  <li><strong style={{ color: "#bbb" }}>Banana:</strong> potassium + magnesium — replaces primary sweat electrolytes</li>
                  <li><strong style={{ color: "#bbb" }}>Coconut water:</strong> electrolyte profile closest to plasma — superior to sports drinks</li>
                </ul>
              </div>
              <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "13px 15px" }}>
                <p style={{ margin: "0 0 8px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>🌙 Sleep Goal</p>
                <p style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 800, color: "#ddd" }}>8–9 hours. Hard sessions → 9+ hours.</p>
                <p style={{ margin: 0, fontSize: 12, color: "#555", lineHeight: 1.6 }}>Growth hormone secretion peaks during deep sleep stages (NREM3). HGH drives muscle repair, glycogen resynthesis, and cardiovascular adaptation. Every hour of sleep cut = measurable next-day performance loss. Target: in bed by 10–10:30pm.</p>
              </div>
            </div>
          </div>
        )}

        {tab === "videos" && (
          <div>
            <Heading title="Recommended YouTube Videos" sub="Evidence-based channels only" accent={accent} />
            <p style={{ fontSize: 12, color: "#555", marginBottom: 16, lineHeight: 1.6 }}>
              All videos are from trusted coaches and physiotherapists. Watch these before or after your session to reinforce proper mechanics and technique.
            </p>
            {day.videos.map((v, i) => (
              <div key={i} style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 10, padding: "14px 16px", marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 36, height: 36, background: "#1a0808", border: "1px solid #4a1010", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>▶️</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: "0 0 3px", fontSize: 13, fontWeight: 700, color: "#e8e4d8" }}>{v.title}</p>
                    <p style={{ margin: "0 0 6px", fontSize: 11, color: accent, fontWeight: 600 }}>{v.channel}</p>
                    <p style={{ margin: "0 0 8px", fontSize: 12, color: "#666", lineHeight: 1.5 }}>{v.why}</p>
                    <a href={v.url} target="_blank" rel="noopener noreferrer"
                      style={{ fontSize: 11, color: accent, textDecoration: "none", background: `${accent}22`, border: `1px solid ${accent}44`, borderRadius: 5, padding: "4px 10px", display: "inline-block" }}>
                      Watch on YouTube →
                    </a>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8, background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: 8, padding: "12px 14px" }}>
              <p style={{ margin: "0 0 6px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase" }}>Trusted Channels to Subscribe</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["James Dunne", "The Run Experience", "Strength Running", "E3 Rehab", "Squat University", "The Movement Fix", "Precision Movement", "Global Triathlon Network"].map(ch => (
                  <span key={ch} style={{ fontSize: 11, color: "#666", background: "#111", border: "1px solid #1a1a1a", borderRadius: 5, padding: "3px 8px" }}>{ch}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "injury" && (
          <div>
            <Heading title="Daily Injury Scan" sub="60 seconds every morning. Non-negotiable." accent={accent} />
            <p style={{ fontSize: 12, color: "#555", marginBottom: 16, lineHeight: 1.6 }}>
              Tap any area where you notice pain or discomfort. The rule: pain &gt;3/10 = auto-reduce training. Pain &gt;5/10 = no hard running. Persistent pain 3+ days = stop and see a physio. Injuries caught early take days to fix. Ignored injuries take months.
            </p>
            {INJURY_CHECKS.map((c, i) => (
              <button key={i} onClick={() => setInjuryFlags(prev => ({ ...prev, [c.flag]: !prev[c.flag] }))}
                style={{ width: "100%", background: injuryFlags[c.flag] ? "#2a0808" : "#0e0e0e", border: `1px solid ${injuryFlags[c.flag] ? "#8a2020" : "#1a1a1a"}`, borderRadius: 8, padding: "12px 14px", cursor: "pointer", textAlign: "left", color: "#ddd8cc", marginBottom: 6, transition: "all 0.15s" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ margin: "0 0 3px", fontWeight: 700, fontSize: 13 }}>{c.site}</p>
                    <p style={{ margin: 0, fontSize: 11, color: "#666" }}>{c.signal}</p>
                  </div>
                  <div style={{ width: 26, height: 26, borderRadius: 6, background: injuryFlags[c.flag] ? "#8a2020" : "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
                    {injuryFlags[c.flag] ? "⚠️" : "✓"}
                  </div>
                </div>
                {injuryFlags[c.flag] && (
                  <div style={{ marginTop: 10, background: "#1a0606", border: "1px solid #5a1010", borderRadius: 6, padding: "10px 12px" }}>
                    <p style={{ margin: 0, fontSize: 12, color: "#e09090", lineHeight: 1.6 }}>
                      ⚠️ <strong>Flagged.</strong> Reduce today's run by 50%. No speed work. Ice 10 min immediately post-session. If pain persists tomorrow: no running, see a physio. Returning from injury takes 5× longer than preventing it.
                    </p>
                  </div>
                )}
              </button>
            ))}
            {anyInjury && (
              <div style={{ marginTop: 14, background: "#1a0606", border: "1px solid #8a2020", borderRadius: 8, padding: 16 }}>
                <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 800, color: "#e06060" }}>🚨 Modified Training Protocol Active</p>
                <p style={{ margin: 0, fontSize: 12, color: "#999", lineHeight: 1.6 }}>One or more injury flags are active. Elite athletes don't push through injury — they modify, treat, and return stronger. Today: easy run or rest only. Priority: ice, sleep, anti-inflammatory foods, and recovery.</p>
              </div>
            )}
          </div>
        )}

        {tab === "review" && (
          <div>
            <Heading title="Weekly Progress Review" sub="Every Sunday — 10 minutes of honest assessment" accent={accent} />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { title: "Mileage Rule", body: `Maximum allowed increase next week: 10% of this week's total. If you ran 25km this week, max next week = 27.5km. Break this rule and you'll likely be injured within 3–4 weeks.` },
                { title: `Deload Status — Week ${week}`, body: week % 4 === 0 ? `✓ THIS IS YOUR DELOAD WEEK. Mileage -25%. Intensity reduced. Extra foam rolling. Your body makes its most significant adaptations this week — do not skip it.` : `Next deload: Week ${week + (4 - week % 4)}. That's ${4 - (week % 4)} week(s) away. Build consistently until then.` },
                { title: "Aerobic Progress Check", body: "Compare this week's easy run HR at a given pace to last week. If HR is lower at the same pace = aerobic improvement. This is your VO2 max signal. Track it weekly." },
                { title: "LT Progress Check", body: "Does your tempo effort feel slightly more manageable at the same pace? That's lactate threshold rising. The tempo session is the most trackable indicator of race fitness." },
                { title: "Race Preparation Milestones", body: "5K ready: comfortable at 6 km long run. 10K ready: comfortable at 10 km long run. Half Marathon: 15+ km comfortable. Marathon: 28–32 km long run. Each level requires 8–12 weeks of consistent training at the previous level." },
                { title: "Next Week Adjustment", body: "Pick one thing to focus on: pacing discipline, cadence consistency, warm-up quality, or nutrition timing. One focus per week beats trying to fix everything simultaneously. Write it down." },
              ].map((item, i) => (
                <div key={i} style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "13px 15px" }}>
                  <p style={{ margin: "0 0 6px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{item.title}</p>
                  <p style={{ margin: 0, fontSize: 12, color: "#777", lineHeight: 1.7 }}>{item.body}</p>
                </div>
              ))}
              <div style={{ background: `${accent}0e`, border: `1px solid ${accent}33`, borderRadius: 8, padding: "13px 15px" }}>
                <p style={{ margin: "0 0 8px", fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>✓ Progress Checklist</p>
                {["Completed all 7 sessions (or modified with good reason)", "No injury flags ignored", "Pre and post-run nutrition executed", "Sleep target hit 5+ nights", "Warm-up never skipped", "Foam rolling done 4+ nights", "Hydration target met daily"].map((item, i) => (
                  <p key={i} style={{ margin: "4px 0", fontSize: 12, color: "#888", display: "flex", gap: 8 }}>
                    <span style={{ color: accent }}>□</span> {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ─── MICRO COMPONENTS ────────────────────────────────────────────────────────

function Heading({ title, sub, accent }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3 style={{ margin: "0 0 4px", fontSize: 16, fontWeight: 800, color: "#f0ece0", letterSpacing: "-0.02em" }}>{title}</h3>
      {sub && <p style={{ margin: 0, fontSize: 11, color: accent, fontWeight: 600 }}>{sub}</p>}
    </div>
  );
}

function SectionLabel({ label, accent }) {
  return <p style={{ fontSize: 10, color: accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", margin: "0 0 10px" }}>{label}</p>;
}

function ExCard({ ex, i, accent }) {
  return (
    <div style={{ display: "flex", gap: 10, background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 8, padding: "11px 14px", marginBottom: 6 }}>
      <div style={{ minWidth: 24, height: 24, background: `${accent}22`, border: `1px solid ${accent}44`, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: accent, flexShrink: 0 }}>{i + 1}</div>
      <div>
        <p style={{ margin: "0 0 3px", fontWeight: 700, fontSize: 13, color: "#e0dcd0" }}>{ex.name} <span style={{ color: accent, fontWeight: 600, fontSize: 11 }}>· {ex.sets}</span></p>
        <p style={{ margin: 0, fontSize: 11, color: "#555", lineHeight: 1.5, fontStyle: "italic" }}>{ex.science}</p>
      </div>
    </div>
  );
}

function Btn({ onClick, label, accent }) {
  return (
    <button onClick={onClick} style={{ background: `${accent}22`, border: `1px solid ${accent}44`, color: accent, borderRadius: 5, width: 24, height: 24, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{label}</button>
  );
}