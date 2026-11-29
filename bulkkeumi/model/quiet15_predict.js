// quiet15 모델 — 브라우저에서 바로 쓰는 예측 함수 (PPSD '불끄미' F-04용)
// 사용: const ps = predictDay(rows, MODEL)  // rows = 한 구간의 턴 배열 [{light, motion}, ...] (시간 순서)
// MODEL = quiet15_model.json 내용(fetch 또는 import)
export function predictDay(rows, MODEL) {
  const out = [];
  let since = 120, recent = [];
  for (const r of rows) {
    since = r.motion > 0 ? 0 : Math.min(since + 5, 120);
    recent.push(r.motion); if (recent.length > 6) recent.shift();
    if (r.light < MODEL.light_on) { out.push(null); continue; }   // 불 꺼진 턴은 예측 안 함
    const x = {
      lm_now: Math.log1p(r.motion),
      lm_30: Math.log1p(recent.reduce((a, b) => a + b, 0)),
      min_since_motion: since,
    };
    let z = MODEL.intercept;
    for (const f of MODEL.features) z += MODEL.coef[f] * (x[f] - MODEL.mean[f]) / MODEL.scale[f];
    out.push(1 / (1 + Math.exp(-z)));                             // p_quiet15
  }
  return out;   // p >= MODEL.threshold 이면 도깨비
}
