# 달빛타로

정적 웹사이트 버전입니다. `index.html`을 브라우저에서 열면 바로 실행됩니다.

## GitHub에 올리기
1. ZIP 압축을 풉니다.
2. `index.html`, `style.css`, `script.js`, `README.md` 파일을 저장소 `dalbit-tarot`에 업로드합니다.
3. GitHub에서 변경사항을 Commit 합니다.

## Render 배포
Render에서 **New + → Static Site**를 선택하고 GitHub 저장소 `dalbit-tarot`를 연결합니다.
- Build Command: 비워두기
- Publish Directory: `.`

## 기능 안내
연애운·재회운·짝사랑 주제 선택, 질문 입력, 타로 카드 3장 추첨, 해석 표시, 결과 복사를 지원합니다.
현재 버전의 해석은 카드별 사전 작성 문구를 조합하는 방식이며 외부 AI API 호출은 포함하지 않습니다. 실제 AI API를 연결하려면 API 키를 브라우저 코드에 직접 넣지 말고 서버 측 환경변수와 백엔드를 사용해야 합니다.
