/* TAF Ecza kurumsal sayfaları: platformun sağdaki İçerikler menüsü. */
(function () {
  'use strict';

  const contentPaths = new Set([
    '/hakkimiz', '/yardim',
    '/content27/gizlilik-ve-cerez-politikasi',
    '/content29/iade-ve-teslimat-kosullari',
    '/content26/kisisel-verilerin-korunmasi',
    '/content33/mesafeli-satis-sozlesmesi',
    '/content32/sikca-sorulan-sorular',
    '/content28/uyelik-sozlesmesi'
  ]);
  const currentPath = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (!contentPaths.has(currentPath)) return;

  const css = `
    body.taf-about-page .taf-about-shell{border:1px solid #eee1e3!important;border-radius:21px!important;background:#fff!important;box-shadow:0 18px 48px rgba(61,30,35,.055)!important}
    body.taf-about-page .taf-about-layout{display:flex!important;align-items:flex-start!important;gap:30px!important}
    body.taf-about-page .taf-about-main{flex:1 1 0!important;width:auto!important;min-width:0!important}
    body.taf-about-page .taf-about-main>.col-span-1>.flex-1{padding-left:0!important;min-width:0!important}
    body.taf-about-page .taf-about-main .text-custom-50.text-lg>.text-3xl{display:none!important}
    body.taf-about-page .taf-about-hero>.taf-about-hero-photo,body.taf-about-page .taf-about-hero>.taf-about-hero-copy{flex-basis:48%!important;min-width:280px!important}
    body.taf-about-page .taf-about-sidebar{box-sizing:border-box;position:sticky!important;top:22px;flex:0 0 264px!important;align-self:flex-start!important;width:264px!important;min-width:0!important;padding:22px 16px 16px!important;border:1px solid #eedcdf;border-radius:18px;background:linear-gradient(160deg,#fff6f7 0%,#fff 42%);box-shadow:0 14px 36px rgba(93,42,49,.075);color:#293335;font-family:'Jost','Avenir Next',Arial,sans-serif}
    body.taf-about-page .taf-about-sidebar-kicker{display:block;margin:0 8px 8px;color:#bf2630;font-size:10px;font-weight:700;letter-spacing:1.8px;line-height:1.4;text-transform:uppercase}
    body.taf-about-page .taf-about-sidebar>.text-3xl{margin:0 8px!important;color:#293335!important;font-size:25px!important;font-weight:700!important;letter-spacing:-.7px;line-height:1.2}
    body.taf-about-page .taf-about-sidebar-description{margin:8px 8px 18px;color:#687477;font-size:12px;line-height:1.55}
    body.taf-about-page .taf-about-sidebar ul{display:flex;flex-direction:column;gap:3px;margin:0!important;padding:0!important;list-style:none!important;border-top:1px solid #f1e4e6;padding-top:13px!important}
    body.taf-about-page .taf-about-sidebar li{display:block;margin:0!important;padding:0!important;list-style:none!important}
    body.taf-about-page .taf-about-sidebar li:before{display:none!important}
    body.taf-about-page .taf-about-sidebar li.taf-about-current{margin-bottom:8px!important}
    body.taf-about-page .taf-about-sidebar a[data-content-id]{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px;padding:10px 11px!important;border-radius:9px!important;background:transparent;color:#455154!important;font-size:12.5px!important;font-weight:600!important;line-height:1.4!important;text-decoration:none!important;transition:background .18s,color .18s,box-shadow .18s}
    body.taf-about-page .taf-about-sidebar a[data-content-id]:after{content:'›';flex:none;color:#bd737a;font-family:Arial,sans-serif;font-size:21px;font-weight:400;line-height:1}
    body.taf-about-page .taf-about-sidebar a[data-content-id]:hover{background:#fff0f2;color:#b51f29!important}
    body.taf-about-page .taf-about-sidebar a[data-content-id]:focus-visible{outline:3px solid rgba(201,30,41,.22);outline-offset:2px}
    body.taf-about-page .taf-about-sidebar a[aria-current=page]{background:#c91e29!important;color:#fff!important;font-weight:700!important;box-shadow:0 7px 15px rgba(201,30,41,.17)}
    body.taf-about-page .taf-about-sidebar a[aria-current=page]:after{color:#fff}
    body.taf-about-page .taf-about-sidebar-help{margin-top:18px;padding:14px 13px;border:1px solid #f0dcdf;border-radius:11px;background:#fff8f8}
    body.taf-about-page .taf-about-sidebar-help strong{display:block;margin-bottom:4px;color:#303a3c;font-size:12px;line-height:1.35}
    body.taf-about-page .taf-about-sidebar-help span{display:block;margin-bottom:9px;color:#6a7678;font-size:11px;line-height:1.45}
    body.taf-about-page .taf-about-sidebar-help a{color:#be202b!important;font-size:14px;font-weight:700;text-decoration:none}
    body.taf-about-page .taf-about-sidebar-help a:hover{text-decoration:underline}
    body.taf-about-page .taf-about-main a[href^="javascript:history.go"]{display:inline-block;margin-top:18px;padding:9px 12px;border:1px solid #e9d7da;border-radius:8px;background:#fff;color:#b51f29!important;font-size:12px;text-decoration:none}
    @media(max-width:1100px){body.taf-about-page .taf-about-layout{display:block!important}body.taf-about-page .taf-about-main,body.taf-about-page .taf-about-sidebar{width:100%!important;max-width:none!important}body.taf-about-page .taf-about-sidebar{position:static!important;margin-top:28px!important}body.taf-about-page .taf-about-sidebar ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 10px}}
    @media(max-width:700px){body.taf-about-page .taf-about-shell{padding:16px!important}body.taf-about-page .taf-about-hero>.taf-about-hero-photo,body.taf-about-page .taf-about-hero>.taf-about-hero-copy{flex-basis:100%!important}body.taf-about-page .taf-about-sidebar{padding:20px 14px 14px!important}body.taf-about-page .taf-about-sidebar ul{grid-template-columns:1fr}}
    @media(max-height:760px){body.taf-about-page .taf-about-sidebar{position:static!important}}
    @media(prefers-reduced-motion:reduce){body.taf-about-page .taf-about-sidebar a[data-content-id]{transition:none}}
  `;

  function init() {
    if (document.body.classList.contains('taf-about-page')) return;
    const active = Array.from(document.querySelectorAll('a[data-content-id]')).find(link => {
      try {
        return new URL(link.href, window.location.origin).pathname.replace(/\/+$/, '').toLowerCase() === currentPath;
      } catch (_) {
        return false;
      }
    });
    const list = active && active.closest('ul');
    const sidebar = list && list.parentElement;
    const heading = sidebar && sidebar.querySelector(':scope > .text-3xl');
    const layout = sidebar && sidebar.parentElement;
    const main = layout && Array.from(layout.children).find(node => node !== sidebar && node.classList.contains('sm:w-3/4'));
    if (!active || !list || !sidebar || !heading || !layout || !main || heading.textContent.trim() !== 'İçerikler') return;

    const style = document.createElement('style');
    style.id = 'taf-about-sidebar-style';
    style.textContent = css;
    document.head.appendChild(style);

    const shell = layout.closest('.bg-white.rounded-xl');
    if (shell) shell.classList.add('taf-about-shell');
    layout.classList.add('taf-about-layout');
    main.classList.add('taf-about-main');
    sidebar.classList.add('taf-about-sidebar');
    sidebar.setAttribute('role', 'complementary');
    sidebar.setAttribute('aria-label', 'Kurumsal içerikler');

    const kicker = document.createElement('span');
    kicker.className = 'taf-about-sidebar-kicker';
    kicker.textContent = 'TAF ECZA / BİLGİ MERKEZİ';
    heading.before(kicker);
    const description = document.createElement('p');
    description.className = 'taf-about-sidebar-description';
    description.textContent = 'Kurumsal bilgiler ve alışveriş süreçleri.';
    heading.after(description);

    const currentItem = active.closest('li');
    if (currentItem) {
      currentItem.classList.add('taf-about-current');
      list.prepend(currentItem);
    }
    list.querySelectorAll('a[data-content-id]').forEach(link => {
      if (link === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    const help = document.createElement('div');
    help.className = 'taf-about-sidebar-help';
    help.innerHTML = '<strong>Bir sorunuz mu var?</strong><span>Sipariş ve ürün desteği için bize ulaşın.</span><a href="tel:+902122202208">0212 220 22 08</a>';
    list.after(help);

    const photo = main.querySelector('img[alt="TAF Ecza Şişli mağazasının dış görünümü"]');
    const hero = photo && photo.parentElement && photo.parentElement.parentElement;
    if (hero && hero.children.length === 2) {
      hero.classList.add('taf-about-hero');
      hero.children[0].classList.add('taf-about-hero-photo');
      hero.children[1].classList.add('taf-about-hero-copy');
    }

    document.body.classList.add('taf-about-page');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
