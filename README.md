# nadoo-tonggita

나두통기타 - 완전 초보의 통기타 8주 가이드와 공개 연습 기록.

```bash
npm install
npm run typecheck
npm run build
```

## 기록 API

읽기는 공개, 쓰기는 `Authorization: Bearer <token>` 필요. 토큰은 Vercel 환경변수 `TONGGITA_API_TOKEN`에만 둡니다(저장소에 커밋 금지).
저장소는 Upstash Redis(`KV_REST_API_URL`, `KV_REST_API_TOKEN`).

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| GET | `/api/log` , `/api/log?date=YYYY-MM-DD` | 로그 목록/하루 조회 (공개) |
| POST | `/api/log` | date 기준 upsert. 보낸 필드만 덮어쓰고 나머지 유지 |
| DELETE | `/api/log?date=YYYY-MM-DD` | 삭제 |
| GET | `/api/week` | 주차별 통과 체크 목록 (공개) |
| POST | `/api/week` | `{week:1~8, passed:true, passedAt?, note?}` upsert |
| DELETE | `/api/week?week=N` | 삭제 |

로그 본문: `date`(필수), `totalMin`, `chordChanges:[{pair,count}]`, `strumBpm:[{strum,bpm}]`, `songs:[{title,progress,note?}]`, `memo`.
`strum` 값 예: basic8, calypso, gogo, slowgogo, sixteen, shuffle, chop, arp (그 외 문자열도 허용).
