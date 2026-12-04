DELETE FROM active_room_users
WHERE room_id = %s
AND user_id = %s;