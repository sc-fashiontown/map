const STORE_SOCIAL_PLATFORMS = [
  {id:'instagram', label:'인스타그램', domains:['instagram.com']},
  {id:'youtube', label:'유튜브', domains:['youtube.com', 'youtu.be']},
  {id:'tiktok', label:'틱톡', domains:['tiktok.com']}
];

function storeSocialUrl(value, platform){
  if (typeof value !== 'string' || !value.trim()) return '';
  const address = value.trim();
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(address) ? address : 'https://' + address);
    const allowedHost = platform.domains.some(domain =>
      url.hostname === domain || url.hostname.endsWith('.' + domain)
    );
    if (url.protocol === 'https:' && allowedHost && !url.username && !url.password && !url.port) {
      return url.href;
    }
  } catch {
    // An invalid address cannot be stored or shown.
  }
  return '';
}
