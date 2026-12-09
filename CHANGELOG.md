## [1.1.0](https://github.com/dmkitui/TorrentsServe/compare/v1.0.0...v1.1.0) (2026-12-09)

### Features

* add router storage settings ([b74f392](https://github.com/dmkitui/TorrentsServe/commit/b74f392ee8c7cee826de8afe83441c9f5946cc1b))
* add router storage status client ([72eb256](https://github.com/dmkitui/TorrentsServe/commit/72eb2567d960ca303141bcf9a717c21d50a6ddd6))
* configure router storage endpoint ([8a48c5c](https://github.com/dmkitui/TorrentsServe/commit/8a48c5c93e822112b1223c550e88dc65f365c6d6))
* show router storage in popup ([0403f16](https://github.com/dmkitui/TorrentsServe/commit/0403f16bdda2f4a6d055be38941c0360b751877b))

### Bug Fixes

* align permission mock with fake browser types ([8cef2bc](https://github.com/dmkitui/TorrentsServe/commit/8cef2bcf6bf80abc2a5615f1d66af138128f1c8a))
* narrow storage metric types ([894777a](https://github.com/dmkitui/TorrentsServe/commit/894777afe2126b4df7ca270d0f41a7ec312ebc42))
* refresh storage status when settings change ([a9f0cfb](https://github.com/dmkitui/TorrentsServe/commit/a9f0cfb6a8e29e9a0f32fb0fec2b3dd02c5781a3))
* use supported router icon ([1ce29b2](https://github.com/dmkitui/TorrentsServe/commit/1ce29b2e8ee6351e53b2daeee91bd9618aa7da59))
* validate router storage metrics ([d011a18](https://github.com/dmkitui/TorrentsServe/commit/d011a187810b932fad114c8d231d5ce63320ff70))

## 1.0.0 (2026-12-08)

### Features

* add RPC endpoint failover ([df6bb1e](https://github.com/dmkitui/TorrentsServe/commit/df6bb1eb991b46c4f8d67ddbac6de28f208c9dc7))
* configure fallback RPC endpoint ([847a93b](https://github.com/dmkitui/TorrentsServe/commit/847a93bc6116006135decc0ea127bb5d93217e0f))
* opt-in host permissions, click-to-send magnet links, Firefox build ([dc7115b](https://github.com/dmkitui/TorrentsServe/commit/dc7115b31de516647a4cb8db3690ca1e818fd826))
* **options:** keep the connection status up to date ([de28226](https://github.com/dmkitui/TorrentsServe/commit/de282267b0184757b7e21af796047e41f546c1dc))
* **popup:** report failed moves, show full errors, retry errored torrents ([cc12c88](https://github.com/dmkitui/TorrentsServe/commit/cc12c884f87f6afe24a1afc6cb3b21e98b4bc820))
* redesign popup and settings; download locations; add from popup ([047fa90](https://github.com/dmkitui/TorrentsServe/commit/047fa90e2b77c65e0c6e944bfbcc8a4fd5ab210f))
* say where duplicates are saved and offer to move torrents ([e3af7b4](https://github.com/dmkitui/TorrentsServe/commit/e3af7b484bed211f745bc2bd4a004fbd11a624ad))
* updates for manifest v3 and update extension APIs ([04b351d](https://github.com/dmkitui/TorrentsServe/commit/04b351d4d4e0c666a8ff7bd3380f1c66d42f0117))

### Bug Fixes

* fail over on endpoint-specific RPC errors ([26b9a08](https://github.com/dmkitui/TorrentsServe/commit/26b9a0812bde8902e7fe62aae531fc4513e456da))
* format sizes and speeds like Transmission ([a717512](https://github.com/dmkitui/TorrentsServe/commit/a7175120a70ddb936e32e9be35018b2fd16ee313))
* preserve primary Transmission session storage ([a4ee2d1](https://github.com/dmkitui/TorrentsServe/commit/a4ee2d12ee7b53443817a730cc918734a2af8fca))
* repair RPC, popup and context menu bugs; migrate to TypeScript + WXT ([192e006](https://github.com/dmkitui/TorrentsServe/commit/192e0061bbf1959a422eaee5876175a5a8b9b67c)), closes [#4](https://github.com/dmkitui/TorrentsServe/issues/4) [#4](https://github.com/dmkitui/TorrentsServe/issues/4)

## 1.0.0 (2026-12-08)

### Features

* add RPC endpoint failover ([df6bb1e](https://github.com/dmkitui/TorrentsServe/commit/df6bb1eb991b46c4f8d67ddbac6de28f208c9dc7))
* configure fallback RPC endpoint ([847a93b](https://github.com/dmkitui/TorrentsServe/commit/847a93bc6116006135decc0ea127bb5d93217e0f))
* opt-in host permissions, click-to-send magnet links, Firefox build ([dc7115b](https://github.com/dmkitui/TorrentsServe/commit/dc7115b31de516647a4cb8db3690ca1e818fd826))
* **options:** keep the connection status up to date ([de28226](https://github.com/dmkitui/TorrentsServe/commit/de282267b0184757b7e21af796047e41f546c1dc))
* **popup:** report failed moves, show full errors, retry errored torrents ([cc12c88](https://github.com/dmkitui/TorrentsServe/commit/cc12c884f87f6afe24a1afc6cb3b21e98b4bc820))
* redesign popup and settings; download locations; add from popup ([047fa90](https://github.com/dmkitui/TorrentsServe/commit/047fa90e2b77c65e0c6e944bfbcc8a4fd5ab210f))
* say where duplicates are saved and offer to move torrents ([e3af7b4](https://github.com/dmkitui/TorrentsServe/commit/e3af7b484bed211f745bc2bd4a004fbd11a624ad))
* updates for manifest v3 and update extension APIs ([04b351d](https://github.com/dmkitui/TorrentsServe/commit/04b351d4d4e0c666a8ff7bd3380f1c66d42f0117))

### Bug Fixes

* fail over on endpoint-specific RPC errors ([26b9a08](https://github.com/dmkitui/TorrentsServe/commit/26b9a0812bde8902e7fe62aae531fc4513e456da))
* format sizes and speeds like Transmission ([a717512](https://github.com/dmkitui/TorrentsServe/commit/a7175120a70ddb936e32e9be35018b2fd16ee313))
* preserve primary Transmission session storage ([a4ee2d1](https://github.com/dmkitui/TorrentsServe/commit/a4ee2d12ee7b53443817a730cc918734a2af8fca))
* repair RPC, popup and context menu bugs; migrate to TypeScript + WXT ([192e006](https://github.com/dmkitui/TorrentsServe/commit/192e0061bbf1959a422eaee5876175a5a8b9b67c)), closes [#4](https://github.com/dmkitui/TorrentsServe/issues/4) [#4](https://github.com/dmkitui/TorrentsServe/issues/4)

## [1.2.1](https://github.com/ecoutu/.torrent-to-Transmission/compare/v1.2.0...v1.2.1) (2026-11-01)

### Bug Fixes

* format sizes and speeds like Transmission ([a717512](https://github.com/ecoutu/.torrent-to-Transmission/commit/a7175120a70ddb936e32e9be35018b2fd16ee313))

## [1.2.0](https://github.com/ecoutu/.torrent-to-Transmission/compare/v1.1.0...v1.2.0) (2026-11-01)

### Features

* opt-in host permissions, click-to-send magnet links, Firefox build ([dc7115b](https://github.com/ecoutu/.torrent-to-Transmission/commit/dc7115b31de516647a4cb8db3690ca1e818fd826))
* **options:** keep the connection status up to date ([de28226](https://github.com/ecoutu/.torrent-to-Transmission/commit/de282267b0184757b7e21af796047e41f546c1dc))
* **popup:** report failed moves, show full errors, retry errored torrents ([cc12c88](https://github.com/ecoutu/.torrent-to-Transmission/commit/cc12c884f87f6afe24a1afc6cb3b21e98b4bc820))
* redesign popup and settings; download locations; add from popup ([047fa90](https://github.com/ecoutu/.torrent-to-Transmission/commit/047fa90e2b77c65e0c6e944bfbcc8a4fd5ab210f))
* say where duplicates are saved and offer to move torrents ([e3af7b4](https://github.com/ecoutu/.torrent-to-Transmission/commit/e3af7b484bed211f745bc2bd4a004fbd11a624ad))

### Bug Fixes

* repair RPC, popup and context menu bugs; migrate to TypeScript + WXT ([192e006](https://github.com/ecoutu/.torrent-to-Transmission/commit/192e0061bbf1959a422eaee5876175a5a8b9b67c)), closes [#4](https://github.com/ecoutu/.torrent-to-Transmission/issues/4) [#4](https://github.com/ecoutu/.torrent-to-Transmission/issues/4)
