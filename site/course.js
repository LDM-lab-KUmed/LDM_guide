const legacyPages = {
  theory: 'theory.html',
  research: 'research.html',
  cloning: 'cloning.html',
  primers: 'primers.html',
  cells: 'cells.html',
  practice: 'practice.html',
};
const oldAnchor = location.hash.slice(1);
if (document.getElementById('home') && !document.getElementById('theory')) {
  if (Object.hasOwn(legacyPages, oldAnchor)) location.replace(legacyPages[oldAnchor]);
  if (['primer-t4', 'primer-sdm', 'primer-one', 'primer-three'].includes(oldAnchor)) location.replace(`primers.html${location.hash}`);
}
if (!document.getElementById('pcr-mix') && ['pcr-mix', 'pcr-cycler'].includes(oldAnchor)) {
  location.replace(`cloning.html${location.hash}`);
}

for (const motion of document.querySelectorAll('[data-motion]')) {
  const frames = [...motion.querySelectorAll('.motion-frames li')];
  const controls = motion.querySelector('.motion-controls');
  const timeline = motion.querySelector('.motion-timeline');
  const selectors = [...timeline.querySelectorAll('[data-frame]')];
  const actors = [...motion.querySelectorAll('[data-poses]')].map(element => ({
    element,
    poses: element.dataset.poses.split(';').map(pose => pose.split(',').map(Number)),
  }));
  const play = controls.querySelector('[data-action="play"]');
  const previous = controls.querySelector('[data-action="prev"]');
  const next = controls.querySelector('[data-action="next"]');
  let step = 0;
  let timer;

  function show(frameIndex) {
    step = frameIndex;
    motion.dataset.step = String(step);
    frames.forEach((frame, index) => frame.toggleAttribute('data-active', step === index));
    selectors.forEach((selector, index) => selector.setAttribute('aria-pressed', String(step === index)));
    previous.disabled = step === 0;
    next.disabled = step === frames.length - 1;
    for (const { element, poses } of actors) {
      const [x, y, opacity = 1, rotation = 0] = poses[step];
      element.style.transform = `translate(${x}px,${y}px) rotate(${rotation}deg)`;
      element.style.opacity = opacity;
    }
  }

  function pause() {
    clearInterval(timer);
    timer = undefined;
    play.textContent = '재생';
  }

  play.addEventListener('click', () => {
    if (timer) {
      pause();
      return;
    }
    if (step === frames.length - 1) show(0);
    play.textContent = '일시정지';
    timer = setInterval(() => {
      show(step + 1);
      if (step === frames.length - 1) pause();
    }, 2900);
  });
  previous.addEventListener('click', () => {
    pause();
    show(step - 1);
  });
  next.addEventListener('click', () => {
    pause();
    show(step + 1);
  });
  controls.querySelector('[data-action="reset"]').addEventListener('click', () => {
    pause();
    show(0);
  });
  timeline.addEventListener('click', event => {
    const button = event.target.closest('[data-frame]');
    if (!button) return;
    pause();
    show(Number(button.dataset.frame));
  });
  show(0);
  motion.classList.add('motion-ready');
  controls.hidden = false;
  timeline.hidden = false;
}
