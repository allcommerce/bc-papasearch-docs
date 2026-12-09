// Meta Pixel cho docs PapaSearch. Chỉ nạp khi người xem đã bấm đồng ý cookie "Meta Pixel"
// trong banner của Material (extra.consent trong mkdocs.yml); từ chối hoặc chưa chọn thì không gửi gì.
(function () {
  var PIXEL_ID = '2670185473419347';

  function hasConsent() {
    try {
      var consent = typeof __md_get === 'function' ? __md_get('__consent') : null;
      return !!(consent && consent.meta);
    } catch (e) {
      return false;
    }
  }

  // Ngoài US/CA/UK/AU (xem overrides/partials/javascripts/consent.html) thì không nạp gì.
  if (window.__papaTagsRegion !== true || !hasConsent()) return;

  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq('init', PIXEL_ID);

  // navigation.instant đổi trang không tải lại ⇒ đếm PageView mỗi lần document$ phát (kể cả lần đầu).
  if (window.document$ && typeof window.document$.subscribe === 'function') {
    window.document$.subscribe(function () {
      window.fbq('track', 'PageView');
    });
  } else {
    window.fbq('track', 'PageView');
  }
})();
