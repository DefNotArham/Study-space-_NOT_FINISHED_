export type StudyRoom = {
  id: number;
  host_id: number;
  name: string;
  description: string | null;
  invite_code: string;
  created_at: string;
};

export type ActiveRoomMember = {
  user_id: number;
  username: string;
  joined_at: string | null;
};

export type StudyRoomStore = {
  rooms: StudyRoom[];

  // Current room
  currentRoom: StudyRoom | null;
  activeMembers: ActiveRoomMember[];

  // Loading states
  createRoomLoading: boolean;
  loadRoomLoading: boolean;
  deleteRoomLoading: boolean;
  joinRoomLoading: boolean;
  removeRoomLoading: boolean;
  enterRoomLoading: boolean;
  loadCurrentRoomLoading: boolean;
  leaveCurrentRoomLoading: boolean;

  // Error states
  createRoomError: string | null;
  loadRoomError: string | null;
  deleteRoomError: string | null;
  joinRoomError: string | null;
  removeRoomError: string | null;
  enterRoomError: string | null;
  loadCurrentRoomError: string | null;
  leaveCurrentRoomError: string | null;

  // Actions
  createRoom: (name: string, description: string | null) => Promise<boolean>;
  loadRoom: () => Promise<boolean>;
  deleteRoom: (room_id: number) => Promise<boolean>;
  joinRoom: (invite_code: string) => Promise<boolean>;
  removeRoom: (room_id: number) => Promise<boolean>;
  enterRoom: (roomId: number) => Promise<boolean>;
  loadCurrentRoom: (roomId: number) => Promise<boolean>;
  leaveCurrentRoom: (roomId: number) => Promise<boolean>;
};
