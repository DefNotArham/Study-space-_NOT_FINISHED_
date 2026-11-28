SELECT *
FROM study_rooms
JOIN study_room_members
ON study_rooms.id = study_room_members.room_id
WHERE study_rooms.id = %s
AND study_room_members.user_id = %s;