# 김민석 포트폴리오 사이트

[사이트](https://noviz-domino.github.io/) · [프로젝트 기록](https://github.com/noviz-domino/portfolio)

아이보리 바탕에 녹색을 포인트로 쓴 정적 포트폴리오입니다. 소개 아래에 AI, 코드, 사람이 맡을 일을 짧게 적고 대표 프로젝트 네 개(캡아메리카뱅크, Threat KG, Kick the Tires, Contest Radar)를 실제 화면과 함께 보여 줍니다. ReplyGate, 금융 문서 RAG Agent, KIC 공모전은 그 아래 작은 카드로 두었습니다.

목차는 스크롤을 따라다니며 지금 보고 있는 곳과 지나온 곳을 표시합니다. 넓은 화면에서는 왼쪽에 세로로 서고 1080px보다 좁으면 위쪽에 가로줄로 붙습니다.

## 파일과 실행

- `index.html`: 본문. JavaScript가 꺼져 있어도 읽고 이동할 수 있습니다.
- `styles.css`: 화면 폭에 맞춘 배치, 키보드 포커스, 인쇄 스타일. 색과 글자 크기는 맨 위 변수에서 바꿉니다.
- `toc.js`: 스크롤 위치에 맞춰 목차에 지금 항목을 표시하는 기능.
- `gallery.js`: 프로젝트 이미지를 넘겨 보는 기능.
- `profile-web.jpg`: 화면에 쓰는 프로필 사진. 원본 `profile.png`에서 용량만 줄였습니다. `profile.jpg`는 이전 사진입니다.
- `og-image.png`: 링크를 공유할 때 보이는 이미지.
- `assets/projects/`: 프로젝트 화면과 구성도. [이미지 출처](assets/projects/README.md)
- `assets/fonts/`: 화면에 쓰는 글꼴 두 개와 [라이선스](assets/fonts/OFL.txt).

Git Bash에서 `python -m http.server 8766 --bind 127.0.0.1`을 실행하고 `http://127.0.0.1:8766`을 엽니다. 빌드나 패키지 설치는 필요 없습니다. main 브랜치에 올리면 GitHub Pages가 배포합니다.

## 디자인 참고와 출처

- [Brittany Chiang](https://brittanychiang.com/) / [v4 저장소](https://github.com/bchiang7/v4): 프로젝트별 맥락·기술·링크의 정보 구조 참고. v4는 MIT 및 출처 표기 요청이 있으며 코드와 에셋은 복사하지 않았습니다.
- [Lee Robinson](https://leerob.com/) / [블로그 템플릿](https://github.com/leerob/next-mdx-blog): 짧은 소개와 읽기 쉬운 텍스트 위계 참고. 코드와 에셋은 쓰지 않았습니다.

CSS와 처리 흐름 도식은 직접 작성했습니다. 외부 UI 라이브러리와 아이콘은 쓰지 않습니다.

글꼴은 네이버의 나눔스퀘어 네오입니다. 원본은 파일 하나가 2MB라서 자주 쓰는 한글 2,350자와 영문, 숫자, 문장 부호만 남겨 120KB로 줄였습니다. 여기 없는 글자는 기기에 있는 한글 글꼴로 보입니다.

## 내용을 고칠 때

- 큰 단락을 더하거나 빼면 `index.html`의 목차에도 같은 `id`로 링크를 맞춥니다.
- 공개할 수 있는 프로젝트 내용만 적습니다. 전화번호, 생년월일, 제출한 이력서와 자기소개서는 넣지 않습니다.
- KIC 공모전은 참가 사실과 주제만 적습니다.
- 숫자를 적을 때는 무엇을 몇 건으로 쟀는지 함께 적습니다.
- 프로젝트 설명은 [프로젝트 기록](https://github.com/noviz-domino/portfolio)의 리드미, 만든 과정 글과 맞춥니다.
