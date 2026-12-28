-- 운영 D1 집계 확인용. 읽기 전용이며 이름·이메일·전화번호를 반환하지 않는다.
-- 2026.12.28 KST 조회안. 운영자·테스트 데이터 제외 규칙은 별도로 확인한다.

SELECT datetime('now') AS queried_at_utc,
       COUNT(*) AS current_registered_members
FROM users
WHERE deleted_at IS NULL;

SELECT COUNT(*) AS saved_spaces,
       COUNT(DISTINCT p.user_id) AS members_with_saved_spaces
FROM projects p
JOIN users u ON u.id = p.user_id
WHERE u.deleted_at IS NULL;

-- 출시일 12.20 00:00 KST 이상, 확인 시각 12.28 08:25 KST 미만.
-- 탈퇴 계정의 이력과 테스트 데이터 포함 여부를 먼저 확인하고 해석한다.
SELECT 'new_members' AS metric, COUNT(*) AS value
FROM users
WHERE created_at >= '2026-12-19T15:00:00.000Z'
  AND created_at < '2026-12-27T23:25:00.000Z'
UNION ALL
SELECT 'created_spaces', COUNT(*) FROM projects
WHERE created_at >= '2026-12-19T15:00:00.000Z'
  AND created_at < '2026-12-27T23:25:00.000Z'
UNION ALL
SELECT 'quote_requests', COUNT(*) FROM quote_requests
WHERE created_at >= '2026-12-19T15:00:00.000Z'
  AND created_at < '2026-12-27T23:25:00.000Z'
UNION ALL
SELECT 'proposals', COUNT(*) FROM proposals
WHERE created_at >= '2026-12-19T15:00:00.000Z'
  AND created_at < '2026-12-27T23:25:00.000Z';
