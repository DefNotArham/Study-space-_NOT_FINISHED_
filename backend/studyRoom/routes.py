from fastapi import APIRouter, Header, HTTPException
from .request_schemas import CreateRoomRequest, DeleteRoomRequest, JoinRoomRequest, LeaveRoomRequest, EnterRoomRequest, LeaveCurrentRoomRequest
from .controllers import createRoom, loadRooms, deleteRoom, joinRoom, removeRoom, enterRoom, loadCurrentRoom, leaveCurrentRoom

router = APIRouter()

@router.post("/create-room")
def createRoom_route(
    data: CreateRoomRequest,
    authorization: str | None = Header(default=None)
):
    return createRoom(data, authorization)

@router.get("/load-rooms")
def loadRooms_route(authorization: str | None = Header(default=None)):
    return loadRooms(authorization)

@router.delete("/delete-room")
def deleteRoom_route(data: DeleteRoomRequest, authorization: str | None = Header(default=None)):
    return deleteRoom(data, authorization)

@router.patch("/join-room")
def joinRoom_route(data: JoinRoomRequest, authorization: str | None = Header(default=None)):
    return joinRoom(data, authorization)

@router.delete("/remove-room")
def removeRoom_route(data: LeaveRoomRequest, authorization: str | None = Header(default=None)):
    return removeRoom(data, authorization)

@router.post("/enter-room")
def enterRoom_route(data: EnterRoomRequest, authorization: str | None = Header(default=None)):
    return enterRoom(data, authorization)

@router.get("/load-current-room")
def loadCurrentRoom_Route(
    room_id: int,
    authorization: str | None = Header(default=None)
):
    return loadCurrentRoom(room_id, authorization)

@router.post("/leave-current-room")
def leaveCurrent_route(data: LeaveCurrentRoomRequest, authorization: str | None = Header(default=None)):
    return leaveCurrentRoom(data, authorization)