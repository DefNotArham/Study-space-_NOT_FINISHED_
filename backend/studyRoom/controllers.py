from auth.jwt import verify_token
from database.database import get_connection

import secrets
import string


def generate_invite_code(length=8):
    characters = string.ascii_uppercase + string.digits
    return ''.join(secrets.choice(characters) for _ in range(length))

def createRoom(data, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message":  "Missing or invalid header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        invite_code = generate_invite_code()

        with open("studyRoom/sql/createRoom/createRoom.sql", "r") as file:
            sql1 = file.read()

        cursor.execute(sql1, (user_id, data.name, data.description, invite_code))

        room = cursor.fetchone()
        room_id = room[0]

        with open("studyRoom/sql/createRoom/addMember.sql", "r") as file:
            sql2 = file.read()

        cursor.execute(sql2, (room_id, user_id))

        connection.commit()


        return {
            "message": "Room created successfully",
            "success": True,
            "room": {
                "id": room[0],
                "host_id": room[1],
                "name": room[2],
                "description": room[3],
                "invite_code": room[4],
                "created_at": room[5].isoformat() if room[5] else None
            }
        }

    except Exception as error:
        print(error)

        if connection:
            connection.rollback()

        return {
            "message": "Failed to create room",
            "success": False
        }
    
    finally:
        if cursor:
            cursor.close()
        if connection:
            connection.close()


def loadRooms(authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open("studyRoom/sql/loadRooms.sql", "r") as file:
            sql = file.read()

        cursor.execute(sql, (user_id,) )

        rooms = cursor.fetchall()

        rooms_list = []

        for room in rooms:
            rooms_list.append({
                "id": room[0],
                "host_id": room[1],
                "name": room[2],
                "description": room[3],
                "invite_code": room[4],
                "created_at": room[5].isoformat() if room[5] else None
            })

        return {
            "message": "Rooms loaded successfully",
            "success": True,
            "rooms": rooms_list
        }

    except Exception as error: 
        print(error)

        return {
            "message": "Failed to load rooms",
            "success": False
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()

def deleteRoom(data, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open("studyRoom/sql/deleteRoom.sql", "r") as file:
            sql1 = file.read()

        cursor.execute(sql1, (data.room_id, user_id))

        if cursor.rowcount == 0:
            return {
                "message": "Room not found or you are not the host",
                "success": False
            }

        connection.commit()

        return {
            "message": "Deleted room successfully",
            "success": True
        }

    except Exception as error:
        print(error)

        if connection:
            connection.rollback()

        return {
            "message": "Failed to delete room",
            "success": False
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()

def joinRoom(data, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id: 
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open("studyRoom/sql/joinRoom/findRoom.sql", "r") as file:
            sql1 = file.read()

        cursor.execute(sql1, (data.invite_code,))

        room = cursor.fetchone()

        if not room:
            return {
                "message": "No room found with that invite code",
                "success": False
            }

        with open("studyRoom/sql/joinRoom/checkMember.sql", "r") as file:
            sql_check = file.read()

        cursor.execute(sql_check, (room[0], user_id))

        if cursor.fetchone():
            return {
                "message": "You are already a member of this room",
                "success": False
            }

        with open("studyRoom/sql/joinRoom/addMember.sql", "r") as file:
            sql2 = file.read()

        cursor.execute(sql2, (room[0], user_id,))

        connection.commit()

        return {
            "message": "Joined room successfully",
            "success": True,
            "room": {
                "id": room[0],
                "host_id": room[1],
                "name": room[2],
                "description": room[3],
                "invite_code": room[4],
                "created_at": room[5].isoformat() if room[5] else None
            }
        }

    except Exception as error:
        print(error)

        if connection: 
            connection.rollback()

        return {
            "message": "Failed to join this room",
            "success": False
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()

def removeRoom(data, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open("studyRoom/sql/removeRoom.sql", "r") as file:
            sql = file.read()

        cursor.execute(sql, (data.room_id, user_id))

        if cursor.rowcount == 0:
             return {
                 "message": "You are not a member of this room",
                 "success": False
             }

        connection.commit()

        return {
            "message": "Left room successfully",
            "success": True
        }

    except Exception as error:
        print(error)

        if connection:
            connection.rollback()

        return {
            "message": "Unable to leave this room", 
            "success": False
        }

    finally: 
        if cursor:
            cursor.close()

        if connection:
            connection.close()

def enterRoom(data, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open("studyRoom/sql/enterRoom/checkMember.sql", "r") as file:
            sql1 = file.read()

        cursor.execute(sql1, (data.room_id, user_id))

        member = cursor.fetchone()

        if not member:
            return {
                "message": "You are not a member of this room",
                "success": False
            }

        with open("studyRoom/sql/enterRoom/enterRoom.sql", "r") as file:
            sql2 = file.read()

        cursor.execute(sql2, (data.room_id, user_id))

        room = cursor.fetchone()

        if not room:
            return {
                "message": "Unable to find room",
                "success": False
            }

        with open("studyRoom/sql/enterRoom/addActiveMember.sql", "r") as file:
            sql3 = file.read()

        cursor.execute(sql3, (data.room_id, user_id))

        connection.commit()

        return {
            "room": {
                "id": room[0],
                "host_id": room[1],
                "name": room[2],
                "description": room[3],
                "invite_code": room[4],
                "created_at": room[5].isoformat() if room[5] else None
            },

            "success": True,
            "message": "Successfully entered room"
        }

    except Exception as error:
        print(error)

        if connection:
            connection.rollback()

        return {
            "message": "Unable to enter room",
            "success": False
        }

    finally:
        if cursor: 
            cursor.close()

        if connection:
            connection.close()


def loadCurrentRoom(room_id, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open("studyRoom/sql/loadCurrentRoom.sql", "r") as file:
            sql = file.read()

        cursor.execute(sql, (room_id, user_id))
        rows = cursor.fetchall()

        if not rows:
            return {
                "message": "Room not found or you are not a member",
                "success": False
            }

        # Room details are the same in every row.
        first_row = rows[0]

        room = {
            "id": first_row[0],
            "host_id": first_row[1],
            "name": first_row[2],
            "description": first_row[3],
            "invite_code": first_row[4],
            "created_at": first_row[5].isoformat() if first_row[5] else None
        }

        # Collect all active members.
        active_members = []

        for row in rows:
            if row[6] is not None:
                active_members.append({
                    "user_id": row[6],
                    "joined_at": row[7].isoformat() if row[7] else None,
                    "username": row[8]
                })

        return {
            "message": "Current room loaded successfully",
            "success": True,
            "room": room,
            "active_members": active_members
        }

    except Exception as error:
        print(error)

        if connection:
            connection.rollback()

        return {
            "message": "Failed to load current room",
            "success": False
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()

def leaveCurrentRoom(data, authorization):
    if not authorization or not authorization.startswith("Bearer "):
        return {
            "message": "Missing or invalid authorization header",
            "success": False
        }

    token = authorization.removeprefix("Bearer ").strip()
    payload = verify_token(token)

    if not payload:
        return {
            "message": "Invalid or expired token",
            "success": False
        }

    user_id = payload.get("user_id")

    if not user_id:
        return {
            "message": "Invalid payload token",
            "success": False
        }

    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor()

        with open ("studyRoom/sql/leaveCurrentRoom.sql", "r") as file:
            sql = file.read()

        cursor.execute(sql, (data.room_id, user_id))

        if cursor.rowcount == 0:
            return {
                "message": "You are not currently in this room",
                "success": False
            }

        connection.commit()

        return {
            "message": "Successfully left the room",
            "success": True
        }

    except Exception as error:
        print(error)

        if connection:
            connection.rollback()

        return {
            "message": "Unable to leave room",
            "success": False
        }

    finally:
        if cursor:
            cursor.close()

        if connection:
            connection.close()
        