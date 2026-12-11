// Shared script for every blog page (kept out of the HTML so the CSP can block inline scripts).
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-copy]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var input = document.getElementById(btn.getAttribute('data-copy'));
    var status = document.getElementById('copy-status');
    var done = function () {
      btn.textContent = 'Copied';
      status.textContent = 'Referral code copied';
      setTimeout(function () { btn.textContent = 'Copy'; status.textContent = ''; }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(input.value).then(done, function () { input.select(); document.execCommand('copy'); done(); });
    } else {
      input.select(); document.execCommand('copy'); done();
    }
  });
});