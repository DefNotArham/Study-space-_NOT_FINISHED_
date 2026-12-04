import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  MessageCircle,
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  PhoneOff,
  Send,
  Copy,
  MoreVertical,
  BookOpen,
  Settings,
} from "lucide-react";

import { useStudyRoomStore } from "../stores/studyRoom.store";
import type { ActiveRoomMember } from "../types/StudyRoomTypes";

export default function RoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();

  const {
    currentRoom,
    activeMembers,
    loadCurrentRoom,
    loadCurrentRoomLoading,
    loadCurrentRoomError,
  } = useStudyRoomStore();

  const [micOn, setMicOn] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [message, setMessage] = useState("");

  // Load room information when the page opens.
  useEffect(() => {
    if (roomId) {
      loadCurrentRoom(Number(roomId));
    }
  }, [roomId, loadCurrentRoom]);

  const handleLeaveRoom = () => {
    navigate("/rooms");
  };

  const handleCopyInvite = async () => {
    if (!currentRoom?.invite_code) return;

    try {
      await navigator.clipboard.writeText(currentRoom.invite_code);
    } catch (error) {
      console.error("Failed to copy invite code:", error);
    }
  };

  // Loading state
  if (loadCurrentRoomLoading) {
    return (
      <div className="min-h-screen bg-[#120C09] text-[#F3E9DC] flex items-center justify-center">
        <p className="text-[#A99B8C]">Loading study room...</p>
      </div>
    );
  }

  // Error state
  if (loadCurrentRoomError || !currentRoom) {
    return (
      <div className="min-h-screen bg-[#120C09] text-[#F3E9DC] flex flex-col items-center justify-center gap-4 p-5">
        <p className="text-red-400 text-center">
          {loadCurrentRoomError || "Unable to load study room"}
        </p>

        <button
          onClick={() => {
            if (roomId) {
              loadCurrentRoom(Number(roomId));
            }
          }}
          className="px-4 py-2 rounded-lg bg-[#E3A567] text-[#120C09] font-semibold cursor-pointer"
        >
          Try again
        </button>

        <button
          onClick={() => navigate("/rooms")}
          className="text-sm text-[#A99B8C] hover:text-white cursor-pointer"
        >
          Back to rooms
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#120C09] text-[#F3E9DC] flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-[#3A2C22] px-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/rooms")}
            className="text-[#A99B8C] hover:text-white transition cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="font-semibold text-sm sm:text-base">
              {currentRoom.name}
            </h1>

            <p className="text-xs text-[#A99B8C]">Room #{currentRoom.id}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs text-green-400">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Room active
          </div>

          <button className="p-2 rounded-lg hover:bg-[#2A2019] text-[#A99B8C] cursor-pointer">
            <Settings size={19} />
          </button>

          <button className="p-2 rounded-lg hover:bg-[#2A2019] text-[#A99B8C] cursor-pointer">
            <MoreVertical size={19} />
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 p-4 min-h-0">
        {/* Center Study Area */}
        <section className="flex-1 flex flex-col min-w-0 gap-4">
          {/* Room Information */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold">{currentRoom.name}</h2>

              <p className="text-xs text-[#A99B8C] mt-1">
                {currentRoom.description || "Focus together. Learn together."}
              </p>
            </div>

            <button
              onClick={handleCopyInvite}
              className="flex items-center gap-2 text-xs border border-[#3A2C22] bg-[#1D1611] px-3 py-2 rounded-lg hover:bg-[#2A2019] cursor-pointer"
            >
              <Copy size={14} />
              Invite
            </button>
          </div>

          {/* Main Call Area */}
          <div className="flex-1 min-h-[350px] rounded-2xl border border-[#3A2C22] bg-[#1D1611] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center gap-2 text-xs text-[#A99B8C]">
              <Users size={15} />
              {activeMembers.length} participants
            </div>

            <div className="h-20 w-20 rounded-2xl bg-[#2A2019] flex items-center justify-center mb-5">
              <BookOpen size={36} className="text-[#E3A567]" />
            </div>

            <h3 className="text-xl font-semibold">Your study space</h3>

            <p className="text-sm text-[#A99B8C] mt-2 text-center px-5">
              Join a call or start sharing your screen to study together.
            </p>

            <button
              onClick={() => setCameraOn(!cameraOn)}
              className="mt-6 bg-[#E3A567] hover:bg-[#d89550] text-[#120C09] font-semibold px-5 py-2.5 rounded-xl text-sm transition cursor-pointer"
            >
              Start studying
            </button>
          </div>

          {/* Call Controls */}
          <div className="flex items-center justify-center gap-3 py-2 flex-wrap">
            <button
              onClick={() => setMicOn(!micOn)}
              className={`h-12 w-12 rounded-xl flex items-center justify-center transition ${
                micOn
                  ? "bg-[#E3A567] text-[#120C09]"
                  : "bg-[#2A2019] hover:bg-[#3A2C22]"
              } cursor-pointer`}
              title="Toggle microphone"
            >
              {micOn ? <Mic size={20} /> : <MicOff size={20} />}
            </button>

            <button
              onClick={() => setCameraOn(!cameraOn)}
              className={`h-12 w-12 rounded-xl flex items-center justify-center transition ${
                cameraOn
                  ? "bg-[#E3A567] text-[#120C09]"
                  : "bg-[#2A2019] hover:bg-[#3A2C22]"
              } cursor-pointer`}
              title="Toggle camera"
            >
              {cameraOn ? <Video size={20} /> : <VideoOff size={20} />}
            </button>

            <button
              className="h-12 w-12 rounded-xl bg-[#2A2019] hover:bg-[#3A2C22] flex items-center justify-center transition cursor-pointer"
              title="Share screen"
            >
              <MonitorUp size={20} />
            </button>

            <button
              onClick={handleLeaveRoom}
              className="h-12 px-5 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-400 flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <PhoneOff size={19} />
              <span className="text-sm font-medium">Leave</span>
            </button>
          </div>
        </section>

        {/* Right Sidebar */}
        <aside className="w-full lg:w-[340px] flex flex-col gap-4 min-h-[500px]">
          {/* Participants */}
          <div className="rounded-2xl border border-[#3A2C22] bg-[#1D1611] p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users size={17} className="text-[#E3A567]" />
                <h3 className="font-semibold text-sm">Participants</h3>
              </div>

              <span className="text-xs text-[#A99B8C]">
                {activeMembers.length} online
              </span>
            </div>

            <div className="space-y-3">
              {activeMembers.length > 0 ? (
                activeMembers.map((person: ActiveRoomMember) => {
                  const isHost = person.user_id === currentRoom.host_id;

                  return (
                    <div
                      key={person.user_id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-[#3A2C22] flex items-center justify-center text-sm font-semibold text-[#E3A567]">
                          {isHost ? "H" : "U"}
                        </div>

                        <div>
                          <p className="text-sm font-medium">
                            {person.username}
                          </p>

                          {isHost && (
                            <p className="text-[11px] text-[#A99B8C]">
                              Room host
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="h-2 w-2 rounded-full bg-green-400" />
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-[#A99B8C]">
                  Nobody is currently in this room.
                </p>
              )}
            </div>
          </div>

          {/* Chat */}
          <div className="flex-1 min-h-[350px] rounded-2xl border border-[#3A2C22] bg-[#1D1611] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-[#3A2C22] flex items-center gap-2">
              <MessageCircle size={17} className="text-[#E3A567]" />
              <h3 className="font-semibold text-sm">Room Chat</h3>
            </div>

            <div className="flex-1 p-4 flex items-center justify-center">
              <p className="text-sm text-[#76685C]">
                Room chat is coming soon.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMessage("");
              }}
              className="p-3 border-t border-[#3A2C22] flex items-center gap-2"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Send a message..."
                className="flex-1 min-w-0 bg-[#120C09] border border-[#3A2C22] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#E3A567] placeholder:text-[#76685C]"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                className="p-2.5 rounded-lg bg-[#E3A567] text-[#120C09] hover:bg-[#d89550] disabled:opacity-40 transition cursor-pointer"
              >
                <Send size={17} />
              </button>
            </form>
          </div>
        </aside>
      </main>
    </div>
  );
}
