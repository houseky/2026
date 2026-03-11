import React from "react";
import "./style.css";

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
import { useState, useEffect } from "react";

const VIDEOS = {
  goblet_squat:      { videoId: "MxsFDhcyFyE", channel: "Alan Thrall" },
  pullups:           { videoId: "eGo4IYlbE5g", channel: "Jeff Nippard" },
  split_squat_sc:    { videoId: "QOVaHwm-Q6U", channel: "Renaissance Periodization" },
  cable_rows:        { videoId: "GZbfZ033f74", channel: "Jeff Nippard" },
  kb_deadlift:       { videoId: "YNMpMEL7aRY", channel: "Mark Wildman" },
  db_bench:          { videoId: "VmB1G1K7v94", channel: "Jeff Nippard" },
  lateral_lunge:     { videoId: "Bs6AnWQ_qMQ", channel: "Squat University" },
  oh_press_kneeling: { videoId: "B-aVuyhvLHU", channel: "Squat University" },
  zercher_squat:     { videoId: "oUJm8-2Zzj0", channel: "Alan Thrall" },
  rdl_db:            { videoId: "hCDzSR6bW10", channel: "Jeff Nippard" },
  floor_press_alt:   { videoId: "uUGDRwge4F8", channel: "Scott Herman Fitness" },
  single_leg_hip:    { videoId: "SMMoRobHgZg", channel: "Squat University" },
  wall_sit:          { videoId: "y-wV4Venusw", channel: "Athlean-X" },
  tall_plank:        { videoId: "ASdvN_XEl_c", channel: "Athlean-X" },
  supermans:         { videoId: "cc6UVRS7RTQ", channel: "Athlean-X" },
};

const MON = ["Mar 9","Mar 16","Mar 23","Mar 30","Apr 6","Apr 13","Apr 20","Apr 27","May 4","May 11","May 18","May 25"];
const WED = ["Mar 11","Mar 18","Mar 25","Apr 1","Apr 8","Apr 15","Apr 22","Apr 29","May 6","May 13","May 20","May 27"];
const FRI = ["Mar 13","Mar 20","Mar 27","Apr 3","Apr 10","Apr 17","Apr 24","May 1","May 8","May 15","May 22","May 29"];
const PHASE_COLORS = { 1:"#3B82F6", 2:"#8B5CF6", 3:"#EF4444" };
const PHASE_NAMES  = { 1:"Foundation", 2:"Build", 3:"Strength" };
const ex = (id, name, target, hint, rpe, sets, reps, section, iso=false) => ({ id, name, target, hint, rpe, sets, reps, section, iso });

const PROGRAM = [
  { week:1, phase:1,
    mon:{ title:"Squat / Pull", rpe:"7 / 8 / 8+", note:"Re-establish baseline. Warm up to RPE 7 before working sets. Log every weight.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 8","75–80 lbs","7/8/8+",4,8,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 8","BW · add band if needed","7/8/8+",4,8,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 10 ea","35 lbs ea","8+",3,10,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 10 ea","100 lbs","8+",3,10,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage Test: 2–3 × 6 sec | 3 min rest · Record peak watts" },
    wed:{ title:"Hinge / Press", rpe:"7 / 8 / 8+", note:"Hip hinge focus — long back, soft knee on RDL. Add 5 lbs when last set RPE < 8.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 8","115–120 lbs","7/8/8+",4,8,"Primary"),
        ex("db_bench","DB Bench Press","4 × 8","55 ea","7/8/8+",4,8,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 10 ea","BW–25 lbs","8+",3,10,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 10 ea","25–30 lbs ea","8+",3,10,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 4 × 1 min @ 350W | 1 min rest" },
    fri:{ title:"Full Body", rpe:"7 / 8 / 8+", note:"Full body day. Zercher takes practice — use the rack and start conservative.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 8","85–95 lbs","7/8/8+",3,8,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 8","BW","7/8/8+",3,8,"Primary"),
        ex("rdl_db","RDL · DB","3 × 8","45–50 lbs ea","7/8/8+",3,8,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 10 ea","50 lbs ea","8+",3,10,"Secondary"),
        ex("wall_sit","Wall Sit","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Bike Sprints: 3 × 10 sec @ 85–90% | 1:50 rest" }},
  { week:2, phase:1,
    mon:{ title:"Squat / Pull", rpe:"8 / 8+ / 9", note:"Push RPE higher — +5 lbs on Goblet Squat if W1 felt manageable.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 8","80–85 lbs","8/8+/9",4,8,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 8","BW / +5 lbs","8/8+/9",4,8,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 10 ea","35 lbs ea","8+",3,10,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 10 ea","105 lbs","8+",3,10,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 4–5 × 1 min @ 350W | 1 min rest · Push avg watts" },
    wed:{ title:"Hinge / Press", rpe:"8 / 8+ / 9", note:"+5 lbs on KB Deadlift and DB Bench from W1.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 8","120–125 lbs","8/8+/9",4,8,"Primary"),
        ex("db_bench","DB Bench Press","4 × 8","55–60 ea","8/8+/9",4,8,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 10 ea","25 lbs","8+",3,10,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 10 ea","25–30 lbs ea","8+",3,10,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 2–3 × 6 sec | 3 min rest · Beat W1 peak" },
    fri:{ title:"Full Body", rpe:"8 / 8+ / 9", note:"+10 lbs on Zercher. Log watts carefully — compare to W1.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 8","95–105 lbs","8/8+/9",3,8,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 8","BW / +5 lbs","8/8+/9",3,8,"Primary"),
        ex("rdl_db","RDL · DB","3 × 8","47–52 lbs ea","8/8+/9",3,8,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 10 ea","50–52 lbs ea","8+",3,10,"Secondary"),
        ex("wall_sit","Wall Sit","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Glycolytic: 4 × 1 min @ 350W | 1 min rest" }},
  { week:3, phase:1,
    mon:{ title:"Squat / Pull", rpe:"7 / 8 / 8+", note:"Drop to 5 reps — increase load significantly. Full dead hang on pull-ups.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 5","85–90 lbs","7/8/8+",4,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 5","BW / +5–10 lbs","7/8/8+",4,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","35–40 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","105–110 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 2–3 × 6 sec | 3 min rest · New PR attempt" },
    wed:{ title:"Hinge / Press", rpe:"7 / 8 / 8+", note:"5-rep sets, heavier than W2. Controlled tempo on all sets.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 5","125–130 lbs","7/8/8+",4,5,"Primary"),
        ex("db_bench","DB Bench Press","4 × 5","60–65 ea","7/8/8+",4,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","25–30 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","30 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 5 × 1 min @ 350W | 1 min rest" },
    fri:{ title:"Full Body", rpe:"7 / 8 / 8+", note:"5-rep Zercher — load up. RDL up to 50–55 ea.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","105–115 lbs","7/8/8+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +10 lbs","7/8/8+",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","50–55 lbs ea","7/8/8+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","52–55 lbs ea","8+",3,8,"Secondary"),
        ex("wall_sit","Wall Sit","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Bike Sprints: 4 × 10 sec @ 85–90% | 1:50 rest" }},
  { week:4, phase:1,
    mon:{ title:"Squat / Pull", rpe:"8 / 9 / 9+", note:"Peak Phase 1 — all-out on final sets. Record your Goblet Squat and pull-up bests.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 5","90–95 lbs","8/9/9+",4,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 5","BW / +10–15 lbs","8/9/9+",4,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","40 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","110 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 5–6 × 1 min @ 350W | 1 min rest · Max effort" },
    wed:{ title:"Hinge / Press", rpe:"8 / 9 / 9+", note:"Heaviest week yet. Push to RPE 9 on final sets of KB DL and bench.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 5","130–135 lbs","8/9/9+",4,5,"Primary"),
        ex("db_bench","DB Bench Press","4 × 5","65 ea","8/9/9+",4,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","30 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","30–32 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 3 × 6 sec | 3 min rest · Beat season best" },
    fri:{ title:"Full Body", rpe:"8 / 9 / 9+", note:"All-out final Friday of Phase 1. Record Zercher and RDL bests.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","115–125 lbs","8/9/9+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +15 lbs","8/9/9+",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","55–57 lbs ea","8/9/9+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","55 lbs ea","8+",3,8,"Secondary"),
        ex("wall_sit","Wall Sit","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Glycolytic: 6 × 1 min @ 350W | 1 min rest · All-out" }},
  { week:5, phase:2,
    mon:{ title:"Squat / Pull", rpe:"7 / 8 / 8+", note:"Phase 2 — increase reps to 10. Add 5 lbs to Phase 1 peak weights.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 10","85–90 lbs","7/8/8+",4,10,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 10","BW / +5 lbs","7/8/8+",4,10,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 12 ea","35–40 lbs ea","8+",3,12,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 12 ea","100–105 lbs","8+",3,12,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 2–3 × 6 sec | 3 min rest" },
    wed:{ title:"Hinge / Press", rpe:"7 / 8 / 8+", note:"Higher reps, same load as Phase 1 peak. Controlled tempo throughout.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 10","120–125 lbs","7/8/8+",4,10,"Primary"),
        ex("db_bench","DB Bench Press","4 × 10","55–60 ea","7/8/8+",4,10,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 12 ea","25–30 lbs","8+",3,12,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 12 ea","25–30 lbs ea","8+",3,12,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 4 × 1 min @ 370W | 1 min rest" },
    fri:{ title:"Full Body", rpe:"7 / 8 / 8+", note:"Back to 8–10 reps. Focus on full ROM and tight core on Zercher.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 8","95–105 lbs","7/8/8+",3,8,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 8","BW / +5 lbs","7/8/8+",3,8,"Primary"),
        ex("rdl_db","RDL · DB","3 × 10","47–52 lbs ea","7/8/8+",3,10,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 12 ea","50–52 lbs ea","8+",3,12,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 10 ea","BW","8+",3,10,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Bike Sprints: 4 × 10 sec @ 85–90% | 1:50 rest" }},
  { week:6, phase:2,
    mon:{ title:"Squat / Pull", rpe:"8 / 8+ / 9", note:"+5 lbs from W5. Aim for clean 10 reps across all 4 sets.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 10","90–95 lbs","8/8+/9",4,10,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 10","BW / +5–10 lbs","8/8+/9",4,10,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 12 ea","40 lbs ea","8+",3,12,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 12 ea","105–110 lbs","8+",3,12,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 5 × 1 min @ 370W | 1 min rest" },
    wed:{ title:"Hinge / Press", rpe:"8 / 8+ / 9", note:"+5 lbs on DB Bench and KB DL from W5.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 10","125–130 lbs","8/8+/9",4,10,"Primary"),
        ex("db_bench","DB Bench Press","4 × 10","60–65 ea","8/8+/9",4,10,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 12 ea","30 lbs","8+",3,12,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 12 ea","30 lbs ea","8+",3,12,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 2–3 × 6 sec | 3 min rest · New PR attempt" },
    fri:{ title:"Full Body", rpe:"8 / 8+ / 9", note:"+10 lbs Zercher, +2–3 lbs RDL from W5.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 8","105–115 lbs","8/8+/9",3,8,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 8","BW / +10 lbs","8/8+/9",3,8,"Primary"),
        ex("rdl_db","RDL · DB","3 × 10","50–55 lbs ea","8/8+/9",3,10,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 12 ea","52–55 lbs ea","8+",3,12,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 10 ea","BW / +5 lbs","8+",3,10,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Glycolytic: 5 × 1 min @ 370W | 1 min rest" }},
  { week:7, phase:2,
    mon:{ title:"Squat / Pull", rpe:"7 / 8 / 8+", note:"Drop back to 5 reps — heavier than W4.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 5","95–100 lbs","7/8/8+",4,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 5","BW / +15–20 lbs","7/8/8+",4,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","40–45 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","110 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Bike Sprints: 4–5 × 10 sec @ 85–90% | 1:50 rest" },
    wed:{ title:"Hinge / Press", rpe:"7 / 8 / 8+", note:"5-rep sets — heavier than Phase 1 peak.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 5","135–140 lbs","7/8/8+",4,5,"Primary"),
        ex("db_bench","DB Bench Press","4 × 5","65–67 ea","7/8/8+",4,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","30–35 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","32 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 5 × 1 min @ 380W | 1 min rest" },
    fri:{ title:"Full Body", rpe:"7 / 8 / 8+", note:"Heavy 5-rep Zercher. RDL up to 55–60 ea.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","115–125 lbs","7/8/8+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +15–20 lbs","7/8/8+",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","55–60 lbs ea","7/8/8+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","55 lbs ea","8+",3,8,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 8 ea","BW / +10 lbs","8+",3,8,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Max Wattage: 2–3 × 6 sec | 3 min rest" }},
  { week:8, phase:2,
    mon:{ title:"Squat / Pull", rpe:"8 / 9 / 9+", note:"Peak Phase 2. All-out — this should be your best Monday yet.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 5","100–105 lbs","8/9/9+",4,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 5","BW / +20 lbs","8/9/9+",4,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","45 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","110–115 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 6 × 1 min @ 380W | 1 min rest · Max effort" },
    wed:{ title:"Hinge / Press", rpe:"8 / 9 / 9+", note:"Near-max on KB DL and bench. Record everything.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 5","140–145 lbs","8/9/9+",4,5,"Primary"),
        ex("db_bench","DB Bench Press","4 × 5","67–70 ea","8/9/9+",4,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","35 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","32–35 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 3 × 6 sec | 3 min rest · Beat season best" },
    fri:{ title:"Full Body", rpe:"8 / 9 / 9+", note:"All-out Phase 2 peak. Record Zercher and RDL bests.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","125–135 lbs","8/9/9+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +20–25 lbs","8/9/9+",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","60–62 lbs ea","8/9/9+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","55–57 lbs ea","8+",3,8,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 8 ea","+10–15 lbs","8+",3,8,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Glycolytic: 6 × 1 min @ 380W | 1 min rest" }},
  { week:9, phase:3,
    mon:{ title:"Squat / Pull", rpe:"8 / 9 / 9+", note:"Phase 3 — near-max intensity every session.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 5","100–110 lbs","8/9/9+",4,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 5","BW / +20–25 lbs","8/9/9+",4,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","45 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","115 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 2–3 × 6 sec | 3 min rest · Season PR attempt" },
    wed:{ title:"Hinge / Press", rpe:"8 / 9 / 9+", note:"Heavier than Phase 2 peak on every lift.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 5","145–150 lbs","8/9/9+",4,5,"Primary"),
        ex("db_bench","DB Bench Press","4 × 5","70 ea","8/9/9+",4,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","35 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","35 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 5 × 1 min @ 390W | 1 min rest" },
    fri:{ title:"Full Body", rpe:"8 / 9 / 9+", note:"Zercher 135+ target. Pull-ups loaded. RDL 62–65 ea.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","130–140 lbs","8/9/9+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +25 lbs","8/9/9+",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","62–65 lbs ea","8/9/9+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","57–60 lbs ea","8+",3,8,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 8 ea","+15 lbs","8+",3,8,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Bike Sprints: 5 × 10 sec @ 85–90% | 1:50 rest" }},
  { week:10, phase:3,
    mon:{ title:"Squat / Pull", rpe:"8+ / 9 / 9+", note:"Set 4 = RPE 9+. Leave nothing.",
      exercises:[
        ex("goblet_squat","Goblet Squat","4 × 5","110–115 lbs","8+/9/9+",4,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","4 × 5","BW / +25–30 lbs","8+/9/9+",4,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","45–50 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","115–120 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 6 × 1 min @ 390W | 1 min rest" },
    wed:{ title:"Hinge / Press", rpe:"8+ / 9 / 9+", note:"Near-max all sets. Record every number.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","4 × 5","150–155 lbs","8+/9/9+",4,5,"Primary"),
        ex("db_bench","DB Bench Press","4 × 5","70–72 ea","8+/9/9+",4,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","35–40 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","35–37 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike — Max Wattage: 3 × 6 sec | 3 min rest · All-time PR attempt" },
    fri:{ title:"Full Body", rpe:"8+ / 9 / 9+", note:"Zercher 140–150. RDL 65–67 ea. All-out.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","140–150 lbs","8+/9/9+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +30 lbs","8+/9/9+",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","65–67 lbs ea","8+/9/9+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","60 lbs ea","8+",3,8,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 8 ea","+15–20 lbs","8+",3,8,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike — Glycolytic: 6 × 1 min @ 390W | 1 min rest" }},
  { week:11, phase:3,
    mon:{ title:"Squat / Pull — DELOAD ⚡", rpe:"6 / 7 / 7", note:"Intentional deload. Reduce load 15–20%. Stop at RPE 7 max. Move well.",
      exercises:[
        ex("goblet_squat","Goblet Squat","3 × 5","90–95 lbs","6/7/7",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +15 lbs","6/7/7",3,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","35–40 lbs ea","7",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","100 lbs","7",3,8,"Secondary"),
      ], cardio:"Assault Bike — Bike Sprints: 3 × 10 sec · Moderate effort only" },
    wed:{ title:"Hinge / Press — DELOAD ⚡", rpe:"6 / 7 / 7", note:"Move well, don't grind. Prep your CNS for peak week.",
      exercises:[
        ex("kb_deadlift","KB Deadlift","3 × 5","120–130 lbs","6/7/7",3,5,"Primary"),
        ex("db_bench","DB Bench Press","3 × 5","60 ea","6/7/7",3,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","25–30 lbs","7",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","27–30 lbs ea","7",3,8,"Secondary"),
      ], cardio:"Assault Bike — Glycolytic: 3 × 1 min @ 350W | 1 min rest · Easy pace" },
    fri:{ title:"Full Body — DELOAD ⚡", rpe:"6 / 7 / 7", note:"Light and fast. Focus on movement quality, not intensity.",
      exercises:[
        ex("zercher_squat","Zercher Squat","3 × 5","110–120 lbs","6/7/7",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip","3 × 5","BW / +15 lbs","6/7/7",3,5,"Primary"),
        ex("rdl_db","RDL · DB","3 × 5","55 lbs ea","6/7/7",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","52–55 lbs ea","7",3,8,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 8 ea","BW","7",3,8,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","2 × :30","BW","7",2,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","2 × :30","BW","7",2,0,"Dev Block",true),
      ], cardio:"Assault Bike — 2 × 6 sec sprints · Moderate effort" }},
  { week:12, phase:3,
    mon:{ title:"Squat / Pull — PEAK WEEK 🏆", rpe:"8 / 9 / 9+", note:"3-month PR test. Load as heavy as possible with perfect form.",
      exercises:[
        ex("goblet_squat","Goblet Squat 🏆","3 × 5","115–120 lbs","8/9/9+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip 🏆","3 × 5","BW / +30–35 lbs","8/9/9+",3,5,"Primary"),
        ex("split_squat_sc","Split Squat · Suitcase","3 × 8 ea","45–50 lbs ea","8+",3,8,"Secondary"),
        ex("cable_rows","Cable Rows · ½ Kneeling","3 × 8 ea","120 lbs","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike 🏆 — Max Wattage: 3 × 6 sec | 3 min rest · ALL-TIME PR ATTEMPT" },
    wed:{ title:"Hinge / Press — PEAK WEEK 🏆", rpe:"8 / 9 / 9+", note:"3-month KB DL and bench test. Leave everything on the floor.",
      exercises:[
        ex("kb_deadlift","KB Deadlift 🏆","3 × 5","155–160 lbs","8/9/9+",3,5,"Primary"),
        ex("db_bench","DB Bench Press 🏆","3 × 5","72–75 ea","8/9/9+",3,5,"Primary"),
        ex("lateral_lunge","Lateral Lunge · Goblet","3 × 8 ea","37–40 lbs","8+",3,8,"Secondary"),
        ex("oh_press_kneeling","OH Press · DB · ½ Kneeling","3 × 8 ea","37–40 lbs ea","8+",3,8,"Secondary"),
      ], cardio:"Assault Bike 🏆 — Glycolytic: 6–8 × 1 min @ 400W | 1 min rest · ALL-TIME AVG WATT PR" },
    fri:{ title:"Full Body — PEAK WEEK 🏆", rpe:"8 / 9 / 9+", note:"Final session — Zercher, Pull-ups, and RDL 3-month bests.",
      exercises:[
        ex("zercher_squat","Zercher Squat 🏆","3 × 5","150–160 lbs","8/9/9+",3,5,"Primary"),
        ex("pullups","Pull-ups · Neutral Grip 🏆","3 × 5","BW / +35 lbs","8/9/9+",3,5,"Primary"),
        ex("rdl_db","RDL · DB 🏆","3 × 5","67–70 lbs ea","8/9/9+",3,5,"Primary"),
        ex("floor_press_alt","Floor Press · DB · Alternating","3 × 8 ea","60–62 lbs ea","8+",3,8,"Secondary"),
        ex("single_leg_hip","Single Leg Hip Thrust","3 × 8 ea","+20 lbs","8+",3,8,"Dev Block"),
        ex("tall_plank","Tall Plank · Iso","3 × :30","BW","8+",3,0,"Dev Block",true),
        ex("supermans","Supermans · Iso","3 × :30","BW","8",3,0,"Dev Block",true),
      ], cardio:"Assault Bike 🏆 — Max Wattage: 3 × 6 sec | 3 min rest · SEASON BEST" }},
];

const SK = {
  sets:      (w,d,id) => `elijah:sets:w${w}:${d}:${id}`,
  cardio:    (w,d)    => `elijah:cardio:w${w}:${d}`,
  notes:     (w,d)    => `elijah:notes:w${w}:${d}`,
  completed: (w,d)    => `elijah:completed:w${w}:${d}`,
};
async function storeSave(k,v){ localStorage.setItem(k, typeof v==="string"?v:JSON.stringify(v)); }
async function storeGet(k){ return localStorage.getItem(k); }

function usePersisted(key, def) {
  const [val, setVal] = useState(def);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    storeGet(key).then(raw => {
      if (raw !== null) { try { setVal(typeof def==="string"?raw:JSON.parse(raw)); } catch{setVal(raw);} }
      setLoaded(true);
    });
  }, [key]);
  const set = v => { const n=typeof v==="function"?v(val):v; setVal(n); storeSave(key,n); };
  return [val, set, loaded];
}

function VideoModal({ exercise, onClose }) {
  const vid = VIDEOS[exercise.id];
  const ytUrl = vid ? `https://www.youtube.com/watch?v=${vid.videoId}` : null;
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.95)",zIndex:2000,display:"flex",alignItems:"center",justifyContent:"center",padding:"16px"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#111",borderRadius:"18px",overflow:"hidden",width:"100%",maxWidth:"430px",boxShadow:"0 0 60px #000"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 16px",borderBottom:"1px solid #222"}}>
          <div>
            <div style={{color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"15px"}}>{exercise.name.replace(/\s*🏆/g,"")}</div>
            {vid && <div style={{color:"#555",fontSize:"11px",marginTop:"1px"}}>Tutorial via {vid.channel}</div>}
          </div>
          <button onClick={onClose} style={{background:"#1e1e1e",border:"none",color:"#777",borderRadius:"50%",width:"32px",height:"32px",cursor:"pointer",fontSize:"18px",display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
        </div>
        {vid ? (
          <a href={ytUrl} target="_blank" rel="noreferrer" style={{display:"block",textDecoration:"none",padding:"28px 20px"}}>
            <div style={{background:"#1a1a1a",borderRadius:"14px",padding:"24px 16px",display:"flex",flexDirection:"column",alignItems:"center",gap:"16px",border:"1px solid #2a2a2a"}}>
              <div style={{width:"72px",height:"72px",borderRadius:"50%",background:"#FF0000",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 24px rgba(255,0,0,0.35)"}}>
                <span style={{color:"#fff",fontSize:"28px",marginLeft:"5px"}}>▶</span>
              </div>
              <div style={{textAlign:"center"}}>
                <div style={{color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"15px"}}>Watch Tutorial on YouTube</div>
                <div style={{color:"#666",fontSize:"12px",marginTop:"4px"}}>via {vid.channel}</div>
              </div>
              <div style={{background:"#FF0000",borderRadius:"10px",padding:"10px 28px"}}>
                <span style={{color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"14px"}}>Open YouTube →</span>
              </div>
            </div>
          </a>
        ) : <div style={{padding:"48px 16px",textAlign:"center",color:"#555"}}>No video available.</div>}
        <div style={{padding:"12px 16px",background:"#0a0a0a",display:"flex",gap:"16px",flexWrap:"wrap"}}>
          <div><span style={{color:"#555",fontSize:"11px"}}>TARGET </span><span style={{color:"#fff",fontSize:"12px",fontWeight:600}}>{exercise.target}</span></div>
          <div><span style={{color:"#555",fontSize:"11px"}}>WEIGHT </span><span style={{color:"#f59e0b",fontSize:"12px",fontWeight:600}}>{exercise.hint}</span></div>
          <div><span style={{color:"#555",fontSize:"11px"}}>RPE </span><span style={{color:"#10b981",fontSize:"12px",fontWeight:600}}>{exercise.rpe}</span></div>
        </div>
      </div>
    </div>
  );
}

function ExerciseCard({ exercise, week, day, phaseColor }) {
  const defaultSets = () => Array.from({length:exercise.sets},(_,i)=>({setNum:i+1,reps:exercise.iso?"":exercise.reps,weight:"",note:"",done:false}));
  const [sets,setSets,loaded] = usePersisted(SK.sets(week,day,exercise.id+exercise.section), defaultSets());
  const [expanded,setExpanded] = useState(false);
  const [videoOpen,setVideoOpen] = useState(false);
  const sectionCol = exercise.section==="Primary"?phaseColor:exercise.section==="Secondary"?"#f59e0b":"#64748b";
  const hasVideo = !!VIDEOS[exercise.id];
  const doneCount = sets.filter(s=>s.done).length;
  const allDone = loaded && doneCount===sets.length && sets.length>0;
  const updateSet=(idx,field,val)=>setSets(prev=>prev.map((s,i)=>i===idx?{...s,[field]:val}:s));
  const toggleSet=idx=>setSets(prev=>prev.map((s,i)=>i===idx?{...s,done:!s.done}:s));
  return (
    <>
      {videoOpen && <VideoModal exercise={exercise} onClose={()=>setVideoOpen(false)}/>}
      <div style={{background:"#111",borderRadius:"14px",marginBottom:"10px",overflow:"hidden",border:allDone?`1px solid ${phaseColor}55`:"1px solid #1e1e1e",transition:"border-color 0.3s"}}>
        <div style={{display:"flex",alignItems:"center",padding:"13px 14px",gap:"10px",cursor:"pointer"}} onClick={()=>setExpanded(x=>!x)}>
          <div style={{width:"3px",borderRadius:"99px",alignSelf:"stretch",background:sectionCol,flexShrink:0}}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:"6px",flexWrap:"wrap"}}>
              <span style={{color:"#fff",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:"14px"}}>{exercise.name.replace(/\s*🏆/g,"")}{exercise.name.includes("🏆")?" 🏆":""}</span>
              <span style={{background:`${sectionCol}22`,color:sectionCol,fontSize:"10px",padding:"1px 7px",borderRadius:"99px",fontWeight:700}}>{exercise.section.toUpperCase()}</span>
              {allDone && <span style={{color:"#10b981",fontSize:"11px"}}>✓ Done</span>}
            </div>
            <div style={{display:"flex",gap:"10px",marginTop:"3px",flexWrap:"wrap"}}>
              <span style={{color:"#777",fontSize:"12px"}}>{exercise.target}</span>
              <span style={{color:"#f59e0b",fontSize:"12px"}}>~{exercise.hint}</span>
              <span style={{color:"#10b981",fontSize:"12px"}}>RPE {exercise.rpe}</span>
            </div>
          </div>
          <div style={{display:"flex",gap:"7px",alignItems:"center",flexShrink:0}}>
            {hasVideo && <button onClick={e=>{e.stopPropagation();setVideoOpen(true);}} style={{background:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:"9px",padding:"7px 10px",color:"#ccc",cursor:"pointer",display:"flex",alignItems:"center",gap:"4px",fontFamily:"'DM Sans',sans-serif"}}>
              <span style={{color:phaseColor,fontSize:"13px"}}>▶</span><span style={{color:"#888",fontSize:"11px"}}>How-to</span>
            </button>}
            <span style={{color:"#333",fontSize:"20px",display:"block",transform:expanded?"rotate(180deg)":"none",transition:"transform 0.2s"}}>⌄</span>
          </div>
        </div>
        {expanded && (
          <div style={{padding:"4px 14px 14px",borderTop:"1px solid #1a1a1a"}}>
            <div style={{display:"grid",gridTemplateColumns:exercise.iso?"36px 1fr 40px":"36px 1fr 1fr 40px",gap:"6px",padding:"8px 0 4px"}}>
              <span style={{color:"#444",fontSize:"10px",textAlign:"center"}}>SET</span>
              {exercise.iso?<span style={{color:"#444",fontSize:"10px"}}>HOLD / NOTES</span>:<><span style={{color:"#444",fontSize:"10px",textAlign:"center"}}>REPS</span><span style={{color:"#444",fontSize:"10px",textAlign:"center"}}>LBS</span></>}
              <span style={{color:"#444",fontSize:"10px",textAlign:"center"}}>✓</span>
            </div>
            {sets.map((s,i)=>(
              <div key={i} style={{display:"grid",gridTemplateColumns:exercise.iso?"36px 1fr 40px":"36px 1fr 1fr 40px",gap:"6px",marginBottom:"7px",alignItems:"center"}}>
                <div style={{background:s.done?"#10b981":"#1a1a1a",borderRadius:"8px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",color:s.done?"#fff":"#444",fontWeight:700,fontSize:"13px",transition:"all 0.2s"}}>{s.setNum}</div>
                {exercise.iso
                  ?<input value={s.note||""} onChange={e=>updateSet(i,"note",e.target.value)} placeholder="e.g. :32 each side" style={{background:"#1a1a1a",border:"1px solid #252525",borderRadius:"8px",color:"#fff",padding:"0 10px",height:"40px",fontSize:"14px",width:"100%",boxSizing:"border-box",fontFamily:"'DM Sans',sans-serif"}}/>
                  :<>
                    <input type="number" inputMode="numeric" value={s.reps} onChange={e=>updateSet(i,"reps",e.target.value)} placeholder={String(exercise.reps)} style={{background:"#1a1a1a",border:"1px solid #252525",borderRadius:"8px",color:"#fff",padding:"0 10px",height:"40px",fontSize:"16px",width:"100%",boxSizing:"border-box",textAlign:"center",fontFamily:"'DM Sans',sans-serif"}}/>
                    <input type="number" inputMode="decimal" value={s.weight} onChange={e=>updateSet(i,"weight",e.target.value)} placeholder="lbs" style={{background:"#1a1a1a",border:"1px solid #252525",borderRadius:"8px",color:"#fff",padding:"0 10px",height:"40px",fontSize:"16px",width:"100%",boxSizing:"border-box",textAlign:"center",fontFamily:"'DM Sans',sans-serif"}}/>
                  </>}
                <button onClick={()=>toggleSet(i)} style={{background:s.done?"#10b981":"#1a1a1a",border:s.done?"none":"2px solid #252525",borderRadius:"8px",height:"40px",cursor:"pointer",fontSize:"16px",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.15s",color:s.done?"#fff":"transparent"}}>✓</button>
              </div>
            ))}
            {allDone && <div style={{textAlign:"center",color:"#10b981",fontSize:"12px",padding:"6px",background:"#10b98111",borderRadius:"8px"}}>All {sets.length} sets complete 🔥</div>}
          </div>
        )}
      </div>
    </>
  );
}

function WorkoutDay({ weekData, day, phaseColor, onMarkComplete }) {
  const w = weekData.week;
  const workout = weekData[day];
  const dateMap = { mon:MON[w-1], wed:WED[w-1], fri:FRI[w-1] };
  const dayLabel = { mon:"Monday", wed:"Wednesday", fri:"Friday" };
  const [cardio,setCardio] = usePersisted(SK.cardio(w,day),"");
  const [notes,setNotes]   = usePersisted(SK.notes(w,day),"");
  const [completedAt]      = usePersisted(SK.completed(w,day),"");
  const sections = [...new Set(workout.exercises.map(e=>e.section))];
  return (
    <div>
      <div style={{background:"#0d0d0d",borderRadius:"14px",padding:"14px",marginBottom:"14px",border:"1px solid #1e1e1e"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{color:"#555",fontSize:"11px",textTransform:"uppercase",letterSpacing:"1px"}}>{dayLabel[day]} · {dateMap[day]}</div>
            <div style={{color:"#fff",fontFamily:"'DM Serif Display',serif",fontSize:"20px",marginTop:"2px"}}>{workout.title}</div>
          </div>
          <div style={{background:`${phaseColor}22`,borderRadius:"10px",padding:"6px 12px",textAlign:"right"}}>
            <div style={{color:phaseColor,fontSize:"9px",fontWeight:700,letterSpacing:"1px"}}>RPE TARGET</div>
            <div style={{color:"#fff",fontWeight:700,fontSize:"14px"}}>{workout.rpe}</div>
          </div>
        </div>
        {completedAt && <div style={{color:"#10b981",fontSize:"11px",marginTop:"8px"}}>✓ Completed {new Date(completedAt).toLocaleDateString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})}</div>}
        <div style={{color:"#888",fontSize:"12px",marginTop:"8px",fontStyle:"italic",lineHeight:"1.5"}}>💡 {workout.note}</div>
      </div>
      {sections.map(sec=>(
        <div key={sec}>
          <div style={{color:"#444",fontSize:"10px",textTransform:"uppercase",letterSpacing:"1.5px",marginBottom:"8px",paddingLeft:"4px",marginTop:sec!==sections[0]?"18px":"0"}}>{sec} Exercises</div>
          {workout.exercises.filter(e=>e.section===sec).map(e=><ExerciseCard key={e.id+e.section} exercise={e} week={w} day={day} phaseColor={phaseColor}/>)}
        </div>
      ))}
      <div style={{background:"#0d0d0d",borderRadius:"14px",padding:"14px",border:"1px solid #1e1e1e",marginTop:"18px"}}>
        <div style={{color:"#f59e0b",fontSize:"11px",fontWeight:700,letterSpacing:"1px",marginBottom:"8px"}}>⚡ CONDITIONING</div>
        <div style={{color:"#ccc",fontSize:"13px",lineHeight:"1.5",marginBottom:"10px"}}>{workout.cardio}</div>
        <input value={cardio} onChange={e=>setCardio(e.target.value)} placeholder="Log watts, rounds completed..." style={{background:"#1a1a1a",border:"1px solid #252525",borderRadius:"8px",color:"#fff",padding:"10px 12px",fontSize:"14px",width:"100%",boxSizing:"border-box",fontFamily:"'DM Sans',sans-serif"}}/>
      </div>
      <div style={{background:"#0d0d0d",borderRadius:"14px",padding:"14px",border:"1px solid #1e1e1e",marginTop:"10px"}}>
        <div style={{color:"#555",fontSize:"11px",fontWeight:700,letterSpacing:"1px",marginBottom:"8px"}}>📝 SESSION NOTES</div>
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="How did it feel? PRs? Notes for next week..." rows={3} style={{background:"#1a1a1a",border:"1px solid #252525",borderRadius:"8px",color:"#fff",padding:"10px 12px",fontSize:"14px",width:"100%",boxSizing:"border-box",resize:"vertical",fontFamily:"'DM Sans',sans-serif",lineHeight:"1.5"}}/>
      </div>
      <button onClick={()=>onMarkComplete(w,day)} style={{width:"100%",marginTop:"14px",padding:"14px",borderRadius:"12px",border:"none",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"15px",background:completedAt?"#1a2e1a":phaseColor,color:completedAt?"#10b981":"#fff",transition:"all 0.2s"}}>
        {completedAt?"✓ Session Logged":"Mark Session Complete"}
      </button>
      <div style={{textAlign:"center",color:"#333",fontSize:"12px",marginTop:"14px",marginBottom:"4px"}}>🫁 Recovery: Parasympathetic Breathing · 2–5 min</div>
    </div>
  );
}

function HistoryScreen({ onBack }) {
  const [entries,setEntries] = useState([]);
  const [loading,setLoading] = useState(true);
  const [expanded,setExpanded] = useState(null);
  const dayLabel = {mon:"Monday",wed:"Wednesday",fri:"Friday"};
  useEffect(()=>{
    async function load(){
      setLoading(true);
      const completed=[];
      for(const wk of PROGRAM){
        for(const day of["mon","wed","fri"]){
          const ts=await storeGet(SK.completed(wk.week,day));
          if(ts){
            const workout=wk[day];
            const exerciseLogs=[];
            for(const e of workout.exercises){
              const raw=await storeGet(SK.sets(wk.week,day,e.id+e.section));
              let sets=[];try{sets=raw?JSON.parse(raw):[];}catch{}
              const doneSets=sets.filter(s=>s.done);
              const maxWeight=doneSets.reduce((m,s)=>Math.max(m,parseFloat(s.weight)||0),0);
              exerciseLogs.push({name:e.name.replace(/\s*🏆/g,""),sets:doneSets.length,totalSets:e.sets,maxWeight,iso:e.iso});
            }
            const cardio=await storeGet(SK.cardio(wk.week,day));
            const notes=await storeGet(SK.notes(wk.week,day));
            completed.push({week:wk.week,phase:wk.phase,day,title:workout.title,completedAt:ts,exerciseLogs,cardio:cardio||"",notes:notes||""});
          }
        }
      }
      completed.sort((a,b)=>new Date(b.completedAt)-new Date(a.completedAt));
      setEntries(completed);setLoading(false);
    }
    load();
  },[]);
  const G={fontFamily:"'DM Sans',sans-serif",background:"#080808",minHeight:"100vh",color:"#fff",maxWidth:"480px",margin:"0 auto"};
  return(
    <div style={G}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet"/>
      <div style={{position:"sticky",top:0,zIndex:100,background:"#080808cc",backdropFilter:"blur(12px)",borderBottom:"1px solid #111",padding:"12px 16px",display:"flex",alignItems:"center",gap:"12px"}}>
        <button onClick={onBack} style={{background:"#1a1a1a",border:"none",color:"#888",borderRadius:"10px",padding:"8px 12px",cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>← Back</button>
        <div>
          <div style={{color:"#10b981",fontSize:"10px",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px"}}>Workout Log</div>
          <div style={{color:"#fff",fontWeight:700,fontSize:"16px"}}>Session History</div>
        </div>
      </div>
      <div style={{padding:"16px"}}>
        {loading && <div style={{textAlign:"center",color:"#555",padding:"48px 0"}}>Loading history...</div>}
        {!loading && entries.length===0 && <div style={{textAlign:"center",padding:"48px 16px"}}><div style={{fontSize:"40px",marginBottom:"12px"}}>📋</div><div style={{color:"#555",fontSize:"15px"}}>No completed sessions yet.</div></div>}
        {!loading && entries.map((entry,idx)=>{
          const col=PHASE_COLORS[entry.phase];
          const isOpen=expanded===idx;
          const logDate=new Date(entry.completedAt);
          return(
            <div key={idx} style={{background:"#111",borderRadius:"14px",marginBottom:"10px",overflow:"hidden",border:"1px solid #1e1e1e"}}>
              <div style={{padding:"14px",cursor:"pointer"}} onClick={()=>setExpanded(isOpen?null:idx)}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px"}}>
                      <span style={{background:`${col}22`,color:col,fontSize:"10px",padding:"2px 8px",borderRadius:"99px",fontWeight:700}}>Phase {entry.phase} · Wk {entry.week}</span>
                      <span style={{color:"#555",fontSize:"11px"}}>{dayLabel[entry.day]}</span>
                    </div>
                    <div style={{color:"#fff",fontFamily:"'DM Serif Display',serif",fontSize:"17px"}}>{entry.title.replace(/\s*(⚡|🏆)/g,"")}</div>
                    <div style={{color:"#555",fontSize:"12px",marginTop:"3px"}}>{logDate.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})} · {logDate.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                    <div style={{color:"#10b981",fontSize:"11px",fontWeight:600}}>{entry.exerciseLogs.filter(e=>e.sets===e.totalSets).length}/{entry.exerciseLogs.length}</div>
                    <span style={{color:"#333",fontSize:"18px",transition:"transform 0.2s",transform:isOpen?"rotate(180deg)":"none"}}>⌄</span>
                  </div>
                </div>
              </div>
              {isOpen && <div style={{borderTop:"1px solid #1a1a1a",padding:"14px"}}>
                <div style={{marginBottom:"12px"}}>
                  {entry.exerciseLogs.map((el,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:i<entry.exerciseLogs.length-1?"1px solid #1a1a1a":"none"}}>
                      <div><span style={{color:el.sets===el.totalSets?"#fff":"#666",fontSize:"13px"}}>{el.name}</span><span style={{color:"#444",fontSize:"11px",marginLeft:"8px"}}>{el.sets}/{el.totalSets} sets</span></div>
                      <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                        {!el.iso && el.maxWeight>0 && <span style={{color:"#f59e0b",fontSize:"12px",fontWeight:600}}>{el.maxWeight} lbs</span>}
                        {el.sets===el.totalSets && <span style={{color:"#10b981",fontSize:"12px"}}>✓</span>}
                      </div>
                    </div>
                  ))}
                </div>
                {entry.cardio && <div style={{background:"#0d0d0d",borderRadius:"8px",padding:"10px 12px",marginBottom:"8px"}}><div style={{color:"#f59e0b",fontSize:"10px",fontWeight:700,marginBottom:"3px"}}>⚡ CONDITIONING</div><div style={{color:"#ccc",fontSize:"13px"}}>{entry.cardio}</div></div>}
                {entry.notes && <div style={{background:"#0d0d0d",borderRadius:"8px",padding:"10px 12px"}}><div style={{color:"#555",fontSize:"10px",fontWeight:700,marginBottom:"3px"}}>📝 NOTES</div><div style={{color:"#ccc",fontSize:"13px",lineHeight:"1.5"}}>{entry.notes}</div></div>}
              </div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProgressBar({done,total,color}){
  const pct=total>0?Math.round((done/total)*100):0;
  return <div style={{background:"#1a1a1a",borderRadius:"99px",height:"6px",overflow:"hidden",marginTop:"6px"}}><div style={{width:`${pct}%`,height:"100%",background:color,borderRadius:"99px",transition:"width 0.5s"}}/></div>;
}

export default function ElijahTracker() {
  const [screen,setScreen]   = useState("home");
  const [selWeek,setSelWeek] = useState(1);
  const [selDay,setSelDay]   = useState("mon");
  const [completedSessions,setCompletedSessions] = useState({});

  useEffect(()=>{
    async function load(){
      const map={};
      for(const wk of PROGRAM) for(const day of["mon","wed","fri"]){
        const ts=await storeGet(SK.completed(wk.week,day));
        if(ts) map[`${wk.week}:${day}`]=ts;
      }
      setCompletedSessions(map);
    }
    load();
  },[screen]);

  const markComplete=async(week,day)=>{
    const ts=new Date().toISOString();
    await storeSave(SK.completed(week,day),ts);
    setCompletedSessions(prev=>({...prev,[`${week}:${day}`]:ts}));
  };

  const wkData=PROGRAM[selWeek-1];
  const phaseColor=PHASE_COLORS[wkData.phase];
  const phaseName=PHASE_NAMES[wkData.phase];
  const phases=[1,2,3].map(p=>({id:p,weeks:PROGRAM.filter(w=>w.phase===p)}));
  const totalSessions=PROGRAM.length*3;
  const doneSessions=Object.keys(completedSessions).length;
  const G={fontFamily:"'DM Sans',sans-serif",background:"#080808",minHeight:"100vh",color:"#fff",maxWidth:"480px",margin:"0 auto"};

  if(screen==="history") return <HistoryScreen onBack={()=>setScreen("home")}/>;

  if(screen==="workout") return (
    <div style={G}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet"/>
      <div style={{position:"sticky",top:0,zIndex:100,background:"#080808cc",backdropFilter:"blur(12px)",borderBottom:"1px solid #111",padding:"12px 16px",display:"flex",alignItems:"center",gap:"12px"}}>
        <button onClick={()=>setScreen("week")} style={{background:"#1a1a1a",border:"none",color:"#888",borderRadius:"10px",padding:"8px 12px",cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>← Back</button>
        <div style={{flex:1}}>
          <div style={{color:phaseColor,fontSize:"10px",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px"}}>Week {selWeek} · {phaseName}</div>
          <div style={{color:"#fff",fontWeight:700,fontSize:"15px"}}>{selDay==="mon"?`Mon · ${MON[selWeek-1]}`:selDay==="wed"?`Wed · ${WED[selWeek-1]}`:`Fri · ${FRI[selWeek-1]}`}</div>
        </div>
      </div>
      <div style={{display:"flex",gap:"6px",padding:"12px 16px"}}>
        {["mon","wed","fri"].map(d=>(
          <button key={d} onClick={()=>setSelDay(d)} style={{flex:1,padding:"10px 4px",borderRadius:"10px",border:"none",cursor:"pointer",fontWeight:700,fontSize:"11px",transition:"all 0.2s",fontFamily:"'DM Sans',sans-serif",background:selDay===d?phaseColor:"#1a1a1a",color:selDay===d?"#fff":"#555"}}>
            {d==="mon"?"MON":d==="wed"?"WED":"FRI"}
          </button>
        ))}
      </div>
      <div style={{padding:"0 16px 48px"}}>
        <WorkoutDay weekData={wkData} day={selDay} phaseColor={phaseColor} onMarkComplete={markComplete}/>
      </div>
    </div>
  );

  if(screen==="week") return (
    <div style={G}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet"/>
      <div style={{position:"sticky",top:0,zIndex:100,background:"#080808cc",backdropFilter:"blur(12px)",borderBottom:"1px solid #111",padding:"12px 16px",display:"flex",alignItems:"center",gap:"12px"}}>
        <button onClick={()=>setScreen("home")} style={{background:"#1a1a1a",border:"none",color:"#888",borderRadius:"10px",padding:"8px 12px",cursor:"pointer",fontSize:"13px",fontFamily:"'DM Sans',sans-serif"}}>← Back</button>
        <div>
          <div style={{color:phaseColor,fontSize:"10px",fontWeight:700,textTransform:"uppercase",letterSpacing:"1px"}}>Phase {wkData.phase} · {phaseName}</div>
          <div style={{color:"#fff",fontWeight:700,fontSize:"16px"}}>Week {selWeek}</div>
        </div>
      </div>
      <div style={{padding:"14px 16px"}}>
        <div style={{background:`${phaseColor}11`,border:`1px solid ${phaseColor}33`,borderRadius:"12px",padding:"12px",marginBottom:"16px"}}>
          <div style={{color:"#999",fontSize:"12px",fontStyle:"italic",lineHeight:"1.5"}}>{wkData.mon.note}</div>
        </div>
        {["mon","wed","fri"].map(d=>{
          const wo=wkData[d];
          const dateMap={mon:MON[selWeek-1],wed:WED[selWeek-1],fri:FRI[selWeek-1]};
          const dayLabel={mon:"Monday",wed:"Wednesday",fri:"Friday"};
          const isDone=!!completedSessions[`${selWeek}:${d}`];
          return(
            <button key={d} onClick={()=>{setSelDay(d);setScreen("workout");}} style={{width:"100%",background:"#111",borderRadius:"16px",padding:"18px",border:isDone?"1px solid #10b98133":"1px solid #1e1e1e",marginBottom:"10px",cursor:"pointer",textAlign:"left",display:"block",fontFamily:"'DM Sans',sans-serif"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                    <div style={{color:"#555",fontSize:"11px",textTransform:"uppercase",letterSpacing:"1px"}}>{dayLabel[d]} · {dateMap[d]}</div>
                    {isDone && <span style={{color:"#10b981",fontSize:"11px",fontWeight:700}}>✓ Done</span>}
                  </div>
                  <div style={{color:"#fff",fontFamily:"'DM Serif Display',serif",fontSize:"18px",margin:"4px 0 8px"}}>{wo.title}</div>
                  <div style={{display:"flex",gap:"5px",flexWrap:"wrap"}}>
                    {wo.exercises.filter(e=>e.section==="Primary").map(e=><span key={e.id+e.section} style={{background:"#1a1a1a",color:"#666",fontSize:"10px",padding:"3px 8px",borderRadius:"99px"}}>{e.name.replace(/\s*🏆/g,"").split("·")[0].trim()}</span>)}
                  </div>
                </div>
                <span style={{color:isDone?"#10b981":phaseColor,fontSize:"22px",marginLeft:"12px"}}>{isDone?"✓":"→"}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div style={G}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap" rel="stylesheet"/>
      <div style={{padding:"28px 18px 16px",position:"relative"}}>
        <div style={{position:"absolute",top:0,right:0,width:"200px",height:"200px",background:"radial-gradient(circle, #3B82F618 0%, transparent 70%)",pointerEvents:"none"}}/>
        <div style={{color:"#3B82F6",fontSize:"11px",fontWeight:700,letterSpacing:"2px",textTransform:"uppercase"}}>Bridge Athlete · 2026</div>
        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"38px",lineHeight:1.05,marginTop:"8px"}}>Elijah's<br/><span style={{color:"#3B82F6"}}>12-Week</span><br/>Program</div>
        <div style={{color:"#555",fontSize:"13px",marginTop:"10px"}}>Mar 9 – May 29 · Mon / Wed / Fri</div>
        <div style={{background:"#111",borderRadius:"12px",padding:"12px 14px",marginTop:"16px",border:"1px solid #1e1e1e"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"6px"}}>
            <span style={{color:"#fff",fontWeight:600,fontSize:"13px"}}>Overall Progress</span>
            <span style={{color:"#10b981",fontWeight:700,fontSize:"13px"}}>{doneSessions} / {totalSessions} sessions</span>
          </div>
          <ProgressBar done={doneSessions} total={totalSessions} color="#10b981"/>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:"8px"}}>
            {phases.map(ph=>{
              const phDone=ph.weeks.reduce((n,w)=>n+(completedSessions[`${w.week}:mon`]?1:0)+(completedSessions[`${w.week}:wed`]?1:0)+(completedSessions[`${w.week}:fri`]?1:0),0);
              const phTotal=ph.weeks.length*3;
              return(<div key={ph.id} style={{flex:1,textAlign:"center",padding:"4px"}}>
                <div style={{color:PHASE_COLORS[ph.id],fontSize:"11px",fontWeight:700}}>{PHASE_NAMES[ph.id]}</div>
                <div style={{color:"#777",fontSize:"11px"}}>{phDone}/{phTotal}</div>
              </div>);
            })}
          </div>
        </div>
        <button onClick={()=>setScreen("history")} style={{width:"100%",marginTop:"10px",padding:"12px",borderRadius:"12px",border:"1px solid #1e1e1e",background:"#111",color:"#ccc",cursor:"pointer",fontFamily:"'DM Sans',sans-serif",fontWeight:600,fontSize:"14px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px"}}>
          <span>📋</span> View Session History
        </button>
      </div>
      <div style={{padding:"0 16px 32px"}}>
        {phases.map(ph=>{
          const col=PHASE_COLORS[ph.id];
          return(
            <div key={ph.id} style={{marginBottom:"28px"}}>
              <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"12px"}}>
                <div style={{width:"26px",height:"26px",borderRadius:"50%",background:col,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:"13px",color:"#fff",flexShrink:0}}>{ph.id}</div>
                <div>
                  <span style={{color:"#fff",fontWeight:700,fontSize:"15px"}}>Phase {ph.id}: {PHASE_NAMES[ph.id]}</span>
                  <span style={{color:"#444",fontSize:"12px",marginLeft:"8px"}}>{ph.id===1?"Mar 9–Apr 2":ph.id===2?"Apr 6–Apr 30":"May 4–May 29"}</span>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
                {ph.weeks.map(w=>{
                  const isDeload=w.week===11,isPeak=w.week===12;
                  const monDone=!!completedSessions[`${w.week}:mon`];
                  const wedDone=!!completedSessions[`${w.week}:wed`];
                  const friDone=!!completedSessions[`${w.week}:fri`];
                  const allDone=monDone&&wedDone&&friDone;
                  return(
                    <button key={w.week} onClick={()=>{setSelWeek(w.week);setScreen("week");}} style={{background:allDone?"#0d1f0d":"#111",borderRadius:"14px",padding:"15px",cursor:"pointer",textAlign:"left",border:allDone?"1px solid #10b98133":"1px solid #1e1e1e",fontFamily:"'DM Sans',sans-serif",transition:"all 0.15s"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                        <div style={{color:allDone?"#10b981":col,fontWeight:900,fontSize:"26px",lineHeight:1}}>{w.week}</div>
                        <div style={{color:allDone?"#10b981":"#2a2a2a",fontSize:"16px"}}>{allDone?"✓":"›"}</div>
                      </div>
                      <div style={{color:"#fff",fontWeight:600,fontSize:"13px",marginTop:"6px"}}>Week {w.week}{isDeload?" ⚡":isPeak?" 🏆":""}</div>
                      <div style={{color:"#444",fontSize:"10px"}}>{MON[w.week-1]}</div>
                      <div style={{display:"flex",gap:"4px",marginTop:"8px",flexWrap:"wrap"}}>
                        {[["mon","M",monDone],["wed","W",wedDone],["fri","F",friDone]].map(([key,label,done])=>(
                          <span key={key} style={{fontSize:"10px",padding:"2px 7px",borderRadius:"99px",fontWeight:700,background:done?"#10b98122":"#1a1a1a",color:done?"#10b981":"#444"}}>{label}</span>
                        ))}
                        <span style={{background:`${col}22`,color:col,fontSize:"10px",padding:"2px 7px",borderRadius:"99px",fontWeight:700,marginLeft:"auto"}}>RPE {w.mon.rpe.split(" ")[0]}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        <div style={{background:"#0d0d0d",borderRadius:"14px",padding:"16px",border:"1px solid #1e1e1e"}}>
          <div style={{color:"#fff",fontWeight:700,fontSize:"12px",letterSpacing:"1px",textTransform:"uppercase",marginBottom:"12px"}}>RPE Reference</div>
          {[["6","Easy","5+ reps in reserve"],["7","Moderate","3–4 reps left"],["8","Hard","2 reps left"],["9","Very Hard","1 rep left"],["9+","Max","Absolute limit"]].map(([r,l,d])=>(
            <div key={r} style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"8px"}}>
              <span style={{background:"#1a1a1a",color:"#10b981",fontWeight:700,fontSize:"12px",padding:"3px 9px",borderRadius:"6px",minWidth:"32px",textAlign:"center"}}>{r}</span>
              <span style={{color:"#ccc",fontSize:"12px",fontWeight:600,minWidth:"72px"}}>{l}</span>
              <span style={{color:"#555",fontSize:"12px"}}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}