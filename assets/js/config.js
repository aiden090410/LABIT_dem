
/**
 * LABIT DEMO - 글로벌 설정
 */
window.CONFIG = {
  APP_NAME: 'LABIT DEMO',
  VERSION: '1.0.0',
  ALLOWED_DOMAIN: 'yanggok.hs.kr',

  // 시연용 Cloudflare Worker
  GAS_API_URL: 'https://labit-demo-api.ayden090410.workers.dev'
};

const CONFIG = window.CONFIG;

/**
 * 메뉴 데이터
 */
window.MENU_ITEMS = [
  { id: 'dashboard', name: '대시보드', icon: 'layout-dashboard', implemented: true, minRole: 'MEMBER' },
  { id: 'experiments', name: '실험 관리', icon: 'flask-conical', implemented: true, minRole: 'MEMBER' },
  { id: 'materials', name: '연구 자료실', icon: 'book-open', implemented: true, minRole: 'MEMBER' },
  { id: 'schedules', name: '일정 및 활동', icon: 'calendar', implemented: false, minRole: 'MEMBER' },
  { id: 'members', name: '동아리원 관리', icon: 'users', implemented: false, minRole: 'ADMIN' },
  { id: 'archive', name: '활동 아카이브', icon: 'archive', implemented: false, minRole: 'MEMBER' },
  { id: 'community', name: '공지 및 커뮤니티', icon: 'message-square', implemented: false, minRole: 'MEMBER' },
  { id: 'manual', name: '사용 방법', icon: 'help-circle', implemented: true, minRole: 'GUEST' },
  { id: 'admin', name: '관리자 설정', icon: 'settings', implemented: true, minRole: 'ADMIN' }
];

const MENU_ITEMS = window.MENU_ITEMS;

window.CONFIG.GAS_API_URL =
  String(window.CONFIG.GAS_API_URL || '').trim();
