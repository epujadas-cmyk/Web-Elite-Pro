(function() {
  const COMMON = ["123456","123456789","qwerty","password","12345","12345678","111111","1234567","sunshine","qwerty123",
    "1q2w3e4r","000000","iloveyou","1234","abc123","password1","123123","admin","letmein","welcome",
    "monkey","login","princess","dragon","football","master","hello","freedom","whatever","qazwsx",
    "trustno1","654321","666666","superman","1qaz2wsx","121212","000000","asdfghjkl","contraseña","contrasena123"];

  const input = document.getElementById('pw-input');
  const toggle = document.getElementById('pw-toggle');
  const bar = document.getElementById('pw-bar');
  const label = document.getElementById('pw-label');
  const crackEl = document.getElementById('pw-crack');
  if (!input) return;

  toggle.addEventListener('click', () => {
    const isPwd = input.type === 'password';
    input.type = isPwd ? 'text' : 'password';
    toggle.querySelector('span').textContent = isPwd ? 'visibility_off' : 'visibility';
  });

  function setCheck(name, ok) {
    const el = document.querySelector(`[data-check="${name}"]`);
    if (!el) return;
    const icon = el.querySelector('span');
    icon.textContent = ok ? 'check_circle' : 'radio_button_unchecked';
    el.classList.toggle('text-[#5FE8E0]', ok);
    el.classList.toggle('text-on-surface-variant', !ok);
  }

  function formatCrackTime(seconds) {
    if (!isFinite(seconds) || seconds < 1) return 'instantáneo';
    const units = [
      [31536000000, 'siglos', 100],
      [31536000, 'años', 1],
      [2592000, 'meses', 1],
      [86400, 'días', 1],
      [3600, 'horas', 1],
      [60, 'minutos', 1],
      [1, 'segundos', 1],
    ];
    const centuries = seconds / 31536000 / 100;
    if (centuries >= 1000000) return 'prácticamente imposible (>1 millón de siglos)';
    for (const [secs, label, div] of units) {
      if (seconds >= secs) {
        const val = seconds / secs;
        if (label === 'siglos') return Math.round(centuries).toLocaleString('es-AR') + ' siglos';
        return Math.round(val).toLocaleString('es-AR') + ' ' + label;
      }
    }
    return 'instantáneo';
  }

  function analyze(pw) {
    const len = pw.length;
    const hasLower = /[a-z]/.test(pw);
    const hasUpper = /[A-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSymbol = /[^a-zA-Z0-9]/.test(pw);
    const isCommon = pw.length > 0 && COMMON.includes(pw.toLowerCase());
    const hasSequential = /(012|123|234|345|456|567|678|789|abc|bcd|cde|qwe|asd|zxc)/i.test(pw);
    const hasRepeats = /(.)\1{2,}/.test(pw);

    setCheck('length', len >= 12);
    setCheck('upper', hasUpper);
    setCheck('lower', hasLower);
    setCheck('number', hasNumber);
    setCheck('symbol', hasSymbol);
    setCheck('common', pw.length > 0 && !isCommon);

    if (len === 0) {
      bar.style.width = '0%';
      bar.style.background = '#3c494e';
      label.textContent = 'Ingresá una contraseña para analizar';
      label.className = 'font-label-sm text-label-sm font-bold text-on-surface-variant';
      crackEl.textContent = '';
      return;
    }

    let charsetSize = 0;
    if (hasLower) charsetSize += 26;
    if (hasUpper) charsetSize += 26;
    if (hasNumber) charsetSize += 10;
    if (hasSymbol) charsetSize += 32;
    if (charsetSize === 0) charsetSize = 26;

    let entropy = len * Math.log2(charsetSize);
    if (isCommon) entropy = Math.min(entropy, 8);
    if (hasSequential) entropy -= 8;
    if (hasRepeats) entropy -= 6;
    entropy = Math.max(entropy, 0);

    const guessesPerSecond = 1e10;
    const combinations = Math.pow(2, entropy);
    const seconds = combinations / guessesPerSecond / 2;

    let score = 0;
    if (len >= 8) score++;
    if (len >= 12) score++;
    if (len >= 16) score++;
    if (hasLower) score++;
    if (hasUpper) score++;
    if (hasNumber) score++;
    if (hasSymbol) score++;
    if (isCommon) score = 0;
    if (hasSequential) score = Math.max(0, score - 2);

    let pct, color, text, textColor;
    if (score <= 1) { pct = 15; color = '#ff5c5c'; text = 'Muy débil'; textColor='text-[#ff5c5c]'; }
    else if (score <= 3) { pct = 40; color = '#ffb020'; text = 'Débil'; textColor='text-[#ffb020]'; }
    else if (score <= 5) { pct = 65; color = '#00d2ff'; text = 'Aceptable'; textColor='text-[#00d2ff]'; }
    else if (score <= 6) { pct = 85; color = '#5FE8E0'; text = 'Fuerte'; textColor='text-[#5FE8E0]'; }
    else { pct = 100; color = '#D4AF37'; text = 'Muy fuerte'; textColor='text-secondary'; }

    bar.style.width = pct + '%';
    bar.style.background = color;
    label.textContent = text;
    label.className = 'font-label-sm text-label-sm font-bold ' + textColor;
    crackEl.textContent = isCommon ? 'Tiempo estimado: instantáneo (lista filtrada)' : ('Tiempo estimado de quiebre: ' + formatCrackTime(seconds));
  }

  input.addEventListener('input', (e) => analyze(e.target.value));
  analyze('');
})();
