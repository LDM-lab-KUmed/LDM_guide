const label = (x, y, value, kind = '') => `<text x="${x}" y="${y}" class="scene-label ${kind}">${value}</text>`;
const shape = (kind, path) => `<path class="${kind}" d="${path}"/>`;
const group = (x, y, content) => `<g transform="translate(${x} ${y})">${content}</g>`;

function actor(content, poses) {
  const [x, y, alpha = 1, angle = 0] = poses[0];
  return `<g class="scene-moving" data-poses="${poses.map(pose => pose.join(',')).join(';')}" style="transform:translate(${x}px,${y}px) rotate(${angle}deg);opacity:${alpha}">${content}</g>`;
}

const showOn = (content, steps) => actor(content, steps.map(shown => [0, 0, Number(shown)]));
const protein = (kind, name) => shape(`scene-protein ${kind}`, 'M-20-3Q-22-13-10-17L5-17Q16-18 19-8L21 5Q18 16 6 16L-11 14Q-20 13-20-3Z') +
  shape('scene-fold', 'M-12-6q5-7 10 0t11 0') + label(0, 8, name, 'scene-on-protein');
const ligand = shape('scene-ligand', 'M0-10 9-5V5L0 10-9 5V-5Z');
const site = shape('scene-site', 'M0-6 6 0 0 6-6 0Z');
const cut = shape('scene-cut', 'M-7-10 7 10M7-10-7 10');
const light = (x, y) => group(x, y, shape('scene-photons', 'M-22-11-12-1m10-12 10 10m10-10 10 10M-25 8h51') +
  label(0, -19, '청색광', 'scene-light-label'));
const membrane = (x, y, width) => `<rect x="${x}" y="${y}" width="${width}" height="18" rx="8" class="scene-membrane"/>` +
  shape('scene-membrane-core', `M${x + 3} ${y + 9}h${width - 6}`);

const lightPair = {
  title: '청색광이 닿으면 결합면이 어떻게 달라질까?',
  description: '같은 청색광을 받아도 어느 부품이 결합하는지에 따라 결과가 달라집니다.',
  height: 236,
  frames: [
    ['암조건', 'iLID–SspB는 분리돼 있고, LOV2–Zdk1은 붙어 있습니다.'],
    ['빛 켜기', '빛을 받은 LOV 계열 도메인에서 Jα 나선이 풀립니다. iLID는 SspB가 인식할 부위를 드러내고, LOV2는 Zdk1을 놓아줍니다.'],
    ['빛 끄기', '암상태로 돌아가면 iLID–SspB의 결합이 약해지고, LOV2–Zdk1은 다시 결합할 수 있습니다. 전환 시간은 개념적으로 표현했습니다.'],
  ],
  art: [
    shape('scene-divider', 'M19 117H501') +
      label(27, 36, '결합', 'scene-left') + label(27, 153, '해리', 'scene-left') +
      label(168, 99, 'iLID') + label(168, 218, 'LOV2'),
    group(168, 66, protein('photo', '')) + group(168, 185, protein('photo', '')),
    actor(shape('scene-helix', 'M0 0q3-5 6 0t6 0t6 0t6 0t6 0'), [[179, 59], [179, 59, 1, -62], [179, 59]]),
    actor(shape('scene-helix', 'M0 0q3-5 6 0t6 0t6 0t6 0t6 0'), [[179, 178], [179, 178, 1, -62], [179, 178]]),
    actor(protein('partner', 'SspB'), [[333, 66], [208, 66], [333, 66]]),
    actor(protein('partner', 'Zdk1'), [[208, 185], [333, 185], [208, 185]]),
    showOn(light(435, 64) + light(435, 182) + shape('scene-beam', 'M399 57 242 37M398 173 242 154') + label(268, 26, 'Jα 나선 열림'), [0, 1, 0]),
  ],
};

const tango = {
  title: 'LAUNCHER–DRD2-iTango2 · 빛으로 두 번의 절단을 허용',
  description: '미토콘드리아 표면, 세포막의 DRD2, 세포핵 사이에서 부품이 이동하는 공개 사례입니다.',
  height: 274,
  frames: [
    ['암조건', 'β-arrestin–TEVᶜ는 미토콘드리아 표면의 LAUNCHER에 묶여 있습니다. DRD2 쪽 광게이트는 tTA에 연결된 절단 부위를 가립니다.'],
    ['빛만', 'LAUNCHER의 광게이트가 열려 첫 절단이 일어납니다. β-arrestin–TEVᶜ가 풀리고, 수용체 쪽 광게이트도 열립니다.'],
    ['빛 + 리간드', '리간드가 DRD2를 활성화하면 β-arrestin이 수용체에 모집됩니다. 떨어져 있던 TEV 두 조각이 가까워집니다.'],
    ['두 번째 절단', '활성을 회복한 TEV가 드러난 연결부를 자릅니다. tTA가 막에서 풀려납니다.'],
    ['리포터 발현', 'tTA가 핵으로 들어가 TRE에서 리포터 전사를 유도합니다. 이 발현 신호는 수용체 활성과 빛이 겹친 사건을 읽는 데 쓰입니다.'],
  ],
  art: [
    membrane(18, 54, 484) + label(25, 45, '세포막', 'scene-left') +
    shape('scene-organelle', 'M37 207q5-21 33-22h66q29 2 27 22t-26 24H65q-26-1-28-24Z') +
    shape('scene-fold organelle-fold', 'M53 207q8-22 17 0t16 0t16 0t16 0t17 0t15 0') + label(100, 253, '미토콘드리아') +
    '<ellipse cx="413" cy="204" rx="75" ry="54" class="scene-nucleus"/>' + label(440, 245, '핵') +
    shape('scene-dna', 'M377 217q10-10 20 0t20 0t20 0m-60 0q10 10 20 0t20 0t20 0') + label(408, 237, 'TRE'),
    group(278, 62, shape('scene-receptor', 'M-23-16v30q0 7 7 7t7-7v-28q0-7 7-7t7 7v28q0 7 7 7t7-7v-30') + label(0, -28, 'DRD2')),
    group(275, 99, protein('photo', 'TEVᴺ')),
    showOn(light(365, 39) + shape('scene-beam', 'M339 46 285 82'), [0, 1, 1, 1, 1]),
    showOn(shape('scene-beam', 'M343 50Q200 65 110 164'), [0, 1, 0, 0, 0]),
    showOn(shape('scene-link', 'M99 185V165'), [1, 0, 0, 0, 0]),
    showOn(group(98, 177, cut), [0, 1, 0, 0, 0]),
    showOn(group(275, 128, site) + shape('scene-link', 'M275 115v26'), [1, 1, 1, 0, 0]),
    actor(shape('scene-helix', 'M0 0q3-5 6 0t6 0t6 0t6 0t6 0'), [[253, 129], [257, 124, 1, -50], [257, 124, 1, -50], [257, 124, 1, -50], [257, 124, 1, -50]]),
    actor(ligand, [[278, 42, 0], [278, 42, 0], [278, 42], [278, 42], [278, 42]]),
    actor(protein('partner', 'TEVᶜ') + label(-21, -21, 'β-arrestin'), [[98, 151], [151, 134], [233, 116], [233, 116], [233, 116]]),
    showOn(shape('scene-contact', 'M253 110l7-5'), [0, 0, 1, 1, 1]),
    showOn(group(276, 128, cut), [0, 0, 0, 1, 0]),
    actor(protein('cargo', 'tTA'), [[275, 155], [275, 155], [275, 155], [306, 166], [403, 184]]),
    showOn(shape('scene-signal', 'M436 191q7-8 14 0t14 0l-1 16') + label(454, 175, '리포터 RNA'), [0, 0, 0, 0, 1]),
  ],
};

const wnt = {
  title: 'optochemoWnt · 두 입력이 만드는 네 가지 상태',
  description: '막에 고정한 설계의 작동 원리를 도식화했습니다. 단일 입력 조건에도 실험에서 기저 신호가 남을 수 있습니다.',
  height: 251,
  frames: [
    ['두 입력 없음', '막에 고정된 CRY2–FRB와 세포질의 FKBP–LRP6c가 분산돼 있습니다.'],
    ['빛만', '빛에 반응한 CRY2들이 막 아래에 모입니다. 화학 연결 다리가 없어서 LRP6c는 함께 모이지 않습니다.'],
    ['라파마이신만', '라파마이신이 FKBP와 FRB를 이어 줍니다. 다만 암조건에서는 CRY2의 빛 유도 군집화가 일어나지 않습니다.'],
    ['빛 + 라파마이신', 'CRY2 군집에 FKBP–LRP6c가 연결돼 LRP6c도 모입니다. 이 군집화가 Wnt 경로의 출력을 높입니다.'],
  ],
  art: [
    membrane(18, 54, 484) + label(26, 44, '세포막', 'scene-left') + label(287, 242, 'FRB · 보라 / FKBP · 주황', 'scene-left'),
    ...[[81, 73, 155], [250, 188, 205], [424, 434, 255]].flatMap(([start, donor, clustered]) => [
      actor(shape('scene-link', 'M0-34v15') + protein('photo', 'CRY2') + '<circle cx="0" cy="29" r="7" class="scene-frb"/>', [[start, 103], [clustered, 103], [start, 103], [clustered, 103]]),
      actor('<circle cx="0" cy="-24" r="7" class="scene-fkbp"/>' + protein('cargo', 'LRP6c'), [[donor, 185], [donor, 185], [start, 171], [clustered, 171]]),
      actor('<circle cx="0" cy="0" r="4" class="scene-ligand"/>', [[start, 140, 0], [clustered, 140, 0], [start, 140], [clustered, 140]]),
    ]),
    showOn(light(432, 33) + shape('scene-beam', 'M406 43 256 81M407 38 207 79'), [0, 1, 0, 1]),
    showOn(label(425, 207, 'Wnt 출력 증가') + shape('scene-signal', 'M363 217h123') + label(120, 219, 'LRP6c가 함께 모임'), [0, 0, 0, 1]),
  ],
};

function blast(mode) {
  const associative = mode === 'a';
  const art = [
    shape('scene-er', 'M23 75q25-17 57-10t64 0q16-4 27 7v67q-13-9-27-4t-65 0q-29-7-56 10Z') +
    label(91, 48, '소포체 (ER)') + label(61, 107, 'ER 내강') +
    shape('scene-golgi', 'M261 73q31 22 63 0m-70 14q38 28 77 0m-79 15q41 29 84 0m-75 17q36 20 68 0') +
    label(296, 48, '골지체') +
    '<rect x="407" y="70" width="17" height="116" rx="8" class="scene-membrane"/>' + shape('scene-membrane-core', 'M415 78v100') +
    label(455, 49, '세포 밖'),
    showOn(light(210, 51) + shape('scene-beam', associative ? 'M220 60v70' : 'M198 60 147 131'), [0, 1, 0, 0]),
    showOn(group(127, 221, protein('neutral', 'COPI')) + shape('scene-contact', 'M127 204v-13'), [1, 0, 0, 0]),
    showOn(shape('scene-route', 'M183 101h54m-8-6 8 6-8 6M343 101h49m-8-6 8 6-8 6'), [0, 0, 1, 1]),
    actor('<circle cx="0" cy="0" r="26" class="scene-carrier"/>', [[126, 100, 0], [126, 100, 0], [285, 99], [410, 100, 0]]),
    actor(protein('cargo', '화물'), [[126, 94], [126, 94], [285, 99], [469, 100]]),
    showOn(shape('scene-link', 'M126 112v24m0 27v9') + group(126, 148, protein('photo', associative ? 'SspB' : 'LOV2')), [1, 1, 0, 0]),
    associative
      ? showOn(group(126, 183, site) + label(173, 188, 'RXR'), [1, 1, 0, 0])
      : actor(protein('partner', 'Zdk1') + group(0, 23, site) + label(28, 27, 'RXR'), [[126, 169], [203, 181], [203, 181], [203, 181]]),
    associative
      ? actor(protein('partner', 'sLID'), [[222, 155], [155, 158], [224, 160, 0], [224, 160, 0]])
      : actor(shape('scene-helix', 'M0 0q3-5 6 0t6 0t6 0t6 0t6 0'), [[138, 143], [138, 143, 1, -60], [138, 143, 0], [138, 143, 0]]),
    associative
      ? showOn(shape('scene-shield', 'M108 183q20-23 46-10l-5 17q-18-8-38 7Z'), [0, 1, 0, 0])
      : showOn(label(263, 236, '체류 신호 분리'), [0, 1, 1, 0]),
    showOn(label(291, 160, '운반 소낭'), [0, 0, 1, 0]),
    showOn(label(454, 151, '분비된 화물'), [0, 0, 0, 1]),
  ];
  return {
    title: associative ? 'a-BLAST · 결합해 체류 신호를 가리기' : 'd-BLAST · 해리되어 체류 신호 떼기',
    description: '빛에 반응하는 소포체 체류 스위치와 그 뒤에 이어지는 분비 경로를 따라갑니다.',
    height: 254,
    frames: [
      ['암조건', associative ? '화물 쪽 RXR에 체류·회수 장치인 COPI가 접근할 수 있습니다. 화물은 소포체에 머뭅니다.' : 'Zdk1–RXR이 화물 쪽 LOV2에 붙어 있습니다. COPI가 이 체류 신호를 인식합니다.'],
      ['빛 켜기', associative ? '빛을 받은 sLID가 화물 쪽 SspB에 결합합니다. 이 복합체가 RXR 주변 공간을 차지해 COPI의 접근을 제한합니다.' : 'LOV2의 Jα 나선이 풀리며 Zdk1–RXR이 떨어집니다. 체류 신호는 화물과 분리됩니다.'],
      ['ER에서 골지체로', '체류 신호가 더 이상 화물을 붙잡지 못하면 운반 소낭을 따라 골지체 쪽으로 이동합니다.'],
      ['세포 밖으로 분비', '골지체에서 화물은 분비 경로를 따라 처리된 뒤 세포 밖으로 나옵니다. 앞 단계에서 빛이 바꾼 것은 소포체 체류 상태입니다.'],
    ],
    art,
  };
}

const scenes = { 'light-pair': lightPair, tango, wnt, 'blast-a': blast('a'), 'blast-d': blast('d') };

export function renderMotion(id) {
  const { title, description, height, frames, art } = scenes[id];
  return `<div class="motion" id="motion-${id}" data-motion="${id}" data-step="0">
          <h4>${title}</h4>
          <p class="diagram-caption">${description}</p>
          <div class="motion-stage">
            <svg class="motion-scene" viewBox="0 0 520 ${height}" aria-hidden="true">${art.join('')}</svg>
          </div>
          <div class="motion-controls" hidden>
            <button type="button" data-action="play">재생</button>
            <button type="button" data-action="prev">이전</button>
            <button type="button" data-action="next">다음 단계</button>
            <button type="button" data-action="reset">처음으로</button>
          </div>
          <div class="motion-timeline" aria-label="단계 선택" role="group" hidden>
            ${frames.map(([name], index) => `<button type="button" data-frame="${index}" aria-pressed="false">${name}</button>`).join('')}
          </div>
          <ol class="motion-frames" aria-live="polite">${frames.map(([name, explanation]) => `<li><strong>${name}</strong><span>${explanation}</span></li>`).join('')}</ol>
        </div>`;
}
