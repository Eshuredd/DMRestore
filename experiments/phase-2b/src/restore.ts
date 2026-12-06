const DMRestoreExperiment = (() => {
  const origin = 'http://127.0.0.1:4173';
  const prefix = '/__dmrestore_phase2b__/';
  const nativeAction = 'a[href], button, input, select, textarea, [role="button"], [role="link"], [aria-disabled="true"]';
  const unavailable = '[hidden], [aria-hidden="true"], [inert]';
  const navigation = (window as Window & { navigation?: EventTarget }).navigation;
  const openWindow = window.open.bind(window);
  let attached = false;
  let running = false;
  let watching = false;
  let watchedFixture: HTMLElement | null = null;
  let interval: number | undefined;
  let pending: number | undefined;
  let lastAddress = '';

  type View = { element: HTMLElement; name: string; rows: Set<HTMLElement>; counts: Map<string | null, number> };
  type Binding = {
    view: HTMLElement;
    viewName: string;
    id: string | null;
    visibleSource: Element | null;
    visible: string | null;
    metadata: string | null;
    candidate: DMRestoreCandidate;
  };
  type Control = Binding & { button: HTMLButtonElement; abort: AbortController };
  const controls = new Map<HTMLElement, Control>();
  const observer = new MutationObserver(scheduleReconcile);

  function routeName(): string | null {
    if (window !== window.top || location.origin !== origin || location.search || location.hash) return null;
    if (location.pathname === prefix + 'first') return 'first';
    if (location.pathname === prefix + 'second') return 'second';
    return null;
  }

  function fixtureElement(): HTMLElement | null {
    const roots = document.body.querySelectorAll<HTMLElement>(':scope > main');
    return roots.length === 1 ? roots[0] ?? null : null;
  }

  function currentView(name: string): View | null {
    const element = fixtureElement();
    if (element?.dataset.dmrFixture !== 'phase-2b' || element.dataset.view !== name ||
        element.children.length > 100 || element.closest(unavailable)) return null;
    const rows = new Set(element.querySelectorAll<HTMLElement>(':scope > article[data-message-id]'));
    const counts = new Map<string | null, number>();
    for (const row of rows) {
      const id = row.getAttribute('data-message-id');
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    return { element, name, rows, counts };
  }

  function readBinding(view: View, row: HTMLElement, currentButton?: HTMLButtonElement): Binding | null {
    if (row.children.length > 4 || row.matches(unavailable + ', ' + nativeAction) ||
        !row.getClientRects().length || getComputedStyle(row).visibility !== 'visible') return null;
    const id = row.getAttribute('data-message-id');
    if (!view.rows.has(row) || view.counts.get(id) !== 1) return null;
    const inputs = Array.from(row.children).filter((element) => element !== currentButton);
    // The experimental row schema accepts only plain-text paragraphs.
    const hasNativeLink = inputs.some((element) => !element.matches('p') || element.children.length ||
      element.matches(nativeAction + ', [data-dmr-control]'));
    const sources = inputs.filter((element) => element.matches('p[data-visible-url]'));
    const visibleSource = sources[0] ?? null;
    if (sources.length > 1 || (visibleSource && (visibleSource.children.length || visibleSource.matches(unavailable) ||
        !visibleSource.getClientRects().length || getComputedStyle(visibleSource).visibility !== 'visible'))) return null;
    const visible = visibleSource?.textContent ?? null;
    const metadata = row.getAttribute('data-action');
    const candidate = DMRestoreCore.selectCandidate({
      id, visible, metadata, hasNativeLink,
      kind: row.getAttribute('data-kind'), state: row.getAttribute('data-state'),
    });
    return candidate && { view: view.element, viewName: view.name, id, visibleSource, visible, metadata, candidate };
  }

  function matches(a: Binding, b: Binding): boolean {
    return a.view === b.view && a.viewName === b.viewName && a.id === b.id &&
      a.visibleSource === b.visibleSource && a.visible === b.visible && a.metadata === b.metadata &&
      a.candidate.href === b.candidate.href;
  }

  function discard(row: HTMLElement): void {
    const control = controls.get(row);
    if (!control) return;
    controls.delete(row);
    control.abort.abort();
    control.button.remove();
  }

  function textFor(binding: Binding): string {
    const path = new URL(binding.candidate.href).pathname;
    return `Open test link to ${binding.candidate.host}${path} (new tab)`;
  }

  function render(row: HTMLElement, binding: Binding): void {
    const button = document.createElement('button');
    const abort = new AbortController();
    button.type = 'button';
    button.dataset.dmrControl = '';
    button.textContent = textFor(binding);
    const control = { ...binding, button, abort };
    controls.set(row, control);
    button.addEventListener('click', (event) => {
      event.preventDefault();
      if (!event.isTrusted || event.button !== 0 || !running || controls.get(row) !== control ||
          button.parentElement !== row || button.matches(':disabled, ' + unavailable) || button.textContent !== textFor(binding)) return;
      const name = routeName();
      const view = name && currentView(name);
      const latest = view && readBinding(view, row, button);
      if (!latest || !matches(binding, latest)) return;
      // The validated test address is never contacted. Open a local receipt only.
      const receipt = origin + prefix + 'dest' + new URL(latest.candidate.href).pathname;
      openWindow(receipt, '_blank', 'noopener,noreferrer');
    }, { signal: abort.signal });
    row.append(button);
  }

  function reconcile(): void {
    window.clearTimeout(pending);
    pending = undefined;
    const name = running && routeName();
    const fixture = name ? fixtureElement() : null;
    if ((!name && watching) || (name && (!watching || fixture !== watchedFixture))) {
      observer.disconnect();
      watching = false;
      watchedFixture = null;
    }
    if (name && !watching) {
      const displayAttributes = ['hidden', 'style', 'class', 'aria-hidden', 'inert'];
      observer.observe(document.documentElement, { childList: true, attributes: true, attributeFilter: displayAttributes });
      observer.observe(document.body, { childList: true, attributes: true, attributeFilter: displayAttributes });
      if (fixture) observer.observe(fixture, {
        subtree: true, childList: true, characterData: true, attributes: true,
        attributeFilter: [...displayAttributes, 'data-dmr-fixture', 'data-view', 'data-message-id', 'data-kind', 'data-state',
          'data-action', 'data-visible-url', 'data-dmr-control', 'href', 'role', 'aria-disabled', 'disabled'],
      });
      watching = true;
      watchedFixture = fixture;
    }
    const view = name && currentView(name);
    for (const row of controls.keys()) {
      if (!view || !view.rows.has(row)) discard(row);
    }
    if (!view) return;
    for (const row of view.rows) {
      const control = controls.get(row);
      const binding = readBinding(view, row, control?.button);
      if (binding && control && control.button.parentElement === row && matches(control, binding) &&
          control.button.textContent === textFor(binding)) continue;
      discard(row);
      if (binding) render(row, binding);
    }
  }

  function scheduleReconcile(): void {
    if (running && pending === undefined) pending = window.setTimeout(reconcile, 16);
  }

  function routeChanged(): void {
    if (lastAddress === location.href) return;
    lastAddress = location.href;
    reconcile();
  }

  function resume(): void {
    if (running) return;
    running = true;
    lastAddress = location.href;
    window.addEventListener('popstate', routeChanged);
    window.addEventListener('hashchange', routeChanged);
    navigation?.addEventListener('currententrychange', routeChanged);
    if (!navigation) interval = window.setInterval(routeChanged, 125);
    reconcile();
  }

  function suspend(): void {
    running = false;
    window.removeEventListener('popstate', routeChanged);
    window.removeEventListener('hashchange', routeChanged);
    navigation?.removeEventListener('currententrychange', routeChanged);
    window.clearInterval(interval);
    interval = undefined;
    reconcile();
  }

  function start(): void {
    if (attached || window !== window.top || location.origin !== origin || !location.pathname.startsWith(prefix)) return;
    attached = true;
    window.addEventListener('pageshow', resume);
    window.addEventListener('pagehide', suspend);
    resume();
  }

  return { start };
})();

DMRestoreExperiment.start();
