<div align="center">

<img src="web/public/icon.png" width="112" alt="Parable 앱 아이콘" />

# Parable

**생각을 적으면, 위키가 됩니다.**

두서없이 적은 메모를 AI가 [PARA](https://fortelabs.com/blog/para/)로 분류하고 다듬어,<br />
내 GitHub 저장소에 평범한 Markdown으로 쌓아 주는 macOS 앱이에요.

[![최신 릴리즈](https://img.shields.io/github/v/release/Seung-o/parable-app?label=release&color=e8a13a)](https://github.com/Seung-o/parable-app/releases/latest)
![macOS 13+](https://img.shields.io/badge/macOS-13%2B-1f2a44)
![Apple Silicon](https://img.shields.io/badge/Apple%20Silicon-only-1f2a44)
![Notarized](https://img.shields.io/badge/Apple-notarized-1f2a44)

[**Mac용 다운로드**](https://parable-ten.vercel.app/download) · [웹사이트](https://parable-ten.vercel.app/ko) · [릴리즈 노트](https://github.com/Seung-o/parable-app/releases/latest)

[English](README.md) · **한국어**

</div>

---

## 이런 앱이에요

1. **적기** — 한 줄 메모, 회의록, PDF, 사진 무엇이든 넣으세요. 위치를 직접 정하고 싶으면 `@`를 입력하면 돼요.
2. **분류** — AI가 PARA 분류(프로젝트·영역·자료)와 형식을 정해요. 애매할 때만 선택지로 짧게 한 번 물어봐요.
3. **다듬기** — 결정 사항, 할 일, 마감일이 정리된 Markdown 노트가 나와요. 그대로 저장하거나 위치·본문을 고칠 수 있어요.
4. **커밋** — 내 GitHub 저장소에 커밋해요. 평범한 Markdown이라 앱이 없어도 읽을 수 있어요.

이 밖에도 노트 검색(<kbd>⌘</kbd><kbd>P</kbd>), 노트 안 찾기(<kbd>⌘</kbd><kbd>F</kbd>), 링크와 그래프, 캘린더, 자동 시각화를 지원해요.

## 필요한 것

| | |
| --- | --- |
| Mac | Apple Silicon(M1 이후). Intel Mac은 지원하지 않아요. |
| macOS | 13 Ventura 이상 |
| GitHub | 계정. 내가 고르거나 새로 만든 저장소에 노트를 저장해요. |
| AI | 설치하고 로그인한 [Claude Code](https://docs.anthropic.com/ko/docs/claude-code). Parable이 자동으로 찾아 연결해요. |

## 설치

1. [웹사이트](https://parable-ten.vercel.app/download)나 [최신 릴리즈](https://github.com/Seung-o/parable-app/releases/latest)에서 `Parable_x.y.z_aarch64.dmg`를 받아요.
2. dmg를 열고 **Parable**을 **응용 프로그램(Applications)** 폴더로 끌어다 놓아요.
3. Parable을 실행해요. 키체인 접근을 묻는 창이 뜨면 **항상 허용**을 눌러 주세요. 이후 업데이트에서는 다시 묻지 않아요.
4. 안내에 따라 GitHub에 로그인하고, 위키로 쓸 저장소를 고르거나 만들고, Claude Code를 연결해요.

### 업데이트

새 버전은 앱이 알아서 받아요. 준비되면 **재시작하여 업데이트** 안내가 뜨고, **재시작**을 누르면 설치돼요.

## 다운로드 파일 확인하기

릴리즈마다 `SHA256SUMS`와 CycloneDX SBOM(`parable-js.cdx.json`, `parable-rust.cdx.json`)을 함께 올려요.

```sh
# dmg가 있는 폴더에서
curl -LO https://github.com/Seung-o/parable-app/releases/latest/download/SHA256SUMS
shasum -a 256 -c SHA256SUMS --ignore-missing
# Parable_x.y.z_aarch64.dmg: OK
```

설치한 뒤 서명과 공증을 확인하려면:

```sh
spctl -a -vv /Applications/Parable.app
# source=Notarized Developer ID
```

앱 안 업데이트는 앱에 내장된 공개키로 서명을 확인한 뒤에만 설치돼요.

## 내 데이터

- 노트는 **내** GitHub 저장소에 Markdown 파일로 저장돼요. 노트를 보관하는 Parable 서버는 없어요.
- 노트를 정리할 때는 **내** Claude Code 로그인을 통해 Claude로 보내요.
- 앱의 로컬 데이터베이스는 암호화되어 있고, 인증 정보는 macOS 키체인에 보관해요.

## 이 저장소에 대해

이 저장소에는 릴리즈 파일과 [웹사이트](web/)만 있어요. Parable의 소스 코드는 비공개예요.

웹사이트는 [`web/`](web/) 폴더의 Next.js 앱이고 Vercel에 배포돼요. `/download`는 항상 최신 dmg로 연결돼요.
