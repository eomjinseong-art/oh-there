/* Parking sign text -> {level, zone, number}. Pure functions, usable in browser and node. */
(function (root) {
  'use strict';

  function lvKey(s) {
    s = String(s || '').toUpperCase().replace(/\s+/g, '');
    var m;
    if ((m = s.match(/^지하(\d+)층?$/))) return 'B' + m[1];
    if ((m = s.match(/^(?:B|-)(\d+)F?$/))) return 'B' + m[1];
    if ((m = s.match(/^P-?(\d+)$/))) return 'P' + m[1];
    if ((m = s.match(/^(?:LEVEL|LV\.?|L)-?(\d+)$/))) return 'L' + m[1];
    if ((m = s.match(/^(?:지상)?(\d+)(?:F|층)$/)) || (m = s.match(/^F(\d+)$/))) return 'F' + m[1];
    if (/^(옥상|ROOF|RF|R)$/.test(s)) return 'ROOF';
    return s;
  }

  function pick(re, text) {
    var m = re.exec(text);
    if (!m) return null;
    return { m: m, text: text.slice(0, m.index) + ' '.repeat(m[0].length) + text.slice(m.index + m[0].length) };
  }

  function extractLevel(text) {
    var r;
    if ((r = pick(/지하\s*(\d{1,2})(?!\d)\s*층?/, text))) return { level: 'B' + r.m[1], rest: r.text };
    if ((r = pick(/지상\s*(\d{1,2})(?!\d)\s*층?/, text))) return { level: r.m[1] + 'F', rest: r.text };
    if ((r = pick(/(?<![A-Z0-9])B\s*-?\s*(\d)(?!\d)\s*F?(?![A-Z0-9])/, text))) return { level: 'B' + r.m[1], rest: r.text };
    if ((r = pick(/(?<![A-Z0-9])P\s*-?\s*(\d)(?!\d)(?![A-Z0-9])/, text))) return { level: 'P' + r.m[1], rest: r.text };
    if ((r = pick(/(?<![A-Z0-9])(?:LEVEL|LV\.?)\s*(\d{1,2})(?!\d)/, text))) return { level: 'Level ' + r.m[1], rest: r.text };
    if ((r = pick(/(?<![A-Z0-9])L\s*-?\s*(\d)(?!\d)(?![A-Z0-9])/, text))) return { level: 'L' + r.m[1], rest: r.text };
    if ((r = pick(/(?<![A-Z0-9-])-\s*(\d)(?!\d)(?![A-Z0-9])/, text))) return { level: '-' + r.m[1], rest: r.text };
    if ((r = pick(/(?<![A-Z0-9])(\d{1,2})\s*(?:F|층)(?![A-Z])/, text))) return { level: r.m[1] + 'F', rest: r.text };
    if ((r = pick(/옥상|(?<![A-Z])ROOF(?:TOP)?(?![A-Z])|(?<![A-Z])RF(?![A-Z])/, text))) return { level: /옥상/.test(r.m[0]) ? '옥상' : 'Roof', rest: r.text };
    return { level: '', rest: text };
  }

  function fixDigits(s) { return s.replace(/[OQ]/g, '0').replace(/[IL|]/g, '1'); }

  function matchLabel(val, list) {
    if (!val || !list || !list.length) return val;
    var u = String(val).toUpperCase();
    var i, k = lvKey(val);
    for (i = 0; i < list.length; i++) if (String(list[i]).toUpperCase() === u) return list[i];
    for (i = 0; i < list.length; i++) if (lvKey(list[i]) === k) return list[i];
    return val;
  }

  /* text: raw OCR text; opts: {levels:[], zones:[]} (labels of the selected lot or defaults) */
  function parseSpot(raw, opts) {
    opts = opts || {};
    var text = String(raw || '').replace(/[|]/g, 'I').replace(/[–—−‐_]/g, '-').toUpperCase()
      .replace(/(?<![A-Z0-9])[(\[{]\s*(?=\d{1,3}(?![\dF층A-Z]))/g, 'C');
    var lv = extractLevel(text);
    var rest = lv.rest, zone = '', number = '', m;

    // custom zone labels from the lot (2+ chars, e.g. 파랑, BLUE)
    var zs = (opts.zones || []).filter(function (z) { return String(z).length >= 2; })
      .sort(function (a, b) { return b.length - a.length; });
    for (var i = 0; i < zs.length && !zone; i++) {
      var zi = rest.indexOf(String(zs[i]).toUpperCase());
      if (zi >= 0) { zone = zs[i]; rest = rest.slice(0, zi) + ' '.repeat(String(zs[i]).length) + rest.slice(zi + String(zs[i]).length); }
    }

    if (!zone) {
      if ((m = /(?<![A-Z0-9])([A-Z])\s*-?\s*([0-9OQIL]{1,3})(?![A-Z0-9])/.exec(rest)) && /\d/.test(m[2])) {
        zone = m[1]; number = fixDigits(m[2]);
        rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length);
      } else if ((m = /ZONE\s*-?\s*([A-Z0-9]{1,2})(?![A-Z0-9])/.exec(rest)) || (m = /([A-Z0-9가-힣]{1,3})\s*구역/.exec(rest))) {
        zone = m[1];
        rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length);
      } else if ((m = /(?<![A-Z0-9])([A-Z])(?![A-Z0-9])/.exec(rest))) {
        zone = m[1];
        rest = rest.slice(0, m.index) + ' ' + rest.slice(m.index + 1);
      }
    } else if ((m = /(?<![A-Z0-9])-?\s*(\d{1,3})(?!\d)/.exec(rest))) {
      number = m[1];
      rest = rest.slice(0, m.index) + ' '.repeat(m[0].length) + rest.slice(m.index + m[0].length);
    }
    if (!number && (m = /(?<!\d)(\d{1,3})(?!\d)/.exec(rest))) number = m[1];

    return {
      level: matchLabel(lv.level, opts.levels),
      zone: matchLabel(zone, opts.zones),
      number: number
    };
  }

  /* Mechanical / tower ticket: {unit, ticket}. units: known unit labels of the lot */
  function parseTicket(raw, units) {
    var text = String(raw || '').replace(/[|]/g, '1').replace(/[–—−‐_]/g, '-').toUpperCase();
    var unit = '', m;
    var us = (units || []).slice().sort(function (a, b) { return String(b).length - String(a).length; });
    for (var i = 0; i < us.length && !unit; i++) {
      var u = String(us[i]).toUpperCase();
      if (u && text.indexOf(u) >= 0) unit = us[i];
    }
    if (!unit && (m = /(?<![0-9])(\d{1,2})\s*(?:호기|號機|号機|HO)/.exec(text))) unit = m[1] + '호기';
    var ticket = '';
    if ((m = /(?:출고|주차권|발권|TICKET|NO\.?|번호)\s*(?:번호)?\s*[:.#-]?\s*([0-9]{2,8})(?![0-9])/.exec(text))) ticket = m[1];
    if (!ticket) {
      var nums = text.match(/(?<![0-9A-Z])[0-9]{2,8}(?![0-9A-Z])/g) || [];
      nums = nums.filter(function (n) { return !(unit && unit.indexOf(n) === 0); });
      nums.sort(function (a, b) { return b.length - a.length; });
      if (nums.length) ticket = nums[0];
    }
    return { unit: unit, ticket: ticket };
  }

  var api = { parseSpot: parseSpot, parseTicket: parseTicket, lvKey: lvKey, matchLabel: matchLabel };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OhParse = api;
})(typeof window !== 'undefined' ? window : globalThis);
