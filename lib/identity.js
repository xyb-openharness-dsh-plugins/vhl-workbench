/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（Von Hippel-Lindau 综合征 · 小荷宝 VHLPal · Issue #66）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（vhl-main）。
 * `API_PREFIX` 必须为包名 slug（vhl-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'vhl-main'
export const PACKAGE_NAME = '@xyb-community/vhl-workbench'
export const API_PREFIX = 'vhl'
export const HOME_DIR = 'vhl'
export const DB_FILE = 'vhl_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7879
