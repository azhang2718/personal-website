export type TagCategory = "leadership";

export type Project = {
  slug: string;
  title: string;
  blurb: string;
  thumbnail?: string;
  categories?: TagCategory[];
  tech?: string[];
  period?: string;
  href?: string;
  repo?: string;
  featured?: boolean;
  year?: string;
  role?: string;
  // Rich detail page content
  overview?: string;
  highlights?: string[];
  team?: string[];
  course?: string;
  results?: string;
  hardware?: { component: string; part: string; role: string }[];
  specs?: { label: string; value: string }[];
  sections?: { heading: string; body: string }[];
};

export const projects: Project[] = [
  {
    slug: "inverted-pendulum",
    title: "Inverted Pendulum",
    blurb: "Real-time balance control system using PID on an MSP430 microcontroller — team final project for ELEC 327.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["C", "MSPM0G3507", "PID Control", "KiCad", "I²C", "DRV8825"],
    period: "Spring 2025",
    href: "https://github.com/azhang2718/Inverted_Pendulum",
    repo: "https://github.com/azhang2718/Inverted_Pendulum",
    featured: true,
    year: "2025",
    role: "Embedded Engineer",
    course: "ELEC 327 — Junior Design Lab, Rice University",
    team: ["Anthony Zhang", "Bilin Yang", "Brandon Sung", "Setsuna Jiang"],
    overview:
      "The inverted pendulum is basically the \"hello world\" of control systems — balance a rod upright on a moving cart, forever. It sounds simple, and it absolutely is not.\n\nFor our ELEC 327 final project, my team built one from scratch. We read the pendulum angle from an AS5600 magnetic encoder over I²C, ran a PID loop at 200 Hz on a custom PCB we designed ourselves in KiCad, and drove a NEMA 17 stepper through a DRV8825 to push the cart along a V-slot rail. The hardest part wasn't the hardware — it was getting the PID loop fast and stable enough to actually work. Fixed-point arithmetic, timeout guards on I²C, a proper homing sequence on startup — every little detail mattered because at 200 Hz, there's no room for slop.",
    highlights: [
      "200 Hz PID loop running on TI MSPM0G3507 microcontroller",
      "12-bit angle sensing via AS5600 magnetic encoder over I²C",
      "Custom PCB designed in KiCad — schematic, layout, and fabrication",
      "Fixed-point arithmetic throughout — no FPU, deterministic timing",
      "I²C driver with timeout guards to prevent control-loop hangs",
      "Startup homing sequence: limit switches → center rail → wait for engage threshold",
      "All tunable constants in a single config.h for rapid PID iteration",
    ],
    hardware: [
      { component: "Microcontroller", part: "TI MSPM0G3507", role: "Runs the 200 Hz PID loop" },
      { component: "Angle sensor", part: "AS5600 magnetic encoder (I²C)", role: "Reads pendulum angle (12-bit)" },
      { component: "Motor", part: "NEMA 17 stepper", role: "Drives the cart" },
      { component: "Motor driver", part: "DRV8825", role: "STEP/DIR interface, 1/8 microstepping" },
      { component: "Rail", part: "V-slot aluminum extrusion + GT2 belt", role: "Cart travel" },
      { component: "Pendulum", part: "6 mm × 300 mm steel rod", role: "The thing being balanced" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "Inverted pendulums are unstable by nature — tip the rod even slightly and it falls, fast. The only way to keep it up is to move the cart under it constantly, correcting before the angle gets out of hand. It's a classic control-theory benchmark precisely because it's unforgiving: too slow and you fall, too aggressive and you oscillate out of control.\n\nFor ELEC 327, we wanted a final project that would actually test everything we'd learned about embedded systems — not just blink some LEDs, but build something with real-time constraints, custom hardware, and a control loop that either works or visibly fails.",
      },
      {
        heading: "Building It",
        body: "We split the work across hardware and firmware. On the hardware side, we designed a custom PCB in KiCad — schematic, layout, fabrication, the whole thing. The NEMA 17 stepper drives a GT2 belt along a V-slot aluminum rail, and the AS5600 magnetic encoder reads the pendulum angle at 12-bit resolution over I²C.\n\nThe firmware was where most of the real work happened. We ran the PID loop at 200 Hz on the TI MSPM0G3507, which meant deterministic timing was non-negotiable — so we used fixed-point arithmetic throughout instead of floating point. We also added timeout guards on the I²C driver to prevent the control loop from hanging if the encoder had a hiccup, and a startup homing sequence to center the cart before engaging.\n\nPID tuning was brutal. You adjust Kp, see the cart oscillate, raise Kd, watch it over-damp, and repeat for hours. We put all tunable constants in a single config.h so we could iterate fast — that decision alone saved us probably two hours of recompiling.",
      },
      {
        heading: "Reflection",
        body: "This was the first project where I really felt the gap between \"the code works\" and \"the system works.\" The firmware was correct before the hardware was solid, and the hardware was solid before the tuning was right — and none of it mattered until all three were right simultaneously.\n\nSeeing the rod actually balance for the first time, after weeks of it just crashing into the rail endstops, was genuinely one of my favorite moments in college.",
      },
    ],
  },
  {
    slug: "diy-esp32-mp3-player",
    title: "DIY ESP32 MP3 Player",
    blurb: "Portable audio player with DFPlayer Mini, SH1106 OLED, and rotary encoder — built as a $30 Spotify replacement.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["C++", "ESP32", "PlatformIO", "DFPlayer Mini", "U8g2", "LiPo"],
    period: "2025",
    repo: "https://github.com/azhang2718/diy-esp32-mp3-player",
    href: "https://github.com/azhang2718/diy-esp32-mp3-player",
    featured: true,
    year: "2025",
    role: "Designer & Developer",
    overview:
      "I lost my Spotify Premium subscription and really wasn't trying to pay for a new one, so I built a portable MP3 player instead. Total parts cost: ~$30.\n\nThe architecture is pretty clean — the ESP32 doesn't touch audio at all. The DFPlayer Mini handles all the MP3 decoding, SD card I/O, and DAC output, while the ESP32 just runs the UI: rotary encoder for volume and play/pause, OLED display for track info, and buttons for EQ presets. I also wanted it to actually be portable, so I added a LiPo battery with USB-C charging and slapped a belt clip on it so I could wear it rock climbing. It works great.",
    highlights: [
      "Plays MP3s from microSD — no internet, no ads",
      "0.97\" OLED showing track, volume, and play state",
      "Rotary encoder for volume (rotate) and play/pause (push); hold 1s to cycle 6 EQ presets",
      "Rechargeable LiPo via TP4056 USB-C charging module",
      "MT3608 boost converter steps 3.7V LiPo → 5V for the ESP32",
      "MAX98306 amp drives earbuds; DFPlayer handles all audio decoding",
      "Belt-clip form factor — built to wear rock climbing",
    ],
    hardware: [
      { component: "Microcontroller", part: "ESP32 (ESP-WROOM-32)", role: "UI and UART control" },
      { component: "MP3 decoder", part: "DFPlayer Mini", role: "Audio decode, SD card, DAC" },
      { component: "Display", part: "SH1106 1.3\" OLED (I²C)", role: "Track info UI" },
      { component: "Encoder", part: "KY-040 rotary", role: "Volume + play/pause" },
      { component: "Amp", part: "MAX98306", role: "Headphone amplifier" },
      { component: "Charging", part: "TP4056 + DW01", role: "USB-C charging + protection" },
      { component: "Battery", part: "LiPo 1000 mAh", role: "Power" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "I go rock climbing a lot, and I like listening to music while I climb. Spotify Premium costs money I didn't want to spend, and using my phone at the crag is annoying. So: build a dedicated music player that fits on a belt clip, runs for hours on a charge, and costs less than a month of Spotify.\n\nThe constraints drove every design decision: small, light, battery-powered, and cheap. Total parts budget: $30.",
      },
      {
        heading: "Building It",
        body: "The architecture ended up pretty clean. Rather than trying to do MP3 decoding on the ESP32 (messy, power-hungry), I offloaded all of that to a DFPlayer Mini — it handles decoding, SD card I/O, and DAC output over a simple UART serial interface. The ESP32's only job is the UI: read the rotary encoder, handle button presses, update the OLED.\n\nThe power system took a few iterations. A LiPo gives good energy density for the size, but the ESP32 needs 5V and the LiPo runs at 3.7V, so I added an MT3608 boost converter. USB-C charging goes through a TP4056 module with a DW01 protection IC. The MAX98306 amp handles headphone output.\n\nForm factor was the last piece — I 3D-printed an enclosure with a belt clip so it actually stays on while I'm on the wall.",
      },
      {
        heading: "Reflection",
        body: "This is one of those projects I actually use every week, which is a pretty good sign it worked. The best constraint was the $30 budget — it forced real decisions about what mattered and what didn't, which is more honest design than most school projects.\n\nIf I rebuilt it, I'd invest more time in the enclosure. The current version is functional but rough — there's definitely a v2 in my head that's more polished.",
      },
    ],
  },
  {
    slug: "audio-emotion-classification",
    title: "Audio Emotion Classifier",
    blurb: "SVM & CNN pipeline that classifies 7 human emotions from speech audio — 72.5% accuracy on Kaggle.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["Python", "sklearn", "librosa", "PyTorch", "SVM", "CNN"],
    period: "Spring 2025",
    repo: "https://github.com/azhang2718/audio-emotion-classification",
    href: "https://github.com/azhang2718/audio-emotion-classification",
    featured: true,
    year: "2025",
    role: "ML Engineer",
    course: "ELEC 378, Rice University",
    team: ["Anthony Zhang", "Ankit Burudgunte", "John David Villarreal"],
    overview:
      "For ELEC 378, our team entered a Kaggle competition to classify 7 human emotions from raw speech audio — Angry, Disgusted, Fearful, Happy, Neutral, Sad, and Surprised — across ~13,000 labeled .wav clips.\n\nWe tried two approaches: a hand-engineered SVM pipeline and a CNN on Mel spectrograms. The SVM won by a lot — 72.5% vs. 62.5% — which honestly surprised me at first. But it made sense once I thought about it: we put a ton of work into the feature engineering (183 dimensions of MFCCs, deltas, chroma, ZCR, and more), ran Recursive Feature Elimination to trim it down to the 100 most useful features, and used PCA before training. The CNN had less iteration time and fewer tricks, so it never caught up. The big takeaway: model complexity means nothing if your features are bad.",
    highlights: [
      "72.54% public / 71.85% private Kaggle accuracy — near-identical scores confirm no overfitting",
      "183-dimensional feature vector: MFCCs, deltas, delta-deltas, spectral features, chroma, RMS, ZCR",
      "Recursive Feature Elimination (Random Forest) reduced 183 → 100 dimensions",
      "PCA retained 99.8% of variance before SVM training",
      "Butterworth bandpass (20Hz–20kHz) + silence removal preprocessing",
      "CNN on 64×64 Mel spectrograms reached 62.47% — limited by training time constraints",
      "5-fold stratified cross-validation throughout",
    ],
    specs: [
      { label: "Best model", value: "SVM with RBF kernel (C=10, gamma=scale)" },
      { label: "Kaggle public", value: "72.535%" },
      { label: "Kaggle private", value: "71.853%" },
      { label: "CNN accuracy", value: "62.47% (50 epochs)" },
      { label: "Feature dims", value: "183 → 100 (RFE) → PCA" },
      { label: "Classes", value: "7 emotions" },
    ],
    sections: [
      {
        heading: "The Goal",
        body: "ELEC 378 ran an in-class Kaggle competition: classify 7 human emotions from raw speech audio clips. ~13,000 labeled training samples, a public leaderboard, and a final private score. My team of three had to figure out what actually mattered — preprocessing, features, model architecture — with no guaranteed answer.",
      },
      {
        heading: "Our Approach",
        body: "We tried two completely different pipelines in parallel. The first was a hand-engineered SVM: extract a 183-dimensional feature vector per clip (MFCCs, delta-MFCCs, spectral centroid, chroma, RMS, ZCR, and more), run Recursive Feature Elimination to cut down to the 100 most informative features, apply PCA, then train an SVM with an RBF kernel. The second was a CNN on 64×64 Mel spectrograms — let the network figure out the features itself.\n\nWe also put real effort into preprocessing: a Butterworth bandpass filter (20Hz–20kHz) to remove out-of-band noise, and silence trimming so clips didn't start with dead audio. Five-fold stratified cross-validation throughout.\n\nThe SVM won by a significant margin — 72.5% vs. 62.5%.",
      },
      {
        heading: "What We Learned",
        body: "The gap between the two models surprised me at first, but it made sense once I thought it through. We spent way more time on the SVM's feature engineering than on the CNN's architecture and training. The CNN had potential — it just needed more iteration time, more epochs, and probably data augmentation.\n\nThe real insight: model complexity is irrelevant if your features are bad. A well-tuned SVM with great features will beat a mediocre CNN almost every time at this data scale. That's a lesson I've carried into every ML project since.",
      },
    ],
  },
  {
    slug: "16-bit-cpu-verilog",
    title: "16-bit CPU in Verilog",
    blurb: "RTL design of a pipelined 16-bit processor with a custom ISA — ALU, register file, decoder, and PC built from scratch.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["Verilog", "Icarus Verilog", "Vivado", "Spartan-7 FPGA", "ModelSim"],
    period: "2025–2026",
    repo: "https://github.com/azhang2718/16-bit-cpu-verilog",
    href: "https://github.com/azhang2718/16-bit-cpu-verilog",
    featured: false,
    year: "2026",
    role: "RTL Designer",
    course: "ELEC 326, Rice University",
    overview:
      "There's something really satisfying about building a CPU from scratch and watching it actually execute instructions. This was my ELEC 326 project at Rice — a full 16-bit processor in Verilog, built piece by piece: ALU first, then the register file, decoder, program counter, and finally the whole integrated datapath.\n\nI designed a custom ISA with 14 instructions — arithmetic, memory load/store, branches, and jumps — all 16-bit fixed-width. Branches are PC-relative, which keeps the encoding clean. The whole thing synthesized and ran on a Xilinx Spartan-7 FPGA. Seeing your own instruction set actually execute on real hardware for the first time is a pretty wild feeling.",
    highlights: [
      "Custom 16-bit ISA: 14 instructions including 2-op ALU, 1-op ALU, MOVI, ADDI/SUBI, LOAD/STOR, branches, jump, and CONTROL",
      "Fully combinational instruction decoder for all opcodes and control signals",
      "8×16-bit register file with dual read ports and carry/borrow flag writeback",
      "PC with synchronous reset, +2 increment, branch (6-bit offset), and jump (12-bit offset)",
      "All branches are PC-relative: target = PC + 2 + sign_extend(immediate)",
      "Synthesized on Xilinx Spartan-7 XC7S50 (Basys3 board)",
      "Testbenches for ALU, decoder, and branch comparator",
    ],
    specs: [
      { label: "Word size", value: "16-bit" },
      { label: "Registers", value: "8 × 16-bit (R0–R7)" },
      { label: "Instruction width", value: "16-bit fixed" },
      { label: "Memory", value: "Byte-addressed, 16-bit space" },
      { label: "FPGA target", value: "Xilinx Spartan-7 XC7S50" },
      { label: "Instruction count", value: "14 instructions" },
    ],
    sections: [
      {
        heading: "The Goal",
        body: "ELEC 326 is Rice's digital logic and computer architecture course, and the capstone is designing a processor from scratch in Verilog. Not instantiating a pre-built CPU core — actually designing the ISA, building every component, wiring them into a datapath, and getting it to synthesize on real FPGA hardware.\n\nI wanted to understand computers at the level where nothing is magic anymore. This project delivered that.",
      },
      {
        heading: "Design Process",
        body: "We built it incrementally — combinational blocks first, then integration. The ALU came first: 16-bit operations, carry/borrow flag outputs. Then the register file with dual read ports and a write port. Then the instruction decoder — fully combinational, mapping every opcode to its control signals in a single always block. Then the program counter with synchronous reset, +2 increment, PC-relative branching (6-bit signed offset), and 12-bit absolute jumps.\n\nThe ISA itself has 14 fixed-width 16-bit instructions. Every instruction is the same width, which keeps the decoder simple and the fetch stage clean. Branches are PC-relative (target = PC + 2 + sign_extend(immediate)), which means no absolute address encoding and easier linking.\n\nOnce all the pieces passed their individual testbenches, I integrated them into a datapath and synthesized on a Xilinx Spartan-7 XC7S50 (Basys3 board). Watching custom assembly execute on your own hardware is a genuinely surreal experience.",
      },
      {
        heading: "Reflection",
        body: "Before this project, CPUs felt like black boxes I'd never fully understand. After it, I get what's actually happening at every clock edge. Every time I look at a compiled binary or think about branch prediction or pipeline hazards now, I have a much more concrete mental model of what's going on underneath.\n\nIf I extended this, I'd add pipelining and hazard detection — right now it's single-cycle, which is simple but slow. A 5-stage pipeline with forwarding would be the obvious next step.",
      },
    ],
  },
  {
    slug: "lane-keeping-car",
    title: "Lane-Keeping RC Car",
    blurb: "Autonomous RC car with OpenCV lane detection, PD steering, encoder-based speed control, and stop sign detection.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["Python", "OpenCV", "Raspberry Pi 5", "PD Control", "Linux Kernel Module", "C"],
    period: "Spring 2025",
    repo: "https://github.com/azhang2718/lane-keeping-car",
    href: "https://hackster.io/pcc/team-pcc-lane-keeping-rc-car-72ad62",
    featured: false,
    year: "2025",
    role: "Embedded & CV Engineer",
    course: "ELEC/COMP 424, Rice University",
    team: ["Anthony Zhang", "Ruiyang Wu", "Helena Wang", "Jacqueline Chung"],
    overview:
      "For ELEC/COMP 424, my team built an autonomous RC car that follows blue-tape lane markings — and actually stops at stop signs. The computer vision side uses HSV masking, Canny edge detection, and Hough transforms to find the lane center, then a PD controller translates the error into steering corrections in real time.\n\nThe speed control was the most interesting engineering challenge. Instead of just running at a fixed throttle, we wrote a custom Linux kernel module that reads an optical encoder via GPIO interrupts and exposes pulse intervals through sysfs — giving us actual closed-loop speed control from user space. It's one of those things that sounds straightforward until you're debugging interrupt timing at 2am.",
    highlights: [
      "HSV masking + Canny edge detection + Hough transforms for lane line estimation",
      "PD steering: turn = 7.5 + (kp × error) + (kd × Δerror/Δt), clamped 5–10% duty cycle",
      "Custom Linux kernel module (encoder_driver.c) reads GPIO interrupt timestamps via sysfs",
      "Encoder-based closed-loop speed: throttle PWM adjusted every 8 frames",
      "Red stop detection via dual HSV ranges (red wraps in HSV) — 25% frame threshold",
      "Saves PD_vals.png and Movement_vals.png plots on exit",
      "Full writeup on Hackster.io",
    ],
    hardware: [
      { component: "Computer", part: "Raspberry Pi 5", role: "Vision + control" },
      { component: "Camera", part: "Logitech HD Pro Webcam", role: "Lane + stop detection" },
      { component: "Chassis", part: "RC car + ESC", role: "Drive platform" },
      { component: "Speed sensor", part: "Optical encoder (3D printed mount)", role: "Closed-loop speed" },
      { component: "Display", part: "LCD", role: "Status output" },
    ],
    sections: [
      {
        heading: "The Goal",
        body: "ELEC/COMP 424 is Rice's embedded systems course, and the final project was to build an autonomous RC car that could follow a lane and respond to stop signs — from scratch. No pre-built autonomy stack, no shortcuts. Computer vision, control theory, and systems programming all in one project.",
      },
      {
        heading: "How We Built It",
        body: "The computer vision pipeline runs on a Raspberry Pi 5 with a webcam. We use HSV masking to isolate the blue tape lane markings, Canny edge detection to find the edges, and Hough transforms to fit lane lines. From those lines we compute the lane center, calculate the steering error, and feed it into a PD controller that outputs a PWM duty cycle to the servo.\n\nStop sign detection was its own sub-problem. Red wraps around in HSV space (hue values near 0° and 180° both look red), so we sample two separate HSV ranges and OR them together. If red fills more than 25% of the frame, we treat it as a stop event — pause at the first, halt at the second.\n\nThe most interesting part was speed control. Instead of just running at a fixed throttle, we wanted closed-loop speed — but the Pi doesn't have hardware timers exposed for this easily. So we wrote a custom Linux kernel module (encoder_driver.c) that registers a GPIO interrupt handler, timestamps each encoder pulse in the interrupt context, and exposes those timestamps via sysfs. User space reads them every 8 frames, computes velocity, and adjusts throttle PWM accordingly. Writing a kernel module for a class project felt deeply unnecessary and also deeply satisfying.",
      },
      {
        heading: "Reflection",
        body: "The kernel module was overkill for a class project — we could have polled the encoder from user space and gotten close enough. But doing it the \"right\" way forced us to actually understand how the Linux kernel handles GPIO, interrupts, and the user/kernel boundary. That's the kind of thing you don't forget.\n\nThe hardest part of the whole project was PD tuning under real-world conditions. The lighting in the lab changed the HSV detection, the carpet had seams that confused the Hough transform, and the battery voltage dropping mid-run changed the car's effective speed. Real systems are messy.",
      },
    ],
  },
  {
    slug: "5t-ota-designs",
    title: "5T-OTA Analog IC",
    blurb: "Two 5-transistor OTA variants in SkyWater 130nm — one hitting 226 MHz bandwidth, one drawing 100 nA at 734 kHz.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["xschem", "ngspice", "SkyWater 130nm PDK", "Analog Design", "SPICE"],
    period: "2025",
    repo: "https://github.com/azhang2718/5t-ota-designs",
    href: "https://github.com/azhang2718/5t-ota-designs",
    featured: false,
    year: "2025",
    role: "Analog IC Designer",
    course: "ELEC 305, Rice University",
    overview:
      "For ELEC 305, I designed two 5-transistor OTA variants in the SkyWater 130nm open-source process — same topology, completely opposite goals.\n\nThe 5T-OTA is elegant in how simple it is: an NMOS differential pair, a PMOS current-mirror active load, and an NMOS tail current source. Five transistors. The core trade-off is bandwidth vs. power — both are set by bias current, and you can't have both at once. So I pushed each to an extreme: one design hits 226.8 MHz bandwidth at 100 µA bias, the other sips 100 nA and still manages 734 kHz. Both are unconditionally stable with solid phase margins. Designed in xschem, simulated in ngspice with the open-source sky130 PDK.",
    highlights: [
      "High-speed design: 226.8 MHz unity-gain bandwidth at 40.5 dB DC gain",
      "Low-power design: 100 nA bias current, 734.7 kHz bandwidth at 42.3 dB gain",
      "Phase margins of 72.6° and 88.2° respectively — both unconditionally stable",
      "Designed in xschem, simulated with ngspice AC and operating-point analyses",
      "Uses open-source SkyWater sky130 PDK (nfet_01v8, pfet_01v8 models)",
      "Supply voltage: 1.8V; temperature: 27°C",
    ],
    specs: [
      { label: "High-speed fu", value: "226.8 MHz" },
      { label: "High-speed gain", value: "40.5 dB" },
      { label: "High-speed bias", value: "100 µA" },
      { label: "Low-power fu", value: "734.7 kHz" },
      { label: "Low-power gain", value: "42.3 dB" },
      { label: "Low-power bias", value: "100 nA" },
      { label: "Process", value: "SkyWater 130nm (sky130)" },
      { label: "VDD", value: "1.8 V" },
    ],
    sections: [
      {
        heading: "The Goal",
        body: "ELEC 305 is Rice's analog IC design course. The assignment: design two 5-transistor OTA variants in a real semiconductor process, each optimized for a different objective. One maximizing bandwidth, one minimizing power. Same topology, opposite tradeoffs.\n\nThe sky130 PDK is Google and SkyWater's open-source 130nm process — the same one used for real tape-outs through the OpenMPW shuttle. Designing in it felt more real than most class projects.",
      },
      {
        heading: "Design Decisions",
        body: "The 5T-OTA topology is beautifully minimal: an NMOS differential pair (M1, M2) with a PMOS current-mirror active load (M3, M4) and an NMOS tail current source (M5). Five transistors, and the only real knob is the bias current — it sets transconductance, which sets bandwidth (gm/CL), which sets power consumption.\n\nFor the high-speed design, I pushed bias current up to 100 µA and sized the diff pair for maximum gm. The result: 226.8 MHz unity-gain bandwidth at 40.5 dB DC gain, with a 72.6° phase margin — solidly stable.\n\nFor the low-power design, I dropped bias current to 100 nA — a 1000× reduction. Bandwidth fell to 734.7 kHz, but DC gain actually went up slightly (42.3 dB) and phase margin improved to 88.2°. At 100 nA, this thing could run for years on a coin cell.\n\nAll schematics in xschem, simulated with ngspice AC and operating-point analyses using the sky130 SPICE models.",
      },
      {
        heading: "Reflection",
        body: "Analog design is humbling in a way digital design isn't. In digital, if your logic is right, it works. In analog, everything interacts — bias current changes gain changes bandwidth changes stability — and simulation is the only way to know if your intuition is correct.\n\nThis project made the tradeoff between bandwidth and power feel concrete and real, not just a textbook statement. I now think about power consumption very differently when I'm picking components for embedded projects.",
      },
    ],
  },
  {
    slug: "automated-internship-filter",
    title: "Career-Ops Job Filter",
    blurb: "AI-powered job search system built on Claude Code — evaluates offers, generates tailored PDFs, and scans 45+ company portals.",
    thumbnail: "/wip.jpg",
    categories: [],
    tech: ["JavaScript", "Node.js", "Claude API", "Go", "Playwright", "Bubble Tea"],
    period: "2026",
    href: "https://career-ops.org",
    repo: "https://github.com/azhang2718/automated-internship-filter",
    featured: false,
    year: "2026",
    role: "Developer",
    overview:
      "Internship recruiting is genuinely exhausting — tracking 50+ applications in a spreadsheet, tailoring your resume for every job description, remembering which portal uses Greenhouse vs. Ashby vs. Lever. I got tired of it and built a system to handle most of it for me.\n\nCareer-ops is an AI-powered job search pipeline. It scans 45+ company portals automatically, evaluates each posting with a structured A–F scoring system across 10 weighted dimensions, and generates a tailored ATS-optimized PDF resume per job description. The terminal dashboard is built in Go with Bubble Tea — six filter tabs, inline status updates, and an interview story bank that accumulates STAR+R stories across evaluations. The AI evaluates; you decide. It never auto-submits anything.",
    highlights: [
      "A–F scoring across 10 weighted dimensions for every job offer",
      "ATS-optimized PDF generation with Space Grotesk + DM Sans — one per job description",
      "Portal scanner: 45+ companies pre-configured across Greenhouse, Ashby, Lever, Wellfound",
      "Batch processing with parallel claude -p workers",
      "Go + Bubble Tea terminal dashboard with 6 filter tabs and inline status changes",
      "Interview story bank: STAR+R stories that accumulate across evaluations",
      "Human-in-the-loop: AI evaluates, you decide — never auto-submits",
    ],
    specs: [
      { label: "Companies", value: "45+ pre-configured portals" },
      { label: "Dashboard", value: "Go + Bubble Tea TUI" },
      { label: "CV engine", value: "Playwright PDF generation" },
      { label: "Agent", value: "Claude Code with 14 skill modes" },
      { label: "Live site", value: "career-ops.org" },
    ],
    sections: [
      {
        heading: "The Problem",
        body: "Internship recruiting is genuinely painful. You're tracking 50+ applications across different portals (Greenhouse, Ashby, Lever, Wellfound — all slightly different), tailoring your resume for each job description, writing the same cover letter sentences over and over, and trying to remember which stage you're at with each company. I was spending more time managing the process than actually preparing for interviews.\n\nI wanted to automate the boring parts and keep the human judgment for the parts that matter.",
      },
      {
        heading: "How It Works",
        body: "Career-ops is built around a Claude Code agent with 14 skill modes. The portal scanner hits 45+ pre-configured company job pages and pulls new listings automatically. Each listing gets evaluated on 10 weighted dimensions — role fit, comp, growth, tech stack, location, and more — and scored A through F.\n\nFor applications I want to pursue, the CV engine uses Playwright to render and export a tailored ATS-optimized PDF, with the resume customized to each job description. The whole thing is controlled through a Go + Bubble Tea terminal dashboard: six filter tabs, inline status updates, and an interview story bank that accumulates STAR+R stories across evaluations.\n\nThe design principle I cared most about: the AI evaluates, I decide. It never submits anything automatically. Every action in the pipeline has a human confirmation step.",
      },
      {
        heading: "Reflection",
        body: "Building tools for yourself is the best kind of motivation — every improvement directly makes your own life better. I've run this system through two recruiting cycles now and it's saved me an enormous amount of time on the logistics side, which let me focus more on actually preparing.\n\nThe most interesting technical challenge was the portal scanner. Every company's job board has a slightly different structure, and keeping 45+ configs up to date as companies change their sites is an ongoing maintenance problem. There's a lot of room to make this smarter.",
      },
    ],
  },
];
