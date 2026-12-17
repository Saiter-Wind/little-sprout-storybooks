/**
 * 小芽兒有聲故事書 — 水彩手繪童趣互動 SVG 插畫引擎
 * 融合：水彩暈染質感 (Watercolor)、溫暖繪筆筆觸 (Brush/Crayon)、寫實繪本細節與童趣角色
 * 支援 20 種 hero、16 種 scene、25 種 prop、6 種 mood
 */
(function (global) {
  'use strict';

  var INK = '#6B5A4D';
  var INK_SOFT = '#8A796B';

  /**
   * 25 種經典繪本流派定義（全數採用低飽和柔和護眼色系）
   */
  var ART_STYLES = [
    { id: 'classic-british-wc', name: '經典英倫淡彩', paperTint: '#FAF5E8', frameType: 'oval-vintage', filterId: 'wc-brush', accent: '#B99E82', strokeStyle: 'double' },
    { id: 'torn-paper-collage', name: '手撕色紙拼貼', paperTint: '#F8F2E4', frameType: 'torn-collage', filterId: 'paper-shadow', accent: '#D49B82', strokeStyle: 'solid' },
    { id: 'crayon-impasto', name: '童趣蠟筆厚塗', paperTint: '#FBF4E6', frameType: 'crayon-frame', filterId: 'crayon-grain', accent: '#D9A76C', strokeStyle: 'sketch' },
    { id: 'oil-pastel-soft', name: '柔和粉蠟筆', paperTint: '#F7F0EA', frameType: 'chalk-soft', filterId: 'chalk-dust', accent: '#C99FA8', strokeStyle: 'dashed' },
    { id: 'colored-pencil', name: '色鉛筆素描', paperTint: '#FAF7F0', frameType: 'pencil-sketch', filterId: 'crayon-grain', accent: '#99AE96', strokeStyle: 'sketch' },
    { id: 'matte-gouache', name: '霧面水粉插畫', paperTint: '#F4EFE6', frameType: 'gouache-mat', filterId: 'wc-brush', accent: '#8EA8B8', strokeStyle: 'thick' },
    { id: 'wool-felt-craft', name: '羊毛氈手作風', paperTint: '#F6EFE7', frameType: 'felt-stitch', filterId: 'felt-soft', accent: '#C88F83', strokeStyle: 'dashed' },
    { id: 'nordic-minimal', name: '北歐極簡線條', paperTint: '#F7F8F6', frameType: 'minimal-clean', filterId: 'none', accent: '#8A9DA6', strokeStyle: 'solid' },
    { id: 'fountain-pen-wash', name: '鋼筆淡彩留白', paperTint: '#FCFBF7', frameType: 'pen-margin', filterId: 'ink-bleed', accent: '#8B8278', strokeStyle: 'double' },
    { id: 'golden-forest', name: '黃金森林繪本', paperTint: '#F7F1DF', frameType: 'botanical-border', filterId: 'wc-brush', accent: '#C6A667', strokeStyle: 'solid' },
    { id: 'paper-cut-3d', name: '立體紙雕層次', paperTint: '#F5F2EC', frameType: 'paper-cut', filterId: 'paper-shadow', accent: '#A3B8A2', strokeStyle: 'solid' },
    { id: 'bedside-lamp', name: '晚安暖燈繪本', paperTint: '#F5EBD9', frameType: 'lamp-glow', filterId: 'wc-wash', accent: '#D8B878', strokeStyle: 'dotted' },
    { id: 'watercolor-dots', name: '圓點彩繪童書', paperTint: '#FAF6EE', frameType: 'dot-play', filterId: 'wc-brush', accent: '#D6A096', strokeStyle: 'dotted' },
    { id: 'warm-woodblock', name: '溫潤木刻版畫', paperTint: '#F4EDE0', frameType: 'woodblock', filterId: 'wood-grain', accent: '#9E7F65', strokeStyle: 'thick' },
    { id: 'washi-ink-wash', name: '和紙淡彩水墨', paperTint: '#F7F4EC', frameType: 'washi-ink', filterId: 'ink-bleed', accent: '#8FA39A', strokeStyle: 'double' },
    { id: 'nature-field-notes', name: '自然觀察手札', paperTint: '#F6F3E7', frameType: 'field-notes', filterId: 'crayon-grain', accent: '#8EA885', strokeStyle: 'double' },
    { id: 'fabric-patchwork', name: '拼布縫線繪本', paperTint: '#F8F0E8', frameType: 'patchwork', filterId: 'felt-soft', accent: '#C99D7A', strokeStyle: 'dashed' },
    { id: 'vintage-storybook', name: '復古金邊童話', paperTint: '#F6EFE0', frameType: 'vintage-arch', filterId: 'wc-brush', accent: '#BFA373', strokeStyle: 'double' },
    { id: 'soft-chalkboard', name: '粉彩柔霧童趣', paperTint: '#F2F0EC', frameType: 'chalk-soft', filterId: 'chalk-dust', accent: '#9EB0B8', strokeStyle: 'dashed' },
    { id: 'botanical-press', name: '壓花植物圖鑑', paperTint: '#F5F4EB', frameType: 'botanical-border', filterId: 'paper-shadow', accent: '#96AD8E', strokeStyle: 'solid' },
    { id: 'japanese-ehon', name: '日系溫柔繪本', paperTint: '#FAF6F0', frameType: 'washi-ink', filterId: 'wc-brush', accent: '#CFA39B', strokeStyle: 'solid' },
    { id: 'french-album', name: '法式優雅畫冊', paperTint: '#F9F5F0', frameType: 'oval-vintage', filterId: 'none', accent: '#A59AB0', strokeStyle: 'double' },
    { id: 'scandi-folk', name: '北歐民藝印花', paperTint: '#F4F2EA', frameType: 'folk-corner', filterId: 'wood-grain', accent: '#B88E7B', strokeStyle: 'dotted' },
    { id: 'dreamy-wash', name: '夢幻水彩暈染', paperTint: '#F5F3F8', frameType: 'watercolor-wash', filterId: 'wc-wash', accent: '#B5A6C4', strokeStyle: 'solid' },
    { id: 'collage-stamp', name: '印章版畫拼貼', paperTint: '#F8F3E8', frameType: 'stamp-edge', filterId: 'paper-shadow', accent: '#C29B78', strokeStyle: 'dashed' }
  ];

  /**
   * 依書號取得對應的繪本流派物件（1~25 循環）
   */
  function getArtStyle(bookNumber) {
    var n = Number(bookNumber) || 1;
    var idx = (((Math.floor(n) - 1) % 25) + 25) % 25;
    return ART_STYLES[idx];
  }

  /**
   * 水彩紙張紋理、手繪筆觸濾鏡與共用漸層定義
   */
  function buildDefs(idPrefix) {
    return (
      '<defs>' +
      // 柔和手繪水彩筆觸濾鏡（輕微不規則邊緣，效能佳且視覺溫潤）
      '<filter id="' + idPrefix + '-wc-brush" x="-8%" y="-8%" width="116%" height="116%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" result="noise" />' +
      '  <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />' +
      '</filter>' +
      // 柔和水彩暈染光暈
      '<filter id="' + idPrefix + '-wc-wash" x="-15%" y="-15%" width="130%" height="130%">' +
      '  <feGaussianBlur stdDeviation="6" />' +
      '</filter>' +
      // 蠟筆與色鉛筆手繪顆粒濾鏡
      '<filter id="' + idPrefix + '-crayon-grain" x="-6%" y="-6%" width="112%" height="112%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="3" result="cNoise" />' +
      '  <feDisplacementMap in="SourceGraphic" in2="cNoise" scale="3.4" xChannelSelector="R" yChannelSelector="G" />' +
      '</filter>' +
      // 拼貼與紙雕柔和立體投影
      '<filter id="' + idPrefix + '-paper-shadow" x="-10%" y="-10%" width="120%" height="120%">' +
      '  <feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-color="#7A6B5C" flood-opacity="0.22" />' +
      '</filter>' +
      // 羊毛氈與拼布柔軟絨毛感
      '<filter id="' + idPrefix + '-felt-soft" x="-8%" y="-8%" width="116%" height="116%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="2" result="fNoise" />' +
      '  <feDisplacementMap in="SourceGraphic" in2="fNoise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />' +
      '</filter>' +
      // 木刻版畫溫潤粗紋
      '<filter id="' + idPrefix + '-wood-grain" x="-6%" y="-6%" width="112%" height="112%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.04 0.14" numOctaves="2" result="wNoise" />' +
      '  <feDisplacementMap in="SourceGraphic" in2="wNoise" scale="2.0" xChannelSelector="R" yChannelSelector="G" />' +
      '</filter>' +
      // 粉蠟筆柔霧質感
      '<filter id="' + idPrefix + '-chalk-dust" x="-8%" y="-8%" width="116%" height="116%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" result="chNoise" />' +
      '  <feDisplacementMap in="SourceGraphic" in2="chNoise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />' +
      '</filter>' +
      // 鋼筆與和紙淡墨滲色
      '<filter id="' + idPrefix + '-ink-bleed" x="-6%" y="-6%" width="112%" height="112%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" result="iNoise" />' +
      '  <feDisplacementMap in="SourceGraphic" in2="iNoise" scale="1.5" xChannelSelector="R" yChannelSelector="G" />' +
      '</filter>' +
      // 溫暖水彩紙張微顆粒
      '<filter id="' + idPrefix + '-paper-grain" x="0%" y="0%" width="100%" height="100%">' +
      '  <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="grain" />' +
      '  <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.035 0" />' +
      '</filter>' +
      // 晚安暖燈柔光暈漸層
      '<radialGradient id="' + idPrefix + '-lamp-vignette" cx="50%" cy="42%" r="62%">' +
      '  <stop offset="0%" stop-color="#FFF5D9" stop-opacity="0.28" />' +
      '  <stop offset="65%" stop-color="#F2D9A8" stop-opacity="0.08" />' +
      '  <stop offset="100%" stop-color="#B89B72" stop-opacity="0.26" />' +
      '</radialGradient>' +
      // 柔和陽光光暈漸層
      '<radialGradient id="' + idPrefix + '-sun-glow" cx="50%" cy="50%" r="50%">' +
      '  <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.95" />' +
      '  <stop offset="55%" stop-color="#F7DFA4" stop-opacity="0.45" />' +
      '  <stop offset="100%" stop-color="#F7DFA4" stop-opacity="0" />' +
      '</radialGradient>' +
      // 蠟筆腮紅漸層
      '<radialGradient id="' + idPrefix + '-blush" cx="50%" cy="50%" r="50%">' +
      '  <stop offset="0%" stop-color="#E8A598" stop-opacity="0.65" />' +
      '  <stop offset="100%" stop-color="#E8A598" stop-opacity="0" />' +
      '</radialGradient>' +
      // 地面水彩陰影
      '<radialGradient id="' + idPrefix + '-ground-shadow" cx="50%" cy="50%" r="50%">' +
      '  <stop offset="0%" stop-color="#8B7B6B" stop-opacity="0.22" />' +
      '  <stop offset="100%" stop-color="#8B7B6B" stop-opacity="0" />' +
      '</radialGradient>' +
      '</defs>'
    );
  }

  /**
   * 繪製 16 種寫實童趣水彩場景背景（支援自訂 bg 底色融入）
   */
  function renderSceneBackground(scene, idPrefix, customBg) {
    var skyTop = '#E8F1F5';
    var skyBot = '#FAF6EE';
    var groundColor = '#DCE7D5';
    var groundAccent = '#C8D9BE';
    var extra = '';

    switch (scene) {
      case 'morning':
        skyTop = '#F7E9D7';
        skyBot = '#FDF7EC';
        groundColor = '#DCE6D2';
        groundAccent = '#C8D8BC';
        extra =
          '<circle cx="670" cy="95" r="88" fill="url(#' + idPrefix + '-sun-glow)" />' +
          '<circle cx="670" cy="95" r="38" fill="#F4D799" stroke="' + INK_SOFT + '" stroke-width="2" filter="url(#' + idPrefix + '-wc-brush)" />' +
          '<g class="svg-cloud-slow" opacity="0.88">' +
          '  <ellipse cx="170" cy="95" rx="54" ry="24" fill="#FFFDF8" />' +
          '  <ellipse cx="205" cy="84" rx="38" ry="22" fill="#FFFDF8" />' +
          '  <ellipse cx="145" cy="90" rx="30" ry="18" fill="#FFFDF8" />' +
          '</g>';
        break;

      case 'bathroom':
        skyTop = '#E6F0F2';
        skyBot = '#F5F9FA';
        groundColor = '#DCE6E8';
        groundAccent = '#C8D8DC';
        extra =
          '<g opacity="0.35" stroke="#B6CDD3" stroke-width="1.5">' +
          '  <line x1="0" y1="90" x2="800" y2="90" /><line x1="0" y1="180" x2="800" y2="180" />' +
          '  <line x1="160" y1="0" x2="160" y2="300" /><line x1="320" y1="0" x2="320" y2="300" />' +
          '  <line x1="480" y1="0" x2="480" y2="300" /><line x1="640" y1="0" x2="640" y2="300" />' +
          '</g>' +
          '<circle cx="150" cy="110" r="22" fill="#FFFFFF" fill-opacity="0.55" stroke="#B9D2D9" stroke-width="2" />' +
          '<circle cx="190" cy="75" r="13" fill="#FFFFFF" fill-opacity="0.6" stroke="#B9D2D9" stroke-width="1.5" />' +
          '<circle cx="650" cy="120" r="26" fill="#FFFFFF" fill-opacity="0.55" stroke="#B9D2D9" stroke-width="2" />';
        break;

      case 'bedroom':
        skyTop = '#EFE8F3';
        skyBot = '#FAF4EE';
        groundColor = '#E7D8C9';
        groundAccent = '#D9C5B2';
        extra =
          // 溫馨窗戶與木紋框
          '<rect x="550" y="54" width="140" height="130" rx="16" fill="#D9E2EC" stroke="#B0947A" stroke-width="5" />' +
          '<line x1="620" y1="54" x2="620" y2="184" stroke="#B0947A" stroke-width="4" />' +
          '<line x1="550" y1="119" x2="690" y2="119" stroke="#B0947A" stroke-width="4" />' +
          '<circle cx="655" cy="88" r="14" fill="#F5DF9D" />' +
          // 柔和掛旗
          '<path d="M80 42 Q260 95 450 42" fill="none" stroke="' + INK_SOFT + '" stroke-width="2" stroke-dasharray="5 5" />';
        break;

      case 'kitchen':
        skyTop = '#F8EFE2';
        skyBot = '#FCF8F0';
        groundColor = '#E5D3BE';
        groundAccent = '#D6BFAA';
        extra =
          // 木質層架與餐具剪影
          '<rect x="90" y="110" width="210" height="14" rx="6" fill="#C9AD90" stroke="' + INK_SOFT + '" stroke-width="2" />' +
          '<rect x="125" y="76" width="32" height="34" rx="8" fill="#E8C6B0" stroke="' + INK_SOFT + '" stroke-width="2" />' +
          '<rect x="180" y="84" width="44" height="26" rx="10" fill="#CBDAC6" stroke="' + INK_SOFT + '" stroke-width="2" />' +
          // 地板溫潤木紋線
          '<path d="M40 365 Q400 358 760 366" stroke="#C5AE96" stroke-width="2" fill="none" opacity="0.55" />' +
          '<path d="M20 405 Q400 398 780 408" stroke="#C5AE96" stroke-width="2" fill="none" opacity="0.55" />';
        break;

      case 'park':
        skyTop = '#DFECEF';
        skyBot = '#F7F5EA';
        groundColor = '#D5E3C8';
        groundAccent = '#BFD3AF';
        extra =
          '<g class="svg-cloud-slow"><ellipse cx="200" cy="85" rx="58" ry="24" fill="#FFFDF8" opacity="0.9" /><ellipse cx="235" cy="76" rx="34" ry="20" fill="#FFFDF8" opacity="0.9" /></g>' +
          // 柔和遠樹與葉脈
          '<rect x="115" y="210" width="24" height="105" rx="8" fill="#B69980" stroke="' + INK_SOFT + '" stroke-width="2" />' +
          '<circle cx="127" cy="182" r="56" fill="#B9CFAF" filter="url(#' + idPrefix + '-wc-brush)" />' +
          '<circle cx="98" cy="196" r="34" fill="#C8DBBF" opacity="0.85" />' +
          '<rect x="650" y="220" width="22" height="95" rx="8" fill="#B69980" stroke="' + INK_SOFT + '" stroke-width="2" />' +
          '<circle cx="661" cy="192" r="48" fill="#C3D7B8" filter="url(#' + idPrefix + '-wc-brush)" />';
        break;

      case 'forest':
        skyTop = '#DCE8DF';
        skyBot = '#F3F4E9';
        groundColor = '#C9DABF';
        groundAccent = '#B5CAA9';
        extra =
          // 多層次水彩森林樹幹與樹冠
          '<rect x="92" y="160" width="26" height="165" rx="10" fill="#A98D74" />' +
          '<circle cx="105" cy="135" r="68" fill="#A7C2A0" opacity="0.85" filter="url(#' + idPrefix + '-wc-brush)" />' +
          '<rect x="662" y="150" width="28" height="175" rx="10" fill="#A98D74" />' +
          '<circle cx="676" cy="128" r="72" fill="#B2C9A8" opacity="0.88" filter="url(#' + idPrefix + '-wc-brush)" />' +
          // 葉脈與陽光灑落
          '<circle cx="400" cy="80" r="120" fill="url(#' + idPrefix + '-sun-glow)" opacity="0.7" />';
        break;

      case 'garden':
        skyTop = '#E9F1EC';
        skyBot = '#FAF6EB';
        groundColor = '#D6E4C9';
        groundAccent = '#C3D7B2';
        extra =
          // 寫實感小花與葉脈
          '<g stroke="' + INK_SOFT + '" stroke-width="1.8">' +
          '  <path d="M130 330 Q126 285 134 255" fill="none" stroke="#8AA882" stroke-width="3" />' +
          '  <circle cx="134" cy="248" r="14" fill="#EBB8B0" /><circle cx="134" cy="248" r="5" fill="#F2D88F" />' +
          '  <path d="M665 335 Q672 292 664 264" fill="none" stroke="#8AA882" stroke-width="3" />' +
          '  <circle cx="664" cy="256" r="14" fill="#DFC3E0" /><circle cx="664" cy="256" r="5" fill="#F2D88F" />' +
          '</g>';
        break;

      case 'rainy':
        skyTop = '#CFDCE4';
        skyBot = '#E8EEF2';
        groundColor = '#C7D6D8';
        groundAccent = '#B4C6CA';
        extra =
          '<g class="svg-cloud-slow" opacity="0.9">' +
          '  <ellipse cx="220" cy="88" rx="68" ry="28" fill="#DFE7EC" />' +
          '  <ellipse cx="580" cy="96" rx="74" ry="30" fill="#DFE7EC" />' +
          '</g>' +
          // 柔和細雨線條與水窪反光
          '<g stroke="#9BB4C2" stroke-width="2.2" stroke-linecap="round" opacity="0.7">' +
          '  <line x1="180" y1="135" x2="170" y2="165" /><line x1="250" y1="145" x2="240" y2="175" />' +
          '  <line x1="540" y1="140" x2="530" y2="170" /><line x1="620" y1="150" x2="610" y2="180" />' +
          '</g>' +
          '<ellipse cx="210" cy="378" rx="62" ry="14" fill="#B9D0DA" opacity="0.65" />' +
          '<ellipse cx="595" cy="384" rx="54" ry="12" fill="#B9D0DA" opacity="0.65" />';
        break;

      case 'beach':
        skyTop = '#DCEBF2';
        skyBot = '#F7F3E7';
        groundColor = '#EFE0C2';
        groundAccent = '#E2CEAA';
        extra =
          // 柔和海浪與水波反光
          '<rect x="0" y="245" width="800" height="75" fill="#BFD9E2" />' +
          '<path d="M0 285 Q100 272 200 285 T400 285 T600 285 T800 285" fill="none" stroke="#FFFDF8" stroke-width="4" opacity="0.75" />' +
          '<path d="M60 304 Q160 296 260 304 T460 304 T660 304" fill="none" stroke="#FFFDF8" stroke-width="2.5" opacity="0.6" />' +
          '<circle cx="670" cy="86" r="36" fill="#F4D799" />';
        break;

      case 'sky':
        skyTop = '#D7E7F2';
        skyBot = '#F2F6F9';
        groundColor = '#EAF1F6';
        groundAccent = '#DCE7F0';
        extra =
          '<g class="svg-cloud-slow">' +
          '  <ellipse cx="160" cy="120" rx="65" ry="26" fill="#FFFDF8" opacity="0.92" />' +
          '  <ellipse cx="620" cy="140" rx="72" ry="28" fill="#FFFDF8" opacity="0.9" />' +
          '  <ellipse cx="420" cy="82" rx="52" ry="22" fill="#FFFDF8" opacity="0.85" />' +
          '</g>';
        break;

      case 'night':
        skyTop = '#526078';
        skyBot = '#7988A0';
        groundColor = '#667486';
        groundAccent = '#586678';
        extra =
          // 柔和彎月與微光星星（不刺眼）
          '<circle cx="650" cy="96" r="36" fill="#F3E2AE" />' +
          '<circle cx="666" cy="86" r="32" fill="#5A6981" />' +
          '<circle cx="160" cy="82" r="4" fill="#F7EBC4" opacity="0.85" />' +
          '<circle cx="240" cy="120" r="3" fill="#F7EBC4" opacity="0.75" />' +
          '<circle cx="480" cy="72" r="4" fill="#F7EBC4" opacity="0.85" />' +
          '<circle cx="540" cy="135" r="3" fill="#F7EBC4" opacity="0.7" />';
        break;

      case 'road':
        skyTop = '#E1ECF2';
        skyBot = '#F8F5EC';
        groundColor = '#D5E1CA';
        groundAccent = '#B8B4AE';
        extra =
          '<rect x="0" y="318" width="800" height="92" fill="#C9C5BE" />' +
          '<line x1="30" y1="364" x2="770" y2="364" stroke="#FAF6EE" stroke-width="6" stroke-dasharray="36 28" stroke-linecap="round" />';
        break;

      case 'station':
        skyTop = '#E5EEF2';
        skyBot = '#F9F5EB';
        groundColor = '#DED6C8';
        groundAccent = '#CBC0AF';
        extra =
          '<path d="M60 140 L400 72 L740 140 Z" fill="#D9B7A2" opacity="0.75" stroke="' + INK_SOFT + '" stroke-width="2" />' +
          '<rect x="100" y="140" width="18" height="175" fill="#C5B09B" />' +
          '<rect x="682" y="140" width="18" height="175" fill="#C5B09B" />' +
          '<rect x="0" y="360" width="800" height="10" fill="#A69C91" />' +
          '<rect x="0" y="382" width="800" height="10" fill="#A69C91" />';
        break;

      case 'pond':
        skyTop = '#E0ECE9';
        skyBot = '#F6F6EC';
        groundColor = '#CFE0C5';
        groundAccent = '#BFD3B5';
        extra =
          '<ellipse cx="400" cy="368" rx="285" ry="58" fill="#BBD5DD" filter="url(#' + idPrefix + '-wc-brush)" />' +
          '<ellipse cx="220" cy="366" rx="34" ry="12" fill="#9DBB95" stroke="' + INK_SOFT + '" stroke-width="1.5" />' +
          '<ellipse cx="590" cy="374" rx="38" ry="13" fill="#9DBB95" stroke="' + INK_SOFT + '" stroke-width="1.5" />' +
          '<path d="M310 385 Q400 377 490 385" fill="none" stroke="#FFFDF8" stroke-width="2.5" opacity="0.65" />';
        break;

      case 'playroom':
        skyTop = '#F7EFE4';
        skyBot = '#FCF9F2';
        groundColor = '#EADBC8';
        groundAccent = '#DEC9B0';
        extra =
          // 柔和地墊與彩旗
          '<ellipse cx="400" cy="375" rx="250" ry="44" fill="#E3D4C0" stroke="#D1BFA6" stroke-width="3" />' +
          '<polygon points="120,40 160,40 140,76" fill="#E7C2B0" />' +
          '<polygon points="180,40 220,40 200,76" fill="#C9DBC6" />' +
          '<polygon points="240,40 280,40 260,76" fill="#CBDCE7" />';
        break;

      case 'meadow':
      default:
        skyTop = '#E2EEF2';
        skyBot = '#FAF7EE';
        groundColor = '#D7E5C9';
        groundAccent = '#C3D7B3';
        extra =
          '<g class="svg-cloud-slow" opacity="0.9">' +
          '  <ellipse cx="185" cy="92" rx="56" ry="22" fill="#FFFDF8" />' +
          '  <ellipse cx="620" cy="102" rx="64" ry="24" fill="#FFFDF8" />' +
          '</g>' +
          '<path d="M0 320 Q200 285 420 315 T800 305 L800 450 L0 450 Z" fill="#CBE0BC" opacity="0.7" />';
        break;
    }

    var customBgLayer = '';
    if (customBg && typeof customBg === 'string') {
      customBgLayer =
        '<defs>' +
        '  <linearGradient id="' + idPrefix + '-custom-bg" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '    <stop offset="0%" stop-color="' + customBg + '" stop-opacity="0.46" />' +
        '    <stop offset="65%" stop-color="' + customBg + '" stop-opacity="0.22" />' +
        '    <stop offset="100%" stop-color="' + skyBot + '" stop-opacity="0.08" />' +
        '  </linearGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="800" height="450" fill="url(#' + idPrefix + '-custom-bg)" />' +
        '<circle cx="400" cy="180" r="220" fill="' + customBg + '" opacity="0.18" filter="url(#' + idPrefix + '-wc-wash)" />';
    }

    return (
      '<rect x="0" y="0" width="800" height="450" fill="' + skyBot + '" />' +
      '<rect x="0" y="0" width="800" height="310" fill="' + skyTop + '" opacity="0.72" />' +
      customBgLayer +
      // 水彩柔和暈染雲團
      '<circle cx="140" cy="140" r="120" fill="' + skyBot + '" opacity="0.45" filter="url(#' + idPrefix + '-wc-wash)" />' +
      '<circle cx="670" cy="160" r="130" fill="' + skyBot + '" opacity="0.4" filter="url(#' + idPrefix + '-wc-wash)" />' +
      // 柔和丘陵地面
      '<path d="M0 312 Q240 292 460 312 T800 308 L800 450 L0 450 Z" fill="' + groundColor + '" filter="url(#' + idPrefix + '-wc-brush)" />' +
      '<path d="M0 355 Q300 340 560 358 T800 350 L800 450 L0 450 Z" fill="' + groundAccent + '" opacity="0.48" />' +
      extra
    );
  }

  /**
   * 依據 mood 與 faceStyle 繪製 5 種截然不同的繪本五官風格
   * faceStyle: 'sparkle' | 'cat' | 'puppy' | 'wise' | 'cozy'（預設 'cozy'，相容舊呼叫）
   */
  function renderFace(mood, cx, cy, idPrefix, faceStyle) {
    var style = faceStyle || 'cozy';
    var eyes = '';
    var mouth = '';
    var blush = '';
    var extra = '';

    // 1. 腮紅風格
    if (style === 'cat') {
      blush =
        '<ellipse cx="' + (cx - 32) + '" cy="' + (cy + 11) + '" rx="13" ry="5" fill="url(#' + idPrefix + '-blush)" />' +
        '<ellipse cx="' + (cx + 32) + '" cy="' + (cy + 11) + '" rx="13" ry="5" fill="url(#' + idPrefix + '-blush)" />';
    } else if (style === 'sparkle') {
      blush =
        '<ellipse cx="' + (cx - 30) + '" cy="' + (cy + 11) + '" rx="13" ry="8.5" fill="url(#' + idPrefix + '-blush)" />' +
        '<ellipse cx="' + (cx + 30) + '" cy="' + (cy + 11) + '" rx="13" ry="8.5" fill="url(#' + idPrefix + '-blush)" />';
    } else if (style === 'wise') {
      blush =
        '<ellipse cx="' + (cx - 31) + '" cy="' + (cy + 12) + '" rx="10" ry="6.5" fill="url(#' + idPrefix + '-blush)" opacity="0.85" />' +
        '<ellipse cx="' + (cx + 31) + '" cy="' + (cy + 12) + '" rx="10" ry="6.5" fill="url(#' + idPrefix + '-blush)" opacity="0.85" />';
    } else {
      blush =
        '<ellipse cx="' + (cx - 30) + '" cy="' + (cy + 10) + '" rx="12" ry="8" fill="url(#' + idPrefix + '-blush)" />' +
        '<ellipse cx="' + (cx + 30) + '" cy="' + (cy + 10) + '" rx="12" ry="8" fill="url(#' + idPrefix + '-blush)" />';
    }

    // 2. 眼睛風格（依 mood 與 faceStyle）
    if (mood === 'sleepy') {
      eyes =
        '<path d="M' + (cx - 26) + ' ' + cy + ' Q' + (cx - 18) + ' ' + (cy + 7) + ' ' + (cx - 10) + ' ' + cy + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" />' +
        '<path d="M' + (cx + 10) + ' ' + cy + ' Q' + (cx + 18) + ' ' + (cy + 7) + ' ' + (cx + 26) + ' ' + cy + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" />';
    } else if (mood === 'proud') {
      eyes =
        '<path d="M' + (cx - 25) + ' ' + (cy + 2) + ' Q' + (cx - 18) + ' ' + (cy - 7) + ' ' + (cx - 11) + ' ' + (cy + 2) + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" />' +
        '<path d="M' + (cx + 11) + ' ' + (cy + 2) + ' Q' + (cx + 18) + ' ' + (cy - 7) + ' ' + (cx + 25) + ' ' + (cy + 2) + '" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" />';
    } else {
      var rBase = mood === 'surprised' ? 7.2 : (mood === 'curious' ? 6.2 : 6.0);
      if (style === 'sparkle') {
        var rs = rBase + 1.4;
        eyes =
          '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="' + rs + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx - 15.6) + '" cy="' + (cy - 2.4) + '" r="2.7" fill="#FFFDF8" />' +
          '<circle cx="' + (cx - 20.4) + '" cy="' + (cy + 2.4) + '" r="1.3" fill="#FFFDF8" />' +
          '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="' + rs + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx + 20.4) + '" cy="' + (cy - 2.4) + '" r="2.7" fill="#FFFDF8" />' +
          '<circle cx="' + (cx + 15.6) + '" cy="' + (cy + 2.4) + '" r="1.3" fill="#FFFDF8" />';
      } else if (style === 'cat') {
        var rc = rBase + 0.8;
        eyes =
          '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="' + rc + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx - 15.8) + '" cy="' + (cy - 2.2) + '" r="2.4" fill="#FFFDF8" />' +
          '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="' + rc + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx + 20.2) + '" cy="' + (cy - 2.2) + '" r="2.4" fill="#FFFDF8" />';
      } else if (style === 'puppy') {
        var rp = rBase + 0.6;
        eyes =
          '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="' + rp + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx - 15.8) + '" cy="' + (cy - 2.2) + '" r="2.4" fill="#FFFDF8" />' +
          '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="' + rp + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx + 20.2) + '" cy="' + (cy - 2.2) + '" r="2.4" fill="#FFFDF8" />';
      } else if (style === 'wise') {
        var rw = rBase;
        eyes =
          '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="' + rw + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx - 16) + '" cy="' + (cy - 2) + '" r="2.1" fill="#FFFDF8" />' +
          '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="' + rw + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx + 20) + '" cy="' + (cy - 2) + '" r="2.1" fill="#FFFDF8" />' +
          // 細緻圓框眼鏡感＋優雅微彎長睫毛
          '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="11.5" fill="none" stroke="' + INK_SOFT + '" stroke-width="1.8" opacity="0.85" />' +
          '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="11.5" fill="none" stroke="' + INK_SOFT + '" stroke-width="1.8" opacity="0.85" />' +
          '<line x1="' + (cx - 6.5) + '" y1="' + cy + '" x2="' + (cx + 6.5) + '" y2="' + cy + '" stroke="' + INK_SOFT + '" stroke-width="1.8" opacity="0.85" />';
      } else {
        // cozy：溫潤小豆眼
        var rCozy = mood === 'surprised' ? 6.0 : (mood === 'calm' ? 4.6 : 5.0);
        eyes =
          '<circle cx="' + (cx - 18) + '" cy="' + cy + '" r="' + rCozy + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx - 16.5) + '" cy="' + (cy - 1.6) + '" r="1.7" fill="#FFFDF8" />' +
          '<circle cx="' + (cx + 18) + '" cy="' + cy + '" r="' + rCozy + '" fill="' + INK + '" />' +
          '<circle cx="' + (cx + 19.5) + '" cy="' + (cy - 1.6) + '" r="1.7" fill="#FFFDF8" />';
      }
    }

    // 3. 嘴型風格（surprised 小 O 嘴、happy 張口笑／特色笑嘴）
    if (mood === 'surprised') {
      mouth = '<ellipse cx="' + cx + '" cy="' + (cy + 18) + '" rx="6.5" ry="8.5" fill="#E39D91" stroke="' + INK + '" stroke-width="2.5" />';
    } else if (mood === 'sleepy') {
      mouth = '<path d="M' + (cx - 6) + ' ' + (cy + 16) + ' Q' + cx + ' ' + (cy + 20) + ' ' + (cx + 6) + ' ' + (cy + 16) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" />';
    } else if (mood === 'curious') {
      mouth = '<path d="M' + (cx - 7) + ' ' + (cy + 16) + ' Q' + cx + ' ' + (cy + 12) + ' ' + (cx + 7) + ' ' + (cy + 17) + '" fill="none" stroke="' + INK + '" stroke-width="2.7" stroke-linecap="round" />';
    } else if (mood === 'calm') {
      if (style === 'cat') {
        mouth =
          '<path d="M' + (cx - 10) + ' ' + (cy + 15) + ' Q' + (cx - 5) + ' ' + (cy + 21) + ' ' + cx + ' ' + (cy + 16) +
          ' Q' + (cx + 5) + ' ' + (cy + 21) + ' ' + (cx + 10) + ' ' + (cy + 15) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" />';
      } else {
        mouth = '<path d="M' + (cx - 8) + ' ' + (cy + 16) + ' Q' + cx + ' ' + (cy + 21) + ' ' + (cx + 8) + ' ' + (cy + 16) + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round" />';
      }
    } else {
      // happy / proud / default
      if (style === 'cat') {
        mouth =
          '<path d="M' + (cx - 11) + ' ' + (cy + 15) + ' Q' + (cx - 5.5) + ' ' + (cy + 23) + ' ' + cx + ' ' + (cy + 16) +
          ' Q' + (cx + 5.5) + ' ' + (cy + 23) + ' ' + (cx + 11) + ' ' + (cy + 15) + '" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round" />';
        if (mood === 'happy') {
          extra = '<path d="M' + (cx - 3.5) + ' ' + (cy + 19) + ' Q' + cx + ' ' + (cy + 25) + ' ' + (cx + 3.5) + ' ' + (cy + 19) + ' Z" fill="#E8A298" />';
        }
      } else if (style === 'puppy') {
        mouth =
          '<path d="M' + (cx - 11) + ' ' + (cy + 14) + ' Q' + cx + ' ' + (cy + 24) + ' ' + (cx + 11) + ' ' + (cy + 14) + '" fill="none" stroke="' + INK + '" stroke-width="2.9" stroke-linecap="round" />' +
          // 可愛微吐粉紅小舌頭
          '<path d="M' + (cx - 4.5) + ' ' + (cy + 19) + ' Q' + cx + ' ' + (cy + 29) + ' ' + (cx + 4.5) + ' ' + (cy + 19) + ' Z" fill="#ECA29B" stroke="' + INK + '" stroke-width="1.8" />';
      } else if (style === 'sparkle' && mood === 'happy') {
        // 開心張口笑
        mouth =
          '<path d="M' + (cx - 11) + ' ' + (cy + 14) + ' Q' + cx + ' ' + (cy + 28) + ' ' + (cx + 11) + ' ' + (cy + 14) + ' Z" fill="#E8A298" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round" />';
      } else if (style === 'wise') {
        mouth = '<path d="M' + (cx - 9) + ' ' + (cy + 15) + ' Q' + cx + ' ' + (cy + 22) + ' ' + (cx + 9) + ' ' + (cy + 15) + '" fill="none" stroke="' + INK + '" stroke-width="2.7" stroke-linecap="round" />';
      } else {
        // cozy 暖笑
        if (mood === 'happy') {
          mouth =
            '<path d="M' + (cx - 10) + ' ' + (cy + 15) + ' Q' + cx + ' ' + (cy + 26) + ' ' + (cx + 10) + ' ' + (cy + 15) + ' Z" fill="#E6A497" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" />';
        } else {
          mouth = '<path d="M' + (cx - 11) + ' ' + (cy + 14) + ' Q' + cx + ' ' + (cy + 25) + ' ' + (cx + 11) + ' ' + (cy + 14) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" />';
        }
      }
    }

    return blush + eyes + mouth + extra;
  }

  /**
   * 判斷是否為支援手繪四肢與服飾的直立動物主角
   */
  function isLimbAnimalHero(heroId) {
    return (
      heroId !== 'train' &&
      heroId !== 'bus' &&
      heroId !== 'car' &&
      heroId !== 'cloud' &&
      heroId !== 'star' &&
      heroId !== 'whale' &&
      heroId !== 'bee' &&
      heroId !== 'turtle'
    );
  }

  /**
   * 判斷是否為交通工具主角
   */
  function isVehicleHero(heroId) {
    return heroId === 'train' || heroId === 'bus' || heroId === 'car';
  }

  /**
   * 依書號取得主角毛色濾鏡與體型微變化（打破同一模子感）
   */
  function getHeroVariation(bookNumber) {
    var palettes = [
      { hue: 0, sat: 1.00, bri: 1.00, sx: 1.00, sy: 1.00 },
      { hue: 12, sat: 0.86, bri: 1.05, sx: 1.05, sy: 0.96 },
      { hue: -18, sat: 1.06, bri: 1.03, sx: 0.95, sy: 1.05 },
      { hue: 24, sat: 0.74, bri: 1.04, sx: 1.03, sy: 0.98 },
      { hue: -10, sat: 1.10, bri: 0.94, sx: 0.97, sy: 1.03 },
      { hue: 18, sat: 0.90, bri: 1.06, sx: 1.06, sy: 0.95 },
      { hue: -26, sat: 0.88, bri: 1.02, sx: 0.96, sy: 1.04 },
      { hue: 30, sat: 0.82, bri: 1.01, sx: 1.02, sy: 0.97 },
      { hue: -6, sat: 1.12, bri: 1.04, sx: 0.94, sy: 1.06 },
      { hue: 8, sat: 0.94, bri: 0.95, sx: 1.04, sy: 0.99 }
    ];
    var n = Math.abs(parseInt(bookNumber, 10) || 1);
    return palettes[(n - 1) % palettes.length];
  }

  /**
   * 依劇情文字、頁碼與情緒自動決定 6 種動態姿勢
   */
  function detectHeroPose(text, pageIndex, mood, bookNumber, isCover) {
    var poses = ['wave', 'jump_cheer', 'hug_prop', 'peek', 'walk', 'sleep_cozy'];
    var n = Math.abs(parseInt(bookNumber, 10) || 1);
    if (isCover) {
      var coverPoses = ['wave', 'jump_cheer', 'peek', 'hug_prop', 'walk'];
      return coverPoses[(n - 1) % coverPoses.length];
    }
    var t = String(text || '');
    if (mood === 'sleepy' || /晚安|睡|夢|棉被|枕頭|打哈欠|躺/.test(t)) return 'sleep_cozy';
    if (/刷牙|洗手|洗臉|吃|喝|抱|捧|拿|泡泡|飯|點心|杯|碗|書/.test(t)) {
      return Math.random() < 0.75 ? 'hug_prop' : 'wave';
    }
    if (/跳|飛|耶|開心|太棒|成功|歡呼|拍手|哈哈|笑|舞|慶祝/.test(t)) {
      return Math.random() < 0.78 ? 'jump_cheer' : 'wave';
    }
    if (/找|躲|看|好奇|猜|探|哪裡|發現|秘密|聽|聞/.test(t)) {
      return Math.random() < 0.75 ? 'peek' : 'walk';
    }
    if (/走|跑|散步|去|出發|冒險|爬|逛|公園|森林|路/.test(t)) {
      return Math.random() < 0.78 ? 'walk' : 'jump_cheer';
    }
    if (/早安|你好|嗨|再見|掰掰|打招呼|揮手|歡迎|謝謝/.test(t)) {
      return 'wave';
    }

    // 無特定關鍵字時，柔和亂數抽選活潑姿勢（排除睡覺）
    var activePoses = ['wave', 'jump_cheer', 'hug_prop', 'peek', 'walk'];
    return activePoses[Math.floor(Math.random() * activePoses.length)];
  }

  /**
   * 取得姿勢對應的身體微姿態 transform 與專屬柔和動作動畫 class
   */
  function getPoseTransform(pose) {
    switch (pose) {
      case 'wave':
        return { transform: 'rotate(-4 400 300)', cls: 'anim-wave-tilt' };
      case 'jump_cheer':
        return { transform: 'translate(0, -10)', cls: 'anim-bounce-joy' };
      case 'hug_prop':
        return { transform: 'translate(0, 2)', cls: 'anim-happy-wiggle' };
      case 'peek':
        return { transform: 'rotate(6 400 300)', cls: 'anim-peek-tilt' };
      case 'walk':
        return { transform: 'rotate(-2 400 300) translate(0, -2)', cls: 'anim-stroll-glide' };
      case 'sleep_cozy':
        return { transform: 'rotate(7 400 310) translate(0, 6)', cls: 'anim-rock-gentle' };
      default:
        return { transform: '', cls: 'anim-happy-wiggle' };
    }
  }

  /**
   * 取得各動物主角對應的四肢毛色
   */
  function getHeroLimbColor(heroId) {
    var map = {
      bunny: { main: '#F4EDE4', pad: '#EBC7C0' },
      duck: { main: '#F3DF99', pad: '#E5A572' },
      cat: { main: '#E6C5A8', pad: '#F3DFCE' },
      puppy: { main: '#DFC3A5', pad: '#B99679' },
      elephant: { main: '#C4D3DD', pad: '#E4ECF2' },
      frog: { main: '#B3CFA5', pad: '#E3EEDB' },
      owl: { main: '#C4AD98', pad: '#E0A96D' },
      panda: { main: '#68635E', pad: '#D8D2CA' },
      fox: { main: '#DC9B74', pad: '#FAF3E8' },
      squirrel: { main: '#C99A78', pad: '#EFE0D0' },
      chick: { main: '#F6E3A1', pad: '#E5A26C' },
      bear: { main: '#CFAF92', pad: '#EDE0D1' }
    };
    return map[heroId] || map.bear;
  }

  /**
   * 繪製 6 種動態肢體姿勢（可愛手繪小手臂與小腳丫；交通工具則加上車輪轉動與煙囪飄煙）
   */
  function renderHeroLimbs(heroId, pose, idPrefix) {
    var s = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var f = 'filter="url(#' + idPrefix + '-wc-brush)"';

    if (isVehicleHero(heroId)) {
      var wheelAngle = pose === 'walk' ? 25 : pose === 'jump_cheer' ? 45 : pose === 'wave' ? -20 : 12;
      var puffOpacity = pose === 'sleep_cozy' ? 0.35 : 0.78;
      var wheelLeftX = heroId === 'bus' ? 346 : 352;
      var wheelRightX = heroId === 'bus' ? 454 : 448;
      var wheelY = heroId === 'car' ? 332 : 336;
      return (
        '<g class="hero-vehicle-fx" ' + f + '>' +
        // 柔和飄煙小雲團
        '<g opacity="' + puffOpacity + '">' +
        '  <circle cx="332" cy="164" r="11" fill="#FFFDF8" stroke="' + INK_SOFT + '" stroke-width="1.8" />' +
        '  <circle cx="316" cy="146" r="15" fill="#FFFDF8" stroke="' + INK_SOFT + '" stroke-width="1.6" />' +
        (pose === 'jump_cheer' || pose === 'walk'
          ? '  <circle cx="295" cy="130" r="10" fill="#FFFDF8" stroke="' + INK_SOFT + '" stroke-width="1.4" />'
          : '') +
        '</g>' +
        // 車輪輻條轉動變化
        '<g stroke="#EFE8DC" stroke-width="2.6" stroke-linecap="round">' +
        '  <g transform="rotate(' + wheelAngle + ' ' + wheelLeftX + ' ' + wheelY + ')">' +
        '    <line x1="' + (wheelLeftX - 10) + '" y1="' + wheelY + '" x2="' + (wheelLeftX + 10) + '" y2="' + wheelY + '" />' +
        '    <line x1="' + wheelLeftX + '" y1="' + (wheelY - 10) + '" x2="' + wheelLeftX + '" y2="' + (wheelY + 10) + '" />' +
        '  </g>' +
        '  <g transform="rotate(' + (wheelAngle + 15) + ' ' + wheelRightX + ' ' + wheelY + ')">' +
        '    <line x1="' + (wheelRightX - 10) + '" y1="' + wheelY + '" x2="' + (wheelRightX + 10) + '" y2="' + wheelY + '" />' +
        '    <line x1="' + wheelRightX + '" y1="' + (wheelY - 10) + '" x2="' + wheelRightX + '" y2="' + (wheelY + 10) + '" />' +
        '  </g>' +
        '</g>' +
        '</g>'
      );
    }

    if (!isLimbAnimalHero(heroId)) {
      // 雲朵、星星、鯨魚、蜜蜂、烏龜加上柔和動態小點綴
      if (pose === 'jump_cheer' || pose === 'wave') {
        return (
          '<g opacity="0.72" stroke="#E5B97A" stroke-width="2.4" stroke-linecap="round">' +
          '  <line x1="316" y1="212" x2="306" y2="202" /><line x1="484" y1="212" x2="494" y2="202" />' +
          '</g>'
        );
      }
      return '';
    }

    var c = getHeroLimbColor(heroId);
    var arms = '';
    var feet = '';

    switch (pose) {
      case 'wave':
        // 右手高舉揮動、左手自然擺放
        arms =
          '<ellipse cx="342" cy="306" rx="14" ry="25" fill="' + c.main + '" ' + s + ' transform="rotate(20 342 306)" />' +
          '<ellipse cx="462" cy="248" rx="14" ry="27" fill="' + c.main + '" ' + s + ' transform="rotate(34 462 248)" />' +
          '<path d="M482 224 Q492 232 486 244" fill="none" stroke="' + INK_SOFT + '" stroke-width="2.2" stroke-linecap="round" opacity="0.7" />';
        feet =
          '<ellipse cx="372" cy="362" rx="18" ry="12" fill="' + c.main + '" ' + s + ' />' +
          '<ellipse cx="372" cy="363" rx="8" ry="5" fill="' + c.pad + '" />' +
          '<ellipse cx="428" cy="362" rx="18" ry="12" fill="' + c.main + '" ' + s + ' />' +
          '<ellipse cx="428" cy="363" rx="8" ry="5" fill="' + c.pad + '" />';
        break;

      case 'jump_cheer':
        // 雙手高舉張開、雙腳微抬
        arms =
          '<ellipse cx="338" cy="248" rx="14" ry="27" fill="' + c.main + '" ' + s + ' transform="rotate(-36 338 248)" />' +
          '<ellipse cx="462" cy="248" rx="14" ry="27" fill="' + c.main + '" ' + s + ' transform="rotate(36 462 248)" />';
        feet =
          '<ellipse cx="364" cy="356" rx="17" ry="11" fill="' + c.main + '" ' + s + ' transform="rotate(-18 364 356)" />' +
          '<ellipse cx="436" cy="356" rx="17" ry="11" fill="' + c.main + '" ' + s + ' transform="rotate(18 436 356)" />';
        break;

      case 'hug_prop':
        // 雙手舉到胸前微彎
        arms =
          '<ellipse cx="364" cy="304" rx="14" ry="24" fill="' + c.main + '" ' + s + ' transform="rotate(-34 364 304)" />' +
          '<ellipse cx="436" cy="304" rx="14" ry="24" fill="' + c.main + '" ' + s + ' transform="rotate(34 436 304)" />';
        feet =
          '<ellipse cx="374" cy="362" rx="18" ry="12" fill="' + c.main + '" ' + s + ' />' +
          '<ellipse cx="426" cy="362" rx="18" ry="12" fill="' + c.main + '" ' + s + ' />';
        break;

      case 'peek':
        // 一手舉在臉旁俏皮張望、一手叉腰
        arms =
          '<ellipse cx="344" cy="308" rx="14" ry="23" fill="' + c.main + '" ' + s + ' transform="rotate(28 344 308)" />' +
          '<ellipse cx="454" cy="244" rx="13" ry="24" fill="' + c.main + '" ' + s + ' transform="rotate(-18 454 244)" />';
        feet =
          '<ellipse cx="372" cy="362" rx="18" ry="12" fill="' + c.main + '" ' + s + ' transform="rotate(-6 372 362)" />' +
          '<ellipse cx="428" cy="360" rx="18" ry="12" fill="' + c.main + '" ' + s + ' transform="rotate(8 428 360)" />';
        break;

      case 'walk':
        // 一前一後擺手＋雙腳一高一低邁步
        arms =
          '<ellipse cx="342" cy="288" rx="14" ry="25" fill="' + c.main + '" ' + s + ' transform="rotate(36 342 288)" />' +
          '<ellipse cx="458" cy="316" rx="14" ry="25" fill="' + c.main + '" ' + s + ' transform="rotate(-28 458 316)" />';
        feet =
          '<ellipse cx="368" cy="352" rx="18" ry="12" fill="' + c.main + '" ' + s + ' transform="rotate(-16 368 352)" />' +
          '<ellipse cx="430" cy="365" rx="18" ry="12" fill="' + c.main + '" ' + s + ' transform="rotate(10 430 365)" />';
        break;

      case 'sleep_cozy':
        // 柔和下垂放鬆的小手臂與小腳丫（不畫外層被子避免與服飾層疊穿幫）
        arms =
          '<ellipse cx="348" cy="312" rx="13" ry="22" fill="' + c.main + '" ' + s + ' transform="rotate(14 348 312)" />' +
          '<ellipse cx="452" cy="312" rx="13" ry="22" fill="' + c.main + '" ' + s + ' transform="rotate(-14 452 312)" />';
        feet =
          '<ellipse cx="376" cy="360" rx="16" ry="11" fill="' + c.main + '" ' + s + ' transform="rotate(8 376 360)" />' +
          '<ellipse cx="424" cy="360" rx="16" ry="11" fill="' + c.main + '" ' + s + ' transform="rotate(-8 424 360)" />';
        break;

      default:
        break;
    }

    return '<g class="hero-limbs" ' + f + '>' + feet + arms + '</g>';
  }

  /**
   * 繪製 12 種手繪繪本穿搭與配件（頭飾 y≈172 + 身體服飾 y≈295–350）
   */
  function renderHeroOutfit(heroId, bookNumber, text, category, idPrefix) {
    var s = 'stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
    var f = 'filter="url(#' + idPrefix + '-wc-brush)"';
    var n = Math.abs(parseInt(bookNumber, 10) || 1);
    var t = String(text || '');
    var cat = String(category || '');

    // 決定頭飾 (0~11) 與身體服飾 (0~11)，劇情關鍵字優先，其餘依書號變化
    var hatIdx = (n - 1) % 12;
    var clothIdx = ((n - 1) * 5 + 2) % 12;

    if (/晚安|睡|夢|月亮|星星/.test(t) || /睡前/.test(cat)) {
      hatIdx = 1; // 條紋睡帽
      clothIdx = 4; // 星星睡衣
    } else if (/雨|傘|水窪/.test(t)) {
      hatIdx = 4; // 柔黃雨帽
      clothIdx = 9; // 柔橘披風
    } else if (/花|花園|春天|草地/.test(t)) {
      hatIdx = 2; // 小花花環
      clothIdx = 2; // 小碎花圍裙
    } else if (/生日|派對|慶祝|蛋糕/.test(t)) {
      hatIdx = 7; // 小小派對皇冠
      clothIdx = 5; // 蝴蝶領結
    } else if (/冒險|森林|野餐|公園/.test(t)) {
      hatIdx = 0; // 編織草帽
      clothIdx = 6; // 探險小背包
    }

    // 交通工具與特殊形體僅加輕巧頭頂點綴，不套身體服飾
    if (!isLimbAnimalHero(heroId)) {
      var topY = isVehicleHero(heroId) ? 206 : 204;
      if (hatIdx % 3 === 0) {
        return (
          '<g class="hero-outfit" ' + f + '>' +
          '<path d="M382 ' + topY + ' Q400 ' + (topY - 22) + ' 418 ' + topY + ' Z" fill="#F2D78B" ' + s + ' />' +
          '<circle cx="400" cy="' + (topY - 14) + '" r="4" fill="#E8A598" />' +
          '</g>'
        );
      }
      if (hatIdx % 3 === 1) {
        return (
          '<g class="hero-outfit" ' + f + '>' +
          '<ellipse cx="388" cy="' + topY + '" rx="12" ry="7" fill="#EBB8B0" ' + s + ' transform="rotate(-18 388 ' + topY + ')" />' +
          '<ellipse cx="412" cy="' + topY + '" rx="12" ry="7" fill="#EBB8B0" ' + s + ' transform="rotate(18 412 ' + topY + ')" />' +
          '<circle cx="400" cy="' + topY + '" r="5" fill="#F2D88F" ' + s + ' />' +
          '</g>'
        );
      }
      return (
        '<g class="hero-outfit" ' + f + '>' +
        '<ellipse cx="390" cy="' + (topY - 2) + '" rx="11" ry="6" fill="#A9C49B" ' + s + ' transform="rotate(-24 390 ' + (topY - 2) + ')" />' +
        '<ellipse cx="410" cy="' + (topY - 2) + '" rx="11" ry="6" fill="#B8D0AA" ' + s + ' transform="rotate(24 410 ' + (topY - 2) + ')" />' +
        '</g>'
      );
    }

    // 依動物頭頂高度微調頭飾 y 座標（整體下移 12px 貼合頭頂，不再浮空）
    var hy = heroId === 'chick' ? 226 : heroId === 'owl' ? 208 : 184;
    var hat = '';

    switch (hatIdx) {
      case 0: // 編織草帽
        hat =
          '<ellipse cx="400" cy="' + (hy + 6) + '" rx="52" ry="12" fill="#EBD7A8" ' + s + ' />' +
          '<path d="M366 ' + (hy + 4) + ' Q400 ' + (hy - 32) + ' 434 ' + (hy + 4) + ' Z" fill="#F2E2B8" ' + s + ' />' +
          '<path d="M369 ' + (hy + 1) + ' Q400 ' + (hy + 8) + ' 431 ' + (hy + 1) + '" fill="none" stroke="#D99B8C" stroke-width="5" />';
        break;
      case 1: // 條紋睡帽
        hat =
          '<path d="M364 ' + (hy + 8) + ' Q398 ' + (hy - 42) + ' 448 ' + (hy - 12) + ' Q422 ' + (hy - 2) + ' 434 ' + (hy + 8) + ' Z" fill="#BDD2E0" ' + s + ' />' +
          '<path d="M376 ' + (hy - 6) + ' Q400 ' + (hy - 14) + ' 426 ' + (hy - 6) + '" fill="none" stroke="#FFFDF8" stroke-width="4" />' +
          '<circle cx="450" cy="' + (hy - 10) + '" r="8" fill="#FFFDF8" ' + s + ' />';
        break;
      case 2: // 小花花環
        hat =
          '<path d="M360 ' + (hy + 6) + ' Q400 ' + (hy - 4) + ' 440 ' + (hy + 6) + '" fill="none" stroke="#99B68E" stroke-width="5" stroke-linecap="round" />' +
          '<circle cx="374" cy="' + (hy + 2) + '" r="8" fill="#EBB8B0" ' + s + ' /><circle cx="374" cy="' + (hy + 2) + '" r="3" fill="#F4DF98" />' +
          '<circle cx="400" cy="' + (hy - 2) + '" r="9" fill="#F4DF98" ' + s + ' /><circle cx="400" cy="' + (hy - 2) + '" r="3.5" fill="#E5A27C" />' +
          '<circle cx="426" cy="' + (hy + 2) + '" r="8" fill="#D9C2E0" ' + s + ' /><circle cx="426" cy="' + (hy + 2) + '" r="3" fill="#F4DF98" />';
        break;
      case 3: // 柔和蝴蝶結
        hat =
          '<ellipse cx="384" cy="' + hy + '" rx="16" ry="10" fill="#E8B0A4" ' + s + ' transform="rotate(-18 384 ' + hy + ')" />' +
          '<ellipse cx="416" cy="' + hy + '" rx="16" ry="10" fill="#E8B0A4" ' + s + ' transform="rotate(18 416 ' + hy + ')" />' +
          '<circle cx="400" cy="' + hy + '" r="6.5" fill="#F2D2C8" ' + s + ' />';
        break;
      case 4: // 柔黃雨帽
        hat =
          '<path d="M352 ' + (hy + 10) + ' Q400 ' + (hy - 32) + ' 448 ' + (hy + 10) + ' Q400 ' + (hy + 18) + ' 352 ' + (hy + 10) + ' Z" fill="#F3DC8E" ' + s + ' />' +
          '<path d="M366 ' + (hy + 6) + ' Q400 ' + (hy - 2) + ' 434 ' + (hy + 6) + '" fill="none" stroke="#E5B97A" stroke-width="3" />';
        break;
      case 5: // 運動頭帶
        hat =
          '<path d="M356 ' + (hy + 14) + ' Q400 ' + (hy + 4) + ' 444 ' + (hy + 14) + '" fill="none" stroke="#9EC2B5" stroke-width="11" stroke-linecap="round" />' +
          '<path d="M360 ' + (hy + 14) + ' Q400 ' + (hy + 4) + ' 440 ' + (hy + 14) + '" fill="none" stroke="#FFFDF8" stroke-width="2.6" stroke-dasharray="6 6" />';
        break;
      case 6: // 毛線針織帽
        hat =
          '<path d="M364 ' + (hy + 10) + ' Q400 ' + (hy - 34) + ' 436 ' + (hy + 10) + ' Z" fill="#D9A394" ' + s + ' />' +
          '<rect x="360" y="' + (hy + 4) + '" width="80" height="12" rx="6" fill="#E8C2B5" ' + s + ' />' +
          '<circle cx="400" cy="' + (hy - 18) + '" r="9" fill="#FFFDF8" ' + s + ' />';
        break;
      case 7: // 小小派對皇冠
        hat =
          '<polygon points="376,' + (hy + 8) + ' 372,' + (hy - 14) + ' 388,' + (hy - 2) + ' 400,' + (hy - 20) + ' 412,' + (hy - 2) + ' 428,' + (hy - 14) + ' 424,' + (hy + 8) + '" fill="#F2D78B" ' + s + ' />' +
          '<circle cx="400" cy="' + (hy - 21) + '" r="4" fill="#E8A598" />';
        break;
      case 8: // 葉子小帽
        hat =
          '<ellipse cx="388" cy="' + (hy + 2) + '" rx="18" ry="9" fill="#A5C09B" ' + s + ' transform="rotate(-22 388 ' + (hy + 2) + ')" />' +
          '<ellipse cx="412" cy="' + (hy + 2) + '" rx="18" ry="9" fill="#B6CEAA" ' + s + ' transform="rotate(22 412 ' + (hy + 2) + ')" />' +
          '<circle cx="400" cy="' + (hy + 4) + '" r="5" fill="#E2A48D" ' + s + ' />';
        break;
      case 9: // 畫家貝雷帽
        hat =
          '<ellipse cx="400" cy="' + (hy + 2) + '" rx="42" ry="15" fill="#C9928E" ' + s + ' transform="rotate(-6 400 ' + (hy + 2) + ')" />' +
          '<path d="M400 ' + (hy - 12) + ' Q403 ' + (hy - 20) + ' 408 ' + (hy - 18) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" />';
        break;
      case 10: // 探險小遮陽帽
        hat =
          '<path d="M366 ' + (hy + 8) + ' Q400 ' + (hy - 24) + ' 434 ' + (hy + 8) + ' Z" fill="#B5C7A8" ' + s + ' />' +
          '<path d="M362 ' + (hy + 8) + ' Q406 ' + (hy + 18) + ' 446 ' + (hy + 6) + '" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round" />';
        break;
      case 11:
      default: // 星星雙髮飾
        hat =
          '<polygon points="376,' + (hy - 8) + ' 380,' + (hy + 1) + ' 389,' + (hy + 2) + ' 382,' + (hy + 8) + ' 384,' + (hy + 16) + ' 376,' + (hy + 11) + ' 368,' + (hy + 16) + ' 370,' + (hy + 8) + ' 363,' + (hy + 2) + ' 372,' + (hy + 1) + '" fill="#F4DF98" ' + s + ' />' +
          '<circle cx="426" cy="' + (hy + 4) + '" r="6" fill="#EBB8B0" ' + s + ' />';
        break;
    }

    // 精緻小巧身體服飾（收斂於胸前頸部 x: 372~428, y: 286~334，絕不遮壓手臂與腳掌）
    var cloth = '';
    switch (clothIdx) {
      case 0: // 點點小圍巾
        cloth =
          '<path d="M372 286 Q400 298 428 286 Q430 298 400 306 Q370 298 372 286 Z" fill="#E5A89C" ' + s + ' />' +
          '<rect x="408" y="295" width="13" height="24" rx="5" fill="#E5A89C" ' + s + ' transform="rotate(-8 414 307)" />' +
          '<circle cx="386" cy="295" r="2.5" fill="#FFFDF8" opacity="0.88" />' +
          '<circle cx="400" cy="298" r="2.5" fill="#FFFDF8" opacity="0.88" />';
        break;
      case 1: // 精緻小吊帶
        cloth =
          '<line x1="382" y1="288" x2="382" y2="320" stroke="#93AFC6" stroke-width="6" stroke-linecap="round" />' +
          '<line x1="418" y1="288" x2="418" y2="320" stroke="#93AFC6" stroke-width="6" stroke-linecap="round" />' +
          '<rect x="376" y="316" width="48" height="16" rx="6" fill="#A9C1D4" ' + s + ' />' +
          '<circle cx="384" cy="321" r="3" fill="#F4DF98" stroke="' + INK + '" stroke-width="1.4" />' +
          '<circle cx="416" cy="321" r="3" fill="#F4DF98" stroke="' + INK + '" stroke-width="1.4" />';
        break;
      case 2: // 小碎花小圍裙
        cloth =
          '<path d="M378 292 H422 L426 330 Q400 336 374 330 Z" fill="#FAF4E8" ' + s + ' />' +
          '<circle cx="392" cy="312" r="4" fill="#EBB8B0" /><circle cx="392" cy="312" r="1.6" fill="#F4DF98" />' +
          '<circle cx="409" cy="318" r="4" fill="#C9D8C2" /><circle cx="409" cy="318" r="1.6" fill="#F4DF98" />';
        break;
      case 3: // 格紋小領巾
        cloth =
          '<path d="M372 288 Q400 296 428 288 L400 318 Z" fill="#E6CFAF" ' + s + ' />' +
          '<circle cx="400" cy="296" r="4" fill="#D99B8C" ' + s + ' />';
        break;
      case 4: // 星星小圍兜
        cloth =
          '<path d="M376 288 Q400 296 424 288 Q426 318 400 322 Q374 318 376 288 Z" fill="#C9D6E4" ' + s + ' />' +
          '<circle cx="390" cy="304" r="3" fill="#F4DF98" /><circle cx="410" cy="304" r="2.8" fill="#F4DF98" />' +
          '<circle cx="400" cy="313" r="3" fill="#FFFDF8" />';
        break;
      case 5: // 蝴蝶領結
        cloth =
          '<ellipse cx="389" cy="290" rx="11" ry="7" fill="#D99B8C" ' + s + ' transform="rotate(-12 389 290)" />' +
          '<ellipse cx="411" cy="290" rx="11" ry="7" fill="#D99B8C" ' + s + ' transform="rotate(12 411 290)" />' +
          '<circle cx="400" cy="290" r="4.8" fill="#F2D78B" ' + s + ' />' +
          '<circle cx="400" cy="310" r="3" fill="' + INK_SOFT + '" /><circle cx="400" cy="322" r="3" fill="' + INK_SOFT + '" />';
        break;
      case 6: // 探險小背包背帶
        cloth =
          '<path d="M380 288 Q376 310 380 328" fill="none" stroke="#B69474" stroke-width="6.5" stroke-linecap="round" />' +
          '<path d="M420 288 Q424 310 420 328" fill="none" stroke="#B69474" stroke-width="6.5" stroke-linecap="round" />' +
          '<line x1="380" y1="308" x2="420" y2="308" stroke="#D9A76C" stroke-width="4.5" stroke-linecap="round" />' +
          '<rect x="395" y="303" width="10" height="10" rx="2.5" fill="#F2D78B" ' + s + ' />';
        break;
      case 7: // 條紋小領巾
        cloth =
          '<path d="M374 288 Q400 298 426 288 L422 316 Q400 324 378 316 Z" fill="#E8C6A8" ' + s + ' />' +
          '<path d="M378 302 Q400 308 422 302" fill="none" stroke="#FFFDF8" stroke-width="3.5" />' +
          '<path d="M380 311 Q400 317 420 311" fill="none" stroke="#C99678" stroke-width="3" />';
        break;
      case 8: // 荷葉邊小領子
        cloth =
          '<path d="M372 286 Q382 302 392 293 Q400 306 408 293 Q418 302 428 286 Q400 294 372 286 Z" fill="#FFFDF8" ' + s + ' />' +
          '<circle cx="400" cy="294" r="3.5" fill="#E8A598" />';
        break;
      case 9: // 柔橘小披肩
        cloth =
          '<path d="M374 288 Q400 296 426 288 L430 314 Q400 324 370 314 Z" fill="#E2A88C" ' + s + ' />' +
          '<circle cx="400" cy="294" r="4" fill="#F4DF98" ' + s + ' />';
        break;
      case 10: // 園丁小吊帶
        cloth =
          '<line x1="382" y1="288" x2="382" y2="324" stroke="#9DB88E" stroke-width="6.5" stroke-linecap="round" />' +
          '<line x1="418" y1="288" x2="418" y2="324" stroke="#9DB88E" stroke-width="6.5" stroke-linecap="round" />' +
          '<ellipse cx="400" cy="306" rx="7" ry="4" fill="#89A87E" transform="rotate(-16 400 306)" />';
        break;
      case 11:
      default: // 雲朵小圍兜
        cloth =
          '<path d="M376 288 Q400 295 424 288 Q426 316 400 320 Q374 316 376 288 Z" fill="#F4DCE0" ' + s + ' />' +
          '<ellipse cx="400" cy="306" rx="11" ry="5.5" fill="#FFFDF8" />';
        break;
    }

    return '<g class="hero-outfit" ' + f + '>' + cloth + hat + '</g>';
  }

  /**
   * 繪製 20 種可愛水彩手繪主角（基準座標中心約 400, 265）
   * 支援毛色／體型微變化、6 種動態肢體姿勢與 12 種手繪繪本穿搭
   */
  function renderHeroShape(heroId, mood, idPrefix, options) {
    var opts = options || {};
    var bookNumber = opts.bookNumber || 1;
    var pageIndex = opts.pageIndex || 0;
    var text = opts.text || '';
    var category = opts.category || '';
    var isCover = !!opts.isCover;

    var variation = getHeroVariation(bookNumber);
    var pose = detectHeroPose(text, pageIndex, mood, bookNumber, isCover);
    var poseMeta = getPoseTransform(pose);

    var variant = ((Math.floor(Number(bookNumber) || 1) % 3) + 3) % 3;
    var s = 'stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"';
    var f = 'filter="url(#' + idPrefix + '-wc-brush)"';
    var bodyMarkup = '';

    switch (heroId) {
      case 'bunny':
        if (variant === 1) {
          // 變體 1：軟萌垂耳奶茶兔（兩隻長耳朵溫柔垂在臉頰兩側）
          bodyMarkup =
            '<g ' + f + '>' +
            '<ellipse cx="400" cy="312" rx="54" ry="52" fill="#E8D7C5" ' + s + ' />' +
            '<ellipse cx="400" cy="318" rx="30" ry="30" fill="#FAF4EC" />' +
            '<circle cx="400" cy="232" r="56" fill="#E8D7C5" ' + s + ' />' +
            '<ellipse cx="338" cy="248" rx="18" ry="48" transform="rotate(14 338 248)" fill="#DFC9B4" ' + s + ' />' +
            '<ellipse cx="338" cy="252" rx="9" ry="30" transform="rotate(14 338 252)" fill="#EBC7C0" />' +
            '<ellipse cx="462" cy="248" rx="18" ry="48" transform="rotate(-14 462 248)" fill="#DFC9B4" ' + s + ' />' +
            '<ellipse cx="462" cy="252" rx="9" ry="30" transform="rotate(-14 462 252)" fill="#EBC7C0" />' +
            '</g>' +
            renderFace(mood, 400, 230, idPrefix, 'sparkle') +
            '<ellipse cx="400" cy="238" rx="5" ry="3.5" fill="#D99B8C" />';
        } else if (variant === 2) {
          // 變體 2：蜜桃粉長耳兔（柔和蜜桃粉毛色＋頭頂蓬鬆小毛球）
          bodyMarkup =
            '<g ' + f + '>' +
            '<ellipse cx="372" cy="144" rx="16" ry="54" fill="#F3DDD6" ' + s + ' />' +
            '<ellipse cx="372" cy="148" rx="8" ry="34" fill="#E7B7B0" />' +
            '<ellipse cx="428" cy="144" rx="16" ry="54" fill="#F3DDD6" ' + s + ' />' +
            '<ellipse cx="428" cy="148" rx="8" ry="34" fill="#E7B7B0" />' +
            '<ellipse cx="400" cy="312" rx="54" ry="52" fill="#F3DDD6" ' + s + ' />' +
            '<ellipse cx="400" cy="318" rx="30" ry="30" fill="#FFF8F5" />' +
            '<circle cx="400" cy="232" r="56" fill="#F3DDD6" ' + s + ' />' +
            // 頭頂蓬鬆小毛球
            '<circle cx="394" cy="176" r="11" fill="#FFF8F5" ' + s + ' />' +
            '<circle cx="406" cy="178" r="9" fill="#FFF8F5" ' + s + ' />' +
            '</g>' +
            renderFace(mood, 400, 230, idPrefix, 'sparkle') +
            '<ellipse cx="400" cy="238" rx="5" ry="3.5" fill="#D99B8C" />';
        } else {
          // 變體 0：俏皮折耳白兔（左耳直立、右耳彎折下來＋粉紅腮紅）
          bodyMarkup =
            '<g ' + f + '>' +
            '<ellipse cx="372" cy="146" rx="16" ry="52" fill="#F6F0E8" ' + s + ' />' +
            '<ellipse cx="372" cy="150" rx="8" ry="34" fill="#EBC7C0" />' +
            '<path d="M418 186 Q442 134 468 178 Q480 202 458 212 Q442 204 434 186 Z" fill="#F6F0E8" ' + s + ' />' +
            '<path d="M428 182 Q444 152 458 180 Q462 194 452 198 Z" fill="#EBC7C0" />' +
            '<ellipse cx="400" cy="312" rx="54" ry="52" fill="#F6F0E8" ' + s + ' />' +
            '<ellipse cx="400" cy="318" rx="30" ry="30" fill="#FFFDF9" />' +
            '<circle cx="400" cy="232" r="56" fill="#F6F0E8" ' + s + ' />' +
            '</g>' +
            renderFace(mood, 400, 230, idPrefix, 'sparkle') +
            '<ellipse cx="400" cy="238" rx="5" ry="3.5" fill="#D99B8C" />';
        }
        break;

      case 'duck':
        bodyMarkup =
          '<g ' + f + '>' +
          '<ellipse cx="400" cy="308" rx="64" ry="52" fill="#F3DF99" ' + s + ' />' +
          '<ellipse cx="350" cy="305" rx="22" ry="30" fill="#EBD282" ' + s + ' />' +
          '<ellipse cx="450" cy="305" rx="22" ry="30" fill="#EBD282" ' + s + ' />' +
          '<circle cx="400" cy="224" r="52" fill="#F3DF99" ' + s + ' />' +
          '<ellipse cx="400" cy="242" rx="18" ry="10" fill="#E5A572" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 400, 218, idPrefix, 'sparkle');
        break;

      case 'cat':
        if (variant === 1) {
          // 變體 1：三花小花貓（白底＋臉側柔和暖橘＋淺灰雙色花斑）
          bodyMarkup =
            '<g ' + f + '>' +
            '<polygon points="350,210 364,162 392,192" fill="#E4B288" ' + s + ' />' +
            '<polygon points="450,210 436,162 408,192" fill="#B2ABA5" ' + s + ' />' +
            '<ellipse cx="400" cy="314" rx="52" ry="50" fill="#FAF5EE" ' + s + ' />' +
            '<circle cx="400" cy="230" r="54" fill="#FAF5EE" ' + s + ' />' +
            '<path d="M352 206 Q380 198 386 226 Q364 236 348 224 Z" fill="#E4B288" opacity="0.9" />' +
            '<path d="M448 206 Q424 200 420 228 Q438 238 452 224 Z" fill="#B2ABA5" opacity="0.85" />' +
            '<path d="M446 335 Q488 320 478 278" fill="none" stroke="#E4B288" stroke-width="10" stroke-linecap="round" />' +
            '</g>' +
            renderFace(mood, 400, 228, idPrefix, 'cat') +
            '<g stroke="' + INK_SOFT + '" stroke-width="2" stroke-linecap="round">' +
            '<line x1="340" y1="234" x2="362" y2="237" /><line x1="340" y1="244" x2="362" y2="244" />' +
            '<line x1="460" y1="234" x2="438" y2="237" /><line x1="460" y1="244" x2="438" y2="244" />' +
            '</g>';
        } else if (variant === 2) {
          // 變體 2：奶油賓士貓（柔和灰藍額頭花紋＋白臉頰）
          bodyMarkup =
            '<g ' + f + '>' +
            '<polygon points="350,210 364,162 392,192" fill="#94A2AD" ' + s + ' />' +
            '<polygon points="450,210 436,162 408,192" fill="#94A2AD" ' + s + ' />' +
            '<ellipse cx="400" cy="314" rx="52" ry="50" fill="#94A2AD" ' + s + ' />' +
            '<ellipse cx="400" cy="320" rx="28" ry="30" fill="#FAF6F0" />' +
            '<circle cx="400" cy="230" r="54" fill="#FAF6F0" ' + s + ' />' +
            '<path d="M348 220 Q368 176 400 176 Q432 176 452 220 Q426 206 400 220 Q374 206 348 220 Z" fill="#94A2AD" />' +
            '<path d="M446 335 Q488 320 478 278" fill="none" stroke="#94A2AD" stroke-width="10" stroke-linecap="round" />' +
            '</g>' +
            renderFace(mood, 400, 230, idPrefix, 'cat') +
            '<g stroke="' + INK_SOFT + '" stroke-width="2" stroke-linecap="round">' +
            '<line x1="340" y1="236" x2="362" y2="239" /><line x1="340" y1="246" x2="362" y2="246" />' +
            '<line x1="460" y1="236" x2="438" y2="239" /><line x1="460" y1="246" x2="438" y2="246" />' +
            '</g>';
        } else {
          // 變體 0：暖橘虎斑貓（額頭三道虎斑紋＋ω 貓嘴）
          bodyMarkup =
            '<g ' + f + '>' +
            '<polygon points="350,210 364,162 392,192" fill="#E6BE98" ' + s + ' />' +
            '<polygon points="450,210 436,162 408,192" fill="#E6BE98" ' + s + ' />' +
            '<ellipse cx="400" cy="314" rx="52" ry="50" fill="#E6BE98" ' + s + ' />' +
            '<circle cx="400" cy="230" r="54" fill="#E6BE98" ' + s + ' />' +
            // 額頭三道虎斑紋
            '<path d="M388 184 L388 198 M400 181 L400 200 M412 184 L412 198" stroke="#B88762" stroke-width="4" stroke-linecap="round" />' +
            '<path d="M446 335 Q488 320 478 278" fill="none" stroke="#D2AA89" stroke-width="10" stroke-linecap="round" />' +
            '</g>' +
            renderFace(mood, 400, 228, idPrefix, 'cat') +
            '<g stroke="' + INK_SOFT + '" stroke-width="2" stroke-linecap="round">' +
            '<line x1="340" y1="234" x2="362" y2="237" /><line x1="340" y1="244" x2="362" y2="244" />' +
            '<line x1="460" y1="234" x2="438" y2="237" /><line x1="460" y1="244" x2="438" y2="244" />' +
            '</g>';
        }
        break;

      case 'puppy':
        if (variant === 1) {
          // 變體 1：蓬鬆柴犬（立起小三角耳＋白色雙頰微笑臉）
          bodyMarkup =
            '<g ' + f + '>' +
            '<polygon points="352,208 366,162 394,192" fill="#D9A878" ' + s + ' />' +
            '<polygon points="448,208 434,162 406,192" fill="#D9A878" ' + s + ' />' +
            '<ellipse cx="400" cy="314" rx="54" ry="50" fill="#D9A878" ' + s + ' />' +
            '<ellipse cx="400" cy="320" rx="30" ry="30" fill="#FAF4EA" />' +
            '<ellipse cx="400" cy="230" rx="58" ry="52" fill="#D9A878" ' + s + ' />' +
            '<path d="M350 242 Q376 226 400 238 Q424 226 450 242 Q442 276 400 278 Q358 276 350 242 Z" fill="#FAF4EA" />' +
            '<ellipse cx="400" cy="236" rx="6.5" ry="4.5" fill="' + INK + '" />' +
            '</g>' +
            renderFace(mood, 400, 224, idPrefix, 'puppy');
        } else if (variant === 2) {
          // 變體 2：捲毛貴賓狗（頭頂雲朵般蓬鬆捲毛＋柔棕垂耳）
          bodyMarkup =
            '<g ' + f + '>' +
            '<ellipse cx="342" cy="238" rx="20" ry="38" fill="#C9A282" ' + s + ' />' +
            '<ellipse cx="458" cy="238" rx="20" ry="38" fill="#C9A282" ' + s + ' />' +
            '<ellipse cx="400" cy="314" rx="52" ry="50" fill="#DEC0A3" ' + s + ' />' +
            '<circle cx="400" cy="232" r="52" fill="#DEC0A3" ' + s + ' />' +
            // 頭頂雲朵捲毛
            '<circle cx="378" cy="184" r="18" fill="#E6CCB2" ' + s + ' />' +
            '<circle cx="400" cy="178" r="20" fill="#E6CCB2" ' + s + ' />' +
            '<circle cx="422" cy="184" r="18" fill="#E6CCB2" ' + s + ' />' +
            '<ellipse cx="400" cy="242" rx="16" ry="12" fill="#F7EFE4" />' +
            '<ellipse cx="400" cy="236" rx="6.5" ry="4.5" fill="' + INK + '" />' +
            '</g>' +
            renderFace(mood, 400, 224, idPrefix, 'puppy');
        } else {
          // 變體 0：大垂耳米格魯（左右大垂耳＋單眼可愛花斑＋小粉舌）
          bodyMarkup =
            '<g ' + f + '>' +
            '<ellipse cx="340" cy="240" rx="20" ry="42" fill="#A98265" ' + s + ' />' +
            '<ellipse cx="460" cy="240" rx="20" ry="42" fill="#A98265" ' + s + ' />' +
            '<ellipse cx="400" cy="314" rx="54" ry="50" fill="#EFE4D6" ' + s + ' />' +
            '<circle cx="400" cy="228" r="55" fill="#EFE4D6" ' + s + ' />' +
            // 單眼可愛花斑
            '<ellipse cx="380" cy="222" rx="17" ry="15" fill="#C49A78" opacity="0.85" />' +
            '<ellipse cx="400" cy="242" rx="18" ry="13" fill="#FAF5EE" />' +
            '<ellipse cx="400" cy="236" rx="7" ry="5" fill="' + INK + '" />' +
            '</g>' +
            renderFace(mood, 400, 222, idPrefix, 'puppy');
        }
        break;

      case 'elephant':
        // 超大扇子耳＋上揚彎彎長鼻子（鼻尖帶可愛小愛心/水珠）
        bodyMarkup =
          '<g ' + f + '>' +
          '<ellipse cx="322" cy="234" rx="46" ry="56" fill="#B5C7D4" ' + s + ' />' +
          '<ellipse cx="326" cy="236" rx="30" ry="38" fill="#DFC9C7" opacity="0.7" />' +
          '<ellipse cx="478" cy="234" rx="46" ry="56" fill="#B5C7D4" ' + s + ' />' +
          '<ellipse cx="474" cy="236" rx="30" ry="38" fill="#DFC9C7" opacity="0.7" />' +
          '<ellipse cx="400" cy="312" rx="60" ry="52" fill="#C4D3DD" ' + s + ' />' +
          '<circle cx="400" cy="228" r="56" fill="#C4D3DD" ' + s + ' />' +
          '<path d="M400 242 Q408 282 438 264 Q446 258 442 250" fill="none" stroke="#B5C7D4" stroke-width="18" stroke-linecap="round" />' +
          '<path d="M400 242 Q408 282 438 264 Q446 258 442 250" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" />' +
          // 鼻尖可愛小水珠／小愛心
          '<path d="M448 240 C448 234 456 234 456 240 C456 245 452 248 452 248 C452 248 448 245 448 240 Z" fill="#E8A598" />' +
          '</g>' +
          renderFace(mood, 400, 218, idPrefix, 'cozy');
        break;

      case 'frog':
        // 頭頂兩顆大大的凸起青蛙圓眼＋寬寬大笑嘴＋淡黃肚皮
        bodyMarkup =
          '<g ' + f + '>' +
          '<ellipse cx="400" cy="314" rx="60" ry="48" fill="#B3CFA5" ' + s + ' />' +
          '<ellipse cx="400" cy="320" rx="38" ry="28" fill="#F4ECC5" />' +
          '<ellipse cx="400" cy="242" rx="64" ry="44" fill="#B3CFA5" ' + s + ' />' +
          // 頭頂大凸起青蛙圓眼
          '<circle cx="366" cy="188" r="24" fill="#B3CFA5" ' + s + ' />' +
          '<circle cx="366" cy="188" r="15" fill="#FFFDF8" />' +
          '<circle cx="368" cy="188" r="7.5" fill="' + INK + '" />' +
          '<circle cx="370.5" cy="185.5" r="2.6" fill="#FFFDF8" />' +
          '<circle cx="434" cy="188" r="24" fill="#B3CFA5" ' + s + ' />' +
          '<circle cx="434" cy="188" r="15" fill="#FFFDF8" />' +
          '<circle cx="432" cy="188" r="7.5" fill="' + INK + '" />' +
          '<circle cx="434.5" cy="185.5" r="2.6" fill="#FFFDF8" />' +
          '</g>' +
          '<ellipse cx="358" cy="246" rx="12" ry="7" fill="url(#' + idPrefix + '-blush)" />' +
          '<ellipse cx="442" cy="246" rx="12" ry="7" fill="url(#' + idPrefix + '-blush)" />' +
          (mood === 'surprised'
            ? '<ellipse cx="400" cy="252" rx="8" ry="10" fill="#E39D91" stroke="' + INK + '" stroke-width="2.6" />'
            : '<path d="M366 246 Q400 272 434 246" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" />');
        break;

      case 'owl':
        // 雙圓大眼圈＋頭頂小羽簇＋胸前層層水彩羽毛弧紋
        bodyMarkup =
          '<g ' + f + '>' +
          // 頭頂小羽簇
          '<polygon points="354,218 364,186 384,210" fill="#B79E87" ' + s + ' />' +
          '<polygon points="446,218 436,186 416,210" fill="#B79E87" ' + s + ' />' +
          '<ellipse cx="400" cy="282" rx="64" ry="76" fill="#C4AD98" ' + s + ' />' +
          '<ellipse cx="400" cy="308" rx="42" ry="42" fill="#EFE4D6" />' +
          // 胸前層層水彩羽毛弧紋
          '<path d="M374 294 Q382 302 390 294 M392 294 Q400 302 408 294 M410 294 Q418 302 426 294" fill="none" stroke="#B79E87" stroke-width="2.4" stroke-linecap="round" />' +
          '<path d="M380 310 Q388 318 396 310 M404 310 Q412 318 420 310" fill="none" stroke="#B79E87" stroke-width="2.4" stroke-linecap="round" />' +
          '<circle cx="378" cy="234" r="23" fill="#FAF4EC" ' + s + ' />' +
          '<circle cx="422" cy="234" r="23" fill="#FAF4EC" ' + s + ' />' +
          '<polygon points="392,248 408,248 400,262" fill="#E0A96D" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 400, 234, idPrefix, 'wise');
        break;

      case 'panda':
        bodyMarkup =
          '<g ' + f + '>' +
          '<circle cx="354" cy="184" r="19" fill="#68635E" ' + s + ' />' +
          '<circle cx="446" cy="184" r="19" fill="#68635E" ' + s + ' />' +
          '<ellipse cx="400" cy="312" rx="58" ry="52" fill="#F9F6F0" ' + s + ' />' +
          '<circle cx="400" cy="230" r="56" fill="#F9F6F0" ' + s + ' />' +
          '<ellipse cx="380" cy="228" rx="15" ry="12" fill="#68635E" opacity="0.85" />' +
          '<ellipse cx="420" cy="228" rx="15" ry="12" fill="#68635E" opacity="0.85" />' +
          '</g>' +
          renderFace(mood, 400, 228, idPrefix, 'cozy');
        break;

      case 'fox':
        // 鮮明的尖頰狐狸臉型＋白色雙頰毛＋大蓬鬆白尖尾巴
        bodyMarkup =
          '<g ' + f + '>' +
          // 大蓬鬆白尖尾巴
          '<path d="M440 332 Q518 308 504 242 Q492 222 470 244 Q462 282 436 306 Z" fill="#DC9B74" ' + s + ' />' +
          '<path d="M498 258 Q506 240 492 228 Q478 232 472 248 Q486 254 498 258 Z" fill="#FAF3E8" />' +
          '<polygon points="348,214 362,154 394,194" fill="#DC9B74" ' + s + ' />' +
          '<polygon points="452,214 438,154 406,194" fill="#DC9B74" ' + s + ' />' +
          '<ellipse cx="400" cy="314" rx="50" ry="50" fill="#DC9B74" ' + s + ' />' +
          '<ellipse cx="400" cy="318" rx="28" ry="32" fill="#FAF3E8" />' +
          // 鮮明尖頰狐狸臉型
          '<path d="M342 232 Q352 184 400 184 Q448 184 458 232 Q440 272 400 278 Q360 272 342 232 Z" fill="#DC9B74" ' + s + ' />' +
          // 白色雙頰毛
          '<path d="M344 234 Q374 232 392 256 Q372 272 344 234 Z" fill="#FAF3E8" />' +
          '<path d="M456 234 Q426 232 408 256 Q428 272 456 234 Z" fill="#FAF3E8" />' +
          '<circle cx="400" cy="248" r="5" fill="' + INK + '" />' +
          '</g>' +
          renderFace(mood, 400, 226, idPrefix, 'wise');
        break;

      case 'turtle':
        bodyMarkup =
          '<g ' + f + '>' +
          '<ellipse cx="385" cy="296" rx="68" ry="48" fill="#9FB897" ' + s + ' />' +
          '<path d="M342 296 Q385 268 428 296" fill="none" stroke="' + INK_SOFT + '" stroke-width="2.5" />' +
          '<circle cx="462" cy="260" r="34" fill="#C4D7B7" ' + s + ' />' +
          '<ellipse cx="348" cy="340" rx="16" ry="11" fill="#C4D7B7" ' + s + ' />' +
          '<ellipse cx="422" cy="340" rx="16" ry="11" fill="#C4D7B7" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 462, 256, idPrefix, 'cozy');
        break;

      case 'squirrel':
        bodyMarkup =
          '<g ' + f + '>' +
          '<path d="M442 332 Q515 290 486 206 Q466 176 440 206 Q462 246 436 296 Z" fill="#C99A78" ' + s + ' />' +
          '<circle cx="366" cy="184" r="15" fill="#C99A78" ' + s + ' />' +
          '<circle cx="430" cy="184" r="15" fill="#C99A78" ' + s + ' />' +
          '<ellipse cx="398" cy="312" rx="48" ry="48" fill="#C99A78" ' + s + ' />' +
          '<circle cx="398" cy="232" r="50" fill="#C99A78" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 398, 230, idPrefix, 'sparkle');
        break;

      case 'chick':
        bodyMarkup =
          '<g ' + f + '>' +
          '<circle cx="400" cy="284" r="64" fill="#F6E3A1" ' + s + ' />' +
          '<ellipse cx="336" cy="286" rx="16" ry="24" fill="#EED484" ' + s + ' />' +
          '<ellipse cx="464" cy="286" rx="16" ry="24" fill="#EED484" ' + s + ' />' +
          '<polygon points="392,286 408,286 400,298" fill="#E5A26C" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 400, 266, idPrefix, 'sparkle');
        break;

      case 'whale':
        bodyMarkup =
          '<g ' + f + '>' +
          '<path d="M312 280 Q320 206 410 210 Q486 214 494 276 Q496 326 410 330 Q320 332 312 280 Z" fill="#A9C6D9" ' + s + ' />' +
          '<path d="M330 302 Q405 326 476 300 Q456 328 405 330 Q350 330 330 302 Z" fill="#E8F1F6" />' +
          '<path d="M400 208 Q396 172 376 168 M400 208 Q404 172 424 168" fill="none" stroke="#99BFD4" stroke-width="5" stroke-linecap="round" />' +
          '</g>' +
          renderFace(mood, 386, 268, idPrefix, 'cozy');
        break;

      case 'bee':
        bodyMarkup =
          '<g ' + f + '>' +
          '<ellipse cx="372" cy="212" rx="28" ry="18" fill="#F4F8FA" fill-opacity="0.85" ' + s + ' />' +
          '<ellipse cx="428" cy="212" rx="28" ry="18" fill="#F4F8FA" fill-opacity="0.85" ' + s + ' />' +
          '<ellipse cx="400" cy="276" rx="64" ry="50" fill="#F3DC8E" ' + s + ' />' +
          '<path d="M372 228 L372 324 M418 228 L418 324" stroke="#7A6552" stroke-width="10" opacity="0.7" />' +
          '</g>' +
          renderFace(mood, 400, 272, idPrefix, 'sparkle');
        break;

      case 'cloud':
        bodyMarkup =
          '<g ' + f + '>' +
          '<circle cx="348" cy="272" r="44" fill="#FFFDF8" ' + s + ' />' +
          '<circle cx="452" cy="272" r="44" fill="#FFFDF8" ' + s + ' />' +
          '<circle cx="400" cy="242" r="56" fill="#FFFDF8" ' + s + ' />' +
          '<rect x="342" y="264" width="116" height="52" fill="#FFFDF8" />' +
          '</g>' +
          renderFace(mood, 400, 266, idPrefix, 'cozy');
        break;

      case 'train':
        bodyMarkup =
          '<g ' + f + '>' +
          '<rect x="310" y="232" width="180" height="96" rx="22" fill="#A9C2B3" ' + s + ' />' +
          '<rect x="330" y="182" width="34" height="52" rx="8" fill="#D9A78B" ' + s + ' />' +
          '<rect x="412" y="196" width="66" height="44" rx="10" fill="#E8F1F4" ' + s + ' />' +
          '<circle cx="352" cy="336" r="24" fill="#8C7B6D" ' + s + ' />' +
          '<circle cx="448" cy="336" r="24" fill="#8C7B6D" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 385, 276, idPrefix, 'cozy');
        break;

      case 'bus':
        bodyMarkup =
          '<g ' + f + '>' +
          '<rect x="296" y="218" width="208" height="112" rx="26" fill="#EED492" ' + s + ' />' +
          '<rect x="320" y="236" width="48" height="36" rx="8" fill="#E8F2F6" ' + s + ' />' +
          '<rect x="380" y="236" width="48" height="36" rx="8" fill="#E8F2F6" ' + s + ' />' +
          '<rect x="440" y="236" width="44" height="36" rx="8" fill="#E8F2F6" ' + s + ' />' +
          '<circle cx="346" cy="336" r="22" fill="#8C7B6D" ' + s + ' />' +
          '<circle cx="454" cy="336" r="22" fill="#8C7B6D" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 400, 294, idPrefix, 'cozy');
        break;

      case 'car':
        bodyMarkup =
          '<g ' + f + '>' +
          '<path d="M332 256 Q356 206 400 206 Q444 206 468 256 Z" fill="#D9A394" ' + s + ' />' +
          '<rect x="304" y="254" width="192" height="72" rx="28" fill="#D9A394" ' + s + ' />' +
          '<circle cx="352" cy="332" r="22" fill="#8C7B6D" ' + s + ' />' +
          '<circle cx="448" cy="332" r="22" fill="#8C7B6D" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 400, 286, idPrefix, 'cozy');
        break;

      case 'star':
        bodyMarkup =
          '<g ' + f + '>' +
          '<polygon points="400,170 424,228 486,232 438,272 454,334 400,298 346,334 362,272 314,232 376,228" fill="#F4DF98" ' + s + ' />' +
          '</g>' +
          renderFace(mood, 400, 258, idPrefix, 'sparkle');
        break;

      case 'bear':
      default:
        if (variant === 1) {
          // 變體 1：奶油白北極熊（雪白微暖毛色、較圓胖體型、淡藍耳內）
          bodyMarkup =
            '<g ' + f + '>' +
            '<circle cx="352" cy="186" r="19" fill="#F6F2E9" ' + s + ' />' +
            '<circle cx="352" cy="186" r="9.5" fill="#CFE0EA" />' +
            '<circle cx="448" cy="186" r="19" fill="#F6F2E9" ' + s + ' />' +
            '<circle cx="448" cy="186" r="9.5" fill="#CFE0EA" />' +
            '<ellipse cx="400" cy="314" rx="64" ry="54" fill="#F6F2E9" ' + s + ' />' +
            '<ellipse cx="400" cy="320" rx="38" ry="32" fill="#FFFDF9" />' +
            '<ellipse cx="400" cy="230" rx="60" ry="54" fill="#F6F2E9" ' + s + ' />' +
            '<ellipse cx="400" cy="244" rx="21" ry="14" fill="#FFFDF9" />' +
            '<ellipse cx="400" cy="238" rx="7" ry="5" fill="' + INK + '" />' +
            '</g>' +
            renderFace(mood, 400, 224, idPrefix, 'cozy');
        } else if (variant === 2) {
          // 變體 2：可可小灰熊（柔和可可灰、胸前淺色 V 字月牙毛、可愛小雀斑）
          bodyMarkup =
            '<g ' + f + '>' +
            '<circle cx="354" cy="184" r="20" fill="#B5A497" ' + s + ' />' +
            '<circle cx="354" cy="184" r="10" fill="#D8CCC2" />' +
            '<circle cx="446" cy="184" r="20" fill="#B5A497" ' + s + ' />' +
            '<circle cx="446" cy="184" r="10" fill="#D8CCC2" />' +
            '<ellipse cx="400" cy="314" rx="58" ry="52" fill="#B5A497" ' + s + ' />' +
            // 胸前淺色 V 字月牙毛
            '<path d="M372 292 Q400 322 428 292 Q400 306 372 292 Z" fill="#EFE7DD" />' +
            '<circle cx="400" cy="230" r="56" fill="#B5A497" ' + s + ' />' +
            '<ellipse cx="400" cy="244" rx="20" ry="14" fill="#E8DFD5" />' +
            '<ellipse cx="400" cy="238" rx="7" ry="5" fill="' + INK + '" />' +
            '</g>' +
            renderFace(mood, 400, 224, idPrefix, 'cozy') +
            // 可愛小雀斑
            '<g fill="' + INK_SOFT + '" opacity="0.6">' +
            '<circle cx="372" cy="238" r="1.6" /><circle cx="378" cy="242" r="1.4" />' +
            '<circle cx="428" cy="238" r="1.6" /><circle cx="422" cy="242" r="1.4" />' +
            '</g>';
        } else {
          // 變體 0：暖棕捲毛泰迪熊（頭頂一撮捲毛、圓潤臉頰）
          bodyMarkup =
            '<g ' + f + '>' +
            '<circle cx="354" cy="184" r="20" fill="#CFAF92" ' + s + ' />' +
            '<circle cx="354" cy="184" r="10" fill="#E5CCB5" />' +
            '<circle cx="446" cy="184" r="20" fill="#CFAF92" ' + s + ' />' +
            '<circle cx="446" cy="184" r="10" fill="#E5CCB5" />' +
            '<ellipse cx="400" cy="314" rx="58" ry="52" fill="#CFAF92" ' + s + ' />' +
            '<ellipse cx="400" cy="318" rx="34" ry="30" fill="#EDE0D1" />' +
            '<circle cx="400" cy="230" r="56" fill="#CFAF92" ' + s + ' />' +
            // 頭頂一撮可愛捲毛
            '<path d="M394 176 Q400 162 412 172 Q406 180 398 178" fill="#CFAF92" ' + s + ' />' +
            '<ellipse cx="400" cy="244" rx="20" ry="14" fill="#EDE0D1" />' +
            '<ellipse cx="400" cy="238" rx="7" ry="5" fill="' + INK + '" />' +
            '</g>' +
            renderFace(mood, 400, 224, idPrefix, 'cozy');
        }
        break;
    }

    var furFilterStyle =
      'filter: hue-rotate(' + variation.hue + 'deg) saturate(' + variation.sat + ') brightness(' + variation.bri + ');';
    var bodyScaleTransform =
      'translate(400, 275) scale(' + variation.sx + ', ' + variation.sy + ') translate(-400, -275)';
    var poseClassAttr = poseMeta.cls ? ' class="' + poseMeta.cls + '"' : '';
    var poseTransformAttr = poseMeta.transform ? ' transform="' + poseMeta.transform + '"' : '';

    return (
      '<g' + poseClassAttr + poseTransformAttr + ' data-pose="' + pose + '">' +
      '  <g transform="' + bodyScaleTransform + '">' +
      '    <g style="' + furFilterStyle + '">' +
      bodyMarkup +
      renderHeroLimbs(heroId, pose, idPrefix) +
      '    </g>' +
      renderHeroOutfit(heroId, bookNumber, text, category, idPrefix) +
      '  </g>' +
      '</g>'
    );
  }

  /**
   * 繪製 25 種可愛水彩道具（放在主角右側 x≈560, y≈270）
   */
  function renderProp(prop, idPrefix) {
    if (!prop || prop === 'none') return '';
    var s = 'stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
    var inner = '';

    switch (prop) {
      case 'toothbrush':
        inner =
          '<rect x="530" y="255" width="74" height="12" rx="6" fill="#A9C8D9" ' + s + ' />' +
          '<rect x="582" y="242" width="22" height="14" rx="4" fill="#FFFDF8" ' + s + ' />';
        break;
      case 'soap':
        inner =
          '<rect x="536" y="256" width="58" height="36" rx="16" fill="#EBC5C0" ' + s + ' />' +
          '<circle cx="598" cy="242" r="10" fill="#FFFDF8" opacity="0.8" stroke="#A9C8D9" stroke-width="2" />';
        break;
      case 'cup':
        inner =
          '<rect x="542" y="250" width="44" height="48" rx="10" fill="#BDD4C3" ' + s + ' />' +
          '<path d="M586 260 Q602 260 602 274 Q602 288 586 288" fill="none" stroke="' + INK + '" stroke-width="3" />';
        break;
      case 'bowl':
        inner =
          '<path d="M530 270 Q564 316 598 270 Z" fill="#E9C7A6" ' + s + ' />' +
          '<ellipse cx="564" cy="270" rx="34" ry="8" fill="#FAF2E4" ' + s + ' />';
        break;
      case 'apple':
        inner =
          '<circle cx="564" cy="276" r="24" fill="#DC9288" ' + s + ' />' +
          '<path d="M564 252 Q570 238 580 242" fill="none" stroke="' + INK + '" stroke-width="2.5" />' +
          '<ellipse cx="576" cy="246" rx="9" ry="5" fill="#9EB894" ' + s + ' />';
        break;
      case 'carrot':
        inner =
          '<polygon points="548,256 582,256 565,308" fill="#E5A272" ' + s + ' />' +
          '<path d="M565 256 L556 240 M565 256 L574 240" stroke="#92B088" stroke-width="3.5" stroke-linecap="round" />';
        break;
      case 'umbrella':
        inner =
          '<path d="M524 268 Q564 222 604 268 Z" fill="#D8A7B1" ' + s + ' />' +
          '<path d="M564 268 L564 308 Q564 318 554 316" fill="none" stroke="' + INK + '" stroke-width="3" />';
        break;
      case 'ball':
        inner =
          '<circle cx="564" cy="276" r="26" fill="#EED391" ' + s + ' />' +
          '<path d="M542 264 Q564 276 586 264" fill="none" stroke="#D99B78" stroke-width="3" />';
        break;
      case 'blocks':
        inner =
          '<rect x="536" y="272" width="28" height="28" rx="6" fill="#E6B8A2" ' + s + ' />' +
          '<rect x="568" y="272" width="28" height="28" rx="6" fill="#B8CEBF" ' + s + ' />' +
          '<rect x="552" y="242" width="28" height="28" rx="6" fill="#C4D4E0" ' + s + ' />';
        break;
      case 'book':
        inner =
          '<rect x="534" y="252" width="60" height="44" rx="6" fill="#C9D8C5" ' + s + ' />' +
          '<line x1="564" y1="252" x2="564" y2="296" stroke="' + INK + '" stroke-width="2.5" />';
        break;
      case 'flower':
        inner =
          '<line x1="564" y1="274" x2="564" y2="312" stroke="#8FA986" stroke-width="3.5" />' +
          '<circle cx="564" cy="252" r="11" fill="#EBB8B0" ' + s + ' />' +
          '<circle cx="550" cy="264" r="11" fill="#EBB8B0" ' + s + ' />' +
          '<circle cx="578" cy="264" r="11" fill="#EBB8B0" ' + s + ' />' +
          '<circle cx="564" cy="264" r="9" fill="#F2DC96" ' + s + ' />';
        break;
      case 'butterfly':
        inner =
          '<ellipse cx="550" cy="262" rx="16" ry="12" fill="#DEC2DF" ' + s + ' />' +
          '<ellipse cx="578" cy="262" rx="16" ry="12" fill="#DEC2DF" ' + s + ' />' +
          '<ellipse cx="564" cy="266" rx="4" ry="16" fill="' + INK + '" />';
        break;
      case 'sun':
        inner = '<circle cx="564" cy="264" r="24" fill="#F4DA92" ' + s + ' />';
        break;
      case 'moon':
        inner =
          '<circle cx="564" cy="264" r="24" fill="#F2E0A6" ' + s + ' />' +
          '<circle cx="574" cy="258" r="18" fill="#FAF6EE" />';
        break;
      case 'rainbow':
        inner =
          '<path d="M524 294 A40 40 0 0 1 604 294" fill="none" stroke="#E2A49A" stroke-width="8" />' +
          '<path d="M532 294 A32 32 0 0 1 596 294" fill="none" stroke="#F0D796" stroke-width="8" />' +
          '<path d="M540 294 A24 24 0 0 1 588 294" fill="none" stroke="#B5CFB8" stroke-width="8" />';
        break;
      case 'balloon':
        inner =
          '<ellipse cx="564" cy="250" rx="22" ry="28" fill="#E8B4A8" ' + s + ' />' +
          '<path d="M564 278 Q558 298 566 314" fill="none" stroke="' + INK_SOFT + '" stroke-width="2" />';
        break;
      case 'blanket':
        inner =
          '<rect x="530" y="256" width="68" height="42" rx="12" fill="#D5C8DF" ' + s + ' />' +
          '<line x1="530" y1="276" x2="598" y2="276" stroke="#FAF6EE" stroke-width="3" stroke-dasharray="8 6" />';
        break;
      case 'shoes':
        inner =
          '<ellipse cx="550" cy="290" rx="18" ry="11" fill="#D8A794" ' + s + ' />' +
          '<ellipse cx="584" cy="290" rx="18" ry="11" fill="#D8A794" ' + s + ' />';
        break;
      case 'seed':
        inner =
          '<ellipse cx="564" cy="284" rx="14" ry="18" fill="#C4A484" ' + s + ' />' +
          '<path d="M564 266 Q574 248 586 254" fill="none" stroke="#8FA986" stroke-width="3.5" />';
        break;
      case 'heart':
        inner = '<path d="M564 294 C534 274 534 246 552 246 C560 246 564 254 564 254 C564 254 568 246 576 246 C594 246 594 274 564 294 Z" fill="#E5A29B" ' + s + ' />';
        break;
      case 'leaf':
        inner =
          '<path d="M542 288 Q544 248 586 248 Q584 288 542 288 Z" fill="#A5C09B" ' + s + ' />' +
          '<line x1="544" y1="286" x2="580" y2="254" stroke="' + INK_SOFT + '" stroke-width="2" />';
        break;
      case 'gift':
        inner =
          '<rect x="538" y="256" width="52" height="44" rx="8" fill="#E8C6B0" ' + s + ' />' +
          '<line x1="564" y1="256" x2="564" y2="300" stroke="#D48B7B" stroke-width="6" />' +
          '<line x1="538" y1="278" x2="590" y2="278" stroke="#D48B7B" stroke-width="6" />';
        break;
      case 'music':
        inner =
          '<circle cx="552" cy="286" r="10" fill="#B8C8DC" ' + s + ' />' +
          '<circle cx="580" cy="280" r="10" fill="#B8C8DC" ' + s + ' />' +
          '<path d="M562 286 L562 246 L590 240 L590 280" fill="none" stroke="' + INK + '" stroke-width="3" />';
        break;
      case 'star_prop':
      default:
        inner = '<polygon points="564,242 572,262 594,264 577,278 582,298 564,286 546,298 551,278 534,264 556,262" fill="#F3DC92" ' + s + ' />';
        break;
    }

    return '<g class="svg-prop-float" filter="url(#' + idPrefix + '-wc-brush)">' + inner + '</g>';
  }

  /**
   * 依內文關鍵字動態繪製專屬劇情特效層
   */
  function renderStoryEffects(text, idPrefix) {
    if (!text || typeof text !== 'string') return '';
    var layers = '';

    // 1. 雨天與水窪特效
    if (/雨|滴答|傘|水窪/.test(text)) {
      layers +=
        '<g class="story-fx-rain" opacity="0.72">' +
        '  <g stroke="#8FB0C2" stroke-width="2.2" stroke-linecap="round">' +
        '    <line x1="95" y1="65" x2="82" y2="102" />' +
        '    <line x1="175" y1="45" x2="162" y2="82" />' +
        '    <line x1="285" y1="75" x2="272" y2="112" />' +
        '    <line x1="430" y1="55" x2="417" y2="92" />' +
        '    <line x1="560" y1="70" x2="547" y2="107" />' +
        '    <line x1="690" y1="50" x2="677" y2="87" />' +
        '    <line x1="130" y1="150" x2="118" y2="184" />' +
        '    <line x1="640" y1="145" x2="628" y2="179" />' +
        '  </g>' +
        '  <ellipse cx="180" cy="405" rx="58" ry="11" fill="#A9C6D4" opacity="0.55" />' +
        '  <ellipse cx="180" cy="405" rx="34" ry="6" fill="none" stroke="#FFFDF8" stroke-width="1.6" opacity="0.8" />' +
        '  <ellipse cx="625" cy="412" rx="48" ry="9" fill="#A9C6D4" opacity="0.5" />' +
        '  <ellipse cx="625" cy="412" rx="24" ry="4.5" fill="none" stroke="#FFFDF8" stroke-width="1.5" opacity="0.75" />' +
        '</g>';
    }

    // 2. 泡泡與洗澡刷牙特效（帶緩慢上升動畫）
    if (/泡泡|洗|澡|刷牙/.test(text)) {
      layers +=
        '<g class="story-fx-bubbles">' +
        '  <g opacity="0.78">' +
        '    <animateTransform attributeName="transform" type="translate" values="0,8; 0,-14; 0,8" dur="4.6s" repeatCount="indefinite" />' +
        '    <circle cx="115" cy="180" r="24" fill="#E3F2F8" fill-opacity="0.55" stroke="#A8CEDE" stroke-width="2" />' +
        '    <circle cx="107" cy="171" r="5" fill="#FFFFFF" opacity="0.85" />' +
        '    <circle cx="155" cy="128" r="14" fill="#F5E6F2" fill-opacity="0.55" stroke="#CFAEC8" stroke-width="1.6" />' +
        '    <circle cx="670" cy="165" r="28" fill="#E3F2F8" fill-opacity="0.55" stroke="#A8CEDE" stroke-width="2" />' +
        '    <circle cx="660" cy="154" r="6" fill="#FFFFFF" opacity="0.85" />' +
        '    <circle cx="625" cy="115" r="16" fill="#E8F4EC" fill-opacity="0.55" stroke="#A9CEB6" stroke-width="1.6" />' +
        '    <circle cx="715" cy="235" r="12" fill="#FFF2E2" fill-opacity="0.6" stroke="#DEC0A2" stroke-width="1.5" />' +
        '    <circle cx="88" cy="255" r="11" fill="#E3F2F8" fill-opacity="0.6" stroke="#A8CEDE" stroke-width="1.5" />' +
        '  </g>' +
        '</g>';
    }

    // 3. 晚安睡眠與夢境星光特效
    if (/睡|晚安|被|夢|月亮|星/.test(text)) {
      layers +=
        '<g class="story-fx-sleep">' +
        '  <circle cx="690" cy="86" r="58" fill="url(#' + idPrefix + '-sun-glow)" opacity="0.65" />' +
        '  <path d="M695 54 A28 28 0 1 0 718 98 A22 22 0 1 1 695 54 Z" fill="#F4DF9B" stroke="' + INK_SOFT + '" stroke-width="1.8" />' +
        '  <g fill="#F3DC92" opacity="0.88">' +
        '    <circle cx="120" cy="82" r="3.5" /><circle cx="185" cy="58" r="2.5" />' +
        '    <circle cx="290" cy="70" r="3" /><circle cx="525" cy="64" r="3.2" />' +
        '    <circle cx="605" cy="95" r="2.6" />' +
        '    <polygon points="150,104 153,111 160,112 155,117 156,124 150,120 144,124 145,117 140,112 147,111" />' +
        '    <polygon points="575,54 577,60 583,61 578,65 580,71 575,67 570,71 572,65 567,61 573,60" />' +
        '  </g>' +
        // 溫馨拼布小被子邊角
        '  <path d="M0 405 Q110 382 225 412 L225 450 L0 450 Z" fill="#E8D2C5" stroke="' + INK_SOFT + '" stroke-width="2" opacity="0.88" />' +
        '  <path d="M22 422 L75 415 L75 446 L22 446 Z" fill="#D5DFCE" opacity="0.7" />' +
        '  <path d="M90 415 L145 418 L145 446 L90 446 Z" fill="#D9E2EC" opacity="0.7" />' +
        '</g>';
    }

    // 4. 美食與餐桌熱氣特效
    if (/吃|飯|湯|蘋果|麵包|點心|菜/.test(text)) {
      layers +=
        '<g class="story-fx-food">' +
        '  <path d="M520 392 Q645 376 775 394 L775 450 L520 450 Z" fill="#D4B596" stroke="' + INK_SOFT + '" stroke-width="2.2" />' +
        '  <ellipse cx="655" cy="396" rx="46" ry="12" fill="#FFFDF8" stroke="' + INK_SOFT + '" stroke-width="2" />' +
        '  <path d="M625 392 Q655 365 685 392 Z" fill="#E9C79B" stroke="' + INK_SOFT + '" stroke-width="1.8" />' +
        // 柔和熱氣弧線
        '  <g fill="none" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round" opacity="0.78">' +
        '    <path d="M640 364 Q634 350 642 338" />' +
        '    <path d="M656 360 Q662 345 654 332" />' +
        '    <path d="M672 365 Q666 352 674 340" />' +
        '  </g>' +
        '</g>';
    }

    // 5. 跳躍運動與動感弧線特效
    if (/跳|跑|操|平衡|動/.test(text)) {
      layers +=
        '<g class="story-fx-motion" opacity="0.82">' +
        '  <path d="M90 315 Q130 265 180 285" fill="none" stroke="#D9A78B" stroke-width="2.8" stroke-dasharray="6 6" stroke-linecap="round" />' +
        '  <path d="M620 275 Q670 235 720 265" fill="none" stroke="#9EB89B" stroke-width="2.8" stroke-dasharray="6 6" stroke-linecap="round" />' +
        '  <polygon points="122,250 126,260 136,261 128,268 130,278 122,272 114,278 116,268 108,261 118,260" fill="#F2D78B" />' +
        '  <polygon points="688,220 691,228 699,229 693,234 695,242 688,237 681,242 683,234 677,229 685,228" fill="#E8B0A4" />' +
        '</g>';
    }

    // 6. 唱歌音樂與音符特效
    if (/唱|歌|拍|鼓|鈴|音樂/.test(text)) {
      layers +=
        '<g class="story-fx-music" opacity="0.86">' +
        '  <g transform="translate(115, 118)">' +
        '    <circle cx="0" cy="24" r="7.5" fill="#E5A99B" stroke="' + INK_SOFT + '" stroke-width="1.6" />' +
        '    <path d="M7 24 L7 0 L24 -5 L24 19" fill="none" stroke="' + INK_SOFT + '" stroke-width="2.4" stroke-linecap="round" />' +
        '    <circle cx="17" cy="19" r="7.5" fill="#B5C9DC" stroke="' + INK_SOFT + '" stroke-width="1.6" />' +
        '  </g>' +
        '  <g transform="translate(650, 108) rotate(8)">' +
        '    <circle cx="0" cy="20" r="6.5" fill="#EED492" stroke="' + INK_SOFT + '" stroke-width="1.6" />' +
        '    <path d="M6 20 L6 -4 Q18 -2 20 8" fill="none" stroke="' + INK_SOFT + '" stroke-width="2.4" stroke-linecap="round" />' +
        '  </g>' +
        '</g>';
    }

    // 7. 形狀與顏色認知特效
    if (/圓形|方形|三角形|紅|黃|藍|綠|紫|橘/.test(text)) {
      layers +=
        '<g class="story-fx-shapes" opacity="0.72">' +
        '  <circle cx="96" cy="118" r="18" fill="#E8A99D" filter="url(#' + idPrefix + '-wc-brush)" />' +
        '  <rect x="678" y="96" width="32" height="32" rx="6" fill="#B6CEE0" transform="rotate(12 694 112)" filter="url(#' + idPrefix + '-wc-brush)" />' +
        '  <polygon points="712,175 734,210 690,210" fill="#F0D896" filter="url(#' + idPrefix + '-wc-brush)" />' +
        '  <circle cx="128" cy="162" r="10" fill="#C7DFB9" />' +
        '  <circle cx="655" cy="156" r="9" fill="#D8C2DF" />' +
        '</g>';
    }

    // 8. 花草樹木與季節風特效
    if (/花|葉|樹|風|春|夏|秋|冬/.test(text)) {
      layers +=
        '<g class="story-fx-nature" opacity="0.82">' +
        // 飄落花瓣與金黃落葉
        '  <ellipse cx="145" cy="135" rx="9" ry="5" fill="#EBB8B0" transform="rotate(-24 145 135)" />' +
        '  <ellipse cx="245" cy="95" rx="8" ry="4.5" fill="#E6C588" transform="rotate(18 245 95)" />' +
        '  <ellipse cx="615" cy="128" rx="9" ry="5" fill="#A9C49E" transform="rotate(-15 615 128)" />' +
        '  <ellipse cx="695" cy="182" rx="8" ry="4.5" fill="#EBB8B0" transform="rotate(28 695 182)" />' +
        // 手繪前景草叢
        '  <path d="M18 450 Q26 408 42 420 Q52 396 66 422 Q78 405 92 450 Z" fill="#AEC69F" opacity="0.85" />' +
        '  <path d="M708 450 Q722 406 736 420 Q748 394 762 422 Q774 408 788 450 Z" fill="#AEC69F" opacity="0.85" />' +
        '</g>';
    }

    return layers;
  }

  /**
   * 依分鏡構圖 (0~4) 繪製專屬前景與空間裝飾
   */
  function renderLayoutDecor(layoutIdx, idPrefix) {
    // 僅保留極淡柔和光暈，移除所有不明虛線弧線、懸空方塊與突兀色塊
    switch (layoutIdx) {
      case 0:
        return '<circle cx="525" cy="295" r="76" fill="#FFFDF8" opacity="0.28" filter="url(#' + idPrefix + '-wc-wash)" />';
      case 2:
        return '<circle cx="385" cy="280" r="150" fill="#FFFDF8" opacity="0.32" filter="url(#' + idPrefix + '-wc-wash)" />';
      case 1:
      case 3:
      case 4:
      default:
        return '<circle cx="400" cy="240" r="120" fill="#FFFDF8" opacity="0.2" filter="url(#' + idPrefix + '-wc-wash)" />';
    }
  }

  /**
   * 依書籍分類繪製封面徽章角落小圖示
   */
  function renderCategoryCornerBadge(category) {
    var cat = String(category || '');
    if (/生活|習慣|habit/i.test(cat)) {
      // 生活習慣 = 泡泡星
      return (
        '<g transform="translate(510, 146)">' +
        '  <circle cx="0" cy="0" r="16" fill="#E2F1F7" stroke="#9FC3D4" stroke-width="2" />' +
        '  <circle cx="-5" cy="-5" r="4" fill="#FFFFFF" />' +
        '  <polygon points="18,-14 21,-7 28,-6 23,-1 24,6 18,2 12,6 13,-1 8,-6 15,-7" fill="#F3DC92" stroke="' + INK_SOFT + '" stroke-width="1.2" />' +
        '</g>'
      );
    }
    if (/情緒|情感|emotion/i.test(cat)) {
      // 情緒 = 小愛心
      return (
        '<g transform="translate(512, 148)">' +
        '  <path d="M0 14 C-18 2 -18 -14 -7 -14 C-2 -14 0 -9 0 -9 C0 -9 2 -14 7 -14 C18 -14 18 2 0 14 Z" fill="#E8A49C" stroke="' + INK_SOFT + '" stroke-width="1.8" />' +
        '  <circle cx="-5" cy="-6" r="2.5" fill="#FFFDF8" opacity="0.8" />' +
        '</g>'
      );
    }
    if (/認知|交通|車|cognitive|transport/i.test(cat)) {
      // 認知交通 = 小旗子
      return (
        '<g transform="translate(508, 134)">' +
        '  <line x1="0" y1="0" x2="0" y2="32" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round" />' +
        '  <polygon points="2,2 28,11 2,20" fill="#E8B878" stroke="' + INK_SOFT + '" stroke-width="1.6" />' +
        '</g>'
      );
    }
    if (/自然|動物|nature|animal/i.test(cat)) {
      // 自然動物 = 小樹葉
      return (
        '<g transform="translate(512, 148)">' +
        '  <path d="M-12 10 Q-12 -12 12 -12 Q12 10 -12 10 Z" fill="#A5C29B" stroke="' + INK_SOFT + '" stroke-width="1.8" />' +
        '  <line x1="-10" y1="8" x2="8" y2="-8" stroke="' + INK_SOFT + '" stroke-width="1.6" />' +
        '</g>'
      );
    }
    // 預設小星星
    return (
      '<g transform="translate(512, 146)">' +
      '  <polygon points="0,-14 4,-4 15,-3 7,4 9,15 0,9 -9,15 -7,4 -15,-3 -4,-4" fill="#F3DC92" stroke="' + INK_SOFT + '" stroke-width="1.5" />' +
      '</g>'
    );
  }

  /**
   * 取得角色與道具群組的媒材濾鏡屬性（避免 wc-wash 高斯模糊過度影響角色辨識）
   */
  function getContentFilterAttr(artStyle, idPrefix) {
    if (!artStyle || !artStyle.filterId || artStyle.filterId === 'none') {
      return '';
    }
    if (artStyle.filterId === 'wc-wash') {
      return ' filter="url(#' + idPrefix + '-wc-brush)"';
    }
    return ' filter="url(#' + idPrefix + '-' + artStyle.filterId + ')"';
  }

  /**
   * 依流派渲染內頁場景（800x450）的專屬畫紙色調、媒材邊框與裝飾層
   */
  function renderStyleFrameScene(artStyle, idPrefix) {
    var st = artStyle || ART_STYLES[0];
    var accent = st.accent || INK_SOFT;
    var tint = st.paperTint || '#FAF5E8';

    // 乾淨不干擾主體的柔和繪本細內框＋極淡畫紙底色覆蓋（徹底移除橫切畫面的橢圓框、粗線框與雜亂角落裝飾）
    return (
      '<g class="svg-art-style-layer" data-style="' + st.id + '" pointer-events="none">' +
      '<rect x="0" y="0" width="800" height="450" fill="' + tint + '" opacity="0.1" />' +
      '<rect x="14" y="14" width="772" height="422" rx="18" fill="none" stroke="' + accent + '" stroke-width="1.8" opacity="0.42" />' +
      '</g>'
    );
  }

  /**
   * 依流派渲染書架封面徽章（viewBox 220 100 360 320）的專屬媒材畫框與裝飾
   */
  function renderStyleFrameCover(artStyle, idPrefix, badgeBg) {
    var st = artStyle || ART_STYLES[0];
    var accent = st.accent || INK_SOFT;
    var tint = st.paperTint || '#FAF5E8';

    switch (st.frameType) {
      case 'oval-vintage':
        return (
          '<ellipse cx="400" cy="262" rx="142" ry="128" fill="' + badgeBg + '" opacity="0.4" filter="url(#' + idPrefix + '-wc-wash)" />' +
          '<ellipse cx="400" cy="262" rx="134" ry="122" fill="' + tint + '" stroke="' + accent + '" stroke-width="2.6" />' +
          '<ellipse cx="400" cy="262" rx="124" ry="112" fill="none" stroke="' + accent + '" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65" />'
        );

      case 'torn-collage':
        return (
          '<rect x="272" y="138" width="256" height="248" rx="12" fill="' + accent + '" opacity="0.26" transform="rotate(-4 400 262)" filter="url(#' + idPrefix + '-paper-shadow)" />' +
          '<rect x="276" y="142" width="248" height="240" rx="16" fill="' + tint + '" stroke="' + accent + '" stroke-width="2.4" filter="url(#' + idPrefix + '-paper-shadow)" />'
        );

      case 'felt-stitch':
      case 'patchwork':
        return (
          '<rect x="270" y="134" width="260" height="256" rx="34" fill="' + tint + '" stroke="' + accent + '" stroke-width="3.2" stroke-dasharray="10 7" stroke-linecap="round" />' +
          '<circle cx="294" cy="158" r="8" fill="' + accent + '" opacity="0.72" />' +
          '<circle cx="506" cy="158" r="8" fill="' + accent + '" opacity="0.72" />'
        );

      case 'paper-cut':
        return (
          '<circle cx="400" cy="264" r="140" fill="' + accent + '" opacity="0.24" filter="url(#' + idPrefix + '-paper-shadow)" />' +
          '<circle cx="400" cy="262" r="130" fill="' + tint + '" stroke="' + accent + '" stroke-width="2.6" filter="url(#' + idPrefix + '-paper-shadow)" />' +
          '<circle cx="400" cy="262" r="118" fill="' + badgeBg + '" opacity="0.28" />'
        );

      case 'lamp-glow':
        return (
          '<circle cx="400" cy="262" r="148" fill="url(#' + idPrefix + '-sun-glow)" opacity="0.85" />' +
          '<circle cx="400" cy="262" r="128" fill="' + tint + '" stroke="' + accent + '" stroke-width="2.4" stroke-dasharray="3 6" />'
        );

      case 'woodblock':
      case 'gouache-mat':
        return (
          '<rect x="272" y="136" width="256" height="252" rx="18" fill="' + tint + '" stroke="' + accent + '" stroke-width="6" opacity="0.85" />' +
          '<rect x="282" y="146" width="236" height="232" rx="12" fill="' + badgeBg + '" opacity="0.26" />'
        );

      case 'dot-play':
        return (
          '<circle cx="400" cy="262" r="136" fill="none" stroke="' + accent + '" stroke-width="3.2" stroke-dasharray="2 11" stroke-linecap="round" opacity="0.75" />' +
          '<circle cx="400" cy="262" r="126" fill="' + tint + '" stroke="' + accent + '" stroke-width="1.8" />' +
          '<circle cx="292" cy="364" r="9" fill="' + accent + '" opacity="0.45" />' +
          '<circle cx="512" cy="356" r="7" fill="' + accent + '" opacity="0.45" />'
        );

      case 'vintage-arch':
        return (
          '<path d="M276 384 V230 Q276 132 400 132 Q524 132 524 230 V384 Z" fill="' + tint + '" stroke="' + accent + '" stroke-width="2.6" />' +
          '<path d="M286 376 V234 Q286 144 400 144 Q514 144 514 234 V376 Z" fill="none" stroke="' + accent + '" stroke-width="1.2" opacity="0.55" />'
        );

      case 'minimal-clean':
      case 'pen-margin':
      case 'washi-ink':
        return (
          '<rect x="276" y="138" width="248" height="248" rx="10" fill="' + tint + '" stroke="' + accent + '" stroke-width="1.8" />' +
          '<rect x="284" y="146" width="232" height="232" rx="6" fill="none" stroke="' + accent + '" stroke-width="1" opacity="0.5" />'
        );

      case 'crayon-frame':
      case 'chalk-soft':
      case 'pencil-sketch':
      case 'field-notes':
      case 'botanical-border':
      case 'folk-corner':
      case 'watercolor-wash':
      case 'stamp-edge':
      default:
        return (
          '<circle cx="400" cy="264" r="144" fill="' + badgeBg + '" opacity="0.45" filter="url(#' + idPrefix + '-wc-wash)" />' +
          '<circle cx="400" cy="262" r="128" fill="' + tint + '" stroke="' + accent + '" stroke-width="2.6" filter="url(#' + idPrefix + '-wc-brush)" />' +
          '<circle cx="400" cy="262" r="120" fill="' + badgeBg + '" opacity="0.3" />' +
          '<circle cx="400" cy="262" r="136" fill="none" stroke="' + accent + '" stroke-width="1.8" stroke-dasharray="6 6" opacity="0.62" />'
        );
    }
  }

  var uidCounter = 0;

  var StoryIllustrations = {
    ART_STYLES: ART_STYLES,

    /**
     * 依書號取得對應的繪本流派物件（1~25 循環）
     * @param {number|string} bookNumber
     * @returns {Object}
     */
    getArtStyle: getArtStyle,

    /**
     * 渲染完整互動水彩插畫場景（支援 25 種繪本流派、5 種分鏡構圖、自訂底色與劇情特效層）
     * @param {Object} sceneData - { hero, scene, prop, mood, bg, pageIndex, totalPages, text, category, style, bookNumber }
     */
    renderScene: function (sceneData) {
      var p = sceneData || {};
      var idPrefix = 'sc' + (++uidCounter);
      var scene = p.scene || 'meadow';
      var hero = p.hero || 'bear';
      var mood = p.mood || 'happy';
      var prop = p.prop || 'none';
      var layoutIdx = Math.abs(parseInt(p.pageIndex, 10) || 0) % 5;
      var artStyle = getArtStyle(p.bookNumber || p.number || 1);
      var contentFilterAttr = getContentFilterAttr(artStyle, idPrefix);

      // 依 5 種分鏡決定主角與道具位置（道具落在自然地面高度 y≈298~320）
      var heroTransform = '';
      var propTransform = '';

      switch (layoutIdx) {
        case 0:
          // 開場中景：主角左側，道具自然落於右側地面
          heroTransform = 'translate(240, 276) scale(0.96) translate(-400, -265)';
          propTransform = 'translate(530, 312) scale(1.12) translate(-564, -275)';
          break;
        case 1:
          // 行進探索：主角右側面向左，道具自然落於左側地面
          heroTransform = 'translate(545, 276) scale(-0.96, 0.96) translate(-400, -265)';
          propTransform = 'translate(230, 312) scale(1.08) translate(-564, -275)';
          break;
        case 2:
          // 溫馨特寫：主角放大 1.2 倍居中偏下
          heroTransform = 'translate(385, 294) scale(1.2) translate(-400, -265)';
          propTransform = 'translate(580, 305) scale(1.04) translate(-564, -275)';
          break;
        case 3:
          // 開闊繪本遠景：主角縮小 0.78 倍漫步下方
          heroTransform = 'translate(305, 322) scale(0.78) translate(-400, -265)';
          propTransform = 'translate(490, 320) scale(0.86) translate(-564, -275)';
          break;
        case 4:
        default:
          // 活潑對角構圖：主角中央偏左輕躍傾斜
          heroTransform = 'translate(335, 260) rotate(-5) scale(0.96) translate(-400, -265)';
          propTransform = 'translate(560, 298) rotate(5) scale(1.06) translate(-564, -275)';
          break;
      }

      // 避免 morning / sky 場景已有太陽時又重複畫出懸空黃圓球
      var skipSunProp = prop === 'sun' && (scene === 'morning' || scene === 'sky');
      var propMarkup = prop && prop !== 'none' && !skipSunProp
        ? '<g transform="' + propTransform + '">' + renderProp(prop, idPrefix) + '</g>'
        : '';

      return (
        '<svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="故事插畫（' + artStyle.name + '）">' +
        buildDefs(idPrefix) +
        renderSceneBackground(scene, idPrefix, p.bg) +
        renderLayoutDecor(layoutIdx, idPrefix) +
        '<g' + contentFilterAttr + '>' +
        '  <g class="svg-hero-group" transform="' + heroTransform + '">' +
        // 地面陰影直接綁定於主角群組底層，確保任何分鏡平移縮放皆緊貼腳底
        '    <ellipse cx="400" cy="368" rx="68" ry="15" fill="url(#' + idPrefix + '-ground-shadow)" opacity="0.82" />' +
        renderHeroShape(hero, mood, idPrefix, {
          bookNumber: p.bookNumber || p.number || 1,
          pageIndex: p.pageIndex || 0,
          text: p.text || '',
          category: p.category || '',
          isCover: false
        }) +
        '  </g>' +
        propMarkup +
        '</g>' +
        renderStoryEffects(p.text, idPrefix) +
        // 乾淨柔和繪本細內框與極淡畫紙底色覆蓋
        renderStyleFrameScene(artStyle, idPrefix) +
        // 溫潤水彩紙張微顆粒覆蓋層
        '<rect x="0" y="0" width="800" height="450" fill="' + artStyle.paperTint + '" filter="url(#' + idPrefix + '-paper-grain)" pointer-events="none" />' +
        '</svg>'
      );
    },

    /**
     * 渲染書架封面用的乾淨柔和繪本水彩圓徽章
     * @param {string} heroId
     * @param {Object} [book] - 可選書籍資訊 { number, category, bg, title }
     */
    renderCoverHero: function (heroId, book) {
      var idPrefix = 'cv' + (++uidCounter);
      var b = book || {};
      var badgeBg = b.bg || '#EFE7DA';
      var artStyle = getArtStyle(b.number || b.bookNumber || 1);
      var accent = artStyle.accent || INK_SOFT;
      var tint = artStyle.paperTint || '#FAF5E8';
      var contentFilterAttr = getContentFilterAttr(artStyle, idPrefix);

      return (
        '<svg viewBox="220 100 360 320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        buildDefs(idPrefix) +
        '<defs>' +
        '  <clipPath id="' + idPrefix + '-badge-clip">' +
        '    <circle cx="400" cy="262" r="122" />' +
        '  </clipPath>' +
        '</defs>' +
        // 乾淨柔和的水彩圓底＋微淡虛線圓環（移除壓線徽章與遮腳葉枝）
        '<circle cx="400" cy="262" r="138" fill="' + badgeBg + '" opacity="0.38" filter="url(#' + idPrefix + '-wc-wash)" />' +
        '<circle cx="400" cy="262" r="124" fill="' + tint + '" stroke="' + accent + '" stroke-width="2" opacity="0.96" />' +
        '<circle cx="400" cy="262" r="118" fill="' + badgeBg + '" opacity="0.24" />' +
        '<circle cx="400" cy="262" r="133" fill="none" stroke="' + accent + '" stroke-width="1.4" stroke-dasharray="5 6" opacity="0.48" />' +
        // 主角居中特寫（套用流派媒材濾鏡）
        '<g clip-path="url(#' + idPrefix + '-badge-clip)"' + contentFilterAttr + '>' +
        '  <g class="svg-hero-group" transform="translate(400, 272) scale(1.12) translate(-400, -260)">' +
        renderHeroShape(heroId || 'bear', 'happy', idPrefix, {
          bookNumber: b.number || b.bookNumber || 1,
          pageIndex: 0,
          text: b.title || '',
          category: b.category || '',
          isCover: true
        }) +
        '  </g>' +
        '</g>' +
        '</svg>'
      );
    }
  };

  global.StoryIllustrations = StoryIllustrations;
})(window);
