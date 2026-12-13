/* ==========================================================================
   Well-Kept Secrets — HUD metrics, legend swatches and callouts, sliced
   from the reference bundle segment: tN (callouts), nN (legend),
   rN/Z/iN/aN (formatters), oN (metrics). G/ZD/Y come from engine.js
   (identity translate for English, number format, packet swatch svg).
   ========================================================================== */
import { wksG as G, wksZD as ZD, wksY as Y } from "./engine.js";

var   tN = {
    warn: { icon: `alert`, title: G(`Watch out`) },
    tip: { icon: `bulb`, title: G(`Good to know`) },
    insight: { icon: `sparkles`, title: G(`Key idea`) },
    next: { icon: `arrowRight`, title: G(`Coming up`) },
  },
  nN = {
    req: [`<i class="lg lg--req"></i>`, G(`request`)],
    res: [`<i class="lg lg--res"></i>`, G(`response`)],
    slow: [`<i class="lg lg--slow"></i>`, G(`slow request`)],
    queue: [`<i class="lg lg--slow"></i>`, G(`waiting`)],
    heavy: [`<i class="lg lg--heavy"></i>`, G(`heavy request`)],
    mine: [`<i class="lg lg--mine"></i>`, G(`Alice’s request`)],
    write: [`<i class="lg lg--write"></i>`, G(`write`)],
    kill: [`<i class="lg lg--kill"></i>`, G(`invalidate`)],
    msg: [`<i class="lg lg--msg"></i>`, G(`message`)],
    poison: [`<i class="lg lg--poison"></i>`, G(`readable`)],
    push: [`<i class="lg lg--push"></i>`, G(`server push`)],
    empty: [`<i class="lg lg--empty"></i>`, G(`encrypted`)],
    retry: [`<i class="lg lg--slow"></i>`, G(`retry`)],
    telemetry: [`<i class="lg lg--write"></i>`, G(`telemetry`)],
    attack: [`<i class="lg lg--poison"></i>`, G(`attacker`)],
    ping: [`<i class="lg lg--ping"></i>`, G(`health check`)],
    fail: [`<i class="lg lg--fail">×</i>`, G(`failed request`)],
    letter: [Y(`letter`), G(`readable message`)],
    sealed: [Y(`sealed`), G(`encrypted message`)],
    tampered: [Y(`tampered`), G(`changed on the way`)],
    pq: [Y(`pq`), G(`post-quantum sealed`)],
    malware: [Y(`malware`), G(`malware`)],
    key: [Y(`key`), G(`key`)],
    coin: [Y(`coin`), G(`coin`)],
    cert: [Y(`cert`), G(`certificate`)],
    card: [Y(`card`), G(`card details`)],
    cash: [Y(`cash`), G(`money`)],
    ether: [Y(`ether`), G(`ether`)],
    route: [Y(`route`), G(`route announcement`)],
    badroute: [Y(`badroute`), G(`false route`)],
    signal: [Y(`signal`), G(`radio signal`)],
    noise: [Y(`noise`), G(`jamming`)],
    power: [Y(`power`), G(`electricity`)],
    update: [Y(`update`), G(`software update`)],
    badupdate: [Y(`badupdate`), G(`faulty update`)],
    qubit: [Y(`qubit`), G(`qubit`)],
    bit: [Y(`bit`), G(`ordinary bits`)],
    prompt: [Y(`prompt`), G(`instruction`)],
    order: [Y(`order`), G(`hidden instruction`)],
    voice: [Y(`voice`), G(`real voice`)],
    fakevoice: [Y(`fakevoice`), G(`cloned voice`)],
    weights: [Y(`weights`), G(`model weights`)],
    badweights: [Y(`badweights`), G(`tampered model`)],
    bug: [Y(`bug`), G(`bug report`)],
    patch: [Y(`patch`), G(`fix`)],
    fuzz: [Y(`fuzz`), G(`random input`)],
    doc: [Y(`doc`), G(`document`)],
    baddoc: [Y(`baddoc`), G(`poisoned document`)],
    onion3: [Y(`onion3`), G(`three layers`)],
    onion2: [Y(`onion2`), G(`two layers`)],
    onion1: [Y(`onion1`), G(`one layer`)],
  },
  rN = (e) => ZD(Math.round(e)),
  Z = (e) => (typeof e == `number` ? rN(e) : e),
  iN = (e) =>
    e === `yes`
      ? `good`
      : e === `no`
        ? `bad`
        : e == null || e === `—`
          ? `none`
          : `warn`,
  aN = (e) =>
    [`no`, `none`, `detected`, `blocked`].includes(e)
      ? `good`
      : e === `yes` || e === `all`
        ? `bad`
        : e == null || e === `—`
          ? `none`
          : `warn`,
  oN = {
    eveReads: { label: G(`Eve can read`), icon: `eye`, fmt: Z, level: aN },
    malloryChanges: {
      label: G(`Mallory can change it`),
      icon: `skull`,
      fmt: Z,
      level: aN,
    },
    authentic: {
      label: G(`Proves who sent it`),
      icon: `userCheck`,
      fmt: Z,
      level: iN,
    },
    keys: { label: G(`Possible keys`), icon: `key`, fmt: Z },
    crackTime: {
      label: G(`Time to crack`),
      icon: `timer`,
      fmt: Z,
      level: (e) =>
        /universe|centur|millenni/.test(e)
          ? `good`
          : /second|minute|hour|day|instant|lookup|crossword/.test(e)
            ? `bad`
            : `none`,
    },
    guessRate: { label: G(`Guesses / second`), icon: `zap`, fmt: Z },
    roundTrips: {
      label: G(`Round trips`),
      icon: `replay`,
      fmt: Z,
      level: (e) =>
        typeof e == `number` ? (e <= 1 ? `good` : `warn`) : `none`,
    },
    exposed: {
      label: G(`Records exposed`),
      icon: `database`,
      fmt: Z,
      level: (e) =>
        e === 0 || e === `none`
          ? `good`
          : typeof e == `number`
            ? `bad`
            : `none`,
    },
    quantumSafe: { label: G(`Quantum-safe`), icon: `atom`, fmt: Z, level: iN },
    pwned: {
      label: G(`Machines pwned`),
      icon: `skull`,
      fmt: Z,
      level: (e) => (e === 0 ? `good` : typeof e == `number` ? `bad` : `none`),
    },
    lockedLinks: { label: G(`Locked connections`), icon: `lock`, fmt: Z },
    qubits: { label: G(`Qubits`), icon: `atom`, fmt: Z },
    stones: {
      label: G(`Stones intact`),
      icon: `layers`,
      fmt: Z,
      level: (e) =>
        typeof e == `string` ? (e.startsWith(`4`) ? `good` : `bad`) : `none`,
    },
    hops: {
      label: G(`Hands it passes`),
      icon: `route`,
      fmt: Z,
      level: (e) => (typeof e == `number` && e > 1 ? `warn` : `none`),
    },
    goalsMet: {
      label: G(`Goals met`),
      icon: `listChecks`,
      fmt: Z,
      level: (e) =>
        typeof e == `string`
          ? e.startsWith(`5`)
            ? `good`
            : e.startsWith(`0`)
              ? `bad`
              : `warn`
          : `none`,
    },
    digits: { label: G(`Number size`), icon: `hash`, fmt: Z },
    year: {
      label: G(`Year`),
      icon: `clock`,
      fmt: (e) => (typeof e == `number` ? String(Math.round(e)) : e),
    },
    pattern: { label: G(`Pattern shows`), icon: `eye`, fmt: Z, level: aN },
    digestBits: { label: G(`Fingerprint size`), icon: `fingerprint`, fmt: Z },
    collision: {
      label: G(`Collision found`),
      icon: `merge`,
      fmt: Z,
      level: aN,
    },
    secretSent: {
      label: G(`Secret sent on the wire`),
      icon: `send`,
      fmt: Z,
      level: aN,
    },
    eveKnows: { label: G(`Eve has`), icon: `eye`, fmt: Z },
    sharedKey: {
      label: G(`Shared secret`),
      icon: `key`,
      fmt: Z,
      level: (e) =>
        typeof e == `number` || e === `agreed`
          ? `good`
          : typeof e == `string` && /Mallory|Eve/.test(e)
            ? `bad`
            : `none`,
    },
    modulus: { label: G(`Public number n`), icon: `hash`, fmt: Z },
    keyBits: { label: G(`Key size`), icon: `key`, fmt: Z },
    effort: { label: G(`Computer time`), icon: `cpu`, fmt: Z },
    rsaEquiv: { label: G(`As strong as RSA`), icon: `scale`, fmt: Z },
    signedBy: {
      label: G(`Signed by`),
      icon: `fileKey`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|stolen|nobody|hacked/.test(e)
            ? `bad`
            : `good`,
    },
    addressBar: {
      label: G(`Address bar`),
      icon: `lock`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Not secure|warning/i.test(e)
            ? `bad`
            : /padlock/.test(e)
              ? `good`
              : `warn`,
    },
    certLifetime: {
      label: G(`Longest certificate life`),
      icon: `timer`,
      fmt: Z,
    },
    forwardSecrecy: {
      label: G(`Forward secrecy`),
      icon: `shieldCheck`,
      fmt: Z,
      level: iN,
    },
    dnsAnswer: {
      label: G(`DNS answer`),
      icon: `signpost`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /fake|Mallory/.test(e)
            ? `bad`
            : /real|checked|signed/.test(e)
              ? `good`
              : `warn`,
    },
    firstRequest: {
      label: G(`First request`),
      icon: `send`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^http:/.test(e)
            ? `bad`
            : /^https/.test(e)
              ? `good`
              : `warn`,
    },
    airLock: {
      label: G(`Over the air`),
      icon: `wifi`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^(open|WEP)/.test(e)
            ? `bad`
            : /WPA3/.test(e)
              ? `good`
              : `warn`,
    },
    deviceId: {
      label: G(`Phone’s Wi-Fi ID`),
      icon: `fingerprint`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /fixed|same/.test(e)
            ? `bad`
            : /random|new/.test(e)
              ? `good`
              : `warn`,
    },
    phoneLeaks: {
      label: G(`Phone gives away`),
      icon: `radio`,
      fmt: Z,
      level: aN,
    },
    ivRepeats: {
      label: G(`Keystream repeats`),
      icon: `refresh`,
      fmt: Z,
      level: aN,
    },
    guessWhere: {
      label: G(`Each guess needs`),
      icon: `cpu`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /offline|GPU/.test(e)
            ? `bad`
            : /router|online/.test(e)
              ? `good`
              : `warn`,
    },
    trafficVia: {
      label: G(`Alice’s traffic goes via`),
      icon: `route`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory/.test(e)
            ? `bad`
            : /phone|VPN|own/.test(e)
              ? `good`
              : `warn`,
    },
    stored: {
      label: G(`Site stores`),
      icon: `database`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /plain|encrypted|fast/.test(e)
            ? `bad`
            : /bcrypt|Argon2|public key/.test(e)
              ? `good`
              : `warn`,
    },
    actsAsAlice: {
      label: G(`Mallory can be Alice`),
      icon: `idCard`,
      fmt: Z,
      level: aN,
    },
    cookieFlags: {
      label: G(`Cookie flags`),
      icon: `shieldCheck`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : e === `none`
            ? `bad`
            : /SameSite/.test(e)
              ? `good`
              : `warn`,
    },
    sessionLife: { label: G(`Cookie lasts`), icon: `clock`, fmt: Z },
    secondFactor: {
      label: G(`Second factor`),
      icon: `smartphone`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /none|SMS/.test(e)
            ? `bad`
            : /key|passkey/.test(e)
              ? `good`
              : `warn`,
    },
    phishable: { label: G(`Can be phished`), icon: `mail`, fmt: Z, level: aN },
    appGets: {
      label: G(`The app gets`),
      icon: `key`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /password|everything|email/.test(e)
            ? `bad`
            : /limited|scoped|only/.test(e)
              ? `good`
              : `warn`,
    },
    inputAs: {
      label: G(`Input read as`),
      icon: `code`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^data/.test(e)
            ? `good`
            : e === `code`
              ? `bad`
              : `warn`,
    },
    canRead: {
      label: G(`Mallory can read`),
      icon: `eye`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nothing|product/.test(e)
            ? `good`
            : /every|first|admin/.test(e)
              ? `bad`
              : `warn`,
    },
    scriptRuns: {
      label: G(`Mallory’s script runs`),
      icon: `code`,
      fmt: Z,
      level: aN,
    },
    defence: {
      label: G(`Defence`),
      icon: `shieldCheck`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /none/.test(e)
            ? `bad`
            : /CSP|Trusted/.test(e)
              ? `good`
              : `warn`,
    },
    boundsChecked: {
      label: G(`Lengths checked`),
      icon: `listChecks`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^always|^yes/.test(e)
            ? `good`
            : /^no/.test(e)
              ? `bad`
              : `warn`,
    },
    malGets: {
      label: G(`Mallory gets`),
      icon: `skull`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nothing|own/.test(e)
            ? `good`
            : `bad`,
    },
    knownTo: {
      label: G(`Bug known to`),
      icon: `eye`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /everyone|maker/.test(e)
            ? `good`
            : /attacker|seller|buyer|Mallory/.test(e)
              ? `bad`
              : `warn`,
    },
    fix: {
      label: G(`Fix`),
      icon: `refresh`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^none/.test(e)
            ? `bad`
            : /installed|blocked/.test(e)
              ? `good`
              : `warn`,
    },
    poisoned: {
      label: G(`Update contains`),
      icon: `package`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /backdoor|malware|hole/.test(e)
            ? `bad`
            : /only|checked|nothing/.test(e)
              ? `good`
              : `warn`,
    },
    reach: { label: G(`Installed by`), icon: `users`, fmt: Z },
    elapsed: { label: G(`Time so far`), icon: `timer`, fmt: Z },
    moneyMoved: { label: G(`Money moved`), icon: `banknote`, fmt: Z },
    cardSends: {
      label: G(`Card sends`),
      icon: `creditCard`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /same/.test(e)
            ? `bad`
            : /one-time|fresh/.test(e)
              ? `good`
              : `warn`,
    },
    copyWorks: {
      label: G(`A copied card works`),
      icon: `layers`,
      fmt: Z,
      level: aN,
    },
    readFrom: {
      label: G(`Card answers from`),
      icon: `radio`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /km|across|metres|anywhere/.test(e)
            ? `bad`
            : /cm/.test(e)
              ? `good`
              : `warn`,
    },
    terminalGets: {
      label: G(`Shop receives`),
      icon: `creditCard`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /token/.test(e)
            ? `good`
            : /real|full/.test(e)
              ? `warn`
              : `none`,
    },
    shopHolds: {
      label: G(`Shop holds`),
      icon: `database`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nothing|token|order/.test(e)
            ? `good`
            : /card|number/.test(e)
              ? `bad`
              : `warn`,
    },
    checkedBy: {
      label: G(`Buyer checked by`),
      icon: `userCheck`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nobody|^nothing/.test(e)
            ? `bad`
            : /bank|app/.test(e)
              ? `good`
              : `warn`,
    },
    ordered: { label: G(`Orders sent`), icon: `send`, fmt: Z },
    lostFor: {
      label: G(`Gone for good`),
      icon: `banknote`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^[$€£]0|^none|^nothing|^traced|^recovered/.test(e)
            ? `good`
            : `bad`,
    },
    ledgers: { label: G(`Copies of the ledger`), icon: `book`, fmt: Z },
    doubleSpend: {
      label: G(`Paying twice`),
      icon: `layers`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^works|Mallory|both/.test(e)
            ? `bad`
            : /refused|stopped|too costly|caught/.test(e)
              ? `good`
              : `warn`,
    },
    blocks: { label: G(`Blocks in the chain`), icon: `boxes`, fmt: Z },
    target: { label: G(`Hash must start with`), icon: `hash`, fmt: Z },
    rewrite: {
      label: G(`To change an old payment`),
      icon: `hammer`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nothing|^just|^one/.test(e)
            ? `bad`
            : `good`,
    },
    privKey: {
      label: G(`Private key`),
      icon: `key`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /stolen|leaked|guessable|swapped|lost|typed/.test(e)
            ? `bad`
            : /device|only you|paper|offline/.test(e)
              ? `good`
              : `warn`,
    },
    pubKey: {
      label: G(`Public key`),
      icon: `eye`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /hidden/.test(e)
            ? `good`
            : `warn`,
    },
    fee: { label: G(`Fee`), icon: `receipt`, fmt: Z },
    confirms: {
      label: G(`Confirmations`),
      icon: `listChecks`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0|^none/.test(e)
            ? `warn`
            : `good`,
    },
    contractHolds: { label: G(`Contract holds`), icon: `box`, fmt: Z },
    supply: {
      label: G(`Bitcoin in existence`),
      icon: `bitcoin`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /billion/.test(e)
            ? `bad`
            : `good`,
    },
    hashShare: {
      label: G(`Attacker’s hash power`),
      icon: `cpu`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^([5-9]\d|100)%|more than half/.test(e)
            ? `bad`
            : `good`,
    },
    stolen: {
      label: G(`Stolen`),
      icon: `skull`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^none|^nothing|^\$0/.test(e)
            ? `good`
            : `bad`,
    },
    signerSees: { label: G(`Signers saw`), icon: `eye`, fmt: Z },
    reallySigned: {
      label: G(`They really signed`),
      icon: `fileKey`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|attacker|control/.test(e)
            ? `bad`
            : `good`,
    },
    routeTo: {
      label: G(`Traffic goes to`),
      icon: `route`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|wrong|nowhere|hijack|lost|phishing/.test(e)
            ? `bad`
            : `good`,
    },
    originCheck: {
      label: G(`Route origin checked`),
      icon: `shieldCheck`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^no|nobody|^none|unchecked/.test(e)
            ? `bad`
            : /RPKI|signed|valid|dropped/.test(e)
              ? `good`
              : `warn`,
    },
    cablesCut: {
      label: G(`Cables cut`),
      icon: `unplug`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0|^none/.test(e)
            ? `good`
            : `bad`,
    },
    modemsWiped: {
      label: G(`Satellite modems wiped`),
      icon: `wifi`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0|^none/.test(e)
            ? `good`
            : `bad`,
    },
    gpsSays: {
      label: G(`GPS says`),
      icon: `map`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /airport|wrong|spoofed|jammed|no fix|lost/.test(e)
            ? `bad`
            : /right|true|checked|signed/.test(e)
              ? `good`
              : `warn`,
    },
    smsGoesTo: {
      label: G(`Your SMS codes go to`),
      icon: `message`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|attacker|criminal/.test(e)
            ? `bad`
            : `good`,
    },
    locationTo: {
      label: G(`Your location, known to`),
      icon: `map`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /anyone|Mallory|attacker|any carrier|spies/.test(e)
            ? `bad`
            : /only|your carrier/.test(e)
              ? `good`
              : `warn`,
    },
    homesDark: {
      label: G(`Homes without power`),
      icon: `bulb`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0|^none/.test(e)
            ? `good`
            : `bad`,
    },
    breakersBy: {
      label: G(`Breakers controlled by`),
      icon: `toggle`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|attacker|malware/.test(e)
            ? `bad`
            : `good`,
    },
    rotorSpeed: {
      label: G(`Centrifuge speed`),
      icon: `gauge`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /1,410|2 Hz|wrong/.test(e)
            ? `bad`
            : `good`,
    },
    screenShows: { label: G(`Operators’ screens show`), icon: `eye`, fmt: Z },
    filesLocked: {
      label: G(`Files locked`),
      icon: `lock`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0|^none|^no /.test(e)
            ? `good`
            : `bad`,
    },
    backups: {
      label: G(`Backups`),
      icon: `database`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /encrypted|^none|deleted|online/.test(e)
            ? `bad`
            : /offline|safe|restored|intact/.test(e)
              ? `good`
              : `warn`,
    },
    pcsDown: {
      label: G(`PCs down`),
      icon: `power`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0|^none/.test(e)
            ? `good`
            : `bad`,
    },
    rollout: {
      label: G(`Update reached`),
      icon: `send`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^100%|^all|^every/.test(e)
            ? `bad`
            : `good`,
    },
    aiTarget: { label: G(`AI is aimed at`), icon: `target`, fmt: Z },
    aiSpeedup: {
      label: G(`What AI adds`),
      icon: `zap`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^none|^nothing|^no /.test(e)
            ? `good`
            : /^some|^a little/.test(e)
              ? `warn`
              : `bad`,
    },
    bugsFound: { label: G(`Bugs found`), icon: `bug`, fmt: Z },
    foundFirstBy: {
      label: G(`Found first by`),
      icon: `search`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /attacker|Mallory|criminal/.test(e)
            ? `bad`
            : `good`,
    },
    exploitIn: { label: G(`Time to exploit`), icon: `timer`, fmt: Z },
    callerIs: {
      label: G(`The caller really is`),
      icon: `user`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|AI|fake|scammer|clone/.test(e)
            ? `bad`
            : `good`,
    },
    verifiedBy: {
      label: G(`Checked by`),
      icon: `userCheck`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nothing|^nobody|^no /.test(e)
            ? `bad`
            : `good`,
    },
    botObeys: {
      label: G(`The Bot obeys`),
      icon: `bot`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /Mallory|page|email|hidden|stranger|issue/.test(e)
            ? `bad`
            : `good`,
    },
    dataLeaked: {
      label: G(`Data leaked`),
      icon: `eyeOff`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^no|^none|^0|^nothing/.test(e)
            ? `good`
            : `bad`,
    },
    trifecta: {
      label: G(`Lethal trifecta`),
      icon: `alert`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^3/.test(e)
            ? `bad`
            : /^2/.test(e)
              ? `warn`
              : `good`,
    },
    agentCan: { label: G(`The agent can`), icon: `key`, fmt: Z },
    keyLasts: {
      label: G(`Its key lasts`),
      icon: `hourglass`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /forever|never|year|month/.test(e)
            ? `bad`
            : `good`,
    },
    askFirst: {
      label: G(`Asks first before`),
      icon: `userCheck`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^nothing|^none|^never/.test(e)
            ? `bad`
            : `good`,
    },
    modelFile: {
      label: G(`The model file`),
      icon: `file`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /runs code|malicious|tampered|unsigned/.test(e)
            ? `bad`
            : /safetensors|signed|verified|weights only/.test(e)
              ? `good`
              : `warn`,
    },
    poisonShare: {
      label: G(`Poisoned training data`),
      icon: `database`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^0$|^none/.test(e)
            ? `good`
            : `bad`,
    },
    backdoor: {
      label: G(`Backdoor`),
      icon: `bug`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^none|^no |removed|found/.test(e)
            ? `good`
            : `bad`,
    },
    weightsHeldBy: {
      label: G(`Weights held by`),
      icon: `lock`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /anyone|leaked|public|Mallory|everyone|rival|insider/.test(e)
            ? `bad`
            : `good`,
    },
    securityLevel: { label: G(`Security level`), icon: `shield`, fmt: Z },
    amplitudes: { label: G(`Amplitudes held`), icon: `layers`, fmt: Z },
    readout: { label: G(`Reading it gives`), icon: `eye`, fmt: Z },
    rightOdds: {
      label: G(`Chance of the right answer`),
      icon: `target`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^(100|9\d)%/.test(e)
            ? `good`
            : /^0%/.test(e)
              ? `bad`
              : `warn`,
    },
    factorN: { label: G(`Number to factor`), icon: `hash`, fmt: Z },
    period: { label: G(`Period`), icon: `refresh`, fmt: Z },
    factors: {
      label: G(`Factors found`),
      icon: `split`,
      fmt: Z,
      level: (e) => (typeof e == `string` && /×/.test(e) ? `bad` : `none`),
    },
    searchSteps: { label: G(`Steps to find it`), icon: `search`, fmt: Z },
    errorRate: { label: G(`Error rate`), icon: `alert`, fmt: Z },
    logical: { label: G(`Logical qubits`), icon: `shieldCheck`, fmt: Z },
    runTime: { label: G(`Running time`), icon: `timer`, fmt: Z },
    bitsFactored: { label: G(`Number factored`), icon: `hash`, fmt: Z },
    scales: {
      label: G(`Does it scale?`),
      icon: `trendingUp`,
      fmt: Z,
      level: iN,
    },
    shelfLife: { label: G(`Secret must last`), icon: `hourglass`, fmt: Z },
    btcExposed: {
      label: G(`Coins exposed`),
      icon: `bitcoin`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /^(0|none)/.test(e)
            ? `good`
            : `bad`,
    },
    sigSize: { label: G(`Signature size`), icon: `file`, fmt: Z },
    dims: { label: G(`Dimensions`), icon: `boxes`, fmt: Z },
    noise: { label: G(`Noise added`), icon: `waves`, fmt: Z },
    bestAttack: {
      label: G(`Best known attack`),
      icon: `hammer`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /instant|second|minute|hour|easy|laptop|weekend|works/.test(e)
            ? `bad`
            : /2\^|longer|hopeless|nothing|none|no speed/.test(e)
              ? `good`
              : `warn`,
    },
    sharedKey: {
      label: G(`Shared key`),
      icon: `key`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : /match|agreed|same/.test(e)
            ? `good`
            : /wrong|differ|leak/.test(e)
              ? `bad`
              : `none`,
    },
    wireBytes: { label: G(`Bytes sent`), icon: `package`, fmt: Z },
    helloBytes: { label: G(`Key share sent (bytes)`), icon: `package`, fmt: Z },
    pqShare: {
      label: G(`Browser traffic post-quantum`),
      icon: `trendingUp`,
      fmt: Z,
    },
    certSize: {
      label: G(`Signature data per handshake`),
      icon: `scroll`,
      fmt: Z,
    },
    inventory: { label: G(`Crypto found so far`), icon: `listChecks`, fmt: Z },
    deadline: { label: G(`Deadline`), icon: `flag`, fmt: Z },
    migrated: { label: G(`Systems migrated`), icon: `packageCheck`, fmt: Z },
    threat: { label: G(`Threat on stage`), icon: `target`, fmt: Z },
    holding: { label: G(`Systems with no red`), icon: `shieldCheck`, fmt: Z },
    serverReads: {
      label: G(`The server can read`),
      icon: `server`,
      fmt: Z,
      level: aN,
    },
    keysChecked: { label: G(`Keys checked by`), icon: `fingerprint`, fmt: Z },
    trustIn: { label: G(`You are trusting`), icon: `scale`, fmt: Z },
    linkedBy: { label: G(`Who can link you to the site`), icon: `eye`, fmt: Z },
    foothold: {
      label: G(`Attackers have reached`),
      icon: `keyhole`,
      fmt: Z,
      level: (e) =>
        typeof e != `string` || e === `—`
          ? `none`
          : e === `none` || /no further/.test(e)
            ? `good`
            : `bad`,
    },
    realKeys: {
      label: G(`Keys it can really make`),
      icon: `key`,
      fmt: Z,
      level: (e) =>
        typeof e == `string`
          ? /2¹²⁸|2²⁵⁶|astronomical/.test(e)
            ? `good`
            : `bad`
          : `none`,
    },
  }

export { tN as CALLOUTS, nN as LEGEND, oN as METRICS };
