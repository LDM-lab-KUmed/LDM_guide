# LDM_guide

# 이동민 교수님 연구실 인턴 교육 자료

배포할 때는 프로젝트 최상위의 `index.html` 한 파일만 전달하면 됩니다. 메뉴, 그림, 애니메이션과 교육 PDF가 파일 안에 들어 있습니다. 원본을 수정한 뒤 `node build-course.mjs --standalone`을 실행하면 통합본이 갱신됩니다.

`site/index.html`을 열면 **개요**에서 5주 커리큘럼을 볼 수 있습니다. 프라이머 설계 도식은 **프라이머 설계**, PCR 참고표는 **클로닝**, 주차별 조립 그림은 **실습** 메뉴에 있습니다. PDF는 상단의 **PDF 다운로드**로 받을 수 있습니다. 본문, 스타일, 그림, PDF는 모두 로컬 파일로 구성되어 있으며, 외부 논문과 라이선스 링크를 열 때 인터넷이 필요합니다.

## 공개 사이트 자동 배포

GitHub의 `main`에서 `course.html`, `motion-scenes.mjs`, `site/style.css`, `site/course.js` 또는 이미지·PDF를 수정합니다. `main`에 푸시하면 GitHub Actions가 통합 `index.html`을 다시 생성하고 PDF가 원본과 일치하는지 검증한 뒤 `site-published` 브랜치에 올립니다. 공개 사이트를 열면 브라우저가 이 브랜치의 HTML을 불러옵니다. GitHub 캐시가 갱신되는 데 몇 분 걸릴 수 있으며, GitHub에서 자료를 가져오지 못하면 공개 사이트에 저장된 교재를 엽니다.

교육 내용은 `course.html`에서 수정하고, PDF 내용을 바꿀 때는 `site/downloads/intern-course-ko.pdf`도 함께 갱신합니다. 저장소 루트의 `index.html`은 통합 배포용 생성물입니다. 배포 상태는 GitHub의 **Actions → Publish education site**에서 볼 수 있습니다. [공개 교육 사이트](https://ku-lee-lab-intern-course.tomoarrow.chatgpt.site/) · [배포 워크플로](https://github.com/LDM-lab-KUmed/LDM_guide/actions/workflows/publish-site.yml)

## 배포용 파일

`intern-course-site.zip`을 풀어 모든 HTML 페이지, `style.css`, `course.js`, `figures/`, `downloads/`를 정적 웹 호스팅의 같은 폴더에 올리면 됩니다. 배포할 때 빌드는 필요하지 않습니다. 메뉴는 별개 페이지이며, 주요 연구 페이지에서 도식을 단계별로 재생할 수 있습니다.

교육 내용 원본은 `course.html`, 분자 도식의 단계와 그림 원본은 `motion-scenes.mjs`입니다. 수정 후 `node build-course.mjs`를 실행하면 `site/`의 개별 페이지가 갱신됩니다.

## 논문 그림과 사용 조건

- **GPCR-iTango-LNC** · Cui et al.의 공개 프리프린트 Fig. 4에서 a 패널을 발췌했습니다. 이 그림은 후속 출판 논문의 Fig. 5에 해당하는 주제를 다룹니다. [프리프린트](https://doi.org/10.21203/rs.3.rs-1628455/v1) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [출판 논문](https://doi.org/10.1038/s41589-023-01480-6)
- **optochemoWnt** · Lee et al., *iScience* (2023), Fig. 1 원본입니다. [논문](https://doi.org/10.1016/j.isci.2023.106233) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **a-BLAST · d-BLAST** · Shen et al., *Journal of Biological Engineering* (2026), 출판사 선공개본 Fig. 2와 Fig. 3 원본입니다. 자료를 비상업적 교육용으로 배포할 때 그림과 출처 표시를 유지하세요. 원본 그림의 개작물을 배포하거나 상업적으로 사용하려면 별도 권한을 확인하세요. [논문](https://doi.org/10.1186/s13036-026-00797-9) · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

5주 실습의 목표 산물과 예상 크기는 제공된 강의 문서 및 SnapGene 지도에 맞춰 정리했습니다.

PCR은 제조사의 Master Mix 조건과 연구실 운영 조건을 구분해 정리했습니다. ZIP은 연구실 인턴용입니다. KOD 결합 시간과 보유 시약의 SKU는 담당자가 확인해야 합니다.
