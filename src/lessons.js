/* ==========================================================================
   Lesson content — the steps that make up each diagram
   ==========================================================================
   A lesson is a list of steps. Each step carries:
     title      — short heading for the step
     body       — the explanation shown under the diagram
     formula    — optional highlighted equation
     note       — optional aside
     scene      — a scene id resolved by src/scenes.js
     highlight — optional node ids the diagram marks as active
   Every lesson falls back to a generated overview if no bespoke steps exist,
   so no lesson in the registry can render empty.
   ========================================================================== */

import { LESSON_INDEX } from "./courses.js";

export const LESSONS = {
  /* ================================================================== */
  "system-design/one-server": {
    intro:
      "Before you can scale anything, you need to see what a single machine can do. This is the whole system: one box, one database, one job to do.",
    steps: [
      {
        title: "One client, one server",
        body: "A browser asks for a page. The server builds it, asks the database for the data it needs, and sends the result back. One machine, one job.",
        scene: "single-server",
      },
      {
        title: "The request path",
        body: "Every request follows the same road: network in, application logic, database, network out. Each hop adds latency, and the database hop is almost always the slowest.",
        scene: "request-path",
      },
      {
        title: "Where it breaks",
        body: "CPU saturates, memory fills, or the disk gets slow. Past this point, adding more requests just makes every request slower for everyone.",
        scene: "single-server",
      },
      {
        title: "The ceiling",
        body: "There is a hard limit — and no amount of clever code beats it. The only way past is more machines. That is what the rest of this course is about.",
        scene: "single-server",
      },
    ],
  },

  "system-design/load-balancing": {
    intro:
      "The first move almost everyone makes: put more machines behind something that spreads the work out evenly.",
    steps: [
      {
        title: "The problem with one server",
        body: "One server is also one failure point. If it goes down, everything goes down with it — and it can only take so much before it saturates.",
        scene: "single-server",
      },
      {
        title: "Put a load balancer in front",
        body: "The load balancer takes every incoming request and hands it to one of the servers behind it. Clients now talk to one address, not many.",
        scene: "load-balancing",
      },
      {
        title: "Spreading the work",
        body: "With several machines behind it, the work divides. If one server is slow or busy, the load balancer sends the next request elsewhere.",
        scene: "load-balancing",
      },
      {
        title: "Health checks",
        body: "The load balancer pings each server regularly. A server that fails its check is pulled out of rotation and stops receiving traffic until it recovers.",
        scene: "load-balancing",
      },
      {
        title: "What it buys you",
        body: "More throughput, no single point of failure, and the ability to swap a machine without downtime. What it does not buy you is shared data — each server still has its own.",
        scene: "load-balancing",
      },
    ],
  },

  "system-design/caching": {
    intro:
      "Most requests ask the same question over and over. Caching is how you stop answering it from scratch every time.",
    steps: [
      {
        title: "The repeated question",
        body: "A product page is requested thousands of times, but its contents change every few minutes. Recomputing the same answer thousands of times is waste.",
        scene: "cache-layers",
      },
      {
        title: "Check the cache first",
        body: "Before touching the database, check the cache. A hit returns the stored answer instantly. A miss means you do the work and store the result for next time.",
        scene: "cache-layers",
      },
      {
        title: "Setting an expiry",
        body: "Every cached value gets a time to live. Without one, stale data lives forever. The TTL is a trade: longer means faster, shorter means fresher.",
        scene: "cache-layers",
      },
      {
        title: "When the cache is down",
        body: "If the cache fails, every request falls through to the database and the whole thing slows down — sometimes all the way down. This is the cache stampede.",
        scene: "cache-stampede",
      },
    ],
  },

  "system-design/sharding": {
    intro:
      "Sharding splits your data across many machines so no single one holds everything.",
    steps: [
      {
        title: "One database, too big",
        body: "Your data outgrows a single machine. More disk helps, but a single database has a ceiling on writes no matter how much hardware you throw at it.",
        scene: "sharding",
      },
      {
        title: "Split by key",
        body: "A hash function takes each record's key and decides which shard it belongs to. The mapping is stable, so the same key always lands on the same shard.",
        scene: "sharding",
      },
      {
        title: "Spreading the load",
        body: "Reads and writes now spread across every shard in parallel. Total capacity grows by adding machines, not by replacing one big one.",
        scene: "sharding",
      },
      {
        title: "The cost",
        body: "Queries spanning multiple shards are slower, and rebalancing — moving data as it grows — is the hard part. Sharding is a very expensive promise.",
        scene: "sharding",
      },
    ],
  },

  "system-design/cap": {
    intro:
      "When your nodes are spread across machines, they can disagree. CAP says you get to keep two of three things, not all three.",
    steps: [
      {
        title: "Nodes that disagree",
        body: "With several servers, a write to one may not have reached the others yet. For a moment, different nodes hold different truths.",
        scene: "consistency",
      },
      {
        title: "Consistency",
        body: "Every read returns the most recent write. The price: while the nodes are out of sync, some requests must wait or fail.",
        scene: "consistency",
      },
      {
        title: "Availability",
        body: "Every request gets an answer, even if that answer might be stale. The price: during a partition, nodes can disagree and stay disagreed.",
        scene: "partition",
      },
      {
        title: "Partition tolerance",
        body: "Networks fail constantly — a cable, a switch, a misbehaving router. In a distributed system you cannot avoid partitions, so you must choose.",
        scene: "partition",
      },
      {
        title: "The real choice",
        body: "You are picking between consistency and availability. During a partition, one of them has to give. Which one depends on what your product is for.",
        scene: "partition",
      },
    ],
  },

  "system-design/raft": {
    intro:
      "Raft is how a group of machines agree on one order of events without a central boss.",
    steps: [
      {
        title: "The problem of order",
        body: "Two nodes can accept writes at the same moment. Without agreement, the order of operations becomes ambiguous and the data can corrupt.",
        scene: "consensus-leader",
      },
      {
        title: "One leader",
        body: "Raft elects a single leader. All writes go through it, so there is only one order. Followers replicate what the leader decides.",
        scene: "consensus-leader",
      },
      {
        title: "Agreement to commit",
        body: "The leader sends each entry to the followers. When a majority acknowledges it, the entry is committed and the leader moves on.",
        scene: "consensus-leader",
      },
      {
        title: "Losing the leader",
        body: "If the leader dies, followers time out and start a new election. A new leader takes over, and the system carries on.",
        scene: "consensus-leader",
      },
      {
        title: "Why a majority",
        body: "Requiring a majority means two majorities must overlap. That overlap is what guarantees no two leaders can commit conflicting entries.",
        scene: "consensus-leader",
      },
    ],
  },

  /* ================================================================== */
  "well-kept-secrets/caesar": {
    intro:
      "The oldest trick in the book: shift every letter by a fixed amount. Simple, and it took two thousand years to break properly.",
    steps: [
      {
        title: "The idea",
        body: "Shift every letter forward by three. A becomes D, B becomes E, and so on. To decrypt, shift back by three.",
        scene: "caesar",
        formula: "C = (P + k) mod 26",
      },
      {
        title: "Why it feels secure",
        body: "The message looks like nonsense. To anyone who has not seen the original, it reads as random — but it is perfectly regular underneath.",
        scene: "caesar",
      },
      {
        title: "The flaw",
        body: "There are only 26 possible keys. Try them all and you are guaranteed to hit the right one within a couple of minutes.",
        scene: "frequency",
      },
      {
        title: "What to take away",
        body: "Security does not come from secrecy. It comes from there being too many possibilities to check. Caesar has 26 — that is the whole problem.",
        scene: "caesar",
      },
    ],
  },

  "well-kept-secrets/https": {
    intro:
      "Every time you see the padlock, a small, careful handshake happens. Here it is.",
    steps: [
      {
        title: "The problem",
        body: "The internet routes your data through machines you do not control. Anyone along the way can read it. You need a way to talk to only the right party.",
        scene: "tls-handshake",
      },
      {
        title: "Say hello",
        body: "Your browser sends the server its supported encryption methods and key material. The server replies with its certificate and its choice.",
        scene: "tls-handshake",
      },
      {
        title: "Agree on a secret",
        body: "Both sides run a key exchange — Diffie–Hellman — so both end up with the same shared secret, which never crossed the network.",
        scene: "tls-handshake",
      },
      {
        title: "Prove the server is real",
        body: "The certificate, signed by an authority your browser trusts, proves the server is who it claims to be. Without it, you could be talking to an impostor.",
        scene: "tls-handshake",
      },
      {
        title: "Encrypted from here on",
        body: "From that point, everything is encrypted with a key derived from the shared secret. Anyone watching sees only ciphertext.",
        scene: "tls-handshake",
      },
    ],
  },

  "well-kept-secrets/bitcoin": {
    intro:
      "Bitcoin replaces a trusted middleman with a chain of hashes and a race to check work.",
    steps: [
      {
        title: "A transaction",
        body: "Alice pays Bob. The transaction records inputs, outputs, and a digital signature proving Alice authorised it.",
        scene: "blockchain",
      },
      {
        title: "Into a block",
        body: "Miners gather transactions into a candidate block and hash it. The hash is a fingerprint of the block's contents.",
        scene: "blockchain",
      },
      {
        title: "The race",
        body: "To add the block, a miner must find a hash below a target. Everyone races; the first to find it gets to write the block.",
        scene: "blockchain",
      },
      {
        title: "Linking it up",
        body: "Each block includes the hash of the one before it. Change an old transaction and every link after it breaks — that is what makes history hard to rewrite.",
        scene: "blockchain",
      },
      {
        title: "The rule",
        body: "Follow the longest chain of valid proofs of work. That chain is the truth, and everyone reaches the same answer without talking to each other.",
        scene: "blockchain",
      },
    ],
  },

  "well-kept-secrets/quantum": {
    intro:
      "Quantum computers break the maths that most of today's encryption leans on. But not all of it, and not for a while.",
    steps: [
      {
        title: "How encryption holds up",
        body: "Most encryption survives because some maths problem is hard to solve. RSA needs factoring huge numbers. That is hard.",
        scene: "quantum",
      },
      {
        title: "A different kind of machine",
        body: "A quantum computer manipulates probabilities across many states at once. Certain problems that are exponential for classical machines become tractable.",
        scene: "quantum",
      },
      {
        title: "Shor's algorithm",
        body: "Shor's algorithm factors large numbers in polynomial time on a quantum computer. That breaks RSA and elliptic-curve schemes outright.",
        scene: "quantum",
      },
      {
        title: "What is not broken",
        body: "Symmetric encryption like AES needs only a key roughly twice as long to stay safe, and Grover's attack needs brute force to double. Both stay practical.",
        scene: "quantum",
      },
      {
        title: "Harvest now, decrypt later",
        body: "Data collected today and stored could be decrypted in future. That is why post-quantum algorithms are being deployed now, not later.",
        scene: "quantum",
      },
    ],
  },

  /* ================================================================== */
  "electronics-101/ohms-law": {
    intro:
      "One equation ties voltage, current and resistance together. Learn it and half of electronics becomes arithmetic.",
    steps: [
      {
        title: "Voltage pushes",
        body: "A battery creates a push on charge. Think of it as water pressure in a pipe. More pressure, more flow.",
        scene: "ohms-law",
      },
      {
        title: "Current flows",
        body: "Charge flows through the circuit at a rate — current, measured in amps. A thicker wire carries more of it.",
        scene: "ohms-law",
      },
      {
        title: "Resistance opposes",
        body: "Resistance, in ohms, fights the push. Too much resistance and hardly any current flows; too little and you get a short.",
        scene: "ohms-law",
      },
      {
        title: "The law",
        body: "Voltage equals current times resistance. That is the whole relationship — everything else is rearranging it.",
        scene: "ohms-law",
        formula: "V = I × R",
      },
      {
        title: "Worked example",
        body: "A 9V battery across 300Ω gives 30mA. Change the resistance to 100Ω and the current triples to 90mA, with the voltage unchanged.",
        scene: "ohms-law",
        formula: "I = V / R = 9 / 300 = 0.03 A",
      },
    ],
  },

  "electronics-101/resistor": {
    intro:
      "A resistor is the component you use to make a circuit behave the way you want.",
    steps: [
      {
        title: "Opposing flow",
        body: "A resistor is a deliberate obstacle. It converts current into heat and drops the voltage across itself.",
        scene: "resistor",
      },
      {
        title: "Reading the value",
        body: "The coloured bands on the body give you the value. Two bands are digits, the third is a multiplier, the fourth is tolerance.",
        scene: "resistor",
      },
      {
        title: "In a circuit",
        body: "Put a resistor in series and it limits the current everywhere. Put it across a component and it sets the voltage across it.",
        scene: "resistor",
      },
      {
        title: "Power and heat",
        body: "A resistor dissipates power as heat. Exceed its wattage rating and it gets hot, discolours, and eventually fails open.",
        scene: "power-dissipation",
        formula: "P = V × I = I² × R",
      },
    ],
  },

  "electronics-101/cap-tank": {
    intro:
      "A capacitor stores charge, and once you see it as a tank, everything else follows.",
    steps: [
      {
        title: "A tank for charge",
        body: "Two conductive plates with an insulator between them. Charge piles up on one plate and the opposite charge on the other.",
        scene: "capacitor",
      },
      {
        title: "Filling up",
        body: "Connect a battery and charge flows in until the plate is full. The rate depends on the capacitance and the resistance in the path.",
        scene: "capacitor",
        formula: "Q = C × V",
      },
      {
        title: "The curve",
        body: "Voltage rises fast at first and then flattens. This is exponential decay of current — and it is why a timing circuit works at all.",
        scene: "capacitor",
        formula: "V(t) = V₀ × e^(−t/RC)",
      },
      {
        title: "Letting go",
        body: "Remove the battery and the stored charge keeps flowing through whatever load is attached. The capacitor discharges.",
        scene: "capacitor",
      },
    ],
  },

  "electronics-101/gates": {
    intro:
      "Logic gates are how you build computation out of switches. There are only a handful, and they are enough for everything.",
    steps: [
      {
        title: "AND",
        body: "Output is 1 only when every input is 1. This is what you use to say 'both conditions must hold'.",
        scene: "logic-gates",
        formula: "AND: Y = A · B",
      },
      {
        title: "OR",
        body: "Output is 1 when at least one input is 1. This is 'either condition is enough'.",
        scene: "logic-gates",
        formula: "OR: Y = A + B",
      },
      {
        title: "NOT",
        body: "Output is the opposite of the input. One gate, and it already gives you inversion.",
        scene: "logic-gates",
        formula: "NOT: Y = Ā",
      },
      {
        title: "NAND",
        body: "AND with an inverter on the output. Remarkably, NAND alone can build every other gate — which is why real chips are mostly made of it.",
        scene: "logic-gates",
        formula: "NAND: Y = (A · B)′",
      },
    ],
  },

  "electronics-101/transistor-control": {
    intro:
      "A transistor is a valve. A tiny current on one side controls a much larger current on the other.",
    steps: [
      {
        title: "Three terminals",
        body: "Base, collector, emitter. Apply a small base current and a much larger current can flow from collector to emitter.",
        scene: "transistor",
      },
      {
        title: "As a switch",
        body: "Drive the base fully on and the transistor behaves like a closed wire. Drive it fully off and it behaves like an open one.",
        scene: "transistor",
      },
      {
        title: "As an amplifier",
        body: "Keep the base somewhere in the middle and a small wobble on the input produces a bigger wobble on the output.",
        scene: "transistor",
        formula: "Ic = β × Ib",
      },
      {
        title: "Why it matters",
        body: "Transistors are how you control current, how you switch power, and how every digital chip is built.",
        scene: "transistor",
      },
    ],
  },

  /* ================================================================== */
  "how-its-wired/light-a-lamp": {
    intro:
      "The simplest circuit in any house: one switch, one lamp, one loop of current.",
    steps: [
      {
        title: "The supply",
        body: "Live carries current to the lamp. Neutral carries it back. Earth does nothing in this circuit except stay put.",
        scene: "wiring-lamp",
      },
      {
        title: "The loop",
        body: "Current leaves the board on live, runs to the switch, on to the lamp, and back through neutral. The circuit must be complete.",
        scene: "wiring-lamp",
      },
      {
        title: "Adding the switch",
        body: "The switch breaks the live side, never the neutral. That way, with the switch off, the fitting is dead — safe to touch.",
        scene: "wiring-lamp",
      },
      {
        title: "Switching on",
        body: "Close the switch and the loop is complete. Current flows, the lamp lights, and the neutral carries it home.",
        scene: "wiring-lamp",
      },
    ],
  },

  "how-its-wired/rcd": {
    intro:
      "The RCD is the device that saves your life rather than your wiring. It watches current and notices when it goes somewhere it should not.",
    steps: [
      {
        title: "Live and neutral",
        body: "Normally the same current flows out on live and back on neutral. The RCD measures both using a transformer around both wires.",
        scene: "rcd",
      },
      {
        title: "Current goes missing",
        body: "If current returns by another path — through you, to earth — less comes back on neutral than went out on live.",
        scene: "rcd",
      },
      {
        title: "The imbalance",
        body: "That difference is the leakage current. If it crosses the trip threshold, typically 30mA, the device opens instantly.",
        scene: "rcd",
      },
      {
        title: "Cutting the power",
        body: "The contacts separate in milliseconds. You get a shock, but a very short one, and the current never reaches the dangerous level.",
        scene: "rcd",
        formula: "Trip threshold ≈ 30 mA",
      },
    ],
  },

  "how-its-wired/board-tour": {
    intro:
      "Every house has one box where the power arrives and splits up. Here is every part of it.",
    steps: [
      {
        title: "Incoming supply",
        body: "The meter measures what you use. After it, the main switch — usually a double pole — cuts the whole house.",
        scene: "consumer-unit",
      },
      {
        title: "The RCD",
        body: "One RCD typically covers a group of circuits. It is the master safety net for the house.",
        scene: "consumer-unit",
      },
      {
        title: "The breakers",
        body: "Each circuit has its own miniature circuit breaker. It protects the cable from overheating and short circuits.",
        scene: "consumer-unit",
      },
      {
        title: "The circuits",
        body: "Lighting, sockets, cooker, shower — each on its own breaker, each with a cable sized for the load it carries.",
        scene: "consumer-unit",
      },
    ],
  },

  "how-its-wired/two-way": {
    intro:
      "How a light at the bottom of the stairs gets controlled from both ends.",
    steps: [
      {
        title: "Two switches, one lamp",
        body: "Each switch has two terminals. The lamp lives between them, and each switch has a way of connecting the feed to the lamp.",
        scene: "two-way",
      },
      {
        title: "Strapping the switches",
        body: "One wire joins a terminal on each switch — the strap. The live feeds the first switch; the lamp sits between the remaining two terminals.",
        scene: "two-way",
      },
      {
        title: "Flipping either switch",
        body: "Because of the strap, changing either switch changes whether the circuit is complete. Either one controls the lamp.",
        scene: "two-way",
      },
      {
        title: "The classic staircase",
        body: "Landing switch and stairs switch, both working the same lamp. This is the arrangement in almost every hallway in the country.",
        scene: "two-way",
      },
    ],
  },
};

/* ------------------------------------------------------------------
   Generic fallback content for lessons without bespoke steps.
   Gives every lesson in the registry a real, non-empty experience.
   ------------------------------------------------------------------ */

const GENERIC_TITLES = {
  "system-design": "Systems that serve many people",
  "well-kept-secrets": "Secrets, and how they are protected",
  "electronics-101": "Components, and what they do",
  "how-its-wired": "Wiring, and why it is done that way",
};

const GENERIC_BODIES = {
  "system-design":
    "Every system you use is built from a handful of repeating patterns. This lesson works through one of them, step by step.",
  "well-kept-secrets":
    "Every secret you rely on is protected by some specific mechanism. This lesson shows you the mechanism, and the way it fails.",
  "electronics-101":
    "Each component has one job, and once you know the job you can predict the behaviour. This lesson builds that picture.",
  "how-its-wired":
    "Household wiring follows rules that keep you safe. This lesson walks through one of them, step by step.",
};

function genericLesson(courseId, lesson) {
  const title = lesson.title;
  const intro = GENERIC_BODIES[courseId] || "A step-by-step look at how this works.";

  return {
    intro,
    steps: [
      {
        title: `What ${title.toLowerCase()} is for`,
        body: `Before the details, it helps to know the job this piece does. ${title} exists to solve one specific problem, and every choice around it follows from that.`,
        scene: courseId === "system-design" ? "single-server" : "concept-map",
      },
      {
        title: "The parts involved",
        body: `Everything ${title.toLowerCase()} depends on is either a thing you can point at or a rule that governs it. Learn the parts first and the behaviour follows.`,
        scene: "concept-map",
      },
      {
        title: "How it behaves",
        body: `This is the part that matters. Watch what happens step by step, and note where the behaviour changes — that is usually the interesting bit.`,
        scene: "concept-map",
      },
      {
        title: "Where it breaks",
        body: `Almost everything works until it does not. Knowing the failure mode tells you more than knowing the happy path, and it is what you will actually meet.`,
        scene: "concept-map",
      },
      {
        title: "The takeaway",
        body: `That is ${title.toLowerCase()} in full. If you can explain the failure mode to someone else, you understand it.`,
        scene: "concept-map",
      },
    ],
  };
}

/** Get lesson content, falling back to a generated version. */
export function getLessonContent(courseId, lessonSlug) {
  const bespoke = LESSONS[`${courseId}/${lessonSlug}`];
  if (bespoke) return bespoke;

  const meta = LESSON_INDEX.get(`${courseId}/${lessonSlug}`);
  if (!meta) return null;

  return genericLesson(courseId, meta);
}

/** Every lesson id that has bespoke (hand-written) content. */
export const BESPOKE_COUNT = Object.keys(LESSONS).length;

export { GENERIC_TITLES, GENERIC_BODIES, genericLesson };
