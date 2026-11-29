INSERT INTO active_room_users (room_id, user_id)
VALUES (%s, %s)
ON CONFLICT (room_id, user_id) DO NOTHING;