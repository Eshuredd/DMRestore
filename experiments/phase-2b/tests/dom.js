// This probe runs the built content script in a local WebKit document.
void (async () => {
  const output = document.querySelector('#test-result');
  const fixture = document.querySelector('[data-dmr-fixture]');
  const boot = globalThis.__phase2bBoot;
  const pause = (ms = 40) => new Promise((resolve) => setTimeout(resolve, ms));
  const checks = [];
  const opened = globalThis.__phase2bOpened;
  const control = (id) => fixture.querySelector(`[data-message-id="${id}"] [data-dmr-control]`);
  const row = (id) => fixture.querySelector(`[data-message-id="${id}"]`);
  const check = (name, condition) => checks.push({ name, pass: Boolean(condition) });
  const click = (selector) => document.querySelector(selector).click();

  try {
    boot();
    await pause();
    check('visible literal and explicit metadata get separate controls', control('visible') && control('metadata'));
    check('accessible button has explicit non-submit type and derived destination label',
      control('visible')?.type === 'button' && control('visible')?.textContent === 'Open test link to links.example/guide (new tab)');
    check('native link untouched', row('native').querySelector('a')?.getAttribute('href') === '/__dmrestore_phase2b__/dest/native' && !control('native'));
    check('missing, unsupported, disabled and malformed cases produce no controls',
      ['missing', 'postback', 'disabled', 'broken', 'unsafe', 'duplicate', 'conflict', 'hidden', 'label'].every((id) => !control(id)) &&
      !fixture.querySelectorAll('[data-message-id="duplicate"] [data-dmr-control]').length);
    check('the existing unavailable control remains natively disabled', row('disabled').querySelector('button')?.matches(':disabled'));
    check('untrusted metadata label never becomes HTML', !fixture.querySelector('img, svg') && !fixture.querySelector('[data-dmr-control] [onclick]'));
    check('no destination opened during initialization', opened.length === 0);

    const initial = control('visible');
    boot();
    await pause();
    check('reinitialization preserves one bound control', initial && control('visible') === initial && row('visible').querySelectorAll('[data-dmr-control]').length === 1);
    initial?.click();
    initial?.dispatchEvent(new MouseEvent('auxclick', { bubbles: true, button: 1 }));
    check('scripted and auxiliary clicks cannot open destination', opened.length === 0);
    initial?.focus();
    check('missing-link control can receive focus', document.activeElement === initial);

    click('#add-message');
    await pause();
    check('a dynamically inserted row receives its own control', control('late-1')?.textContent.includes('/later-1'));
    check('unchanged rows retain their buttons through dynamic insertion', control('visible') === initial);
    row('visible').setAttribute('aria-hidden', 'true');
    row('metadata').setAttribute('inert', '');
    await pause();
    check('assistive-technology hidden or inert rows have no restored control', !control('visible') && !control('metadata'));
    row('visible').removeAttribute('aria-hidden');
    row('metadata').removeAttribute('inert');
    await pause();
    check('unhiding eligible rows restores their controls', control('visible') && control('metadata'));
    const extra = document.createDocumentFragment();
    for (let i = 0; i < 101; i++) extra.append(document.createElement('article'));
    const overflow = [...extra.children];
    fixture.append(extra);
    await pause();
    check('fixture row limit clears all controls', !fixture.querySelector('[data-dmr-control]'));
    for (const node of overflow) node.remove();
    await pause();
    check('recovery below the fixture cap restores just one control per eligible row', fixture.querySelectorAll('[data-dmr-control]').length === 3);
    const old = control('metadata');
    row('metadata').dataset.action = '{"url":"https://links.example/replacement"}';
    await pause();
    check('target update replaces the stale binding', !old?.isConnected && control('metadata')?.textContent.includes('/replacement'));
    old?.click();
    check('detached old target remains inert', opened.length === 0);

    click('#show-second');
    await pause();
    check('conversation switch removes prior view and binds the same message ID to the new destination',
      !initial?.isConnected && control('visible')?.textContent.includes('/second') && !control('metadata'));
    const second = control('visible');
    history.replaceState(null, '', '/__dmrestore_phase2b__/outside');
    second?.click();
    await pause(350);
    check('route-only exit removes stale control and suppresses activation', !second?.isConnected && opened.length === 0);
    click('#show-first');
    await pause(350);
    check('route return initializes new bindings', control('visible') && control('metadata'));
    click('#show-second');
    click('#show-first');
    await pause(350);
    check('repeated navigation leaves one control per eligible message', fixture.querySelectorAll('[data-dmr-control]').length === 2);

    window.dispatchEvent(new Event('pagehide'));
    const visibleRow = row('visible');
    visibleRow.querySelector('[data-visible-url]').textContent = 'https://links.example/after-hide';
    await pause(350);
    check('pagehide removes controls and stops live reconciliation', !fixture.querySelector('[data-dmr-control]'));
    window.dispatchEvent(new Event('pageshow'));
    await pause(350);
    check('pageshow reinstates current view once', control('visible')?.textContent.includes('/after-hide') && fixture.querySelectorAll('[data-dmr-control]').length === 2);
    check('zero navigation calls before native input', opened.length === 0);

    const live = control('visible');
    if (live) {
      live.scrollIntoView({ block: 'center' });
      output.dataset.nativeInput = 'mouse';
      for (let attempt = 0; attempt < 30 && !opened.length; attempt++) await pause(50);
    }
    check('native click requests exactly the bound loopback receipt with no opener or referrer settings',
      JSON.stringify(opened) === JSON.stringify([['http://127.0.0.1:4173/__dmrestore_phase2b__/dest/after-hide', '_blank', 'noopener,noreferrer']]));
    if (live) {
      live.focus();
      output.dataset.nativeInput = 'enter';
      for (let attempt = 0; attempt < 20 && opened.length < 2; attempt++) await pause(50);
      output.dataset.nativeInput = 'space';
      for (let attempt = 0; attempt < 20 && opened.length < 3; attempt++) await pause(50);
    }
    check('Enter and Space activate the focused native button once each', opened.length === 3 &&
      opened.every(([url]) => url === 'http://127.0.0.1:4173/__dmrestore_phase2b__/dest/after-hide'));
    if (live) {
      let staleClickReachedCapture = false;
      window.addEventListener('click', (event) => {
        staleClickReachedCapture = event.isTrusted && event.target === live;
        visibleRow.querySelector('[data-visible-url]').textContent = 'https://links.example/changed-during-click';
      }, { capture: true, once: true });
      output.dataset.nativeInput = 'stale';
      await pause(250);
      check('a trusted click after source change in capture cannot activate the stale binding', staleClickReachedCapture && opened.length === 3);
    }
    check('the offline DOM probe loaded no external resources', !performance.getEntriesByType('resource').length);
  } catch (error) {
    check(String(error), false);
  }

  const failures = checks.filter(({ pass }) => !pass).length;
  output.textContent = `${checks.length - failures}/${checks.length} passed\n` + checks.map(({ name, pass }) => `${pass ? 'PASS' : 'FAIL'} ${name}`).join('\n');
  output.dataset.status = failures ? 'fail' : 'pass';
})();
