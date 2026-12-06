(() => {
  'use strict';
  const base = '/__dmrestore_phase2b__/';
  const inbox = document.querySelector('[data-dmr-fixture]');
  const first = [
    { id: 'native', copy: 'This link already works.', native: true, visible: 'https://links.example/native' },
    { id: 'visible', copy: 'A destination shown as plain text.', visible: 'https://links.example/guide' },
    { id: 'metadata', copy: 'A destination explicitly supplied by the synthetic fixture.', metadata: '{"url":"https://links.example/reference"}' },
    { id: 'missing', copy: 'No destination was supplied.' },
    { id: 'postback', copy: 'Unsupported workflow action.', kind: 'postback', visible: 'https://links.example/workflow' },
    { id: 'disabled', copy: 'Control unavailable.', state: 'disabled', nativeDisabled: true, visible: 'https://links.example/disabled' },
    { id: 'broken', copy: 'Malformed fixture metadata.', metadata: '{"url":' },
    { id: 'unsafe', copy: 'The unsafe string is shown as text.', visible: 'javascript:void(0)' },
    { id: 'duplicate', copy: 'Ambiguous ID, first row.', visible: 'https://links.example/one' },
    { id: 'duplicate', copy: 'Ambiguous ID, second row.', visible: 'https://links.example/two' },
    { id: 'conflict', copy: 'Two supplied destinations disagree.', visible: 'https://links.example/one', metadata: '{"url":"https://links.example/two"}' },
    { id: 'hidden', copy: 'The destination is hidden from this fixture view.', visible: 'https://links.example/hidden', hidden: true },
    { id: 'label', copy: '<img src="invalid" onerror="injected"> is message text.', metadata: '{"url":"https://links.example/reference","label":"Borrowed account"}' }
  ];
  const second = [{ id: 'visible', copy: 'This conversation reuses a message ID with a different destination.', visible: 'https://links.example/second' }];
  let inserted = 0;

  function makeRow(item) {
    const row = document.createElement('article');
    row.dataset.messageId = item.id;
    row.dataset.kind = item.kind ?? 'url';
    row.dataset.state = item.state ?? 'available';
    const copy = document.createElement('p');
    copy.textContent = item.copy;
    row.append(copy);
    if (item.visible !== undefined) {
      const line = document.createElement('p');
      line.dataset.visibleUrl = '';
      line.hidden = Boolean(item.hidden);
      line.textContent = item.visible;
      row.append(line);
    }
    if (item.metadata !== undefined) row.dataset.action = item.metadata;
    if (item.native) {
      const link = document.createElement('a');
      link.href = base + 'dest/native';
      link.textContent = 'Open existing test link';
      row.append(link);
    }
    if (item.nativeDisabled) {
      const disabled = document.createElement('button');
      disabled.type = 'button';
      disabled.disabled = true;
      disabled.textContent = 'Unavailable test action';
      row.append(disabled);
    }
    return row;
  }

  function render() {
    const view = location.pathname.slice(base.length);
    inbox.dataset.view = view;
    document.querySelector('#show-first').setAttribute('aria-pressed', String(view === 'first'));
    document.querySelector('#show-second').setAttribute('aria-pressed', String(view === 'second'));
    document.querySelector('#add-message').disabled = view !== 'first' && view !== 'second';
    inbox.replaceChildren(...(view === 'first' ? first : view === 'second' ? second : []).map(makeRow));
  }

  function show(view) {
    history.pushState(null, '', base + view);
    render();
  }

  document.querySelector('#show-first').addEventListener('click', () => show('first'));
  document.querySelector('#show-second').addEventListener('click', () => show('second'));
  document.querySelector('#leave-route').addEventListener('click', () => show('outside'));
  document.querySelector('#add-message').addEventListener('click', () => {
    inserted++;
    inbox.append(makeRow({ id: `late-${inserted}`, copy: 'Inserted after page load.', visible: `https://links.example/later-${inserted}` }));
  });
  window.addEventListener('popstate', render);
  render();
})();
