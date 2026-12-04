from pydantic import BaseModel, Field

class CreateRoomRequest(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    description: str | None = Field(default=None, max_length=500)

class DeleteRoomRequest(BaseModel):
    room_id: int

class JoinRoomRequest(BaseModel):
    invite_code: str

class LeaveRoomRequest(BaseModel):
    room_id: int

class EnterRoomRequest(BaseModel):
    room_id: int

class LeaveCurrentRoomRequest(BaseModel):
    room_id: int