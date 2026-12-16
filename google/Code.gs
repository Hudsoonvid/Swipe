/**
 * Swipe through Google (Apps Script web app).
 *
 * Serves the newest swipe.html straight from this GitHub repo on a
 * script.google.com address, for networks (like school Wi-Fi) that block
 * github.io and vercel.app but allow Google. Same idea as Site Mutagen.
 *
 * Quick updates: every visit checks the newest commit on main (cached for
 * 30 seconds), so a push shows up on the next refresh. A page that's already
 * open shows a "Swipe was updated" bar.
 *
 * Setup (once): see google/README.md.
 */

var REPO = 'Hudsoonvid/Swipe';
var BRANCH = 'main';
var PEERJS = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js';
var CHUNK = 90000; // CacheService keeps at most 100 KB per value

function doGet(e) {
  var version = latestVersion();
  var page = buildPage_(version);
  var embed = {
    url: ScriptApp.getService().getUrl(),
    version: version,
    link: linkParams_(e),
    query: peerParams_(e)
  };
  var head = '<script>window.SWIPE_EMBED=' + toJs_(embed) + ';</script>\n' + UPDATE_BAR;
  var html = page.replace(/<head>/i, function (m) { return m + '\n' + head; });

  return HtmlService.createHtmlOutput(html)
    .setTitle('Swipe')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .addMetaTag('apple-mobile-web-app-title', 'Swipe')
    .setFaviconUrl('https://raw.githubusercontent.com/' + REPO + '/' + BRANCH + '/web/icons/icon-192.png')
    // Lets you put it on a Google Site too (Insert > Embed > By URL).
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** The newest commit on main, or BRANCH if GitHub can't be asked. Called by the page too. */
function latestVersion() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('sha');
  if (hit) return hit;
  var sha = shaFromFeed_() || shaFromApi_();
  if (sha) cache.put('sha', sha, 30);
  return sha || BRANCH;
}

// The commits feed isn't under the API's 60-an-hour limit, which Apps Script
// shares with everyone on Google's servers.
function shaFromFeed_() {
  try {
    var r = UrlFetchApp.fetch('https://github.com/' + REPO + '/commits/' + BRANCH + '.atom', { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return null;
    var m = r.getContentText().match(/Grit::Commit\/([0-9a-f]{40})/);
    return m ? m[1] : null;
  } catch (err) { return null; }
}

function shaFromApi_() {
  try {
    var headers = { Accept: 'application/vnd.github.sha' };
    var token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
    if (token) headers.Authorization = 'Bearer ' + token;
    var r = UrlFetchApp.fetch('https://api.github.com/repos/' + REPO + '/commits/' + BRANCH, { headers: headers, muteHttpExceptions: true });
    var sha = r.getResponseCode() === 200 ? r.getContentText().trim() : '';
    return /^[0-9a-f]{40}$/.test(sha) ? sha : null;
  } catch (err) { return null; }
}

/** swipe.html at that commit with its icons and PeerJS built in, cached. */
function buildPage_(version) {
  var key = 'page:' + version;
  var cached = cacheGet_(key);
  if (cached) return cached;

  var raw = 'https://raw.githubusercontent.com/' + REPO + '/' + version + '/';
  var page = fetchText_(raw + 'swipe.html');
  page = page
    .replace('href="icons/icon.svg"', function () { return 'href="' + dataUri_(raw + 'web/icons/icon.svg', 'image/svg+xml') + '"'; })
    .replace('href="icons/apple-touch-icon.png"', function () { return 'href="' + dataUri_(raw + 'web/icons/apple-touch-icon.png', 'image/png') + '"'; });

  // Built in, so Swipe still connects where the PeerJS CDNs are blocked too.
  var complete = true;
  try {
    var peerjs = fetchText_(PEERJS).replace(/<\/script/gi, '<\\/script');
    page = page.replace(/<head>/i, function (m) { return m + '\n<script>' + peerjs + '</script>'; });
  } catch (err) { complete = false; } // the page falls back to loading it from a CDN

  // A commit never changes, so keep it for the cache's maximum (6 hours).
  cachePut_(key, page, version === BRANCH || !complete ? 60 : 21600);
  return page;
}

function fetchText_(url) {
  var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('Could not load ' + url + ' (HTTP ' + r.getResponseCode() + ')');
  return r.getContentText();
}

function dataUri_(url, type) {
  try {
    var r = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return url;
    return 'data:' + type + ';base64,' + Utilities.base64Encode(r.getContent());
  } catch (err) { return url; }
}

// Invite links: ?c=CODE&p=PASSWORD (Google never passes a #part to the script).
function linkParams_(e) {
  var p = (e && e.parameter) || {};
  var out = [];
  if (p.c) out.push('c=' + encodeURIComponent(p.c));
  if (p.p) out.push('p=' + encodeURIComponent(p.p));
  return out.join('&');
}

// Your own PeerJS server, as on the normal page: ?peerHost=…&peerPort=…
function peerParams_(e) {
  var p = (e && e.parameter) || {};
  return ['peerHost', 'peerPort', 'peerPath', 'peerSecure']
    .filter(function (k) { return p[k]; })
    .map(function (k) { return k + '=' + encodeURIComponent(p[k]); })
    .join('&');
}

function toJs_(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function cacheGet_(key) {
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get(key + ':n'));
  if (!n) return null;
  var keys = [];
  for (var i = 0; i < n; i++) keys.push(key + ':' + i);
  var parts = cache.getAll(keys);
  var out = '';
  for (var j = 0; j < n; j++) {
    if (parts[keys[j]] == null) return null;
    out += parts[keys[j]];
  }
  return out;
}

function cachePut_(key, text, seconds) {
  var values = {};
  var n = Math.ceil(text.length / CHUNK);
  for (var i = 0; i < n; i++) values[key + ':' + i] = text.slice(i * CHUNK, (i + 1) * CHUNK);
  values[key + ':n'] = String(n);
  try { CacheService.getScriptCache().putAll(values, seconds); } catch (err) {} // too big to cache: fetch next time
}

// Shown at the top when main changes while the page is open. Tapping Refresh
// loads the new version; nothing interrupts a session that's running.
var UPDATE_BAR = [
  '<style>#swipeUpd{position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:2147483647;display:flex;gap:10px;align-items:center;',
  'padding:8px 12px;border-radius:12px;background:#161c28;border:1px solid #262e3d;color:#e8ecf3;font:14px system-ui,sans-serif;box-shadow:0 6px 24px #0008}',
  '#swipeUpd button{font:inherit;border:0;border-radius:8px;padding:6px 10px;cursor:pointer}</style>',
  '<script>(function(){',
  'var E=window.SWIPE_EMBED;if(!E||E.version.length!==40)return;',
  'function bar(){if(document.getElementById("swipeUpd"))return;var d=document.createElement("div");d.id="swipeUpd";',
  'd.innerHTML="<span>Swipe was updated</span><button style=\\"background:#4c8dff;color:#fff\\">Refresh</button><button style=\\"background:#262e3d;color:#e8ecf3\\">Later</button>";',
  'var b=d.querySelectorAll("button");b[0].onclick=function(){window.open(E.url,"_top");};b[1].onclick=function(){d.remove();};document.body.append(d);}',
  'function check(){if(document.hidden)return;try{google.script.run.withSuccessHandler(function(v){if(v&&v.length===40&&v!==E.version)bar();}).latestVersion();}catch(e){}}',
  'setInterval(check,60000);document.addEventListener("visibilitychange",check);',
  '})();</script>'
].join('');
