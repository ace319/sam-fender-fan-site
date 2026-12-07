(() => {
  const section = document.querySelector('#latest-news');
  if (!section || section.querySelector('.sf27-announcement')) return;
  section.querySelector('.chapter').textContent = 'UPDATED 29 OCTOBER 2026';
  const newsCard = section.querySelector('.latest-news-watch');
  newsCard.querySelector('small').textContent = 'ANNOUNCED · 21 OCTOBER 2026';
  newsCard.querySelector('h3').textContent = 'Proper Massive Stadium Tour ’27';
  newsCard.querySelector('p').textContent = 'Twelve headline shows across six cities, plus Rock Werchter. New dates: Cardiff 12 June, Edinburgh 10 July and Wembley 2 September 2027.';
  const venues = section.querySelector('.sf27-venues');
  venues.querySelector('.sf27-venues-head small').textContent = 'PROPER MASSIVE STADIUM TOUR ’27';
  venues.querySelector('h3').innerHTML = 'SIX CITIES.<br>TWELVE SHOWS.';
  venues.querySelector('.sf27-venues-head p').textContent = 'The confirmed 2027 dates, straight from Sam’s official website.';
  venues.querySelector('.sf27-venues-note').textContent = 'ANNOUNCED 21 OCTOBER 2026 · ALL DATES BELOW ARE IN 2027';
  const dates = { 'St James': ['2027-06-03', '2027-06-05'], Principality: ['2027-06-10', '2027-06-12'], Wembley: ['2027-06-18', '2027-06-20', '2027-09-02'], Marlay: ['2027-07-01'], Murrayfield: ['2027-07-08', '2027-07-10'], Etihad: ['2027-07-15', '2027-07-17'] };
  const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const cards = [...venues.querySelectorAll('li')];
  cards.forEach(card => {
    const key = Object.keys(dates).find(name => card.querySelector('b').textContent.includes(name));
    card.dataset.firstDate = dates[key][0];
    const line = document.createElement('div');
    line.className = 'sf27-show-dates';
    dates[key].forEach(date => {
      const time = document.createElement('time');
      time.dateTime = date;
      time.textContent = dateFormat.format(new Date(date + 'T12:00:00Z')) + ' 2027';
      if (['2027-06-12', '2027-07-10', '2027-09-02'].includes(date)) time.textContent += ' · NEW DATE';
      line.append(time);
    });
    card.append(line);
  });
  cards.sort((a, b) => a.dataset.firstDate.localeCompare(b.dataset.firstDate)).forEach((card, index) => {
    card.querySelector('span').textContent = card.querySelector('span').textContent.replace(/^\d+/, String(index + 1).padStart(2, '0'));
    venues.querySelector('ol').append(card);
  });
  const promoCopy = section.querySelector('.sf27-promo-copy');
  promoCopy.querySelector('small').textContent = 'THE ANNOUNCEMENT FILM';
  promoCopy.querySelector('h3').innerHTML = 'PROPER<br>MASSIVE.';
  promoCopy.querySelector('p').textContent = 'The beacons are lit. Watch the film that launched Sam’s 2027 stadium tour.';
  const venuePhotos = [
  {
    "key": "St James",
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a2/Newcastle_st-james-park_stadium.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Newcastle_st-james-park_stadium.jpg",
    "credit": "Wikimedia Commons · photo / licence",
    "alt": "Aerial view of the full St James’ Park stadium in Newcastle"
  },
  {
    "key": "Etihad",
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Manchester_city_etihad_stadium.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Manchester_city_etihad_stadium.jpg",
    "credit": "Arne Müseler · CC BY-SA 3.0",
    "alt": "Aerial view of Etihad Stadium and its blue seating bowl in Manchester"
  },
  {
    "key": "Principality",
    "src": "https://walesdmsmedia.newmindmedia.com/wsimgs/27E89413E2ADA6E7D495BB5B89B40406915FEAE5.jpg",
    "source": "https://www.meetinwales.com/attraction/sports-venue/principality-stadium-577771",
    "credit": "Meet in Wales",
    "alt": "Aerial view of Principality Stadium beside the River Taff in Cardiff"
  },
  {
    "key": "Marlay",
    "src": "https://www.irishtimes.com/resizer/v2/EGHC73PARBEQLBYUP6RQ2HVCNA.jpg?auth=5a015a0ec4070c19383b43067df19bf14666599de0e37d15f1a0673e532f9a03&width=1200",
    "source": "https://www.irishtimes.com/culture/music/2024/06/26/longitude-2024-at-marlay-park-dublin-whos-playing-ticket-information-how-to-get-there-and-more/",
    "credit": "The Irish Times · Longitude festival",
    "alt": "Aerial night view of the concert grounds at Marlay Park during Longitude Festival"
  },
  {
    "key": "Murrayfield",
    "src": "https://stadiumdb.com/img/news/2019/10/01murr.jpg",
    "source": "https://stadiumdb.com/news/2019/10/edinburgh_murrayfields_hospitality_revamped",
    "credit": "StadiumDB",
    "alt": "Aerial view of Murrayfield stadium showing the whole rugby ground in Edinburgh"
  },
  {
    "key": "Wembley",
    "src": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Wembley-Stadion_2013.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Wembley-Stadion_2013.jpg",
    "credit": "Wikimedia Commons · photo / licence",
    "alt": "Wembley Stadium and its arch in London"
  }
];
  section.querySelectorAll('.sf27-venues li').forEach(card => {
    const photo = venuePhotos.find(item => card.querySelector('b')?.textContent.includes(item.key));
    if (!photo || card.querySelector('img')) return;
    const copy = document.createElement('div');
    copy.className = 'sf27-venue-copy';
    while (card.firstChild) copy.append(card.firstChild);
    const figure = document.createElement('figure');
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = 'lazy';
    image.width = 240;
    image.height = 180;
    const credit = document.createElement('a');
    credit.href = photo.source;
    credit.target = '_blank';
    credit.rel = 'noreferrer';
    credit.textContent = photo.credit + ' ↗';
    figure.append(image, credit);
    card.append(figure, copy);
  });
  const photoStyle = document.createElement('style');
  photoStyle.textContent = `.sf27-venues li{display:grid;grid-template-columns:42% minmax(0,1fr);gap:1rem;align-items:center;min-height:10rem}.sf27-venues li figure{margin:0;min-width:0}.sf27-venues li img{display:block;width:100%;height:7rem;object-fit:cover;border:1px solid #536da7}.sf27-venues li figure a{display:block;color:#bbcaff;font: .55rem/1.4 'DM Mono',monospace;margin-top:.35rem;text-underline-offset:2px}.sf27-venue-copy{display:flex;flex-direction:column;gap:.85rem;min-width:0}.sf27-venues li .sf27-venue-copy b{font-size:clamp(1rem,1.5vw,1.45rem);overflow-wrap:normal}@media(max-width:1050px){.sf27-venues ol{grid-template-columns:1fr 1fr}.sf27-venues li:nth-child(n){border-right:1px solid #fff;border-bottom:1px solid #fff}.sf27-venues li:nth-child(2n){border-right:0}.sf27-venues li:nth-last-child(-n+2){border-bottom:0}}@media(max-width:550px){.sf27-venues ol{grid-template-columns:1fr}.sf27-venues li:nth-child(n){border-right:0;border-bottom:1px solid #fff}.sf27-venues li:last-child{border-bottom:0}.sf27-venues li img{height:6.5rem}}`;
  document.head.append(photoStyle);
  const target = Date.parse('2026-10-30T09:30:00Z');
  const panel = document.createElement('div');
  panel.className = 'sf27-announcement';
  panel.innerHTML = `<div><small>SF4 · ALBUM FOUR IS AVAILABLE TO PREORDER</small><h3>NEW RECORD.<br>FIRST IN LINE.</h3><p>CD £11.99 · Vinyl £29.99 · CD + vinyl £33.99. The album title and artwork are not final; the official store currently lists shipping in mid-2027.</p><p>Preorder by <strong>26 October, 9am UK / 4am Chicago</strong> for stadium presale access. This countdown is for the access deadline.</p><p class="sf27-clock" role="timer" aria-label="Time remaining to qualify for stadium presale access"></p><a href="https://shop.samfender.com/" target="_blank" rel="noreferrer">PREORDER SF4 ↗</a><a href="https://samfender.lnk.to/npnsf27ST" target="_blank" rel="noreferrer">NO-PURCHASE-NECESSARY ACCESS ↗</a><p>Stadium presale: <strong>28 October, 9:30am UK / 4:30am Chicago.</strong><br>General sale: <strong>30 October, 9:30am UK / 4:30am Chicago.</strong></p><p>Access does not guarantee tickets. Up to six tickets per person. Check the official site for full terms.</p></div><div><small>CONFIRMED · BELGIUM · 3 JULY 2027</small><h3>ROCK<br>WERCHTER.</h3><p>Sam closes the Main Stage on <strong>Saturday 3 July 2027</strong> at Festivalpark Werchter, Belgium.</p><p>Festival tickets go on sale <strong>30 October at 10am Belgian time / 4am Chicago.</strong> Festival presale registration is separate from the stadium tour.</p><a href="https://www.rockwerchter.be/en/news/sam-fender-closes-the-main-stage-on-saturday-3-july" target="_blank" rel="noreferrer">OFFICIAL FESTIVAL ANNOUNCEMENT ↗</a><a href="https://www.rockwerchter.be/en/" target="_blank" rel="noreferrer">FESTIVAL TICKETS &amp; PRESALE ↗</a><a href="https://www.instagram.com/p/DeuUjZxCWcx/" target="_blank" rel="noreferrer">WATCH THE FESTIVAL PROMO ↗</a></div>`;
  section.querySelector('.sf27-promo')?.insertAdjacentElement('beforebegin', panel);
  if (!panel.isConnected) section.append(panel);
  const albumCopy = panel.firstElementChild;
  albumCopy.querySelector('h3').innerHTML = 'GENERAL SALE.<br>30 OCTOBER.';
  const albumParagraphs = albumCopy.querySelectorAll('p');
  albumParagraphs[1].innerHTML = 'Three extra headline shows are now listed: <strong>Cardiff 12 June, Edinburgh 10 July and London 2 September 2027.</strong> Ticketmaster lists their general sale for <strong>Friday 30 October, 9:30am UK / 4:30am Chicago</strong>.';
  albumParagraphs[3].innerHTML = 'General sale remains <strong>Friday 30 October, 9:30am UK / 4:30am Chicago.</strong> Album presale registration has closed. Eligible fans should use the link and code already emailed by the official store.';
  const changeLink = document.createElement('a');
  changeLink.href = 'https://www.samfender.com/';
  changeLink.target = '_blank';
  changeLink.rel = 'noreferrer';
  changeLink.textContent = 'LATEST DATES & OFFICIAL TICKET LINKS ↗';
  albumCopy.append(changeLink);
  albumCopy.querySelector('a[href="https://samfender.lnk.to/npnsf27ST"]').remove();
  albumCopy.querySelector('a[href="https://shop.samfender.com/"]').textContent = 'SF4 · OFFICIAL ALBUM STORE ↗';
  const pricePanel = document.createElement('aside');
  pricePanel.className = 'sf27-ticket-prices';
  pricePanel.innerHTML = `<small>UPDATED UK STADIUM PRICES · 26 OCTOBER 2026</small><h3>STANDING £85.<br>SEATS FROM £55.</h3><p>Seated price bands: £55 / £75 / £95. Venue and ticketing fees, plus the £1 LIVE Trust contribution, are additional. Premium front-standing sections have been removed; all standing ticket holders have the same opportunity to reach the front.</p><p>These announced prices apply to the UK stadium shows. Check the official seller for Dublin and Rock Werchter pricing.</p><a href="https://www.nme.com/news/music/sam-fender-scraps-front-standing-tickets-reduced-prices-2027-stadium-tour-3974164" target="_blank" rel="noreferrer">SAM’S PRICE UPDATE · NME ↗</a>`;
  venues.after(pricePanel);
  section.querySelectorAll('.sf27-show-dates time').forEach(time => {
    const link = document.createElement('a');
    link.className = 'sf27-date-ticket';
    link.href = 'https://www.samfender.com/';
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = 'OFFICIAL TICKETS · ' + time.textContent.replace(' · NEW DATE', '') + ' ↗';
    link.setAttribute('aria-label', 'Official presale options for ' + time.textContent + ' at ' + time.closest('li').querySelector('b').textContent);
    time.after(link);
    if (time.closest('li').querySelector('b').textContent.includes('St James')) {
      const notice = document.createElement('strong');
      notice.className = 'sf27-sale-change';
      notice.textContent = 'NEWCASTLE PRESALE · RESCHEDULED TO 29 OCT · CHECK SELLER FOR AVAILABILITY';
      link.before(notice);
    }
  });
  const clock = panel.querySelector('.sf27-clock');
  clock.setAttribute('aria-label', 'Time until general sale on 30 October at 9:30am UK');
  const updateClock = () => {
    const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
    if (!seconds) {
      clock.textContent = 'General sale has opened. Check the official seller for availability.';
      return;
    }
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds % 86400 / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    clock.textContent = `GENERAL SALE: ${days}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds % 60).padStart(2, '0')}s`;
  };
  updateClock();
  const timer = setInterval(() => {
    updateClock();
    if (Date.now() >= target) clearInterval(timer);
  }, 1000);
  const style = document.createElement('style');
  style.textContent = `.sf27-announcement{display:grid;grid-template-columns:1fr 1fr;margin-top:1.5rem;border:1px solid #101010;background:#1754d1;color:#fff}.sf27-announcement>div{padding:clamp(1.5rem,3vw,3rem)}.sf27-announcement>div+div{border-left:1px solid #fff}.sf27-announcement small,.sf27-announcement a{font-family:'DM Mono',monospace;font-size:.74rem}.sf27-announcement h3{font-family:'Archivo Black',sans-serif;font-size:clamp(2rem,4vw,4rem);line-height:.9;letter-spacing:-.045em;margin:1rem 0}.sf27-announcement p{line-height:1.55}.sf27-announcement a{display:block;color:inherit;margin-top:1rem;text-underline-offset:4px}.sf27-announcement .sf27-clock{font-family:'DM Mono',monospace;font-size:clamp(1.25rem,3vw,2.5rem);font-variant-numeric:tabular-nums}@media(max-width:700px){.sf27-announcement{grid-template-columns:1fr}.sf27-announcement>div+div{border-left:0;border-top:1px solid #fff}}`;
  document.head.append(style);
  style.textContent += '.sf27-sale-change{font:500 .65rem/1.5 "DM Mono",monospace;color:#fff;background:#1754d1;padding:.5rem;display:block}.sf27-announcement .sf27-clock{font-size:clamp(1rem,2vw,1.7rem)}';
  style.textContent += `.sf27-ticket-prices{margin-top:1.5rem;padding:clamp(1.25rem,3vw,2rem);border:1px solid #101010;background:#101010;color:#fff}.sf27-ticket-prices small,.sf27-ticket-prices a{font:.72rem/1.5 'DM Mono',monospace}.sf27-ticket-prices h3{font:clamp(1.8rem,3vw,3rem)/.95 'Archivo Black',sans-serif;margin:1rem 0}.sf27-ticket-prices p{max-width:65rem;font-size:.95rem;line-height:1.6}.sf27-ticket-prices a,.sf27-date-ticket{color:#b8cdff;text-underline-offset:3px}.sf27-date-ticket{font:.65rem/1.4 'DM Mono',monospace;margin-bottom:.5rem}`;
  const festival = panel.lastElementChild;
  festival.className = 'sf27-festival';
  const festivalCopy = document.createElement('div');
  while (festival.firstChild) festivalCopy.append(festival.firstChild);
  const artwork = document.createElement('img');
  artwork.src = 'assets/sam-fender-rock-werchter-2027.jpg';
  artwork.alt = 'Official Rock Werchter 2027 poster: Sam Fender, Saturday 3 July, Festivalpark Werchter, Belgium';
  artwork.loading = 'lazy';
  artwork.width = 920;
  artwork.height = 920;
  festival.append(artwork, festivalCopy);
  const promo = section.querySelector('.sf27-promo');
  const videoDetails = document.createElement('details');
  videoDetails.className = 'sf27-video-details';
  const summary = document.createElement('summary');
  summary.textContent = 'WATCH THE ANNOUNCEMENT FILM';
  promo.before(videoDetails);
  videoDetails.append(summary, promo);
  section.querySelector('.latest-news-grid').after(venues);
  venues.after(panel);
  const charity = document.createElement('aside');
  charity.className = 'sf27-charity';
  charity.innerHTML = `<strong>£1 A TICKET. BACK TO THE GRASSROOTS.</strong><p>The 2027 UK stadium ticket listings pledge £1 per ticket to LIVE Trust, subject to taxes. LIVE Trust funds grassroots music programmes, including venue support delivered by Music Venue Trust.</p><div><a href="https://www.ticketmaster.co.uk/sam-fender-proper-massive-stadium-tour-manchester-15-07-2027/event/3E006553EBE66AFD" target="_blank" rel="noreferrer">TOUR DONATION DETAILS ↗</a><a href="https://www.livetrust.org/news/live-trust-announces-1-million-in-additional-funding" target="_blank" rel="noreferrer">LIVE TRUST &amp; MUSIC VENUE TRUST ↗</a></div>`;
  venues.append(charity);
  style.textContent += `.sf27-charity{padding:1.25rem 1.5rem;background:#172c56;border-top:1px solid #637cae;color:#fff}.sf27-charity>strong{font:1.1rem/1.2 'Archivo Black',sans-serif}.sf27-charity p{max-width:65rem;font-size:.9rem;line-height:1.6;margin:.75rem 0}.sf27-charity>div{display:flex;flex-wrap:wrap;gap:.75rem 1.5rem}.sf27-charity a{color:#c7d8ff;font:.7rem/1.5 'DM Mono',monospace;text-underline-offset:3px}`;
  const campaign = document.createElement('figure');
  campaign.className = 'sf27-campaign-photo';
  campaign.innerHTML = `<picture><source media="(max-width:600px)" srcset="https://www.samfender.com/wp-content/themes/samfender/assets-sf27/img/phase-3-bg-m.jpg"><img src="https://www.samfender.com/wp-content/themes/samfender/assets-sf27/img/phase-3-bg.jpg" alt="Sam Fender leaning on a rooftop railing in the official Proper Massive Stadium Tour ’27 campaign photo" width="1440" height="900" loading="lazy"></picture><figcaption><span>PROPER MASSIVE STADIUM TOUR ’27</span><a href="https://www.samfender.com/" target="_blank" rel="noreferrer">OFFICIAL CAMPAIGN PHOTO ↗</a></figcaption>`;
  venues.before(campaign);
  const preorder = panel.firstElementChild;
  preorder.classList.add('sf27-preorder');
  const preorderCopy = document.createElement('div');
  while (preorder.firstChild) preorderCopy.append(preorder.firstChild);
  const recordPhoto = document.createElement('a');
  recordPhoto.className = 'sf27-record-photo';
  recordPhoto.href = 'https://shop.samfender.com/';
  recordPhoto.target = '_blank';
  recordPhoto.rel = 'noreferrer';
  recordPhoto.innerHTML = `<img src="https://www.samfender.com/wp-content/themes/samfender/assets-sf27/img/sf-lp-cd-image.png?v=1" alt="Official SF4 vinyl and CD preorder mockup; title and artwork are not final" width="598" height="402" loading="lazy"><span>SF4 · PROVISIONAL ARTWORK · OFFICIAL STORE ↗</span>`;
  preorder.append(recordPhoto, preorderCopy);
  style.textContent += `.sf27-campaign-photo{margin:1.5rem 0 0;background:#101010;color:#fff;border:1px solid #101010}.sf27-campaign-photo picture,.sf27-campaign-photo img{display:block;width:100%}.sf27-campaign-photo img{height:clamp(260px,38vw,480px);object-fit:cover;object-position:center 48%}.sf27-campaign-photo figcaption{display:flex;justify-content:space-between;gap:1rem;padding:1rem 1.25rem;font:500 .7rem/1.5 'DM Mono',monospace}.sf27-campaign-photo a{color:#bbcaff}.sf27-announcement .sf27-preorder{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:2rem;align-items:center}.sf27-announcement .sf27-record-photo{margin:0;display:block}.sf27-record-photo img{display:block;width:100%;height:auto}.sf27-record-photo span{display:block;font-size:.65rem;line-height:1.5;margin-top:.75rem}@media(max-width:650px){.sf27-announcement .sf27-preorder{grid-template-columns:1fr;gap:1rem}.sf27-record-photo{max-width:350px;margin:auto!important}.sf27-campaign-photo img{height:360px;object-position:center 38%}.sf27-campaign-photo figcaption{flex-direction:column;gap:.3rem}}`;
  style.textContent += `.latest-news-head{margin-bottom:1.5rem}.latest-news-head h2{font-size:clamp(2.8rem,5vw,5rem)}.latest-news-grid article{min-height:20rem}.sf27-venues{margin-top:1.5rem;border-top:1px solid #101010}.sf27-venues-head{padding:1.5rem;gap:1.25rem}.sf27-venues-head h3{font-size:clamp(1.8rem,3vw,3rem)}.sf27-announcement{grid-template-columns:1fr}.sf27-announcement>div{padding:clamp(1.25rem,2.5vw,2rem)}.sf27-announcement>div+div{border-left:0;border-top:1px solid #fff}.sf27-announcement h3{font-size:clamp(2rem,3.3vw,3.2rem)}.sf27-announcement .sf27-festival{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:2rem;align-items:center;background:#101010}.sf27-festival>img{display:block;width:100%;height:auto;max-width:460px;margin:auto}.sf27-festival p{max-width:36rem}.sf27-video-details{margin-top:1.5rem;border:1px solid #101010;background:#1754d1;color:#fff}.sf27-video-details>summary{cursor:pointer;padding:1.3rem;font:500 .85rem 'DM Mono',monospace}.sf27-video-details .sf27-promo{margin-top:0;border:0;border-top:1px solid #101010}.sf27-video-details .sf27-promo-copy h3{font-size:clamp(2rem,4vw,4rem)}@media(max-width:650px){.sf27-announcement .sf27-festival{grid-template-columns:1fr;gap:1rem}.sf27-venues-head{padding:1.25rem}.sf27-festival>img{max-width:360px}}`;
  style.textContent += '.sf27-show-dates{display:flex;flex-direction:column;gap:.3rem}.sf27-show-dates time{font:500 .78rem/1.4 "DM Mono",monospace;color:#9dbaff}.sf27-announcement p{font-size:.95rem}';
  // Current ticket status, checked against MyTicket on 30 October 2026.
  section.querySelector('.chapter').textContent = 'UPDATED 30 OCTOBER 2026';
  const soldOutDates = new Set(['2027-06-03', '2027-06-05', '2027-06-10', '2027-06-18', '2027-07-01', '2027-07-08', '2027-07-15', '2027-07-17']);
  const availableLinks = {
    '2027-06-12': 'https://www.ticketmaster.co.uk/sam-fender-proper-massive-stadium-tour-cardiff-12-06-2027/event/3500655AC5FC7455',
    '2027-06-20': 'https://www.ticketmaster.co.uk/sam-fender-proper-massive-stadium-tour-london-20-06-2027/event/23006554D6410D47',
    '2027-07-10': 'https://www.ticketmaster.co.uk/sam-fender-proper-massive-stadium-tour-edinburgh-10-07-2027/event/3600655B90A133A6',
    '2027-09-02': 'https://www.ticketmaster.co.uk/sam-fender-proper-massive-stadium-tour-london-02-09-2027/event/2300655AF44913E7'
  };
  section.querySelectorAll('.sf27-sale-change').forEach(notice => notice.remove());
  section.querySelectorAll('.sf27-show-dates time').forEach(time => {
    const sold = soldOutDates.has(time.dateTime);
    const badge = document.createElement('span');
    badge.className = 'sf27-status ' + (sold ? 'sold-out' : 'tickets-listed');
    badge.textContent = sold ? 'SOLD OUT' : 'TICKETS LISTED';
    const link = time.nextElementSibling;
    link.href = sold ? 'https://myticket.co.uk/artists/Sam-Fender' : availableLinks[time.dateTime];
    link.textContent = sold ? 'OFFICIAL STATUS / WAITING LIST ↗' : 'BUY TICKETS ↗';
    link.setAttribute('aria-label', (sold ? 'Official sold-out status and waiting list options' : 'Buy official tickets') + ' for ' + time.textContent + ' at ' + time.closest('li').querySelector('b').textContent);
    time.after(badge);
  });
  venues.querySelector('.sf27-venues-note').innerHTML = 'CHECKED 30 OCTOBER 2026 · 8 SOLD OUT · 4 WITH TICKET LINKS · <a href="https://myticket.co.uk/artists/Sam-Fender" target="_blank" rel="noreferrer">OFFICIAL STATUS ↗</a><br>Wunderhorse supports the UK stadium dates. Check the seller for current availability.';
  newsCard.querySelector('p').textContent = 'Eight headline shows are marked sold out. Ticket links remain for Cardiff 12 June, Wembley 20 June and 2 September, and Edinburgh 10 July. Checked 30 October.';
  clearInterval(timer);
  clock.remove();
  preorderCopy.querySelector('h3').innerHTML = 'TICKETS.<br>ON SALE NOW.';
  preorderCopy.querySelector('small').textContent = 'SF27 · GENERAL SALE UPDATE';
  const preorderParagraphs = preorderCopy.querySelectorAll('p');
  preorderParagraphs[0].textContent = 'SF4 is Sam’s upcoming fourth album. The previously advertised title and artwork are provisional; check the official store for current album information and ordering options.';
  preorderParagraphs[1].innerHTML = 'General sale is open. Eight shows are marked sold out by MyTicket; four headline dates still have official purchase links. Use the links beneath each date for the latest availability.';
  preorderParagraphs[2].innerHTML = 'The Newcastle presale rescheduling is complete. For waiting-list options, use the <a href="https://forms.poweredbyencorepro.com/forms/d4e4702d-37f8-42d5-9465-884b9d7ee031/3J11F8dL74M3mkhdtP0j" target="_blank" rel="noreferrer">official MyTicket waiting list</a>.';
  festivalCopy.querySelectorAll('p')[1].innerHTML = '<strong>Festival tickets are on sale.</strong> One day €143 · four days €320 · selected two-day combinations €259 · Backyard one day €242. Prices include service fees, mobility and eco contributions. Camping is separate. Festival tickets include Belgian train travel to Leuven or Aarschot and the festival shuttle, subject to the festival’s terms.';
  const festivalTickets = festivalCopy.querySelector('a[href="https://www.rockwerchter.be/en/"]');
  festivalTickets.href = 'https://www.rockwerchter.be/en/info/tickets';
  festivalTickets.textContent = 'FESTIVAL TICKETS & PRICES ↗';
  style.textContent += '.sf27-status{display:inline-block;align-self:flex-start;padding:.25rem .45rem;font:500 .65rem/1.4 "DM Mono",monospace;letter-spacing:.04em}.sf27-status.sold-out{background:#f1e6d4;color:#111}.sf27-status.tickets-listed{background:#b8d9ff;color:#102d50}.sf27-venues-note a{color:inherit}.sf27-show-dates{gap:.4rem}';
  style.textContent += `.sf27-venues li{grid-template-columns:1fr;align-items:start;gap:1rem}.sf27-venues li img{height:clamp(160px,17vw,220px);object-fit:cover}.sf27-venues li figure a{font-size:.6rem}.sf27-venue-copy{gap:.65rem}.sf27-venues li .sf27-venue-copy b{font-size:1.35rem}@media(max-width:550px){.sf27-venues li img{height:210px}}`;
  const newSingle = document.createElement('article');
  newSingle.className = 'sf-new-single';
  newSingle.innerHTML = `<small>NEW SINGLE · 3 NOVEMBER 2026 · THE ROLLING STONES COVER</small><h3>YOU CAN’T ALWAYS<br>GET WHAT YOU WANT.</h3><p>Sam brings it home to North Shields, with the choir from his old school, John Spence Community High School, and Easington Colliery Band. The recording soundtracks the 2026 John Lewis Christmas advert.</p><p>The CD and 7-inch are backed with his cover of Lindisfarne’s “Winter Song.” Sam and Polydor are donating 100% of the net profits from eligible UK CD and 7-inch sales through his official store to Teenage Cancer Trust.</p><a href="https://shop.samfender.com/" target="_blank" rel="noreferrer">THE SINGLE · OFFICIAL STORE ↗</a><a href="https://www.universalmusic.ca/2026/11/03/sam-fender-covers-the-rolling-stones-seminal-you-cant-always-get-what-you-want/" target="_blank" rel="noreferrer">OFFICIAL RELEASE DETAILS ↗</a>`;
  section.querySelector('.latest-news-head').after(newSingle);
  const lyricVideo = document.createElement('div');
  lyricVideo.className = 'sf-single-video';
  lyricVideo.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/qVbu5FLCvd0" title="Sam Fender — You Can’t Always Get What You Want (Official Video)" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe><a href="https://youtu.be/qVbu5FLCvd0" target="_blank" rel="noreferrer">WATCH THE OFFICIAL VIDEO ↗</a><a href="https://youtu.be/uJqzAkWvaA4" target="_blank" rel="noreferrer">LYRIC VIDEO ↗</a>`;
  const singleCopy = document.createElement('div');
  while (newSingle.firstChild) singleCopy.append(newSingle.firstChild);
  newSingle.append(singleCopy, lyricVideo);
  style.textContent += `.sf-new-single{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2rem;align-items:center}.sf-single-video iframe{display:block;width:100%;aspect-ratio:16/9;border:0;background:#111}.sf-single-video a{font-size:.7rem}@media(max-width:800px){.sf-new-single{grid-template-columns:1fr;gap:1rem}}`;
  section.querySelector('.chapter').textContent = 'UPDATED 3 NOVEMBER 2026';
  style.textContent += `.sf-new-single{padding:clamp(1.5rem,3vw,2.5rem);margin-bottom:1.5rem;background:#1754d1;color:#fff;border:1px solid #101010}.sf-new-single small,.sf-new-single a{font:.72rem/1.5 'DM Mono',monospace}.sf-new-single h3{font:clamp(1.8rem,4vw,4rem)/.95 'Archivo Black',sans-serif;letter-spacing:-.04em;margin:1rem 0}.sf-new-single p{max-width:65rem;line-height:1.6}.sf-new-single a{color:inherit;display:inline-block;margin:.5rem 1.5rem .5rem 0;text-underline-offset:3px}`;
  const northAmerica = document.createElement('aside');
  northAmerica.className = 'sf-na-announcement';
  const northAmericaShows = [
    ['2027-04-20', 'Boston, US', 'MGM Music Hall at Fenway', 'Sold out', 'https://www.ticketmaster.com/event/0100656601C51D70'],
    ['2027-04-22', 'New York, US', 'Radio City Music Hall', 'Sold out', 'https://www.ticketmaster.com/event/3C00656ABE8B30D1'],
    ['2027-04-24', 'Toronto, Canada', 'Scotiabank Arena', 'Tickets listed', 'https://www.ticketmaster.ca/event/1000656ACA76BE29'],
    ['2027-04-27', 'Milwaukee, US', 'The Rave – Eagles Ballroom', 'Sold out', 'https://www.etix.com/ticket/p/77865368/sam-fendernorth-america-tour-27-milwaukee-the-rave-eagles-club'],
    ['2027-04-29', 'Morrison (Denver area), US', 'Red Rocks Amphitheatre', 'Sold out', 'https://www.axs.com/events/1695294/sam-fender-north-america-tour-27-tickets'],
    ['2027-05-01', 'Tempe (Phoenix area), US', 'Mullett Arena', 'Sold out', 'https://www.ticketmaster.com/event/1900656BC0228316'],
    ['2027-05-03', 'Los Angeles, US', 'Greek Theatre', 'Sold out', 'https://www.ticketmaster.com/event/0900656AEBAC19FB'],
    ['2027-05-05', 'Portland, Oregon, US', 'Stumptown Music Hall', 'Presale link listed', 'https://laylo.com/samfender/m/sY0U7F'],
    ['2027-05-07', 'Seattle, US', 'WAMU Theater', 'Sold out', 'https://www.ticketmaster.com/event/0F00656BBA38AC0C'],
    ['2027-05-09', 'Vancouver, Canada', 'Rogers Arena', 'Tickets listed', 'https://www.ticketmaster.ca/event/11006567183E5E01']
  ];
  const northAmericaRows = northAmericaShows.map(([date, city, venue, status, url]) => {
    const label = status === 'Tickets listed' ? 'Buy tickets' : status === 'Sold out' ? 'Official event page' : 'Official presale link';
    return `<li><time datetime="${date}">${dateFormat.format(new Date(date + 'T12:00:00Z'))} 2027</time><strong>${city}</strong><span>${venue}</span><span class="sf-na-status">${status}</span><a href="${url}" target="_blank" rel="noreferrer" aria-label="${label} for ${city}">${label}</a></li>`;
  }).join('');
  northAmerica.innerHTML = `<small>TOUR TICKETS · CHECKED 7 DECEMBER 2026</small><h3>NORTH AMERICA.<br>SEE YOU IN ’27.</h3><p>Seven of ten shows are marked sold out. Toronto and Vancouver still have official ticket listings. Portland’s May 5 show is at Stumptown Music Hall. Sam’s official tour page still lists a presale link for that date. Check the official seller for current availability.</p><details><summary>ALL 10 DATES, VENUES &amp; TICKET LINKS</summary><ol>${northAmericaRows}</ol></details><a href="https://www.samfender.com/" target="_blank" rel="noreferrer">SAM’S OFFICIAL TOUR PAGE</a>`;
  section.querySelector('.latest-news-head').after(northAmerica);
  document.querySelector('#join .america-actions')?.insertAdjacentHTML('beforebegin', '<p class="america-platinum"><strong>“Rein Me In” went Platinum in the US.</strong> Sam and Olivia Dean’s duet had passed 846 million worldwide streams by the November 2026 tour announcement. <a href="https://mullettarena.com/wp-content/uploads/2026/11/Sam-Fender-Spring-Tour.Final_.pdf#page=2" target="_blank" rel="noreferrer">Tour press release (PDF)</a></p>');
  document.querySelector('#join .america-platinum')?.insertAdjacentHTML('afterend', `
    <article class="america-wrapped" aria-labelledby="wrapped-2026-title">
      <h3 id="wrapped-2026-title">Spotify Wrapped 2026</h3>
      <p>Sam Fender and Olivia Dean’s <strong>“Rein Me In”</strong> was the most-streamed song in <a href="https://www.irishtimes.com/culture/music/2026/12/02/spotify-wrapped-2026-zach-bryan-emerges-as-the-most-streamed-artist-in-ireland/">Ireland</a> and ranked No. 2 in both the <a href="https://www.standard.co.uk/culture/music/spotify-wrapped-2026-top-most-streamed-artists-b1307328.html">UK</a> and <a href="https://www.timeout.com/australia/news/spotify-wrapped-2026-just-dropped-here-are-australias-top-artists-songs-and-albums-120226">Australia</a>.</p>
      <p><em>People Watching</em> was Ireland’s No. 7 album.</p>
      <a class="america-wrapped-video" href="https://www.youtube.com/watch?v=HVYsfOB83ks" target="_blank" rel="noreferrer">Watch Sam in Spotify’s UK &amp; Ireland Wrapped video</a>
    </article>`);
  style.textContent += `.america-intro .america-wrapped{padding:1rem 1.25rem;margin:1rem 0;background:#101010;color:#fff}.america-wrapped h3{margin:0 0 .5rem;font:1.15rem/1.3 'Archivo Black',sans-serif}.america-wrapped p{margin:.35rem 0;font-size:1rem;line-height:1.5}.america-wrapped a{color:inherit;text-decoration:underline;text-underline-offset:.2em}.america-wrapped-video{display:inline-block;margin-top:.5rem;font-size:.875rem}`;
  style.textContent += '.sf-na-announcement details summary,.sf-na-announcement li a{font-size:.875rem}.sf-na-announcement .sf-na-status{font-weight:700}.america-intro .america-platinum{font-size:1rem;line-height:1.5;margin:1rem 0}.america-platinum a{color:inherit;text-underline-offset:.2em}';
  style.textContent += `.sf-na-announcement{padding:clamp(1.5rem,3vw,2.5rem);margin-bottom:1.5rem;background:#1754d1;color:#fff;border:1px solid #101010}.sf-na-announcement small,.sf-na-announcement a,.sf-na-announcement summary,.sf-na-announcement time{font:.72rem/1.5 'DM Mono',monospace}.sf-na-announcement h3{font:clamp(2rem,4vw,4rem)/.95 'Archivo Black',sans-serif;margin:1rem 0}.sf-na-announcement p{max-width:55rem;line-height:1.6}.sf-na-announcement a{color:inherit;text-underline-offset:4px}.sf-na-announcement details{margin:1.5rem 0;border-top:1px solid #8eb0ff;border-bottom:1px solid #8eb0ff}.sf-na-announcement summary{cursor:pointer;padding:1rem 0}.sf-na-announcement ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:0 2rem}.sf-na-announcement li{display:flex;flex-direction:column;gap:.35rem;padding:1rem 0;border-top:1px solid #8eb0ff}.sf-na-announcement li strong{font-size:1.15rem}.sf-na-announcement li span{font-size:.9rem}.sf-na-announcement li a{margin-top:.3rem}@media(max-width:650px){.sf-na-announcement ol{grid-template-columns:1fr}}`;
  const glastonbury = document.createElement('article');
  glastonbury.className = 'sf-glasto-announcement';
  glastonbury.innerHTML = `<small>CONFIRMED · 18 NOVEMBER 2026</small><h3>GLASTONBURY.<br>SAM’S HEADLINING.</h3><p>From North Shields to the top of the Pyramid Stage. Sam joins Harry Styles and Billie Eilish as a Glastonbury 2027 headliner.</p><p><strong>Friday 25 June 2027 · Pyramid Stage headline set.</strong><br>Worthy Farm, Pilton, Somerset. Festival: 23–27 June; set time to be announced.</p><a href="https://www.glastonburyfestivals.co.uk/news/glastonbury-2027-line-up-so-far/" target="_blank" rel="noreferrer">OFFICIAL FESTIVAL ANNOUNCEMENT ↗</a>`;
  const glastoCopy = document.createElement('div');
  while (glastonbury.firstChild) glastoCopy.append(glastonbury.firstChild);
  const glastoPoster = document.createElement('a');
  glastoPoster.href = 'https://www.glastonburyfestivals.co.uk/wp-content/uploads/2026/11/Glastonbury2027_socials_18.11.26-1.png';
  glastoPoster.target = '_blank';
  glastoPoster.rel = 'noreferrer';
  glastoPoster.setAttribute('aria-label', 'Open the full-size Glastonbury 2027 lineup poster');
  glastoPoster.innerHTML = '<img src="https://www.glastonburyfestivals.co.uk/wp-content/uploads/2026/11/Glastonbury2027_socials_18.11.26-1-768x1024.png" alt="Official Glastonbury 2027 lineup poster, with Sam Fender listed among the headliners" width="768" height="1024" loading="lazy"><span>VIEW FULL-SIZE LINEUP POSTER</span>';
  glastonbury.append(glastoCopy, glastoPoster);
  style.textContent += '.sf-glasto-announcement{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:2rem;align-items:center}.sf-glasto-announcement> a{display:block}.sf-glasto-announcement img{display:block;width:100%;height:auto;max-width:420px;margin:auto}.sf-glasto-announcement>a span{display:block;margin-top:.75rem;text-align:center;font-size:.875rem}.sf-glasto-announcement small,.sf-glasto-announcement a{font-size:.875rem}@media(max-width:700px){.sf-glasto-announcement{grid-template-columns:1fr}.sf-glasto-announcement img{max-width:380px}}';
  const wayOutWest = document.createElement('article');
  wayOutWest.className = 'sf-wow-announcement';
  wayOutWest.innerHTML = `<small>FESTIVAL ANNOUNCEMENT · 2 DECEMBER 2026</small>
    <h3>WAY OUT WEST 2027.</h3>
    <p><strong><time datetime="2027-08-14">Saturday, August 14, 2027</time> · Slottsskogen, Gothenburg, Sweden</strong></p>
    <p>The organizers say this will be Sam’s only Nordic festival appearance in 2027.</p>
    <p>Limited one-day tickets: <time datetime="2026-12-03T10:00:00+01:00">Thursday, December 3 at 10 a.m. Sweden / 3 a.m. Chicago</time>. Youth 1,195 SEK · Standard 1,895 SEK · VIP 2,895 SEK.</p>
    <div class="sf-wow-links"><a href="https://www.wayoutwest.se/tickets/" target="_blank" rel="noreferrer">OFFICIAL FESTIVAL TICKETS</a><a href="https://www.wayoutwest.se/nyheter/sam-fender-confirmed-for-way-out-west-2027/" target="_blank" rel="noreferrer">FESTIVAL ANNOUNCEMENT</a><a href="https://www.instagram.com/p/DgcK7gvtI0m/" target="_blank" rel="noreferrer">WAY OUT WEST ON INSTAGRAM</a></div>`;
  const lowlands = document.createElement('article');
  lowlands.className = 'sf27-festival sf-lowlands';
  lowlands.innerHTML = `<div><small>CONFIRMED · 7 DECEMBER 2026</small>
    <h3>LOWLANDS 2027</h3>
    <p>Sam is the first headliner announced for Lowlands, at the Walibi festival grounds in Biddinghuizen, Netherlands. The festival runs August 20–22, 2027; his exact performance day is still TBA.</p>
    <p><strong>General sale:</strong> <time datetime="2026-12-12T10:00:00+01:00">Saturday, December 12, 2026 at 10 a.m. Netherlands time / 3 a.m. Chicago</time>. Ticketmaster also lists a VodafoneZiggo presale for invited fans on December 10 at the same local time.</p>
    <p>The €365 weekend pass includes camping, the shuttle from Lelystad station, and service fees. No single-day tickets are offered.</p>
    <a href="https://www.ticketmaster.nl/event/lowlands-2027-festivalticket-tickets/1389736774?language=en-us" target="_blank" rel="noreferrer">OFFICIAL FESTIVAL TICKETS</a>
    <a href="https://lowlands.nl/acts/sam-fender/" target="_blank" rel="noreferrer">SAM’S OFFICIAL LOWLANDS LISTING</a></div>`;
  const festivals = document.createElement('section');
  festivals.className = 'sf-festivals';
  festivals.id = 'festivals-2027';
  festivals.setAttribute('aria-labelledby', 'sf-festivals-title');
  festivals.innerHTML = '<h3 id="sf-festivals-title">2027 FESTIVALS</h3>';
  [
    ['Glastonbury', '2027-06-25', 'Worthy Farm, England', glastonbury],
    ['Rock Werchter', '2027-07-03', 'Werchter, Belgium', festival],
    ['Way Out West', '2027-08-14', 'Gothenburg, Sweden', wayOutWest],
    ['Lowlands', '2027-08-20', 'Biddinghuizen, Netherlands · set day TBA', lowlands, '2027-08-22']
  ].forEach(([name, date, location, card, endDate]) => {
    const details = document.createElement('details');
    details.setAttribute('name', 'sf-festival-details');
    const summary = document.createElement('summary');
    const start = new Date(date + 'T12:00:00Z');
    const dateMarkup = endDate
      ? `<time datetime="${date}">${start.getUTCDate()}</time>–<time datetime="${endDate}">${dateFormat.format(new Date(endDate + 'T12:00:00Z'))}</time>`
      : `<time datetime="${date}">${dateFormat.format(start)}</time>`;
    summary.innerHTML = `<span class="sf-festival-label">${name}</span><span class="sf-festival-date"><span class="sf-festival-days">${dateMarkup}</span> · ${location}</span>`;
    details.append(summary, card);
    festivals.append(details);
  });
  section.querySelector('.latest-news-head').after(festivals);
  style.textContent += `
    .sf-festivals{margin:0 0 1.5rem;border:1px solid #101010;background:#101010;color:#fff}
    .sf-festivals #sf-festivals-title{padding:.85rem 1.15rem;margin:0;font:1.125rem/1.2 'Archivo Black',sans-serif;color:#b8d9ff}
    .sf-festivals>details{border-top:1px solid #536da7;margin:0}
    .sf-festivals>details>summary{cursor:pointer;padding:.8rem 1.15rem;color:#fff;font:1rem/1.4 'Libre Franklin',sans-serif}
    .sf-festivals>details>summary:focus-visible{outline:2px solid #b8d9ff;outline-offset:-4px}
    .sf-festival-label{font-weight:600;margin-right:.75rem}
    .sf-festival-date{font-size:.875rem;color:#b8d9ff}
    .sf-festivals .sf-glasto-announcement,.sf-festivals .sf-wow-announcement{margin:0;border:0}
    .sf-festivals .sf27-festival{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);align-items:center;gap:1.5rem;padding:clamp(1.25rem,3vw,2rem)}
    .sf-festivals .sf-lowlands{display:block}
    .sf-festivals .sf27-festival h3{margin:.75rem 0;font:clamp(1.5rem,3vw,2.5rem)/.95 'Archivo Black',sans-serif}
    .sf-festivals .sf27-festival p{font-size:1rem;line-height:1.6}
    .sf-festivals .sf27-festival small,.sf-festivals .sf27-festival a{font:.875rem/1.5 'DM Mono',monospace}
    .sf-festivals .sf27-festival a{display:block;color:#b8d9ff;margin-top:.65rem;text-underline-offset:4px}
    @media(max-width:650px){.sf-festivals .sf27-festival{grid-template-columns:1fr}.sf-festival-date{display:block;margin-left:1.15rem}}
  `;
  style.textContent += `.sf-wow-announcement{padding:clamp(1.5rem,3vw,2.5rem);margin-bottom:1.5rem;background:#1754d1;color:#fff;border:1px solid #101010}.sf-wow-announcement small,.sf-wow-links a{font:.875rem/1.5 'DM Mono',monospace}.sf-wow-announcement h3{font:clamp(2rem,5vw,4rem)/.95 'Archivo Black',sans-serif;letter-spacing:-.04em;margin:1rem 0}.sf-wow-announcement p{font-size:1rem;line-height:1.6;max-width:55rem}.sf-wow-links{display:flex;flex-wrap:wrap;gap:.6rem 1.5rem;margin-top:1rem}.sf-wow-links a{color:inherit;text-decoration:underline;text-underline-offset:4px}`;
  section.querySelector('.chapter').textContent = 'UPDATED 7 DECEMBER 2026';
  style.textContent += `.sf-glasto-announcement{padding:clamp(1.5rem,3vw,2.5rem);margin-bottom:1.5rem;background:#101010;color:#fff;border:1px solid #101010}.sf-glasto-announcement small,.sf-glasto-announcement a{font:.72rem/1.5 'DM Mono',monospace}.sf-glasto-announcement h3{font:clamp(2rem,5vw,5rem)/.95 'Archivo Black',sans-serif;letter-spacing:-.04em;margin:1rem 0;color:#b8d9ff}.sf-glasto-announcement p{max-width:55rem;line-height:1.6}.sf-glasto-announcement a{color:#b8d9ff;text-underline-offset:4px}`;
})();
