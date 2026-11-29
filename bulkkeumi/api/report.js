// Vercel 서버 함수 · F-03 결산 멘트
// API 키는 코드에 쓰지 않고 Vercel 환경 변수 ANTHROPIC_API_KEY 에만 둔다.
const hourKo = h => h === 0 ? '밤 12시' : h < 12 ? `오전 ${h}시` : h === 12 ? '낮 12시' : `오후 ${h - 12}시`;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { day, litH, stillH, count, busy } = req.body || {};
  const nums = [day, litH, stillH, count, busy];
  if (!nums.every(n => typeof n === 'number' && isFinite(n) && n >= 0 && n <= 1000) || busy > 23)
    return res.status(400).json({ error: 'bad numbers' });

  const prompt = `너는 학교 과학실을 의인화한 플라스크 캐릭터 "과학실이"야. 옛날 RPG 게임 NPC처럼 학생에게 반말로 짧고 귀엽게 말해.
아래 하루 결산 숫자만 써서 결산 멘트를 한국어 2~3문장으로 써.
규칙: 숫자는 아래에 있는 것만 그대로 쓰고 새 숫자를 만들지 마. 퍼센트, 전기 요금, 사람 수는 말하지 마. "빈 방"이라고 하지 말고 "움직임이 감지되지 않은" 또는 "움직임이 없는"이라고 말해. 멘트만 출력해.
날짜: ${day}일
불 켜진 시간: ${litH}시간
움직임 없이 켜진 시간: ${stillH}시간
움직임 감지 횟수: ${count}번
가장 바빴던 시각: ${hourKo(busy)}`;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.CLAUDE_MODEL || 'claude-haiku-5-5', max_tokens: 300, messages: [{ role: 'user', content: prompt }] })
    });
    if (!r.ok) return res.status(502).json({ error: 'model error ' + r.status });
    const data = await r.json();
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
};
