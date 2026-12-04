
SELECT
    study_rooms.id,
    study_rooms.host_id,
    study_rooms.name,
    study_rooms.description,
    study_rooms.invite_code,
    study_rooms.created_at,
    active_room_users.user_id,
    active_room_users.joined_at
FROM study_rooms
JOIN study_room_members
    ON study_rooms.id = study_room_members.room_id
LEFT JOIN active_room_users
    ON study_rooms.id = active_room_users.room_id
WHERE study_rooms.id = %s
AND study_room_members.user_id = %s;
