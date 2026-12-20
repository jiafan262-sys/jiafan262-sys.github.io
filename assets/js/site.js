(function () {
  'use strict';

  /* ============================================================
     站点配置：改这里，全站域名 / 邮箱 / 年份 / 统计数字联动更新
     ============================================================ */
  var SITE_DATA = {
    brand: 'JasperFanAI',
    studio: '贾府剧场',
    domain: 'jasperfanai.com',
    email: 'hello@jasperfanai.com',
    counts: { works: '08', genres: '04', formats: '02', steps: '05' }
  };

  /* ============================================================
     作品详情数据（作品卡片上的图片取自卡片本身，不在此处重复写路径）
     ============================================================ */
  var WORK_DETAILS = {
    shanhai: {
      title: '山海龙图', cat: '古装武侠', fmt: '16:9 横屏', meta: '第一季 · 12 集 · 单集 180 秒',
      desc: [
        '苍茫群山如龙脊入海，一幅失落的《山海龙图》牵出江湖与朝堂的旧账。背剑侠客沿海岸线一路北行，寻找图谱的最后一块残页。',
        '剧中大量使用大远景与晨昏光线塑造「山河尺度」，动作段落以短镜头快切为主。目前第一季 12 集已完成分镜与首帧设定（示例数据）。'
      ],
      points: [
        '横屏 16:9 构图，适合平台长视频与合集播出',
        '以山脊、云海为主视觉母题，青蓝冷调配琥珀晨光',
        '动作段落按 15 秒镜头单元拆分，逐镜提示词可复用',
        '全流程本地算力生成，分集风格统一'
      ]
    },
    tianting: {
      title: '我在异世重建天庭', cat: '异世仙侠', fmt: '9:16 竖屏', meta: '第一季 · 24 集 · 单集 180 秒',
      desc: [
        '主角醒来时，天上只剩残柱与流云，仙班散尽、香火断绝。他带着一册残缺的营造法式，在异世重立天条、重招旧部。',
        '9:16 竖屏、单集 180 秒的节奏：前 5 秒给异象，第 60 秒给小反转，第 150 秒留钩子。角色使用素衣底模，服装与法器归入道具资产统一管理。'
      ],
      points: [
        '9:16 竖屏分镜，以中近景与特写为主',
        '单集 180 秒，三幕钩子节奏',
        '素衣底模 + 道具资产分离，保证长线一致性',
        '场景集中在天宫与云海，制作成本可控'
      ]
    },
    yumen: {
      title: '剑出玉门', cat: '古装武侠', fmt: '16:9 横屏', meta: '12 集 · 单集 150 秒',
      desc: [
        '玉门关外，商路断绝。白衣女剑客带着一封没有署名的信，在风沙里等一个不会来的人——直到城门在黄昏打开。',
        '全剧以「关城」为核心场景，在有限场景内完成人物关系与悬念推进，适合小成本、高密度叙事的武侠短剧。'
      ],
      points: [
        '单场景为主的封闭式叙事',
        '青蓝暮色与灯笼琥珀暖光形成高识别度配色',
        '女性主角动作设计简洁凌厉',
        '12 集完结，适合一次性放出合集'
      ]
    },
    lingtian: {
      title: '灵田开宗录', cat: '异世仙侠', fmt: '9:16 竖屏', meta: '第一季 · 20 集 · 单集 180 秒',
      desc: [
        '少年继承山谷里一块贫瘠灵田，夜里田垄会泛起青蓝微光。他一边种灵植换资源，一边把破落小宗门重新撑起来。',
        '慢节奏、强陪伴感的种田流仙侠：不靠强冲突，而靠每一集「收获一点什么」的确定感留住观众。'
      ],
      points: [
        '种田流叙事，单集一个「小收获」',
        '夜景青蓝荧光作为核心视觉符号',
        '宗门与灵田场景可复用，美术成本低',
        '适合竖屏平台分账与长期更新'
      ]
    },
    guixu: {
      title: '西游·归墟', cat: '西游', fmt: '16:9 横屏', meta: '10 集 · 单集 200 秒',
      desc: [
        '取经功成百年后，东海尽头出现吞噬万物的归墟旋涡。已成斗战胜佛的他重新握起金箍棒，独自面对来自海底的旧日阴影。',
        '东方神话的史诗向表达：以雷暴、海眼、巨兽轮廓构建压迫感，金色天光作为唯一希望意象。'
      ],
      points: [
        '16:9 横屏史诗构图',
        '强氛围的海报式单镜语言',
        '雷暴与海面特效镜头占比高',
        '西游系列的「正剧向」旗舰'
      ]
    },
    xiaoyao: {
      title: '西游·小妖上山', cat: '西游', fmt: '9:16 竖屏', meta: '18 集 · 单集 150 秒',
      desc: [
        '巡山小妖和伙伴背着比自己还大的包袱，月夜赶路去投奔传说中的「大王」。一路上遇到的，都是些比他们更普通的小人物。',
        '轻喜剧路数的西游衍生：用小人物的视角讲大世界，台词密、节奏快，适合竖屏碎片时间观看。'
      ],
      points: [
        '单元剧结构：一集一个路上见闻',
        '双人搭档对话驱动，制作成本低',
        '月夜冷蓝与灯笼暖光，系列色彩统一',
        '与正剧向作品形成题材矩阵'
      ]
    },
    bianlidian: {
      title: '深夜便利店', cat: '现代', fmt: '9:16 竖屏', meta: '16 集 · 单集 180 秒',
      desc: [
        '实习店员值夜班的第一周，她发现凌晨三点之后进店的客人，有些并「不是人」。每一位客人，都带着一个未完成的心愿。',
        '都市奇幻单元剧：以便利店为固定舞台，一集一位客人、一个故事，温暖收尾带一点后劲。'
      ],
      points: [
        '固定场景 + 单元客串角色的结构',
        '雨夜霓虹与青蓝微光，烟火气与奇幻感并存',
        '人物特写镜头多，适合展示角色资产',
        '现代题材，与古装作品拉开风格差异'
      ]
    },
    chongqi: {
      title: '重启 24 小时', cat: '现代', fmt: '9:16 竖屏', meta: '12 集 · 单集 180 秒',
      desc: [
        '城市被暴雨困在同一天。风衣男子保留着每一次循环的记忆，在十字路口一次次等待那个改变结局的瞬间。',
        '现代悬疑循环流：信息密度高、反转挂多，适合连续追更；画面以冷峻雨夜和青蓝色时间光环为记忆点。'
      ],
      points: [
        '时间循环设定，单集信息量大',
        '雨夜都市色调，冷峻高对比',
        '天幕同心光轮为核心视觉符号',
        '12 集短季完结，节奏紧凑'
      ]
    }
  };

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- 站点数据绑定 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-site]'), function (el) {
    var key = el.getAttribute('data-site');
    if (key === 'mailto') {
      el.setAttribute('href', 'mailto:' + SITE_DATA.email);
    } else if (SITE_DATA[key]) {
      el.textContent = SITE_DATA[key];
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-stat]'), function (el) {
    var key = el.getAttribute('data-stat');
    if (SITE_DATA.counts[key]) el.textContent = SITE_DATA.counts[key];
  });
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }

  /* ---------- 复制邮箱 ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) { resolve(); } else { reject(new Error('copy failed')); }
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('.js-copy-email'), function (btn) {
    btn.addEventListener('click', function () {
      copyText(SITE_DATA.email).then(function () {
        showToast('邮箱已复制：' + SITE_DATA.email);
      }).catch(function () {
        showToast('复制失败，请手动记下邮箱：' + SITE_DATA.email);
      });
    });
  });

  /* ---------- 移动端导航 ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');
  function closeNav() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    Array.prototype.forEach.call(siteNav.querySelectorAll('a'), function (a) {
      a.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
    document.addEventListener('click', function (e) {
      if (!siteNav.classList.contains('open')) return;
      if (siteNav.contains(e.target) || navToggle.contains(e.target)) return;
      closeNav();
    });
  }

  /* ---------- 跳过链接 ---------- */
  var skip = document.querySelector('.skip');
  if (skip) {
    skip.addEventListener('click', function (e) {
      e.preventDefault();
      var main = document.getElementById('main');
      if (main) {
        main.focus({ preventScroll: true });
        main.scrollIntoView();
      }
    });
  }

  /* ---------- 滚动渐显 ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 作品筛选（仅作品集页） ---------- */
  var grid = document.getElementById('works-grid');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var gridCards = grid ? Array.prototype.slice.call(grid.querySelectorAll('.work-card')) : [];
  var workCount = document.getElementById('work-count');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      var visible = 0;
      gridCards.forEach(function (card) {
        var show = (f === '全部' || card.getAttribute('data-cat') === f);
        card.hidden = !show;
        if (show) visible++;
      });
      if (workCount) workCount.textContent = '共 ' + visible + ' 部';
    });
  });

  /* ---------- 作品详情弹窗 ---------- */
  var dialog = document.getElementById('work-dialog');
  var wdImg = document.getElementById('wd-img');
  var wdCat = document.getElementById('wd-cat');
  var wdFmt = document.getElementById('wd-fmt');
  var wdTitle = document.getElementById('wd-title');
  var wdMeta = document.getElementById('wd-meta');
  var wdDesc = document.getElementById('wd-desc');
  var wdPoints = document.getElementById('wd-points');

  function openWork(card) {
    if (!dialog) return;
    var id = card.getAttribute('data-work');
    var d = WORK_DETAILS[id];
    if (!d) return;
    var img = card.querySelector('img');
    if (img && wdImg) {
      wdImg.setAttribute('src', img.getAttribute('src'));
      wdImg.setAttribute('alt', '《' + d.title + '》封面');
    }
    wdCat.textContent = d.cat;
    wdFmt.textContent = d.fmt;
    wdTitle.textContent = '《' + d.title + '》';
    wdMeta.textContent = d.meta;
    wdDesc.textContent = '';
    d.desc.forEach(function (t) {
      var p = document.createElement('p');
      p.textContent = t;
      wdDesc.appendChild(p);
    });
    wdPoints.textContent = '';
    d.points.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      wdPoints.appendChild(li);
    });
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
    if (dialog.scrollTo) dialog.scrollTo(0, 0);
  }
  function closeWork() {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      document.body.classList.remove('modal-open');
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.work-card'), function (card) {
    card.addEventListener('click', function () { openWork(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        openWork(card);
      }
    });
  });
  var wdClose = document.getElementById('wd-close');
  var wdClose2 = document.getElementById('wd-close-2');
  if (wdClose) wdClose.addEventListener('click', closeWork);
  if (wdClose2) wdClose2.addEventListener('click', closeWork);
  if (dialog) {
    dialog.addEventListener('close', function () {
      document.body.classList.remove('modal-open');
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeWork();
    });
  }

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('to-top');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking || !toTop) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      toTop.classList.toggle('show', window.scrollY > 480);
      ticking = false;
    });
  }, { passive: true });
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();