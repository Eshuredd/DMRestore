type DMRestoreCandidate = Readonly<{ href: string; host: string }>;

type DMRestoreCandidateInput = Readonly<{
  id: string | null;
  kind: string | null;
  state: string | null;
  visible: string | null;
  metadata: string | null;
  hasNativeLink: boolean;
}>;

const DMRestoreCore = (() => {
  const fixtureOrigin = 'https://links.example';
  const fixtureId = /^[a-z0-9][a-z0-9_-]{0,39}$/i;
  const fixtureUrl = /^https:\/\/links\.example(?::443)?(\/[a-z0-9_./-]*)?$/i;
  const fixturePath = /^(?:\/[a-z0-9_-]+(?:\.[a-z0-9_-]+)*)+\/?$/i;
  const metadataObject = /^[\t\r\n ]*\{[\t\r\n ]*"url"[\t\r\n ]*:[\t\r\n ]*"([^"\\]*)"[\t\r\n ]*\}[\t\r\n ]*$/;

  function validateUrl(value: string): DMRestoreCandidate | null {
    if (value.length > 512) return null;

    // Check literal form before URL parsing can normalize an ambiguous input.
    const match = fixtureUrl.exec(value);
    if (match?.[0] !== value) return null;
    const path = match[1] ?? '/';
    if (path !== '/' && !fixturePath.test(path)) return null;

    const url = new URL(value);
    if (url.origin !== fixtureOrigin) return null;
    return { href: url.href, host: url.hostname };
  }

  function validateMetadata(metadata: string): DMRestoreCandidate | null {
    if (metadata.length > 1024) return null;

    // Accept the fixture's single literal property. This rejects duplicate keys
    // and escaped aliases before either can create an ambiguous association.
    const match = metadataObject.exec(metadata);
    const value = match?.[1];
    return match?.[0] === metadata && value !== undefined ? validateUrl(value) : null;
  }

  function selectCandidate(input: DMRestoreCandidateInput): DMRestoreCandidate | null {
    const { id, kind, state, visible, metadata, hasNativeLink } = input;
    if (id === null || fixtureId.exec(id)?.[0] !== id) return null;
    if (kind !== 'url' || state !== 'available' || hasNativeLink) return null;

    const visibleCandidate = visible === null ? null : validateUrl(visible);
    const metadataCandidate = metadata === null ? null : validateMetadata(metadata);
    if ((visible !== null && !visibleCandidate) || (metadata !== null && !metadataCandidate)) return null;
    if (visibleCandidate && metadataCandidate && visibleCandidate.href !== metadataCandidate.href) return null;
    return visibleCandidate ?? metadataCandidate;
  }

  return { selectCandidate };
})();
