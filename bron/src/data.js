/* Houdingen en oefeningen. f(houding, beweegtijd, vasthouden, aanwijzing, stap) */
const T = (x, y, s) => ({ t: [x, y], s }), A = (u, f, k, k2) => { const o = { a: [u, f] }; if (k != null) o.k = k; if (k2 != null) o.k2 = k2; return o; };
const f = (p, d, hold, cue, st) => ({ p, d, hold, cue, st });
const stoel = (x, d) => ({ k: 'stoel', x, d }), mat = (x, w) => ({ k: 'mat', x, w }), muur = x => ({ k: 'muur', x });
const BEEN = ['Rechterbeen', 'Linkerbeen'], ARM = ['Rechterarm', 'Linkerarm'];

/* --- rechtstaand --- */
const st = o => Object.assign({ h: [300, 161.6] }, o);
/* --- op handen en knieën --- */
const vier = o => Object.assign({ h: [230, 90], t: 8, hd: 14, aN: T(326, 6, -1), aF: T(326, 6, -1), lN: T(156, 12, 1), lF: T(156, 12, 1), fN: 180, fF: 180 }, o);
/* --- op de rug, hoofd links --- */
const rug = o => Object.assign({ h: [300, 22], t: 180, hd: 180, aN: T(300, 9, 1), aF: T(300, 9, 1), lN: T(372, 9, 1), lF: T(372, 9, 1) }, o);
/* --- zittend op stoel (leuning links) --- */
const zit = o => Object.assign({ h: [260, 88], lN: T(337, 8, 1), lF: T(337, 8, 1) }, o);

const OEF = {
/* ================= SESSIE A ================= */
squat: { naam: 'Squat naar stoel', groep: 'Benen', mat: ['stoel'], load: 'gewicht', loadTxt: '1 gewicht tegen je borst', feel: 'bovenbenen en billen', tip: 'Zet de stoel met de leuning tegen de muur.',
  v: [
  { kort: 'Ga traag zitten, dan kom recht', naam: 'Rustig opstaan uit de stoel', tr: ['h', 2, 0], props: [stoel(172, -1)], fr: [
      f(st({ aN: T(322, 160, -1), aF: T(322, 160, -1) }), 2, .8, 'Kom recht', 2),
      f({ h: [222, 90], t: 62, hd: 80, aN: T(292, 104, -1), aF: T(292, 104, -1) }, 2.6, .2, 'Ga zitten', 0),
      f({ h: [218, 88], t: 88, aN: T(288, 104, -1), aF: T(288, 104, -1) }, .6, .8, 'Even zitten', 1)],
    stap: ['Sta voor de stoel en ga traag zitten.', 'Zit even rechtop, voeten plat.', 'Duw met je handen op je benen en kom recht.'], fout: 'Je laat je in de stoel vallen. Ga traag zitten.' },
  { naam: 'Squat naar stoel', tr: ['h', 0, 1], props: [stoel(172, -1)], w: 'borst', fr: [
      f(st({ aN: A(-60, -10), aF: A(-60, -10) }), 1.8, .6, 'Kom recht', 2),
      f({ h: [226, 92], t: 56, hd: 74, aN: A(0, 5), aF: A(0, 5) }, 2.4, .4, 'Zak naar de stoel', 1)],
    wfr: [ f(st({ aN: A(-72, 72), aF: A(-72, 72) }), 1.8, .6, 'Kom recht', 2),
      f({ h: [226, 92], t: 58, hd: 74, aN: A(-72, 72), aF: A(-72, 72) }, 2.4, .4, 'Zak naar de stoel', 1)],
    stap: ['Sta voor de stoel, voeten op heupbreedte.', 'Duw je billen naar achter en raak de stoel even aan.', 'Duw je hielen in de vloer en kom recht.'], fout: 'Je knieën vallen naar binnen. Hou ze boven je tenen.' },
  { naam: 'Squat net boven de stoel', tr: ['h', 0, 1], props: [stoel(172, -1)], w: 'borst', fr: [
      f(st({ aN: A(-72, 72), aF: A(-72, 72) }), 1.8, .4, 'Kom recht', 2),
      f({ h: [230, 104], t: 58, hd: 74, aN: A(-72, 72), aF: A(-72, 72) }, 2.4, 2, 'Zak en hou vast', 1)],
    stap: ['Sta voor de stoel, voeten op heupbreedte.', 'Zak tot net boven de stoel en wacht 2 tellen.', 'Duw je hielen in de vloer en kom recht.'], fout: 'Je hielen komen los. Hou je gewicht op je hele voet.' }] },

roeien: { naam: 'Roeien met steun', groep: 'Bovenlichaam', mat: ['stoel'], load: 'gewicht', loadTxt: '1 gewicht in je hand', kant: ARM, kantV: [1, 2], feel: 'bovenrug en achterkant van je arm', tip: 'Zet de stoel tegen de muur.',
  v: [
  { naam: 'Zittend roeien zonder gewicht', tr: ['elN', 0, 1], props: [stoel(222, -1)], fr: [
      f(zit({ t: 84, aN: A(-12, 0), aF: A(-12, 0) }), 1.6, .4, 'Armen naar voor', 0),
      f(zit({ t: 90, aN: A(-150, 0), aF: A(-150, 0) }), 1.6, 1, 'Trek naar achter', 1)],
    stap: ['Zit rechtop en strek je armen voor je uit.', 'Trek je ellebogen naar achter, langs je lijf.', 'Knijp je schouderbladen samen en laat los.'], fout: 'Je trekt je schouders op. Hou ze laag.' },
  { naam: 'Roeien met steun op de stoel', tr: ['elN', 0, 1], props: [stoel(352, 1)], w: '1', fr: [
      f({ h: [250, 146], t: 11, hd: 20, lN: T(212, 8, 1), lF: T(290, 8, 1), aN: T(338, 64, -1), aF: T(374, 80, -1) }, 1.8, .5, 'Laat zakken', 2),
      f({ h: [250, 146], t: 11, hd: 20, lN: T(212, 8, 1), lF: T(290, 8, 1), aN: T(300, 138, -1), aF: T(374, 80, -1) }, 1.5, .7, 'Trek omhoog', 1)],
    stap: ['Steun met één hand op de stoel, rug recht.', 'Trek je elleboog omhoog, dicht langs je lijf.', 'Laat je arm traag weer zakken.'], fout: 'Je draait je lijf mee. Alleen je arm beweegt.' },
  { naam: 'Voorovergebogen roeien, twee armen', tr: ['elN', 0, 1], w: '2', props: [], fr: [
      f({ h: [255, 146], t: 30, hd: 38, aN: T(340, 94, -1), aF: T(340, 94, -1) }, 1.8, .5, 'Laat zakken', 2),
      f({ h: [255, 146], t: 30, hd: 38, aN: T(296, 152, -1), aF: T(296, 152, -1) }, 1.5, .8, 'Trek omhoog', 1)],
    stap: ['Buig licht door je knieën en kantel voorover.', 'Trek beide ellebogen langs je lijf omhoog.', 'Laat je armen traag weer zakken.'], fout: 'Je rug wordt bol. Maak je borst breed.' }] },

birddog: { naam: 'Bird dog', groep: 'Rug en core', mat: [], feel: 'onderrug, billen en buik',
  v: [
  { kort: 'Schuif naar achter, dan wissel', naam: 'Eén been naar achter schuiven', tr: ['anN', 0, 1], props: [mat(110, 300)], fr: [
      f(vier(), 1.5, .5, 'Terug', 2), f(vier({ lN: T(100, 14, 1), fN: 200 }), 1.8, .8, 'Schuif naar achter', 1),
      f(vier(), 1.5, .5, 'Terug', 2), f(vier({ lF: T(100, 14, 1), fF: 200 }), 1.8, .8, 'Ander been', 1)],
    stap: ['Steun op handen en knieën, rug recht.', 'Schuif één been over de mat naar achter.', 'Schuif terug en wissel van been.'], fout: 'Je onderrug zakt door. Trek je navel licht in.' },
  { kort: 'Strek en hou, dan wissel', naam: 'Arm en been strekken', tr: [['haN', 0, 1], ['anF', 0, 1]], props: [mat(110, 300)], fr: [
      f(vier(), 1.5, .4, 'Terug', 2), f(vier({ aN: T(424, 116, -1), lF: T(78, 108, 1), fF: 268 }), 1.8, 1.2, 'Strek en hou', 1),
      f(vier(), 1.5, .4, 'Terug', 2), f(vier({ aF: T(424, 116, -1), lN: T(78, 108, 1), fN: 268 }), 1.8, 1.2, 'Andere kant', 1)],
    stap: ['Steun op handen en knieën, rug recht.', 'Strek één arm en het andere been.', 'Kom terug en wissel van kant.'], fout: 'Je heup draait open. Hou je heupen recht naar de vloer.' },
  { kort: 'Strek, dan elleboog naar knie', naam: 'Strekken en elleboog naar knie', tr: [['haN', 0, 1], ['anF', 0, 1]], props: [mat(110, 300)], fr: [
      f(vier({ aN: T(296, 52, 1), lF: T(206, 44, 1), c: 10 }), 1.6, .4, 'Elleboog naar knie', 2), f(vier({ aN: T(424, 116, 1), lF: T(78, 108, 1), fF: 268 }), 1.8, 1, 'Strek en hou', 1),
      f(vier({ aN: T(296, 52, 1), lF: T(206, 44, 1), c: 10 }), 1.6, .4, 'Elleboog naar knie', 2), f(vier(), 1, .2, 'Zet neer', 0),
      f(vier({ aF: T(296, 52, 1), lN: T(206, 44, 1), c: 10 }), 1.6, .4, 'Andere kant', 2), f(vier({ aF: T(424, 116, 1), lN: T(78, 108, 1), fN: 268 }), 1.8, 1, 'Strek en hou', 1),
      f(vier({ aF: T(296, 52, 1), lN: T(206, 44, 1), c: 10 }), 1.6, .4, 'Elleboog naar knie', 2), f(vier(), 1, .2, 'Zet neer', 0)],
    stap: ['Steun op handen en knieën, rug recht.', 'Strek één arm en het andere been.', 'Breng elleboog en knie naar elkaar onder je buik.'], fout: 'Je gaat te snel. Beweeg traag en blijf ademen.' }] },

eenbeen: { naam: 'Staan op één been', groep: 'Evenwicht', mat: ['stoel'], hou: 1, kant: BEEN, kantTxt: 'optillen', feel: 'enkel, bil en buik', tip: 'Blijf vlak naast de stoel staan.',
  v: [
  { kort: 'Hiel omhoog en hou vast', naam: 'Tenen blijven op de grond', props: [stoel(338, -1)], tr: ['anN', 0, 1], fr: [
      f(st({ aF: T(338, 177, -1) }), 1.5, 1, 'Sta recht', 0), f(st({ aF: T(338, 177, -1), lN: T(284, 28, 1), fN: -55 }), 1.5, 5, 'Hou vast', 1)],
    stap: ['Sta naast de stoel, één hand op de leuning.', 'Til je hiel op, je tenen blijven op de grond.', 'Kijk recht vooruit en hou vast.'], fout: 'Je kijkt naar je voeten. Kies een punt recht voor je.' },
  { kort: 'Voet los en hou vast', naam: 'Eén voet van de grond', props: [stoel(338, -1)], tr: ['anN', 0, 1], fr: [
      f(st({ aF: T(338, 177, -1) }), 1.5, 1, 'Sta recht', 0), f(st({ aF: T(338, 177, -1), lN: T(292, 56, 1), fN: -25 }), 1.5, 5, 'Hou vast', 1)],
    stap: ['Sta naast de stoel, één hand op de leuning.', 'Til één voet van de grond.', 'Kijk recht vooruit en hou vast.'], fout: 'Je leunt zwaar op de stoel. Raak hem alleen licht aan.' },
  { kort: 'Knie hoog en hou vast', naam: 'Knie hoog, hand los boven de stoel', props: [stoel(338, -1)], tr: ['knN', 0, 1], fr: [
      f(st({ aF: T(338, 196, -1) }), 1.5, 1, 'Sta recht', 0), f(st({ aF: T(338, 196, -1), lN: T(366, 88, 1), fN: -10 }), 1.8, 5, 'Hou vast', 1)],
    stap: ['Sta naast de stoel, je hand net boven de leuning.', 'Til je knie tot heuphoogte.', 'Hou vast en grijp de stoel als je wankelt.'], fout: 'Je hangt achterover. Maak je lang en blijf recht.' }] },

openboek: { naam: 'Open boek', groep: 'Mobiliteit', mat: [], kant: ['Op je rechterzij', 'Op je linkerzij'], feel: 'borst en bovenrug', boven: 1,
  v: [0, 1, 2].map(n => {
    const b = o => Object.assign({ h: [320, 200], t: 180, hd: 180, lN: A(-84, 4), lF: A(-90, -2), aF: A(-90, -90), aN: A(-90, -90, 1), fN: -88, fF: -88, fk: 0 }, o);
    const eind = n === 0 ? b({ aN: { a: [-90, -90], k: -.75, k2: .55 }, fk: .9 }) : b({ aN: A(-90, -90, -1, -1), fk: 1 });
    if (n === 0) return { naam: 'Open boek met hand op je schouder', topview: 1, flip: 1, tro: [34, 0], vast: [104, -326, 392, 312], props: [{ k: 'matboven', x: 120, y: 30, w: 360, h: 280 }], tr: ['elN', 0, 1], fr: [
      f(b({ aN: { a: [-90, -90], k: .75, k2: -.55 } }), 2.2, .6, 'Sluit', 2), f(eind, 2.4, 1.4, 'Open', 1)],
      stap: ['Lig op je zij, knieën gebogen, hand op je schouder.', 'Draai je elleboog open naar achter.', 'Kijk mee en kom traag terug.'], fout: 'Je knieën komen los van elkaar. Hou ze samen.' };
    return { naam: n === 1 ? 'Open boek' : 'Open boek met lang vasthouden', topview: 1, flip: 1, tro: [34, 0], vast: [104, -326, 392, 312], props: [{ k: 'matboven', x: 120, y: 30, w: 360, h: 280 }], tr: ['haN', 0, 1], fr: [
      f(b({ aN: A(-90, -90, 1, 1) }), 2.4, .6, 'Sluit', 2), f(eind, 2.6, n === 1 ? 1.4 : 5, n === 1 ? 'Open' : 'Open en adem', 1)],
      stap: ['Lig op je zij, knieën gebogen, armen voor je.', 'Draai je bovenste arm open naar de andere kant.', n === 1 ? 'Kijk je hand na en kom traag terug.' : 'Adem 2 keer rustig uit en kom terug.'], fout: 'Je knieën komen los van elkaar. Hou ze samen.' }; }) },

/* ================= SESSIE B ================= */
brug: { naam: 'Heupbrug', groep: 'Benen en billen', mat: [], load: 'elastiek', loadTxt: 'Elastiek net boven je knieën', feel: 'billen en achterkant van je benen',
  v: [
  { naam: 'Kleine heupbrug', tr: ['h', 0, 1], props: [mat(130, 300)], fr: [
      f(rug(), 1.8, .6, 'Zak traag', 2), f(rug({ h: [293, 52], t: 199 }), 1.6, .8, 'Til je heupen', 1)],
    stap: ['Lig op je rug, voeten plat, knieën gebogen.', 'Duw in je hielen en til je heupen een beetje.', 'Zak traag terug.'], fout: 'Je duwt met je nek. Laat je hoofd rustig liggen.' },
  { naam: 'Heupbrug', tr: ['h', 0, 1], band: 'knie', props: [mat(130, 300)], fr: [
      f(rug(), 2, .5, 'Zak traag', 2), f(rug({ h: [286, 73], t: 212 }), 1.8, 1, 'Til en knijp', 1)],
    stap: ['Lig op je rug, voeten plat, knieën gebogen.', 'Til je heupen tot je lijf een rechte lijn is.', 'Knijp je billen samen en zak traag terug.'], fout: 'Je trekt je rug hol. Stop bij de rechte lijn.' },
  { kort: 'Heupen hoog, voeten om de beurt los', naam: 'Heupbrug met voetje lichten', tr: ['anN', 1, 2], band: 'knie', props: [mat(130, 300)], fr: [
      f(rug(), 2, .5, 'Zak traag', 2), f(rug({ h: [286, 73], t: 212 }), 1.6, .5, 'Til je heupen', 0),
      f(rug({ h: [286, 73], t: 212, lN: T(368, 40, 1) }), .8, .7, 'Rechtervoet los', 1), f(rug({ h: [286, 73], t: 212 }), .8, .3, 'Zet neer', 1),
      f(rug({ h: [286, 73], t: 212, lF: T(368, 40, 1) }), .8, .7, 'Linkervoet los', 1), f(rug({ h: [286, 73], t: 212 }), .8, .3, 'Zet neer', 1)],
    stap: ['Til je heupen tot je lijf een rechte lijn is.', 'Til om de beurt één voet een beetje op.', 'Zet beide voeten neer en zak traag.'], fout: 'Eén heup zakt weg. Hou ze even hoog.' }] },

bandroei: { naam: 'Zittend roeien', groep: 'Bovenlichaam', mat: [], load: 'elastiek', loadTxt: 'Elastiek rond je voeten', feel: 'bovenrug, tussen je schouderbladen',
  v: [
  { naam: 'Roeien zonder elastiek, knieën gebogen', tr: ['elN', 0, 1], props: [mat(170, 260)], geenload: 1, fr: [
      f({ h: [230, 22], lN: T(318, 9, 1), lF: T(318, 9, 1), aN: T(324, 104, -1), aF: T(324, 104, -1) }, 1.8, .4, 'Armen naar voor', 2),
      f({ h: [230, 22], lN: T(318, 9, 1), lF: T(318, 9, 1), aN: T(250, 88, -1), aF: T(250, 88, -1) }, 1.6, 1, 'Trek naar achter', 1)],
    stap: ['Zit rechtop op de mat, knieën gebogen.', 'Trek je ellebogen naar achter, langs je lijf.', 'Strek je armen traag weer uit.'], fout: 'Je zakt in elkaar. Maak je rug lang.' },
  { naam: 'Zittend roeien', tr: ['elN', 0, 1], band: 'voet', props: [mat(170, 260)], fr: [
      f({ h: [230, 22], lN: T(362, 13, 1), lF: T(362, 13, 1), fN: 82, fF: 82, aN: T(322, 84, -1), aF: T(322, 84, -1) }, 2, .4, 'Laat traag los', 2),
      f({ h: [230, 22], lN: T(362, 13, 1), lF: T(362, 13, 1), fN: 82, fF: 82, aN: T(252, 82, -1), aF: T(252, 82, -1) }, 1.6, 1, 'Trek naar achter', 1)],
    stap: ['Zit rechtop, benen licht gebogen voor je.', 'Trek je ellebogen naar achter, langs je lijf.', 'Laat je armen traag weer naar voor gaan.'], fout: 'Je leunt achterover. Alleen je armen bewegen.' },
  { naam: 'Zittend roeien met 3 tellen vasthouden', tr: ['elN', 0, 1], band: 'voet', props: [mat(170, 260)], fr: [
      f({ h: [230, 22], lN: T(362, 13, 1), lF: T(362, 13, 1), fN: 82, fF: 82, aN: T(322, 84, -1), aF: T(322, 84, -1) }, 2.4, .3, 'Laat traag los', 2),
      f({ h: [230, 22], lN: T(362, 13, 1), lF: T(362, 13, 1), fN: 82, fF: 82, aN: T(246, 82, -1), aF: T(246, 82, -1) }, 1.6, 3, 'Trek en hou vast', 1)],
    stap: ['Neem het elastiek korter vast, zit rechtop.', 'Trek naar achter en hou 3 tellen vast.', 'Laat je armen traag weer naar voor gaan.'], fout: 'Je trekt je schouders op. Hou ze laag.' }] },

deadbug: { naam: 'Dead bug', groep: 'Rug en core', mat: [], feel: 'diepe buikspieren',
  v: (() => { const d = o => rug(Object.assign({ lN: T(376, 102, 1), lF: T(376, 102, 1), aN: A(90, 90), aF: A(90, 90), fN: 60, fF: 60 }, o)); return [
  { kort: 'Tik de mat, dan wissel', naam: 'Tenen tikken', tr: ['anN', 0, 1], props: [mat(130, 320)], fr: [
      f(d({ aN: A(-6, 0), aF: A(-6, 0) }), 1.5, .3, 'Terug', 2), f(d({ aN: A(-6, 0), aF: A(-6, 0), lN: T(388, 18, 1), fN: 20 }), 1.8, .3, 'Tik de mat', 1),
      f(d({ aN: A(-6, 0), aF: A(-6, 0) }), 1.5, .3, 'Terug', 2), f(d({ aN: A(-6, 0), aF: A(-6, 0), lF: T(388, 18, 1), fF: 20 }), 1.8, .3, 'Ander been', 1)],
    stap: ['Lig op je rug, knieën boven je heupen.', 'Tik traag met één voet op de mat.', 'Breng je been terug en wissel.'], fout: 'Je onderrug komt los. Duw hem zacht in de mat.' },
  { kort: 'Laat zakken, dan wissel', naam: 'Arm en been laten zakken', tr: [['haF', 0, 1], ['anN', 0, 1]], props: [mat(90, 360)], fr: [
      f(d(), 1.6, .3, 'Terug', 2), f(d({ lN: T(392, 18, 1), fN: 20, aF: A(162, 162) }), 2, .5, 'Laat zakken', 1),
      f(d(), 1.6, .3, 'Terug', 2), f(d({ lF: T(392, 18, 1), fF: 20, aN: A(162, 162) }), 2, .5, 'Andere kant', 1)],
    stap: ['Lig op je rug, armen en knieën omhoog.', 'Laat één arm en het andere been zakken.', 'Kom terug en wissel van kant.'], fout: 'Je onderrug komt los. Duw hem zacht in de mat.' },
  { kort: 'Strek je been, dan wissel', naam: 'Dead bug met gestrekt been', tr: [['haF', 0, 1], ['anN', 0, 1]], props: [mat(90, 390)], fr: [
      f(d(), 1.8, .3, 'Terug', 2), f(d({ lN: T(448, 40, 1), fN: 60, aF: A(162, 162) }), 2.4, .8, 'Strek je been', 1),
      f(d(), 1.8, .3, 'Terug', 2), f(d({ lF: T(448, 40, 1), fF: 60, aN: A(162, 162) }), 2.4, .8, 'Andere kant', 1)],
    stap: ['Lig op je rug, armen en knieën omhoog.', 'Strek één been net boven de mat, met de andere arm.', 'Kom terug en wissel van kant.'], fout: 'Je onderrug komt los. Hou je been dan wat hoger.' }]; })() },

tandem: { naam: 'Voet voor voet staan', groep: 'Evenwicht', mat: [], muur: 1, hou: 1, kant: ['Rechtervoet voor', 'Linkervoet voor'], feel: 'enkels en buik', tip: 'Sta met je zij naast een muur.',
  v: [
  { naam: 'Voeten half voor elkaar', props: [{ k: 'achtermuur', x: 60, w: 480 }, { k: 'voeten', n: 0 }], fr: [
      f(st({ aF: T(352, 196, -1) }), 1.5, 1, 'Sta recht', 0), f(st({ h: [306, 160], aF: T(352, 196, -1), lN: T(322, 8, 1), lF: T(296, 8, 1) }), 1.5, 5, 'Hou vast', 1)],
    stap: ['Sta naast de muur, één hand tegen de muur.', 'Zet één voet een halve voet naar voor.', 'Kijk recht vooruit en hou vast.'], fout: 'Je houdt je adem in. Blijf rustig ademen.' },
  { naam: 'Hiel tegen tenen', props: [{ k: 'achtermuur', x: 60, w: 480 }, { k: 'voeten', n: 1 }], fr: [
      f(st({ aF: T(352, 196, -1) }), 1.5, 1, 'Sta recht', 0), f(st({ h: [306, 158], aF: T(352, 196, -1), lN: T(328, 8, 1), lF: T(288, 8, 1) }), 1.5, 5, 'Hou vast', 1)],
    stap: ['Sta naast de muur, vingers licht tegen de muur.', 'Zet je hiel vlak voor de tenen van je andere voet.', 'Kijk recht vooruit en hou vast.'], fout: 'Je kijkt naar beneden. Kies een punt recht voor je.' },
  { naam: 'Hiel tegen tenen, handen los', props: [{ k: 'achtermuur', x: 60, w: 480 }, { k: 'voeten', n: 1 }], fr: [
      f(st({ aF: T(352, 196, -1), aN: A(-90, -75) }), 1.5, 1, 'Sta recht', 0), f(st({ h: [306, 158], aF: A(-70, 10), aN: A(-110, -10), lN: T(328, 8, 1), lF: T(288, 8, 1) }), 1.5, 5, 'Hou vast', 1)],
    stap: ['Sta vlak naast de muur.', 'Zet je hiel vlak voor de tenen van je andere voet.', 'Haal je hand van de muur en hou vast.'], fout: 'Je staat te ver van de muur. Blijf binnen handbereik.' }] },

roller: { naam: 'Bovenrug op de foamroller', groep: 'Mobiliteit', mat: ['foamroller'], feel: 'bovenrug en borst', tip: 'De roller ligt onder je schouderbladen, nooit onder je onderrug of nek.',
  v: (() => { const r = o => rug(Object.assign({ h: [312, 21], t: 161, hd: 158, aN: T(196, 74, -1), aF: T(196, 74, -1), lN: T(388, 9, 1), lF: T(388, 9, 1) }, o)), pr = [mat(130, 320), { k: 'roller', x: 243, r: 14 }]; return [
  { naam: 'Rustig liggen op de roller', props: pr, tr: ['hd', 0, 1], fr: [
      f(r({ hd: 140, aN: T(204, 84, -1), aF: T(204, 84, -1) }), 2.5, 1, 'Adem in', 1), f(r(), 2.5, 1.5, 'Adem uit', 2)],
    stap: ['Leg de roller dwars onder je schouderbladen.', 'Billen op de mat, handen achter je hoofd.', 'Adem rustig en laat je bovenrug zakken.'], fout: 'De roller ligt te laag. Hij blijft onder je schouderbladen.' },
  { naam: 'Bovenrug strekken over de roller', props: pr, tr: ['hd', 0, 1], fr: [
      f(r({ t: 159, hd: 138, c: 4, aN: T(204, 88, -1), aF: T(204, 88, -1) }), 2.2, .5, 'Kom terug', 2), f(r({ t: 168, c: -11, hd: 188, aN: T(188, 42, -1), aF: T(188, 42, -1) }), 2.6, 1.2, 'Leun achterover', 1)],
    stap: ['Leg de roller dwars onder je schouderbladen.', 'Steun je hoofd en leun traag achterover.', 'Kom rustig terug, je billen blijven op de mat.'], fout: 'Je trekt je onderrug hol. Beweeg alleen je bovenrug.' },
  { naam: 'Bovenrug rollen', props: pr, tr: ['h', 0, 1], fr: [
      f(r({ h: [300, 40], t: 171, hd: 165, aN: T(178, 78, -1), aF: T(178, 78, -1) }), 2.6, .3, 'Rol omhoog', 1), f(r({ h: [328, 40], t: 171, hd: 165, aN: T(206, 78, -1), aF: T(206, 78, -1) }), 2.6, .3, 'Rol omlaag', 2)],
    stap: ['Roller onder je schouderbladen, til je heupen op.', 'Duw met je voeten en rol een klein stukje.', 'Rol alleen tussen je schouderbladen heen en weer.'], fout: 'Je rolt tot je onderrug of nek. Hou het klein.' }]; })() },

/* ================= SESSIE C ================= */
hinge: { naam: 'Heupscharnier', groep: 'Benen en rug', mat: [], load: 'gewicht', loadTxt: '1 gewicht in elke hand', feel: 'achterkant van je benen en billen',
  v: [
  { naam: 'Kleine buiging, handen op je benen', props: [], tr: ['haN', 0, 1], fr: [
      f(st({ aN: T(318, 160, -1), aF: T(318, 160, -1) }), 1.8, .5, 'Kom recht', 2), f({ h: [272, 154], t: 56, hd: 62, aN: T(312, 118, -1), aF: T(312, 118, -1) }, 2.2, .4, 'Billen naar achter', 1)],
    stap: ['Sta recht, handen op je bovenbenen.', 'Duw je billen naar achter, handen glijden tot je knie.', 'Duw je heupen naar voor en kom recht.'], fout: 'Je buigt vooral je knieën. De beweging zit in je heupen.' },
  { naam: 'Heupscharnier', w: '2', props: [], tr: ['h', 0, 1], fr: [
      f(st({ aN: A(-88, -82), aF: A(-88, -82) }), 1.8, .5, 'Kom recht', 2), f({ h: [256, 148], t: 32, hd: 38, aN: A(-94, -92), aF: A(-94, -92) }, 2.4, .4, 'Billen naar achter', 1)],
    stap: ['Sta recht, knieën licht gebogen.', 'Duw je billen naar achter, je rug blijft recht.', 'Duw je heupen naar voor en kom recht.'], fout: 'Je rug wordt bol. Maak je borst breed en kijk schuin voor je.' },
  { naam: 'Heupscharnier met één voet naar achter', w: '2', props: [], tr: ['h', 0, 1], fr: [
      f(st({ lF: T(262, 20, 1), fF: -50, aN: A(-88, -82), aF: A(-88, -82) }), 1.8, .5, 'Kom recht', 2), f({ h: [256, 148], t: 32, hd: 38, lF: T(250, 20, 1), fF: -50, aN: A(-94, -92), aF: A(-94, -92) }, 2.4, .4, 'Billen naar achter', 1)], kant: ['Rechtervoet voor', 'Linkervoet voor'],
    stap: ['Zet één voet wat naar achter, op je tenen.', 'Duw je billen naar achter, je rug blijft recht.', 'Duw in je voorste voet en kom recht.'], fout: 'Je leunt op je achterste voet. Je voorste been doet het werk.' }] },

druk: { naam: 'Schouderdruk', groep: 'Bovenlichaam', mat: ['stoel'], load: 'gewicht', loadTxt: '1 gewicht in elke hand', feel: 'schouders en bovenarmen',
  v: [
  { naam: 'Zittend schuin naar voor duwen', props: [stoel(222, -1)], tr: ['haN', 0, 1], fr: [
      f(zit({ aN: A(-62, 78), aF: A(-62, 78) }), 1.8, .5, 'Laat zakken', 2), f(zit({ aN: A(38, 42), aF: A(38, 42) }), 1.6, .6, 'Duw schuin omhoog', 1)],
    stap: ['Zit rechtop, handen naast je schouders.', 'Duw je handen schuin naar voor en omhoog.', 'Laat je handen traag zakken.'], fout: 'Je trekt je schouders naar je oren. Hou je nek lang.' },
  { naam: 'Zittende schouderdruk', w: '2', props: [stoel(222, -1)], tr: ['haN', 0, 1], fr: [
      f(zit({ aN: A(-62, 82), aF: A(-62, 82) }), 1.8, .5, 'Laat zakken', 2), f(zit({ aN: A(72, 86), aF: A(72, 86) }), 1.6, .6, 'Duw omhoog', 1)],
    stap: ['Zit rechtop, handen naast je schouders.', 'Duw je handen recht omhoog.', 'Laat je handen traag zakken.'], fout: 'Je trekt je rug hol. Span je buik licht op.' },
  { naam: 'Staande schouderdruk', w: '2', props: [], tr: ['haN', 0, 1], fr: [
      f(st({ aN: A(-62, 82), aF: A(-62, 82) }), 1.8, .5, 'Laat zakken', 2), f(st({ aN: A(72, 86), aF: A(72, 86) }), 1.6, .6, 'Duw omhoog', 1)],
    stap: ['Sta recht, handen naast je schouders.', 'Span je buik en billen, duw recht omhoog.', 'Laat je handen traag zakken.'], fout: 'Je leunt achterover. Hou je ribben laag.' }] },

zijplank: { naam: 'Zijplank op de knieën', groep: 'Rug en core', mat: [], kant: ['Steun op je rechterarm', 'Steun op je linkerarm'], feel: 'zijkant van je buik en heup',
  v: (() => { const z = o => Object.assign({ h: [312, 20], t: 153, hd: 150, fk: 1, aF: A(-90, 188, 1, .55), aN: A(-24, -30), lN: A(-6, 20, 1, .45), lF: A(-6, 14, 1, .45), fN: 20, fF: 20 }, o);
    const hoog = o => z(Object.assign({ h: [314, 44], t: 168, hd: 166, aN: A(-14, -18), lN: A(-22, 14, 1, .45), lF: A(-22, 8, 1, .45) }, o)), pr = [mat(130, 320)]; return [
  { naam: 'Heup optillen en zakken', props: pr, tr: ['h', 0, 1], fr: [
      f(z(), 1.8, .6, 'Zak traag', 2), f(hoog(), 1.8, 1, 'Til je heup', 1)],
    stap: ['Lig op je zij, steun op je onderarm, knieën gebogen.', 'Til je heup van de mat.', 'Zak traag terug.'], fout: 'Je hangt in je schouder. Duw de vloer weg.' },
  { kort: 'Til je heup en hou vast', naam: 'Zijplank vasthouden', props: pr, tr: ['h', 0, 1], fr: [
      f(z(), 1.8, 1.2, 'Rust even', 2), f(hoog(), 1.8, 6, 'Hou vast', 1)],
    stap: ['Lig op je zij, elleboog onder je schouder.', 'Til je heup en hou 6 tellen vast.', 'Zak, rust even en herhaal.'], fout: 'Je heup zakt weg. Hou een rechte lijn van knie tot hoofd.' },
  { kort: 'Heup hoog, dan been omhoog', naam: 'Zijplank met been omhoog', props: pr, tr: ['anN', 1, 2], fr: [
      f(z({ lN: A(-8, -4, 1, 1), fN: 10 }), 1.8, 1, 'Zak en rust', 2), f(hoog({ lN: A(-16, -14, 1, 1), fN: 10 }), 1.8, .5, 'Til je heup', 0), f(hoog({ lN: A(10, 12, 1, 1), fN: 24 }), 1.4, 1.5, 'Been omhoog', 1), f(hoog({ lN: A(-16, -14, 1, 1), fN: 10 }), 1.4, .5, 'Been omlaag', 1)],
    stap: ['Til je heup, je bovenste been is gestrekt.', 'Til je bovenste been op en laat het zakken.', 'Zak, rust even en herhaal.'], fout: 'Je rolt achterover. Hou je heupen boven elkaar.' }]; })() },

zijbeen: { naam: 'Been zijwaarts heffen', groep: 'Evenwicht', mat: ['stoel'], kant: BEEN, feel: 'zijkant van je heup', tip: 'Sta naast de leuning en hou ze vast.',
  v: (() => { const z = o => Object.assign({ h: [300, 160], aN: A(-100, -88), aF: T(376, 176, 1), lN: A(-94, -91), lF: A(-86, -89) }, o), pr = [stoel(380, -1)]; return [
  { naam: 'Voet opzij tikken', front: 1, props: pr, tr: ['anN', 0, 1], fr: [
      f(z(), 1.4, .4, 'Terug', 2), f(z({ lN: A(-111, -111) }), 1.4, .5, 'Tik opzij', 1)],
    stap: ['Sta naast de stoel, hand op de leuning.', 'Tik met je voet opzij op de grond.', 'Breng je voet traag terug.'], fout: 'Je leunt mee opzij. Blijf rechtop staan.' },
  { naam: 'Been zijwaarts heffen', front: 1, props: pr, tr: ['anN', 0, 1], fr: [
      f(z(), 1.6, .4, 'Laat zakken', 2), f(z({ lN: A(-126, -126) }), 1.6, .8, 'Hef opzij', 1)],
    stap: ['Sta naast de stoel, hand op de leuning.', 'Hef je been opzij, je tenen wijzen naar voor.', 'Laat traag zakken.'], fout: 'Je leunt mee opzij. Hef liever lager en blijf recht.' },
  { naam: 'Been heffen en 3 tellen vasthouden', front: 1, props: pr, tr: ['anN', 0, 1], fr: [
      f(z({ aF: A(-55, -10) }), 1.8, .3, 'Laat zakken', 2), f(z({ aF: A(-55, -10), lN: A(-126, -126) }), 1.6, 3, 'Hef en hou vast', 1)],
    stap: ['Sta naast de stoel, je hand net boven de leuning.', 'Hef je been opzij en hou 3 tellen vast.', 'Laat traag zakken en grijp de stoel als je wankelt.'], fout: 'Je gaat te snel. Traag werkt beter.' }]; })() },

katkoe: { naam: 'Kat-koe', groep: 'Mobiliteit', mat: [], feel: 'je hele rug, soepel',
  v: [
  { naam: 'Kat-koe op de stoel', mat: ['stoel'], props: [stoel(222, -1)], tr: ['hd', 1, 0], fr: [
      f(zit({ t: 86, c: -10, hd: 112, aN: T(320, 104, -1), aF: T(320, 104, -1) }), 2.4, .6, 'Borst vooruit', 2), f(zit({ t: 72, c: 17, hd: 28, aN: T(320, 104, -1), aF: T(320, 104, -1) }), 2.4, .6, 'Maak je rug bol', 1)],
    stap: ['Zit vooraan op de stoel, handen op je knieën.', 'Maak je rug bol en laat je hoofd zakken.', 'Maak je lang en duw je borst naar voor.'], fout: 'Je gaat te snel. Beweeg op je ademhaling.' },
  { naam: 'Kat-koe', props: [mat(120, 270)], tr: ['hd', 1, 0], fr: [
      f(vier({ c: -14, hd: 46 }), 2.4, .6, 'Borst vooruit', 2), f(vier({ c: 24, hd: -48 }), 2.4, .6, 'Maak je rug bol', 1)],
    stap: ['Steun op handen en knieën.', 'Maak je rug bol en laat je hoofd hangen.', 'Laat je buik zakken en kijk naar voor.'], fout: 'Je gaat te snel. Beweeg op je ademhaling.' },
  { kort: 'Bol, hol, dan billen naar je hielen', naam: 'Kat-koe en billen naar je hielen', props: [mat(110, 300)], tr: ['h', 2, 3], fr: [
      f(vier(), 1.8, .2, 'Kom terug', 2), f(vier({ c: -14, hd: 46 }), 2, .5, 'Borst vooruit', 1), f(vier({ c: 24, hd: -48 }), 2.2, .5, 'Maak je rug bol', 0),
      f(vier({ h: [172, 57], t: -1, hd: -20, c: 8, aN: T(352, 8, 1), aF: T(352, 8, 1) }), 2.4, 1.2, 'Billen naar je hielen', 2)],
    stap: ['Maak je rug bol, op handen en knieën.', 'Laat je buik zakken en kijk naar voor.', 'Zak met je billen naar je hielen en kom terug.'], fout: 'Je houdt je adem in. Adem uit als je zakt.' }] },
};

/* ================= OPWARMING ================= */
const WARM = {
marcheren: { naam: 'Marcheren op de plaats', v1: { tr: ['knN', 0, 1], props: [], fr: [
    f(st({ lN: T(300, 8, 1), aN: A(-120, -50), aF: A(-60, 10) }), .45, .05, 'Stap rustig', 0), f(st({ lN: T(334, 78, 1), fN: -15, aN: A(-120, -50), aF: A(-60, 10) }), .45, .1, 'Stap rustig', 1),
    f(st({ lN: T(300, 8, 1), aN: A(-60, 10), aF: A(-120, -50) }), .45, .05, 'Stap rustig', 0), f(st({ lF: T(334, 78, 1), fF: -15, aN: A(-60, 10), aF: A(-120, -50) }), .45, .1, 'Stap rustig', 1)],
  stap: ['Sta recht en stap op de plaats.', 'Til je knieën rustig op, zwaai je armen mee.'], fout: 'Zet je voeten zacht neer.' } },
schouders: { naam: 'Schouders rollen', v1: { front: 1, tr: [['shN', 0, 1], ['shF', 0, 1]], props: [], fr: [
    f({ h: [300, 160], aN: A(-100, -88), aF: A(-80, -92), lN: A(-94, -91), lF: A(-86, -89), su: -5 }, 1.2, .3, 'Naar beneden', 1), f({ h: [300, 160], aN: A(-104, -90), aF: A(-76, -90), lN: A(-94, -91), lF: A(-86, -89), su: 13 }, 1.2, .2, 'Omhoog', 0)],
  stap: ['Trek je schouders op naar je oren.', 'Rol ze naar achter en naar beneden.'], fout: 'Laat je armen los hangen.' } },
armen: { naam: 'Armen omhoog', v1: { front: 1, tr: [['haN', 0, 1], ['haF', 0, 1]], props: [], fr: [
    f({ h: [300, 160], aN: A(-104, -94), aF: A(-76, -86), lN: A(-96, -91), lF: A(-84, -89) }, 2, .3, 'Adem uit', 1), f({ h: [300, 160], aN: A(-248, -262), aF: A(68, 82), lN: A(-96, -91), lF: A(-84, -89) }, 2, .4, 'Adem in', 0)],
  stap: ['Adem in en breng je armen opzij omhoog.', 'Adem uit en laat ze zakken.'], fout: 'Hou je schouders laag.' } },
minisquat: { naam: 'Kleine kniebuigingen', v1: { tr: ['h', 0, 1], props: [], fr: [
    f(st({ aN: A(-60, -10), aF: A(-60, -10) }), 1.3, .2, 'Kom recht', 1), f({ h: [262, 124], t: 66, hd: 80, aN: A(-5, 5), aF: A(-5, 5) }, 1.5, .2, 'Zak een beetje', 0)],
  stap: ['Zak een klein beetje door je knieën.', 'Kom weer rustig recht.'], fout: 'Duw je billen naar achter, niet je knieën naar voor.' } },
hielen: { naam: 'Hielen heffen bij de muur', v1: { tr: ['h', 0, 1], props: [muur(388)], fr: [
    f(st({ aN: T(384, 212, -1), aF: T(384, 212, -1) }), 1.4, .2, 'Zak traag', 1), f(st({ h: [306, 180], aN: T(384, 222, -1), aF: T(384, 222, -1), lN: T(303, 28, 1), lF: T(303, 28, 1), fN: -46, fF: -46 }), 1.2, .5, 'Op je tenen', 0)],
  stap: ['Handen tegen de muur, kom op je tenen.', 'Zak traag terug op je hielen.'], fout: 'Blijf recht, leun niet op de muur.' } },
};
/* ================= STRETCHEN ================= */
const STRETCH = {
hamstring: { naam: 'Achterkant van je been', kant: BEEN, v1: { props: [mat(130, 310)], tr: ['anN', 0, 1], fr: [
    f(rug({ lN: T(348, 86, 1), fN: 40, aN: T(280, 74, 1), aF: T(280, 74, 1) }), 1.8, .8, 'Hou je been vast', 0), f(rug({ lN: T(318, 168, 1), fN: 20, aN: T(284, 78, 1), aF: T(284, 78, 1) }), 2.4, 6, 'Hou vast en adem', 1)],
  stap: ['Lig op je rug en hou één been achter je dij vast.', 'Strek je knie tot je een zachte rek voelt.'], fout: 'Trek niet tot het pijn doet.' } },
knieborst: { naam: 'Knieën naar je borst', v1: { props: [mat(130, 300)], tr: ['knN', 0, 1], fr: [
    f(rug({ aN: T(290, 40, 1), aF: T(290, 40, 1) }), 2, .8, 'Neem je knieën vast', 0), f(rug({ lN: T(316, 56, 1), lF: T(316, 56, 1), fN: 20, fF: 20, aN: T(262, 84, 1), aF: T(262, 84, 1) }), 2.2, 6, 'Hou vast en adem', 1)],
  stap: ['Lig op je rug en neem je knieën vast.', 'Trek ze zacht naar je borst en adem uit.'], fout: 'Hou je hoofd op de mat.' } },
kind: { naam: 'Billen naar je hielen', v1: { props: [mat(110, 300)], tr: ['h', 0, 1], fr: [
    f(vier(), 2, .8, 'Handen en knieën', 0), f(vier({ h: [172, 57], t: -1, hd: -20, c: 8, aN: T(352, 8, 1), aF: T(352, 8, 1) }), 2.4, 6, 'Hou vast en adem', 1)],
  stap: ['Steun op handen en knieën.', 'Zak met je billen naar je hielen, armen lang.'], fout: 'Laat je schouders zacht zakken.' } },
kuit: { naam: 'Kuit bij de muur', kant: BEEN, kantTxt: 'achteraan', v1: { props: [muur(404)], tr: ['h', 0, 1], fr: [
    f({ h: [300, 158], t: 86, aN: T(400, 208, -1), aF: T(400, 208, -1), lN: T(262, 8, 1), lF: T(330, 8, 1) }, 1.8, .8, 'Eén been naar achter', 0), f({ h: [312, 146], t: 78, aN: T(400, 208, -1), aF: T(400, 208, -1), lN: T(245, 8, 1), lF: T(334, 8, 1) }, 2.2, 6, 'Hou vast en adem', 1)],
  stap: ['Handen tegen de muur, één been naar achter.', 'Buig je voorste knie, je achterste hiel blijft op de grond.'], fout: 'Je voeten wijzen recht naar voor.' } },
heupbuiger: { naam: 'Voorkant van je heup', kant: BEEN, kantTxt: 'achteraan', v1: { props: [mat(160, 260)], tr: ['h', 0, 1], fr: [
    f({ h: [282, 90], lN: T(206, 12, 1), fN: 180, lF: T(352, 8, 1), aN: T(340, 100, -1), aF: T(340, 100, -1) }, 1.8, .8, 'Kniel met één been', 0), f({ h: [304, 84], t: 93, lN: T(206, 12, 1), fN: 180, lF: T(352, 8, 1), aN: T(362, 96, -1), aF: T(362, 96, -1) }, 2.2, 6, 'Hou vast en adem', 1)],
  stap: ['Kniel op één knie, je andere voet staat vooraan.', 'Schuif je heupen naar voor, je lijf blijft recht.'], fout: 'Trek je rug niet hol.' } },
};
/* eerst alles rechtstaand, dan alles op de mat: zo min mogelijk opstaan en gaan liggen */
const SESSIES = {
  A: { oef: ['squat', 'roeien', 'eenbeen', 'birddog', 'openboek'], stretch: [['hamstring', 0], ['hamstring', 1], ['knieborst'], ['kind']] },
  B: { oef: ['tandem', 'brug', 'bandroei', 'deadbug', 'roller'], stretch: [['heupbuiger', 0], ['heupbuiger', 1], ['kuit', 0], ['kuit', 1]] },
  C: { oef: ['hinge', 'druk', 'zijbeen', 'zijplank', 'katkoe'], stretch: [['heupbuiger', 0], ['heupbuiger', 1], ['knieborst'], ['kind']] },
};
/* Vervanging bij pijn: beweging die die streek ontziet, zonder extra materiaal */
const VERVANG = { rug: ['schouders', 'hielen', 'marcheren'], been: ['armen', 'schouders'], arm: ['hielen', 'minisquat', 'marcheren'], anders: ['marcheren', 'schouders', 'armen'] };
