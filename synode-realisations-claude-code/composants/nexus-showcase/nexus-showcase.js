/*!
 * Nexus by Synode — showcase produit animé (desktop + mobile)
 * Toute l'interface est reconstruite en HTML/CSS/SVG. Aucune capture d'écran n'est utilisée.
 * API : const s = NexusShowcase.mount(element, { logo, controls, autoplay });
 *       s.play(); s.pause(); s.restart(); s.destroy();
 */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------ icônes (tracés Lucide) */
  const P = {
    grid: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    userCheck: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
    phoneCall: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M14.05 2a9 9 0 0 1 8 7.94"/><path d="M14.05 6A5 5 0 0 1 18 10"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    phoneMissed: '<path d="m16 2 6 6"/><path d="m22 2-6 6"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    phoneFwd: '<path d="m18 2 4 4-4 4"/><path d="M14 6h8"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    mailCheck: '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m16 19 2 2 4-4"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M12 18V5"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
    down: '<circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="m8 12 4 4 4-4"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    upRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    sliders: '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    chevRight: '<path d="m9 18 6-6-6-6"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    thumbUp: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
    thumbDown: '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'
  };
  const ic = (n, cls) => `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

  /* ------------------------------------------------------------------ données fictives (références) */
  const DATA = {
    stats: [
      { k: 'Total leads', v: 37, s: 'Dans votre base de prospection', i: 'users' },
      { k: 'Leads qualifiés', v: 15, s: 'Score ICP supérieur ou égal à 70', i: 'userCheck' },
      { k: 'Leads contactés', v: 3, s: 'Statut contacté', i: 'mailCheck' },
      { k: 'Jobs en cours', v: 0, s: 'En cours de traitement', i: 'search' }
    ],
    repartition: [
      ['Site à analyser', 1, 'globe'], ['Analyse IA en cours', 1, 'brain'],
      ['À appeler', 11, 'phoneCall'], ['Exclu', 2, 'ban'],
      ['Faible priorité', 4, 'down'], ['Téléphone uniquement', 6, 'phone'],
      ['Prêt à envoyer', 8, 'send'], ['Contacté', 3, 'mailCheck'],
      ['Email envoyé · à relancer', 1, 'mail']
    ],
    outreach: [['Prêts à envoyer', 18, ''], ['À réconcilier', 0, ''], ['En revue', 0, 'ko'], ['Échec génération', 0, 'ko']],
    status: {
      call: ['À appeler', 'phoneCall'], ai: ['Analyse IA en cours', 'brain'], site: ['Site à analyser', 'globe'],
      phone: ['Téléphone uniquement', 'phone'], sent: ['Email envoyé', 'send']
    },
    leads: [
      { i: 'CE', n: 'Centre Médical des Étangs', s: 'Centre médical', c: 'Ixelles', w: 'centre-medical-des-etangs.example', cn: 'Anne Verbeke', ce: 'info@centre-medical-des-etangs.example', icp: 78, st: 'call', d: '28/11/26 16:05' },
      { i: 'GE', n: 'Gestion Locative Brugmann', s: 'Société de gestion immobilière', c: 'Uccle', w: 'gestion-locative-brugmann.example', cn: '', ce: 'info@gestion-locative-brugmann.example', icp: null, st: 'ai', d: '28/11/26 16:05' },
      { i: 'CA', n: 'Cabinet Fiscal Montjoie', s: 'Expert-comptable', c: 'Uccle', w: 'cabinet-fiscal-montjoie.example', cn: '', ce: '', icp: null, st: 'site', d: '28/11/26 16:05' },
      { i: 'CO', n: 'Courtage Delmotte Assurances', s: 'Courtier d’assurances', c: 'Anderlecht', w: 'courtage-delmotte-assurances.example', cn: 'Isabelle Delmotte', ce: 'isabelle@courtage-delmotte-assurances.example', icp: 80, st: 'call', d: '27/11/26 16:40' },
      { i: 'ME', n: 'Menuiserie Pirard', s: 'Entreprise de construction', c: 'Evere', w: '', cn: '', ce: '', icp: null, st: 'phone', d: '27/11/26 16:40' },
      { i: 'RÉ', n: 'Rénovation Dewolf & Fils', s: 'Entreprise de construction', c: 'Watermael-Boitsfort', w: 'renovation-dewolf-et-fils.example', cn: 'Kevin Dewolf', ce: 'info@renovation-dewolf-et-fils.example', icp: 74, st: 'call', d: '27/11/26 16:40' },
      { i: 'SY', n: 'Syndic Les Tilleuls', s: 'Société de gestion immobilière', c: 'Ixelles', w: 'syndic-les-tilleuls.example', cn: 'Thomas Gérard', ce: 'info@syndic-les-tilleuls.example', icp: 86, st: 'call', d: '27/11/26 11:20' },
      { i: 'FI', n: 'Fiduciaire Vermeiren & Lacroix', s: 'Expert-comptable', c: 'Uccle', w: 'fiduciaire-vermeiren-lacroix.example', cn: 'Sophie Lacroix', ce: 'info@fiduciaire-vermeiren-lacroix.example', icp: 81, st: 'call', d: '27/11/26 11:20' },
      { i: 'CO', n: 'Compta Horizon Partners', s: 'Expert-comptable', c: 'Woluwe-Saint-Lambert', w: 'compta-horizon-partners.example', cn: 'Julien Moreels', ce: 'info@compta-horizon-partners.example', icp: 80, st: 'sent', d: '26/11/26 17:05' }
    ],
    total: 37,
    calls: [
      { i: 'SY', n: 'Syndic Les Tilleuls', s: 'Société de gestion immobilière · Ixelles', ask: 'Thomas Gérard (Gestionnaire principal)', t: '+32 2 000 67 48', f: 86, tier: 'Tier A' },
      { i: 'FI', n: 'Fiduciaire Vermeiren & Lacroix', s: 'Expert-comptable · Uccle', ask: 'Sophie Lacroix (Associée)', t: '+32 2 000 68 13', f: 81, tier: 'Tier A' },
      { i: 'CO', n: 'Compta Horizon Partners', s: 'Expert-comptable · Woluwe-Saint-Lambert', ask: 'Julien Moreels (Directeur)', t: '+32 2 000 88 27', f: 80, tier: 'Tier A · email envoyé' }
    ],
    today: { appels: 2, pasJoints: 0, rappeler: 1, pasInt: 0, int: 1, rdv: 0 },
    sectors: [
      { n: 'Agence immobilière', on: true, c: 'Uccle' }, { n: 'Architecte', on: false, c: 'Ixelles' },
      { n: 'Cabinet de recrutement', on: false, c: 'Etterbeek' }, { n: 'Centre médical', on: false, c: 'Ixelles' },
      { n: 'Courtier d’assurances', on: true, c: 'Anderlecht' }, { n: 'Entreprise de construction', on: true, c: 'Evere' },
      { n: 'Expert-comptable', on: true, c: 'Uccle' }, { n: 'Société de gestion immobilière', on: true, c: 'Ixelles' }
    ]
  };

  /* ------------------------------------------------------------------ fond à points (SVG généré) */
  function dots(w, h, seed, step, dens) {
    let s = seed;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const G = 9, grid = [];
    for (let i = 0; i < (G + 1) * (G + 1); i++) grid.push(rnd());
    const sm = t => t * t * (3 - 2 * t);
    const noise = (x, y) => {
      const gx = x * G, gy = y * G, ix = Math.min(G - 1, Math.floor(gx)), iy = Math.min(G - 1, Math.floor(gy));
      const fx = sm(gx - ix), fy = sm(gy - iy), a = grid[iy * (G + 1) + ix], b = grid[iy * (G + 1) + ix + 1], c = grid[(iy + 1) * (G + 1) + ix], d = grid[(iy + 1) * (G + 1) + ix + 1];
      return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
    };
    let out = '';
    for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
      const n = noise(x / w, y / h) * 0.75 + noise(((x * 2.3) % w) / w, ((y * 2.3) % h) / h) * 0.25;
      if (n < dens) continue;
      const k = Math.min(1, (n - dens) / (1 - dens) * 2.2);
      const r = (0.55 + k * 1.7).toFixed(2), o = (0.05 + k * 0.32 * (0.7 + rnd() * 0.3)).toFixed(3);
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill-opacity="${o}"/>`;
    }
    return `<svg class="dots" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#9DB0D6">${out}</g></svg>`;
  }

  /* ------------------------------------------------------------------ composants */
  const navItems = [['dashboard', 'Vue d’ensemble', 'grid'], ['discovery', 'Discovery', 'scan'], ['leads', 'Leads', 'users'], ['calls', 'Appels', 'phoneCall'], ['outreach', 'Outreach', 'mail'], ['errors', 'Erreurs', 'alert']];
  const Nav = (active) => `<nav class="nav">${navItems.map(([k, t, i]) => `<button data-nav="${k}" class="${k === active ? 'on' : ''}">${ic(i)}<span>${t}</span></button>`).join('')}</nav>`;
  const SideFoot = () => `<div class="foot"><div class="theme"><span class="on">${ic('moon')}</span><span>${ic('sun')}</span></div>
    <div class="priv">${ic('shield')}Espace privé et sécurisé</div>
    <div class="prof"><span class="av">DE</span><div><b>Administrateur</b><small>demo@synode-agency.com</small></div></div></div>`;
  const Sidebar = (logo) => `<aside class="side"><img class="logo" src="${logo}" alt="Nexus"><div class="sig">by Synode<i></i>Prospection B2B</div>
    <div class="ws">ESPACE DE TRAVAIL</div>${Nav('dashboard')}${SideFoot()}</aside>`;
  const Metal = (label, cls) => `<button class="metal ${cls || ''}">${ic('brain')}<span>${label}</span></button>`;
  const Status = (st) => `<span class="mini">${ic(DATA.status[st][1])}${DATA.status[st][0]}</span>`;
  const score = (v) => `${v == null ? '—' : v}<small>/100</small>`;

  const StatCard = (x, i, m) => `<div class="card ${m ? 'mstat' : 'stat'}"><div class="lb">${x.k}</div><div class="v num" data-count="${x.v}" data-stat="${i}">${x.v}</div><div class="s">${x.s}</div><span class="ib">${ic(x.i)}</span></div>`;
  const Repartition = (m) => `<div class="card ${m ? 'mrep' : 'rep'}"><div class="ct">Répartition des leads</div><div class="cs">Accéder aux entreprises par statut</div>${m ? '' : '<span class="cnt">37 LEADS</span>'}
    <div class="rlist">${DATA.repartition.map(([t, n, i]) => `<div class="ritem"><span class="sq">${ic(i)}</span><span>${t}</span><b class="num">${n}</b><span class="ar">${ic('upRight')}</span></div>`).join('')}</div></div>`;
  const Outreach = () => `<div class="card ov"><div class="ct">Aperçu Outreach</div><div class="cs">État des emails et des envois</div><span class="lnk">Aller à l’Outreach ${ic('right')}</span>
    <div class="ovg">${DATA.outreach.map(([t, n, c]) => `<div><span>${t}</span><b class="num ${c}">${n}</b></div>`).join('')}</div></div>`;
  const ProgDisc = () => `<div class="card pd"><div class="ct">Progression Discovery</div><div class="cs">De la recherche à la qualification</div><span class="lnk" style="position:absolute;right:24px;top:30px;display:flex;align-items:center;gap:9px;font-size:13px;color:#C9D3E6">Voir le détail ${ic('right')}</span>
    <div class="big"><b class="num" data-pd>100 %</b><span data-pdt>3 / 3 jobs traités</span></div><div class="bar" style="margin-top:18px"><i data-pdbar style="width:100%"></i></div></div>`;

  const Dashboard = () => `<section class="view on" data-view="dashboard"><div class="kick">Pilotage</div><div class="h1">Vue d’ensemble</div>
    <div class="sub">Votre activité de prospection, de la découverte au premier contact.</div>
    <div class="stats">${DATA.stats.map((x, i) => StatCard(x, i)).join('')}</div>
    <div class="dgrid">${Repartition()}<div>${Outreach()}${ProgDisc()}</div></div></section>`;

  const Sector = (s, i, sel) => `<div class="sec ${sel ? 'sel' : ''}" data-sec="${i}"><span class="nm">${s.n}</span><span class="tw"><span class="tog ${s.on ? 'on' : ''}"></span><span class="num" data-secn>${s.on ? 1 : 0}/1</span></span></div>`;
  const Discovery = () => `<section class="view" data-view="discovery"><div class="kick">Exécution</div><div class="h1">Discovery</div>
    <div class="sub">Orchestrez les recherches et suivez leur traitement.</div>
    <div class="dtop">
      <div class="card dc"><span class="sq">${ic('layers')}</span><div class="ct">Lancement manuel</div><p>Traite les prochains jobs disponibles dans la file.</p>
        <button class="metal" data-run>${ic('brain')}<span data-runl>Lancer maintenant</span></button>
        <div class="note">3 jobs par lancement · intervalle automatique 1440 min</div>
        <div class="note" style="margin-top:14px">Recherches Google ce mois : <span class="num" data-gq>42</span> / 1 000 gratuites<br>Crédit d’essai : 0 / 6 500 recherches en plus, jusqu’au 27/01/2027</div></div>
      <div class="card dc"><span class="sq">${ic('clock')}</span><div class="ct">Prospection automatique</div><p>Activez le traitement planifié de la file.</p>
        <div style="margin-top:20px;font-size:13.5px;color:#E1E7F1">Prospection automatique</div><div style="margin-top:12px;font-size:12px;color:var(--tx3)">Inactif</div>
        <span class="tog" style="display:block;margin-top:12px;width:44px;height:26px"></span>
        <div style="margin-top:18px;padding-top:16px;border-top:1px solid #26324F;display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;color:var(--tx3)"><span>Jobs par lancement</span><span>Intervalle (minutes)</span>
          <span class="inp sinp" style="width:auto">3</span><span class="inp sinp" style="width:auto">1440</span></div>
        <span class="gbtn" style="margin-top:8px;width:100%;height:34px;font-size:13px">Enregistrer</span>
        <div class="note" style="margin-top:14px">Dernière modification : —</div></div>
      <div class="card pa"><div class="kick" style="font-size:11px">Suivi opérationnel</div><div class="ct" style="margin-top:10px">Progression de la file</div>
        <div class="row"><span><b style="font-family:inherit;color:#fff" data-qd>3</b> / 3 jobs traités</span><b data-qp>100%</b></div>
        <div class="bar"><i data-qbar style="width:100%"></i></div>
        <div class="tiles"><div>En attente<b class="num" data-q="0">0</b></div><div>En cours<b class="num" data-q="1">0</b></div><div>Terminé<b class="num ok" data-q="2">3</b></div><div>Échec<b class="num ko" data-q="3">0</b></div></div>
        <div class="ft"><span data-qf>3 réussis</span> · 0 échecs parmi les jobs traités</div></div>
    </div>
    <div class="card cib" data-cib><div class="hd"><div><div class="kick" style="font-size:11px">Ciblage</div><div class="ct" style="margin-top:10px">Secteurs et communes</div><div class="cs">Activez les recherches à inclure dans les prochains lancements.</div></div>
      <div class="rt"><span class="cmb"><span class="num" data-combo>5</span> / 8 combinaisons actives</span><div class="ctl"><div><div class="lab">Résultats max par combinaison</div><span class="inp sinp" style="width:92px">1–100</span></div><span class="gbtn" style="height:44px;font-size:12px;line-height:1.3;text-align:center;white-space:normal;width:170px">Appliquer à toutes les combinaisons</span></div></div></div>
      <div class="glob">${ic('chevRight')}Communes globales<span>5 communes</span></div>
      <div class="sgrid"><div class="secs"><div class="hh">Secteurs<span>8</span></div>${DATA.sectors.map((s, i) => Sector(s, i, i === 0)).join('')}</div>
        <div class="selp"><div class="fade" data-selp>${SelPanel(0)}</div></div></div>
    </div></section>`;
  function SelPanel(i, max) {
    const s = DATA.sectors[i];
    return `<div class="hh"><div><div class="k">SECTEUR SÉLECTIONNÉ</div><div class="t">${s.n}</div><div class="c">1 communes</div></div>
      <div class="ctl"><div><div class="lab">Résultats max du secteur</div><span class="inp sinp">1–100</span></div><span class="gbtn" style="height:32px;font-size:12px">Appliquer au secteur</span></div></div>
      <div class="comm"><div><b>${s.c}</b><small>${s.n.toLowerCase()}</small></div><div class="rr"><span class="tog ${s.on ? 'on' : ''}" data-ptog></span><div class="lab">Résultats max</div><span class="inp sinp" data-max><span data-maxv>${max || 20}</span><span class="caret"></span></span></div></div>`;
  }

  const LeadRow = (l, k) => `<div class="tr" data-lead="${k}" data-name="${l.n}">
      <div class="co"><span class="ini">${l.i}</span><div><b>${l.n}</b><small>${l.s} · ${l.c}<br>${l.w || 'Site non renseigné'}</small></div></div>
      <div class="ce"><b>${l.cn || 'Contact non renseigné'}</b>${l.ce || 'Email non renseigné'}</div>
      <div class="sc num">${score(l.icp)}</div><div class="st">${Status(l.st)}</div><div class="dt num">${l.d}</div>
      <div><span class="cons">Consulter ${ic('upRight')}</span></div></div>`;
  const Leads = () => `<section class="view" data-view="leads"><div class="kick">Intelligence</div><div class="h1">Leads</div>
    <div class="sub">Identifiez les bonnes entreprises. Retrouvez les contacts qui comptent.</div>
    <div class="card lcard lt"><div class="fil"><div class="inp" data-search>${ic('search')}<span><span data-qs></span><span class="caret"></span><span class="ph" data-ph>Rechercher une entreprise...</span></span></div>
      <span>Statut</span><span class="sel">Tous les statuts ${ic('chevDown')}</span><span class="gbtn">Réinitialiser</span><span class="gbtn">${ic('sliders')}Filtres <span class="badge0">0</span></span><span class="num" data-res>37 résultats</span></div>
      <div class="thead"><span>Entreprise</span><span>Contact</span><span>ICP</span><span>Statut</span><span>Dernière activité</span><span></span></div>
      <div data-rows>${DATA.leads.map(LeadRow).join('')}</div><div class="empty" data-empty>Aucun résultat</div></div></section>`;

  const CallRow = (c, k) => `<div class="tr" data-call="${k}">
      <div class="co"><span class="ini">${c.i}</span><div><b>${c.n}</b><small>${c.s}<br>Demander : ${c.ask}</small></div></div>
      <div class="ph">${ic('phone')}${c.t}</div><div class="fit num">${c.f}<small>/100</small><em>${c.tier}</em></div><div class="lc" data-lc>Jamais appelé</div>
      <div class="acts"><span class="ab">${ic('phoneMissed')}Pas joint</span><span class="ab">${ic('phoneFwd')}À rappeler</span><span class="ab">${ic('thumbDown')}Pas intéressé</span><span class="ab g" data-int>${ic('thumbUp')}Intéressé</span><span class="ab g">${ic('cal')}Rendez-vous</span></div></div>`;
  const Calls = () => { const t = DATA.today; return `<section class="view" data-view="calls"><div class="kick">Appels</div><div class="h1">À appeler</div>
    <div class="sub">Les meilleurs leads d’abord. Un clic enregistre le résultat de l’appel.</div>
    <div class="card ccard ct2"><div class="today"><span class="k">AUJOURD’HUI</span><span>Appels<b class="num" data-t="appels">${t.appels}</b></span><span>Pas joints<b class="num">${t.pasJoints}</b></span><span>À rappeler<b class="num">${t.rappeler}</b></span><span>Pas intéressés<b class="num">${t.pasInt}</b></span><span>Intéressés<b class="num" data-t="int">${t.int}</b></span><span>Rendez-vous<b class="num">${t.rdv}</b></span></div>
      <div class="tiers"><span class="gbtn on">Tier A</span><span class="gbtn">Tier B sans email</span><span class="gbtn">Sans site exploitable</span><span class="gbtn">À rappeler</span><span class="n">12 leads</span></div>
      <div class="prio">Appels prioritaires : meilleur fit d’abord.</div>
      <div class="thead"><span>Entreprise</span><span>Téléphone</span><span>Fit</span><span>Dernier appel</span><span>Résultat</span></div>
      ${DATA.calls.map(CallRow).join('')}</div></section>`; };

  const Desktop = (o) => `<div class="win">${Sidebar(o.logo)}
    <div class="main">${dots(1193, 754, 7, 10, 0.56)}
      <div class="top"><div class="crumb">Nexus workspace ${ic('chevRight')}<b data-crumb>Vue d’ensemble</b></div><div class="ctr" data-ctr>${Metal('Lancer la prospection', 'launch')}</div><div class="shield">${ic('shield')}</div></div>
      <div class="scroll" data-scroll>${Dashboard()}${Discovery()}${Leads()}${Calls()}</div>
      <span class="bell">${ic('bell')}</span><div class="toast" data-toast>${ic('check')}<span>Résultat enregistré · Syndic Les Tilleuls · Intéressé</span></div></div>
    <div class="cur" data-cur><span class="ring" data-ring></span><svg viewBox="0 0 24 24"><path d="M5 2.8l14.6 8.7-6.2 1.4 3.5 6.7-2.8 1.4-3.4-6.8-4.6 4.4z" fill="#fff" stroke="#0A1229" stroke-width="1.3" stroke-linejoin="round"/></svg></div></div>`;

  /* mobile */
  const MDash = () => `<section class="mv on" data-mview="dashboard"><div class="mhd"><div><div class="kick">Pilotage</div><div class="h1">Vue d’ensemble</div></div>${Metal('Lancer la prospection')}</div>
    <div class="sub">Votre activité de prospection, de la découverte au premier contact.</div>
    <div class="mstats">${DATA.stats.map((x, i) => StatCard(x, i, true)).join('')}</div>${Repartition(true)}${Outreach()}${ProgDisc()}</section>`;
  const MLeads = () => `<section class="mv mlist" data-mview="leads"><div class="kick">Intelligence</div><div class="h1">Leads</div>
    <div class="sub">Identifiez les bonnes entreprises. Retrouvez les contacts qui comptent.</div>
    <div class="card fbox" style="border-radius:16px 16px 0 0"><div class="inp">${ic('search')}<span class="ph">Rechercher une entreprise...</span></div>
      <div class="r2"><span class="sel">Tous les statuts ${ic('chevDown')}</span><span class="gbtn">Réinitialiser</span></div>
      <span class="gbtn f">${ic('sliders')}Filtres <span class="badge0">0</span></span><div class="res">37 résultats</div></div>
    <div class="mrows">${DATA.leads.map(l => `<div class="mrow"><div class="a"><span class="ini">${l.i}</span><div><b>${l.n}</b><small>${l.s} · ${l.c}</small></div></div><div class="z"><span class="num">${score(l.icp)}</span>${Status(l.st)}</div></div>`).join('')}</div></section>`;
  const Mobile = (o) => `<div class="phone"><span class="btn-s" style="left:-3px;top:150px;height:30px"></span><span class="btn-s" style="left:-3px;top:205px;height:56px"></span><span class="btn-s" style="left:-3px;top:272px;height:56px"></span><span class="btn-s" style="right:-3px;left:auto;top:225px;height:86px"></span>
    <div class="screen">${dots(393, 852, 31, 9, 0.6)}<div class="island"></div>
      <div class="sbar"><span>9:41</span><span class="ics"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#fff"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#fff"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#fff"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#fff"/></svg><svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 2.3c2.4 0 4.6.9 6.2 2.5l1.2-1.2A10.4 10.4 0 0 0 8.5.6 10.4 10.4 0 0 0 1.1 3.6l1.2 1.2a8.7 8.7 0 0 1 6.2-2.5zm0 3.4c1.5 0 2.8.6 3.8 1.5l1.2-1.2a7 7 0 0 0-10 0l1.2 1.2a5.3 5.3 0 0 1 3.8-1.5zm0 3.4c.6 0 1.1.2 1.5.6L8.5 11.3 7 9.7c.4-.4.9-.6 1.5-.6z" fill="#fff"/></svg><svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="#fff" stroke-opacity=".45" fill="none"/><rect x="2" y="2" width="20" height="9" rx="2" fill="#fff"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="#fff" fill-opacity=".5"/></svg></span></div>
      <div class="m-top"><span class="hb" data-hb>${ic('menu')}</span>${ic('chevRight', 'ch')}<span data-mcrumb>Vue d’ensemble</span></div>
      <div class="m-scroll" data-mscroll>${MDash()}${MLeads()}</div>
      <span class="mfab">${ic('bell')}</span>
      <div class="mdim" data-mdim></div>
      <div class="mdraw" data-mdraw><span class="x">${ic('x')}</span><img class="logo" src="${o.logo}" alt="Nexus"><div class="sig">by Synode<i></i>Prospection B2B</div><div class="ws">ESPACE DE TRAVAIL</div>${Nav('dashboard')}${SideFoot()}</div>
      <div class="touch" data-touch></div><div class="homeind"></div></div></div>`;

  /* ------------------------------------------------------------------ moteur */
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  function mount(host, opts) {
    const o = Object.assign({ logo: 'assets/nexus-logo-silver.png', controls: false, autoplay: true, layout: null }, opts || {});
    const root = document.createElement('div');
    root.className = 'nxs intro';
    root.innerHTML = `<div class="stage" data-stage><div class="dev" data-desk>${Desktop(o)}</div><div class="dev" data-mob>${Mobile(o)}</div></div>` +
      (o.controls ? '<div class="ctrl"><button data-c="play">Lecture</button><button data-c="pause">Pause</button><button data-c="restart">Redémarrer</button></div>' : '');
    host.appendChild(root);
    const $ = (s, el) => (el || root).querySelector(s), $$ = (s, el) => Array.from((el || root).querySelectorAll(s));
    const desk = $('[data-desk]'), mob = $('[data-mob]'), stage = $('[data-stage]'), win = $('.win'), screen = $('.screen');
    const cur = $('[data-cur]'), ring = $('[data-ring]'), touch = $('[data-touch]');
    const scroller = $('[data-scroll]'), mscroll = $('[data-mscroll]');

    /* mise en page responsive */
    let sD = 1, sP = 1;
    function layout() {
      const W = root.clientWidth || 1200;
      let dW, pW, pTop, pLeft, H;
      if (o.layout) ({ dW, pW, pTop, pLeft, H } = o.layout(W));
      else if (W >= 480) { dW = W * .86; pW = W * .22; pLeft = W - pW; pTop = W * .06; }
      else { dW = W * .94; pW = W * .42; pLeft = W - pW - W * .02; pTop = W * .3; }
      sD = dW / 1440; sP = pW / 417;
      desk.style.transform = `scale(${sD})`; mob.style.transform = `scale(${sP})`;
      mob.style.left = pLeft + 'px'; mob.style.top = pTop + 'px';
      stage.style.height = (H || Math.max(820 * sD, pTop + 876 * sP) + 4) + 'px';
    }
    const ro = new ResizeObserver(layout); ro.observe(root); layout();

    /* horloge pilotable */
    let playing = false, gen = 0, visible = true, started = false;
    const Abort = {};
    function wait(ms) {
      const g = gen;
      return new Promise((res, rej) => {
        let left = ms, last = performance.now();
        const tick = now => {
          if (g !== gen) return rej(Abort);
          if (playing && visible) left -= now - last;
          last = now;
          if (left <= 0) res(); else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }
    function tween(dur, fn) {
      const g = gen;
      return new Promise((res, rej) => {
        let t = 0, last = performance.now();
        const tick = now => {
          if (g !== gen) return rej(Abort);
          if (playing && visible) t += now - last;
          last = now;
          const k = Math.min(1, t / dur); fn(ease(k));
          if (k < 1) requestAnimationFrame(tick); else res();
        };
        requestAnimationFrame(tick);
      });
    }

    /* curseur desktop (coordonnées logiques de la fenêtre) */
    let cx = 900, cy = 600;
    function center(el, dx, dy) {
      const r = el.getBoundingClientRect(), w = win.getBoundingClientRect();
      return [(r.left - w.left) / sD + (r.width / sD) * (dx == null ? .5 : dx), (r.top - w.top) / sD + (r.height / sD) * (dy == null ? .5 : dy)];
    }
    const placeCur = () => { cur.style.transform = `translate(${cx}px,${cy}px)`; };
    async function moveTo(el, dx, dy, dur) {
      const [x, y] = Array.isArray(el) ? el : center(el, dx, dy);
      const x0 = cx, y0 = cy, d = Math.hypot(x - x0, y - y0);
      const mx = (x0 + x) / 2 + (y - y0) * .08, my = (y0 + y) / 2 - (x - x0) * .05;
      await tween(dur || Math.min(950, 340 + d * .42), k => {
        cx = (1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * mx + k * k * x;
        cy = (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * my + k * k * y; placeCur();
      });
    }
    async function click(el) {
      cur.classList.add('dn'); el && el.classList.add('press');
      ring.classList.remove('go'); void ring.offsetWidth; ring.classList.add('go');
      await wait(140); cur.classList.remove('dn'); el && el.classList.remove('press'); await wait(60);
    }
    const hover = (el, on) => el && el.classList.toggle('hov', on);

    /* tactile mobile (coordonnées logiques de l'écran) */
    let tx = 300, ty = 600;
    function mcenter(el, dx, dy) {
      const r = el.getBoundingClientRect(), s = screen.getBoundingClientRect();
      return [(r.left - s.left) / sP + (r.width / sP) * (dx == null ? .5 : dx), (r.top - s.top) / sP + (r.height / sP) * (dy == null ? .5 : dy)];
    }
    const placeT = () => { touch.style.translate = `${tx}px ${ty}px`; };
    async function tap(el) {
      [tx, ty] = mcenter(el); placeT(); touch.style.opacity = 1; await wait(160);
      touch.classList.add('dn'); await wait(160); touch.classList.remove('dn'); touch.style.opacity = 0; await wait(120);
    }
    async function swipe(dist, dur) {
      tx = 250; ty = dist > 0 ? 640 : 300; placeT(); touch.style.opacity = 1; touch.classList.add('dn'); await wait(120);
      const s0 = mscroll.scrollTop, y0 = ty, max = mscroll.scrollHeight - mscroll.clientHeight;
      const target = Math.max(0, Math.min(max, s0 + dist)), real = target - s0;
      await tween(dur, k => { mscroll.scrollTop = s0 + real * k; ty = y0 - Math.sign(dist) * Math.min(340, Math.abs(real)) * k; placeT(); });
      touch.classList.remove('dn'); touch.style.opacity = 0; await wait(150);
    }
    const scrollEl = (el, top, dur) => { const s0 = el.scrollTop; return tween(dur, k => { el.scrollTop = s0 + (top - s0) * k; }); };

    /* compteurs */
    function countUp(dur) {
      $$('[data-count]').forEach(el => { el.textContent = '0'; });
      return tween(dur, k => $$('[data-count]').forEach(el => { el.textContent = Math.round(+el.dataset.count * k); }));
    }
    function pop(el) { el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 260); }

    /* navigation */
    const crumbs = { dashboard: 'Vue d’ensemble', discovery: 'Discovery', leads: 'Leads', calls: 'Appels' };
    function go(view) {
      $$('.win [data-nav]').forEach(b => b.classList.toggle('on', b.dataset.nav === view));
      $$('.win [data-view]').forEach(v => v.classList.toggle('on', v.dataset.view === view));
      $('[data-crumb]').textContent = crumbs[view];
      $('[data-ctr]').style.opacity = view === 'dashboard' ? 1 : 0;
      scroller.scrollTop = 0;
    }
    function mgo(view) {
      $$('.mdraw [data-nav]').forEach(b => b.classList.toggle('on', b.dataset.nav === view));
      $$('[data-mview]').forEach(v => v.classList.toggle('on', v.dataset.mview === view));
      $('[data-mcrumb]').textContent = crumbs[view]; mscroll.scrollTop = 0;
    }
    async function mMenu(open) {
      $('[data-mdraw]').classList.toggle('on', open); $('[data-mdim]').style.opacity = open ? 1 : 0; await wait(440);
    }

    /* états métier */
    function setQueue(p, r, d) {
      const q = $$('[data-q]'); [p, r, d, 0].forEach((v, i) => { if (q[i].textContent != v) { q[i].textContent = v; pop(q[i]); } });
      const pct = Math.round(d / 3 * 100);
      $('[data-qd]').textContent = d; $('[data-qp]').textContent = pct + '%'; $('[data-qbar]').style.width = Math.max(r ? 8 : 0, pct) + '%';
      $('[data-qf]').textContent = d + ' réussis';
    }
    let selected = 0, maxv = 20;
    async function selectSector(i) {
      selected = i;
      $$('[data-sec]').forEach(s => s.classList.toggle('sel', +s.dataset.sec === i));
      const p = $('[data-selp]'); p.classList.add('out'); await wait(180); p.innerHTML = SelPanel(i, maxv); p.classList.remove('out');
    }
    function setSector(i, on) {
      DATA.sectors[i].on = on;
      const row = $(`[data-sec="${i}"]`); row.querySelector('.tog').classList.toggle('on', on); row.querySelector('[data-secn]').textContent = (on ? 1 : 0) + '/1';
      if (selected === i) { const t = $('[data-ptog]'); t && t.classList.toggle('on', on); }
      const c = $('[data-combo]'); c.textContent = DATA.sectors.filter(s => s.on).length; pop(c);
    }
    function filterLeads(q) {
      const n = norm(q); let k = 0;
      $$('[data-lead]').forEach(r => { const m = !n || norm(r.dataset.name).includes(n); r.style.display = m ? '' : 'none'; k += m; });
      $('[data-res]').textContent = n ? `${k} résultat${k > 1 ? 's' : ''}` : `${DATA.total} résultats`;
      $('[data-empty]').style.display = k ? 'none' : 'block';
    }
    async function typeText(el, text, speed, onChange) {
      for (const ch of text) { el.textContent += ch; onChange && onChange(el.textContent); await wait(speed + Math.random() * 40); }
    }
    async function eraseText(el, speed, onChange) {
      while (el.textContent.length) { el.textContent = el.textContent.slice(0, -1); onChange && onChange(el.textContent); await wait(speed); }
    }

    function resetData() {
      // sans flash : ces vues sont masquées au moment du reset
      [1].forEach(i => setSector(i, false)); DATA.sectors[1].on = false;
      $('[data-combo]').textContent = 5; selected = 0; maxv = 20;
      $$('[data-sec]').forEach(s => s.classList.toggle('sel', +s.dataset.sec === 0)); $('[data-selp]').innerHTML = SelPanel(0, 20);
      setQueue(0, 0, 3); $('[data-gq]').textContent = 42;
      $('[data-qs]').textContent = ''; $('[data-ph]').style.display = ''; filterLeads('');
      const t = DATA.today; $('[data-t="appels"]').textContent = t.appels; $('[data-t="int"]').textContent = t.int;
      $('[data-int]').classList.remove('on'); $('[data-lc]').textContent = 'Jamais appelé'; $('[data-toast]').classList.remove('on');
      $$('.hov').forEach(e => e.classList.remove('hov'));
    }

    /* ---------------------------------------------------------------- timeline (~38 s) */
    async function intro() {
      root.classList.add('intro'); layout(); await wait(120);
      root.classList.remove('intro');
      mob.style.transitionDelay = '.35s';
      await countUp(1100); mob.style.transitionDelay = '';
      await wait(700);
    }
    async function seqLaunch() {
      await wait(350);
      const btn = $('.win .launch');
      await moveTo(btn); hover(btn, true); await wait(380); await click(btn); hover(btn, false);
      go('discovery'); await wait(450);
      const run = $('[data-run]');
      run.classList.add('busy'); $('[data-runl]').textContent = 'Traitement en cours…';
      setQueue(3, 0, 0); await wait(500);
      setQueue(2, 1, 0); await wait(650);
      setQueue(1, 1, 1); $('[data-gq]').textContent = 43; await wait(650);
      setQueue(0, 1, 2); $('[data-gq]').textContent = 44; await wait(650);
      setQueue(0, 0, 3); $('[data-gq]').textContent = 45;
      run.classList.remove('busy'); $('[data-runl]').textContent = 'Lancer maintenant'; await wait(700);
    }
    async function seqTargeting() {
      const cib = $('[data-cib]');
      await scrollEl(scroller, cib.offsetTop - 18, 1100); await wait(250);
      const row = $('[data-sec="1"]');
      await moveTo(row, .35, .5); hover(row, true); await wait(260); await click(row); hover(row, false);
      await selectSector(1); await wait(350);
      const tog = row.querySelector('.tog');
      await moveTo(tog, .5, .5, 600); await wait(150); await click(tog); setSector(1, true); await wait(500);
      const mx = $('[data-max]');
      await moveTo(mx, .6, .5, 750); await click(mx); mx.classList.add('focus'); await wait(250);
      const v = $('[data-maxv]'); await eraseText(v, 110); await typeText(v, '30', 160); maxv = 30;
      await wait(350); mx.classList.remove('focus'); await wait(250);
    }
    async function seqLeads() {
      const nav = $('.win [data-nav="leads"]');
      await moveTo(nav); hover(nav, true); await wait(200); await click(nav); hover(nav, false); go('leads'); await wait(500);
      await scrollEl(scroller, 330, 900); await wait(300); await scrollEl(scroller, 0, 750); await wait(150);
      const s = $('[data-search]');
      await moveTo(s, .25, .5, 800); await click(s); s.classList.add('focus'); $('[data-ph]').style.display = 'none'; await wait(300);
      const q = $('[data-qs]');
      await typeText(q, 'Centre Médical', 62, filterLeads); await wait(1200);
      await eraseText(q, 32, filterLeads); $('[data-ph]').style.display = ''; s.classList.remove('focus'); await wait(700);
    }
    async function seqCalls() {
      const nav = $('.win [data-nav="calls"]');
      await moveTo(nav); hover(nav, true); await wait(200); await click(nav); hover(nav, false); go('calls'); await wait(500);
      const row = $('[data-call="0"]');
      await moveTo(row, .3, .45, 900); hover(row, true); await wait(500);
      const b = $('[data-int]');
      await moveTo(b, .5, .5, 750); hover(b, true); await wait(350); await click(b); hover(b, false); b.classList.add('on');
      $('[data-lc]').textContent = 'À l’instant';
      const a = $('[data-t="appels"]'), n = $('[data-t="int"]');
      a.textContent = DATA.today.appels + 1; pop(a); await wait(160); n.textContent = DATA.today.int + 1; pop(n);
      $('[data-toast]').classList.add('on'); await wait(1600); $('[data-toast]').classList.remove('on');
      hover(row, false); await wait(300);
    }
    async function mTo(view) {
      await tap($('[data-hb]')); await mMenu(true); await wait(450);
      const it = $(`.mdraw [data-nav="${view}"]`);
      await tap(it); $$('.mdraw [data-nav]').forEach(x => x.classList.toggle('on', x === it)); await wait(240);
      mMenu(false); mgo(view);
    }
    async function mobileCycle() {
      await wait(900);
      await swipe(560, 1200); await wait(800); await swipe(-560, 950); await wait(700);
      await mTo('leads'); await wait(800);
      await swipe(470, 1250); await wait(900); await swipe(-470, 950); await wait(700);
      await mTo('dashboard'); await wait(1200);
    }
    async function seqReturn() {
      const nav = $('.win [data-nav="dashboard"]');
      await moveTo(nav); hover(nav, true); await wait(200); await click(nav); hover(nav, false);
      go('dashboard'); resetData();
      await moveTo([760, 560], 0, 0, 900); await wait(900);
    }
    async function loop() {
      const g = gen;
      try {
        if (!started) { started = true; await intro(); }
        cx = 760; cy = 560; placeCur(); cur.style.opacity = 1;
        await Promise.all([
          (async () => { while (g === gen) { await seqLaunch(); await seqTargeting(); await seqLeads(); await seqCalls(); await seqReturn(); } })(),
          (async () => { while (g === gen) await mobileCycle(); })()
        ]);
      } catch (e) { if (e !== Abort) throw e; }
    }

    /* contrôles */
    function hardReset() {
      gen++; cur.style.opacity = 0; touch.style.opacity = 0; $('[data-mdraw]').classList.remove('on'); $('[data-mdim]').style.opacity = 0;
      go('dashboard'); mgo('dashboard'); resetData(); cx = 760; cy = 560; placeCur();
    }
    const api = {
      play() { playing = true; root.classList.remove('paused'); if (!loopRunning) run(); },
      pause() { playing = false; root.classList.add('paused'); },
      restart() { hardReset(); started = false; loopRunning = false; api.play(); },
      destroy() { gen++; ro.disconnect(); io && io.disconnect(); root.remove(); },
      root
    };
    let loopRunning = false;
    function run() { loopRunning = true; loop().finally(() => { loopRunning = false; }); }

    const reduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let io = null;
    if (reduced) { root.classList.remove('intro'); return api; }
    io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; root.classList.toggle('paused', !visible || !playing); }, { threshold: .05 });
    io.observe(root);
    if (o.controls) $$('.ctrl [data-c]').forEach(b => b.addEventListener('click', () => api[b.dataset.c]()));
    if (o.autoplay) api.play();
    return api;
  }

  global.NexusShowcase = { mount, data: DATA };
})(typeof window !== 'undefined' ? window : this);
