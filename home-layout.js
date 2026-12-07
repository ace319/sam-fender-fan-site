(() => {
  const news = document.querySelector('#latest-news');
  const intro = document.querySelector('#join');
  const hero = document.querySelector('#top .hero-copy');
  const northAmerica = news?.querySelector('.sf-na-announcement');
  const stadiums = news?.querySelector('.sf27-venues');
  const festivals = news?.querySelector('#festivals-2027');
  const wrapped = intro?.querySelector('.america-wrapped');
  if (!hero || !northAmerica || !stadiums || !festivals || !wrapped) return;

  const page = new URLSearchParams(location.search).get('page');
  const liveLink = target => `?page=live&show=${target}`;
  const single = news.querySelector('.sf-new-single');
  if (single) document.querySelector('#discography')?.prepend(single);
  const platinum = intro.querySelector('.america-platinum');
  const honors = document.querySelector('#honors');
  if (platinum && honors) {
    const record = honors.querySelector('.record-banner');
    if (record) record.after(platinum);
    else honors.append(platinum);
  }
  const usPhotos = intro.querySelector('.america-us-photos');
  if (usPhotos) document.querySelector('#photos .split')?.after(usPhotos);

  // Keep existing tickets, artwork, and campaign material together on Live.
  if (page === 'live') {
    const upcoming = document.createElement('section');
    upcoming.id = 'upcoming-shows';
    upcoming.className = 'sf-upcoming';
    upcoming.setAttribute('aria-labelledby', 'sf-upcoming-title');
    upcoming.innerHTML = '<p class="chapter">2027 TOUR &amp; FESTIVALS</p><h2 id="sf-upcoming-title">UPCOMING SHOWS</h2><a class="sf-archive-jump" href="#show-archive">Skip to the past-show archive</a>';
    northAmerica.id = 'north-america-2027';
    const northAmericaDates = northAmerica.querySelector('details');
    const stadiumDetails = document.createElement('details');
    stadiumDetails.id = 'stadium-tour-2027';
    stadiumDetails.className = 'sf-stadium-drawer';
    stadiumDetails.innerHTML = '<summary><strong>UK &amp; Ireland stadium tour</strong><span>Dates, tickets, venue photos and the tour film</span></summary>';
    const stadiumContent = document.createElement('div');
    stadiumContent.className = 'sf-stadium-content';
    [news.querySelector('.sf27-campaign-photo'), stadiums, news.querySelector('.sf27-ticket-prices'),
      news.querySelector('.sf27-announcement'), news.querySelector('.sf27-video-details')]
      .filter(Boolean).forEach(item => stadiumContent.append(item));
    stadiumDetails.append(stadiumContent);
    upcoming.append(northAmerica, stadiumDetails, festivals);

    const requested = new URLSearchParams(location.search).get('show');
    const destinations = new Map([['north-america', northAmerica], ['stadiums', stadiumDetails], ['festivals', festivals]]);
    if (requested === 'stadiums') stadiumDetails.open = true;
    if (requested === 'north-america' && northAmericaDates) northAmericaDates.open = true;
    const mount = () => {
      const live = document.querySelector('#live-page');
      if (!live) return false;
      const archiveHeading = live.querySelector('.page-heading');
      if (archiveHeading) archiveHeading.id = 'show-archive';
      live.prepend(upcoming);
      const destination = destinations.get(requested);
      if (destination) requestAnimationFrame(() => destination.scrollIntoView());
      return true;
    };
    // The legacy router is loaded asynchronously by script.js.
    if (!mount()) {
      const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
      observer.observe(document.querySelector('main'), { childList: true });
    }
    return;
  }
  if (['music', 'story', 'photos', 'awards', 'connect'].includes(page)) return;

  document.body.classList.add('sf-home-compact');
  const lead = hero.querySelector('p:not(.eyebrow)');
  const shortIntro = document.createElement('div');
  shortIntro.className = 'sf-home-intro';
  shortIntro.textContent = 'North Shields stories. Big guitars. Start with “Seventeen Going Under.”';
  lead?.replaceWith(shortIntro);
  const listen = hero.querySelector('a.cta');
  if (listen) {
    const actions = document.createElement('div');
    actions.className = 'sf-home-actions';
    listen.before(actions);
    listen.href = '?page=music';
    listen.textContent = 'Start listening';
    actions.append(listen);
    actions.insertAdjacentHTML('beforeend', '<a class="cta sf-home-secondary" href="#home-live">Find a show</a>');
  }

  const dates = [...festivals.querySelectorAll('summary')].map(summary => {
    const name = summary.querySelector('.sf-festival-label').textContent;
    const days = summary.querySelector('.sf-festival-days');
    const date = summary.querySelector('time');
    return `<li>${days?.innerHTML ?? `<time datetime="${date.dateTime}">${date.textContent}</time>`} ${name}</li>`;
  }).join('');
  const quickLive = document.createElement('section');
  quickLive.id = 'home-live';
  quickLive.className = 'sf-home-live';
  quickLive.innerHTML = `<h2>LIVE IN 2027</h2><div class="sf-live-grid">
    <article><h3>North America</h3><p>April 20–May 9 · 10 shows across the US and Canada.</p><a href="${liveLink('north-america')}">North America dates &amp; tickets</a></article>
    <article><h3>UK &amp; Ireland</h3><p>June 3–September 2 · 12 headline shows, starting in Newcastle.</p><a href="${liveLink('stadiums')}">Stadium dates &amp; tickets</a></article>
    <article><h3>Festivals</h3><ul>${dates}</ul><a href="${liveLink('festivals')}">Festival details &amp; tickets</a></article>
    </div>`;

  const newest = document.createElement('section');
  newest.className = 'sf-home-latest';
  newest.innerHTML = '<h2>LATEST</h2>';
  const feature = document.createElement('div');
  feature.className = 'sf-home-feature';
  const videoLink = wrapped.querySelector('.america-wrapped-video');
  if (videoLink) {
    const frame = document.createElement('div');
    frame.className = 'sf-wrapped-player site-video-frame';
    const video = document.createElement('iframe');
    video.src = 'https://www.youtube-nocookie.com/embed/HVYsfOB83ks';
    video.title = 'Spotify Wrapped 2026: Breaking News, UK & Ireland';
    video.loading = 'lazy';
    video.allowFullscreen = true;
    video.allow = 'encrypted-media; picture-in-picture; web-share';
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.append(video);
    feature.append(frame);
  }
  feature.append(wrapped);
  newest.append(feature);
  newest.insertAdjacentHTML('beforeend', `<ul class="sf-home-headlines">
    <li><a href="${liveLink('festivals')}">Sam to headline Lowlands in the Netherlands</a></li>
    <li><a href="?page=music">Watch Sam’s Rolling Stones cover</a></li>
    </ul>`);
  news.replaceChildren(quickLive, newest);

  // Keep the share button and its existing event handler and status region.
  const share = intro.querySelector('button.share');
  const status = intro.querySelector('#status');
  intro.classList.remove('join', 'america-intro');
  intro.classList.add('sf-home-explore');
  intro.innerHTML = '<h2>EXPLORE</h2><nav class="page-directory" aria-label="Explore the site"><a href="?page=music">Music</a><a href="?page=story">Story</a><a href="?page=photos">Photos</a><a href="?page=awards">Awards</a><a href="?page=connect">Watch</a></nav>';
  if (share) { share.textContent = 'Share this site'; intro.append(share); }
  if (status) intro.append(status);
  news.after(intro);
})();
