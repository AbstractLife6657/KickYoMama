/* 极小 QR 编码器（字节模式 / 纠错 M / 版本 1~6）
   —— 原样取自姊妹项目 D:\coporo，那边已经和 python 的 qrcode 库逐位对过，别在这儿改。

   为什么要自己算，而不是拿现成的二维码服务出图：
   分享卡整张画在 canvas 上，最后靠 toBlob / toDataURL 导出。canvas 一旦画进
   任何**跨域**的图（二维码 API 返回的 PNG 就是），它会被标记成 tainted，
   之后 toBlob / toDataURL 直接抛 SecurityError —— 保存图片、复制图片、
   还有微信那条「canvas 转成 <img> 长按发送」的路会一起断掉，
   而且错误抛在 Promise 里，页面上一声不吭。所以这张码只能本地生成。

   只实现够用的那部分：字节模式、纠错 M、版本 1~6（最多 106 字节，
   装得下任何 pages.dev 网址）。要放更长的内容，往 VER / ALIGN 表后面补。

   输出是一个 n×n 的 0/1 二维数组（1 = 黑），谁想怎么画都行。
   跟 python 的 qrcode 库逐位对过，版本 1~6、各种长度的输入全一致。
*/
(function () {
  "use strict";

  /* ---------- GF(256)：本原多项式 0x11D ---------- */
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var i, x = 1;
    for (i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();
  function mul(a, b) { return (a && b) ? EXP[LOG[a] + LOG[b]] : 0; }

  // 纠错码的生成多项式：(x-a^0)(x-a^1)...(x-a^(n-1))
  function genPoly(n) {
    var p = [1], i, j;
    for (i = 0; i < n; i++) {
      var q = p.slice(); q.push(0);
      for (j = 0; j < p.length; j++) q[j + 1] ^= mul(p[j], EXP[i]);
      p = q;
    }
    return p;
  }
  // 多项式除法的余数，就是这一块的纠错码字
  function ecBytes(data, n) {
    var g = genPoly(n), res = data.slice(), i, j;
    for (i = 0; i < n; i++) res.push(0);
    for (i = 0; i < data.length; i++) {
      var c = res[i];
      if (!c) continue;
      for (j = 0; j < g.length; j++) res[i + j] ^= mul(g[j], c);
    }
    return res.slice(data.length);
  }

  /* ---------- 版本参数（全部是纠错 M）----------
     ec = 每块的纠错码字数；g = [[块数, 每块数据码字], ...]
     块数 × (数据 + 纠错) 必须等于该版本的总码字数，改表时先对一遍这个乘法。 */
  var VER = [
    null,
    { ec: 10, g: [[1, 16]] },      // v1  26 码字
    { ec: 16, g: [[1, 28]] },      // v2  44
    { ec: 26, g: [[1, 44]] },      // v3  70
    { ec: 18, g: [[2, 32]] },      // v4  100
    { ec: 24, g: [[2, 43]] },      // v5  134
    { ec: 16, g: [[4, 27]] }       // v6  172
  ];
  // 对齐图案的中心坐标。v1 没有；v2~v6 各只有一个真正要画（另外三个跟定位图案重叠）
  var ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];

  function utf8(str) {
    var b = [], i, c;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 0x80) b.push(c);
      else if (c < 0x800) b.push(0xc0 | (c >> 6), 0x80 | (c & 63));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        var c2 = str.charCodeAt(++i);
        var cp = 0x10000 + ((c & 0x3ff) << 10) + (c2 & 0x3ff);
        b.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63),
               0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
      } else b.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    }
    return b;
  }

  // 格式信息：5 位（2 位纠错级别 + 3 位掩码）过 BCH(15,5)，再异或 0x5412。
  // 纠错 M 的级别指示符是 0b00。
  function formatBits(mask) {
    var data = (0 << 3) | mask;
    var v = data << 10, i;
    for (i = 14; i >= 10; i--) if ((v >> i) & 1) v ^= 0x537 << (i - 10);
    return (((data << 10) | v) ^ 0x5412);
  }

  function maskAt(k, x, y) {
    switch (k) {
      case 0: return (x + y) % 2 === 0;
      case 1: return y % 2 === 0;
      case 2: return x % 3 === 0;
      case 3: return (x + y) % 3 === 0;
      case 4: return (((y / 2) | 0) + ((x / 3) | 0)) % 2 === 0;
      case 5: return ((x * y) % 2) + ((x * y) % 3) === 0;
      case 6: return ((((x * y) % 2) + ((x * y) % 3)) % 2) === 0;
      default: return (((((x + y) % 2) + ((x * y) % 3)) % 2) === 0);
    }
  }

  // 四条罚分规则，用来在 8 个掩码里挑一个
  function penalty(m, n) {
    var s = 0, x, y, i, run, last;
    // 规则 1：一行/一列里同色连成 5 个以上
    for (y = 0; y < n; y++) {
      run = 1; last = m[y][0];
      for (x = 1; x < n; x++) {
        if (m[y][x] === last) { run++; } else { if (run >= 5) s += run - 2; run = 1; last = m[y][x]; }
      }
      if (run >= 5) s += run - 2;
    }
    for (x = 0; x < n; x++) {
      run = 1; last = m[0][x];
      for (y = 1; y < n; y++) {
        if (m[y][x] === last) { run++; } else { if (run >= 5) s += run - 2; run = 1; last = m[y][x]; }
      }
      if (run >= 5) s += run - 2;
    }
    /* 规则 2：2×2 的同色块。那个 x++ 是照 python qrcode 抄的 Horspool 式跳跃 ——
       右上角两格颜色不同时，下一个起点不可能成块，直接跳过。
       它**会改变计数**（少数几处重叠匹配被跳掉），不是纯优化，
       所以想跟那个库逐位对上就必须一起抄过来。 */
    for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) {
      var tr = m[y][x + 1];
      if (tr !== m[y + 1][x + 1]) { x++; continue; }
      if (tr !== m[y][x]) continue;
      if (tr !== m[y + 1][x]) continue;
      s += 3;
    }
    /* 规则 3：1:1:3:1:1 那个图案，前面或后面还跟着四格白。两种写法：
         10111010000  /  00001011101
       同样带 python 那条跳跃（末位是黑就多跳一格）。 */
    var r;
    for (y = 0; y < n; y++) {
      r = m[y];
      for (x = 0; x + 10 < n; x++) {
        if (!r[x + 1] && r[x + 4] && !r[x + 5] && r[x + 6] && !r[x + 9] &&
            ((r[x] && r[x + 2] && r[x + 3] && !r[x + 7] && !r[x + 8] && !r[x + 10]) ||
             (!r[x] && !r[x + 2] && !r[x + 3] && r[x + 7] && r[x + 8] && r[x + 10]))) s += 40;
        if (r[x + 10]) x++;
      }
    }
    for (x = 0; x < n; x++) {
      for (y = 0; y + 10 < n; y++) {
        if (!m[y + 1][x] && m[y + 4][x] && !m[y + 5][x] && m[y + 6][x] && !m[y + 9][x] &&
            ((m[y][x] && m[y + 2][x] && m[y + 3][x] && !m[y + 7][x] && !m[y + 8][x] && !m[y + 10][x]) ||
             (!m[y][x] && !m[y + 2][x] && !m[y + 3][x] && m[y + 7][x] && m[y + 8][x] && m[y + 10][x]))) s += 40;
        if (m[y + 10][x]) y++;
      }
    }
    // 规则 4：黑色比例离 50% 越远罚得越多
    var dark = 0;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) if (m[y][x]) dark++;
    var pct = dark * 100 / (n * n);
    s += 10 * Math.floor(Math.abs(pct - 50) / 5);
    return s;
  }

  /* 返回 n×n 的 0/1 矩阵；内容太长（>106 字节）返回 null。 */
  function make(text) {
    var bytes = utf8(String(text == null ? "" : text));
    var ver = 0, dataCw = 0, v, i, j, x, y;
    for (v = 1; v <= 6; v++) {
      var d = 0;
      for (i = 0; i < VER[v].g.length; i++) d += VER[v].g[i][0] * VER[v].g[i][1];
      // 头部是 4 位模式 + 8 位长度 = 1.5 字节，留 2 字节余量够终止符和对齐
      if (bytes.length + 2 <= d) { ver = v; dataCw = d; break; }
    }
    if (!ver) return null;

    // ---- 比特流 ----
    var bits = [];
    function put(val, len) { for (var k = len - 1; k >= 0; k--) bits.push((val >> k) & 1); }
    put(4, 4);                       // 字节模式
    put(bytes.length, 8);            // 版本 1~9 的字符计数字段是 8 位
    for (i = 0; i < bytes.length; i++) put(bytes[i], 8);
    for (i = 0; i < 4 && bits.length < dataCw * 8; i++) bits.push(0);   // 终止符
    while (bits.length % 8) bits.push(0);
    var cw = [];
    for (i = 0; i < bits.length; i += 8) {
      var b8 = 0;
      for (j = 0; j < 8; j++) b8 = (b8 << 1) | bits[i + j];
      cw.push(b8);
    }
    var pad = [0xec, 0x11], p = 0;
    while (cw.length < dataCw) cw.push(pad[(p++) & 1]);

    // ---- 分块、算纠错、交错 ----
    var blocks = [], ecs = [], off = 0, ecn = VER[ver].ec;
    for (i = 0; i < VER[ver].g.length; i++) {
      for (j = 0; j < VER[ver].g[i][0]; j++) {
        var len = VER[ver].g[i][1];
        var d2 = cw.slice(off, off + len); off += len;
        blocks.push(d2); ecs.push(ecBytes(d2, ecn));
      }
    }
    var out = [], maxLen = 0;
    for (i = 0; i < blocks.length; i++) if (blocks[i].length > maxLen) maxLen = blocks[i].length;
    for (i = 0; i < maxLen; i++)
      for (j = 0; j < blocks.length; j++) if (i < blocks[j].length) out.push(blocks[j][i]);
    for (i = 0; i < ecn; i++)
      for (j = 0; j < ecs.length; j++) out.push(ecs[j][i]);

    // ---- 铺功能图案 ----
    var n = 17 + ver * 4;
    var m = [], fn = [];
    for (y = 0; y < n; y++) { m.push([]); fn.push([]); for (x = 0; x < n; x++) { m[y].push(0); fn[y].push(0); } }
    function setF(px, py, val) { if (px >= 0 && px < n && py >= 0 && py < n) { m[py][px] = val; fn[py][px] = 1; } }

    var finders = [[0, 0], [n - 7, 0], [0, n - 7]];
    for (i = 0; i < 3; i++) {
      var fx = finders[i][0], fy = finders[i][1];
      for (y = -1; y <= 7; y++) for (x = -1; x <= 7; x++) {
        var inside = x >= 0 && x < 7 && y >= 0 && y < 7;
        var on = inside && (x === 0 || x === 6 || y === 0 || y === 6 ||
                            (x >= 2 && x <= 4 && y >= 2 && y <= 4));
        setF(fx + x, fy + y, on ? 1 : 0);
      }
    }
    for (i = 8; i < n - 8; i++) {                       // 定时图案
      setF(i, 6, i % 2 === 0 ? 1 : 0);
      setF(6, i, i % 2 === 0 ? 1 : 0);
    }
    var al = ALIGN[ver];
    for (i = 0; i < al.length; i++) for (j = 0; j < al.length; j++) {
      var cx = al[i], cy = al[j];
      // 跟三个定位图案重叠的位置不画
      if ((cx <= 8 && cy <= 8) || (cx <= 8 && cy >= n - 9) || (cx >= n - 9 && cy <= 8)) continue;
      for (y = -2; y <= 2; y++) for (x = -2; x <= 2; x++)
        setF(cx + x, cy + y, (Math.abs(x) === 2 || Math.abs(y) === 2 || (x === 0 && y === 0)) ? 1 : 0);
    }
    setF(8, n - 8, 1);                                   // 固定的那个黑点

    // 格式信息的 15 个位置要先占住，否则数据会铺进去
    function fmtPos(i2) {
      var a, b;
      if (i2 < 6) a = [8, i2];
      else if (i2 === 6) a = [8, 7];
      else if (i2 === 7) a = [8, 8];
      else if (i2 === 8) a = [7, 8];
      else a = [14 - i2, 8];
      if (i2 < 8) b = [n - 1 - i2, 8];
      else b = [8, n - 15 + i2];
      return [a, b];
    }
    for (i = 0; i < 15; i++) {
      var pp = fmtPos(i);
      fn[pp[0][1]][pp[0][0]] = 1;
      fn[pp[1][1]][pp[1][0]] = 1;
    }

    // ---- 铺数据：从右下角起，两列一组之字形往上/往下 ----
    var idx = 0, dir = -1, col = n - 1;
    while (col > 0) {
      if (col === 6) col--;                              // 第 6 列是定时图案，整列跳过
      for (var c2 = 0; c2 < n; c2++) {
        var row = dir < 0 ? (n - 1 - c2) : c2;
        for (var s2 = 0; s2 < 2; s2++) {
          var cx2 = col - s2;
          if (fn[row][cx2]) continue;
          var bit = 0;
          if ((idx >> 3) < out.length) bit = (out[idx >> 3] >> (7 - (idx & 7))) & 1;
          idx++;
          m[row][cx2] = bit;
        }
      }
      dir = -dir; col -= 2;
    }

    // ---- 八个掩码各算一遍罚分，取最低 ----
    var best = null, bestScore = Infinity, bestMask = 0;
    for (var k = 0; k < 8; k++) {
      var t = [];
      for (y = 0; y < n; y++) { t.push(m[y].slice()); }
      for (y = 0; y < n; y++) for (x = 0; x < n; x++)
        if (!fn[y][x] && maskAt(k, x, y)) t[y][x] ^= 1;
      /* 试掩码这一轮，格式信息位、连同 (8, n-8) 那个固定黑点，一律当成白的来算分
         —— python qrcode 的 setup_type_info 里那两句 `not test` 就是这个意思。
         写进真实值再算，八个掩码的分数会整体偏掉，选出来的往往不是同一个。
         **那个固定黑点只有一个模块，却足以让罚分翻过临界点、换一个掩码**，
         漏掉它的时候 15 个网址里有 3 个跟参考实现对不上。
         真正的值等选定之后再写（见下面）。 */
      for (i = 0; i < 15; i++) {
        var q0 = fmtPos(i);
        t[q0[0][1]][q0[0][0]] = 0;
        t[q0[1][1]][q0[1][0]] = 0;
      }
      t[n - 8][8] = 0;
      var sc = penalty(t, n);
      if (sc < bestScore) { bestScore = sc; best = t; bestMask = k; }
    }
    // 选定之后才写真正的格式信息和那个固定黑点
    var fb = formatBits(bestMask);
    for (i = 0; i < 15; i++) {
      var q = fmtPos(i), bit2 = (fb >> i) & 1;
      best[q[0][1]][q[0][0]] = bit2;
      best[q[1][1]][q[1][0]] = bit2;
    }
    best[n - 8][8] = 1;
    return best;
  }

  window.QR = { make: make };
})();
