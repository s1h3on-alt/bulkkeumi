# 불끄미 (Vercel 배포용)

과학실 마이크로비트 기록을 다시 사는 픽셀 RPG. 도깨비는 HAIP quiet15 모델(브라우저에서 계산), 결산 멘트는 서버 함수 `/api/report`가 Claude API로 만든다.

```
index.html        게임 전체 (센서 기록 1,246턴과 quiet15 모델 계수 내장)
api/report.js     F-03 결산 멘트 서버 함수 (API 키는 환경 변수)
model/            HAIP에게 받은 quiet15_model.json · quiet15_predict.js (기록용)
```

## 배포 순서
1. GitHub에서 새 저장소를 만들고 이 폴더의 파일을 모두 올린다.
2. vercel.com 에 GitHub로 로그인 → Add New → Project → 그 저장소 Import.
3. Framework Preset은 **Other**, 빌드 설정은 비워 둔다.
4. Settings → Environment Variables 에 `ANTHROPIC_API_KEY` = (Claude API 키) 를 넣는다. 키는 절대 코드나 포스터에 쓰지 않는다.
5. Deploy. 나온 주소로 들어가 하루를 끝까지 해 보고 결산 멘트가 나오는지 확인한다.
6. 사용자 피드백으로 고친 뒤 다시 올리면 자동으로 다시 배포된다. 그 시점에 GitHub 태그 `v1.1`을 붙인다.

API 키가 없거나 응답이 10초 안에 오지 않으면 게임은 기본 결산 멘트를 보여 주고 계속 돌아간다.
