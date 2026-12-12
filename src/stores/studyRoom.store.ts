import { create } from "zustand";
import type { StudyRoomStore } from "../types/StudyRoomTypes";

export const useStudyRoomStore = create<StudyRoomStore>((set) => ({
  rooms: [],
  currentRoom: null,
  activeMembers: [],

  createRoomLoading: false,
  createRoomError: null,

  loadRoomLoading: false,
  loadRoomError: null,

  deleteRoomError: null,
  deleteRoomLoading: false,

  joinRoomLoading: false,
  joinRoomError: null,

  removeRoomLoading: false,
  removeRoomError: null,

  enterRoomError: null,
  enterRoomLoading: false,

  loadCurrentRoomError: null,
  loadCurrentRoomLoading: false,

  leaveCurrentRoomError: null,
  leaveCurrentRoomLoading: false,

  createRoom: async (name, description) => {
    set({ createRoomLoading: true, createRoomError: null });

    const token = localStorage.getItem("token");
    if (!token) {
      set({
        createRoomError: "Unable to find user token",
        createRoomLoading: false,
      });

      return false;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/room/create-room", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, description }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          createRoomError: data.message,
          createRoomLoading: false,
        });

        return false;
      }

      set((state) => ({
        rooms: [data.room, ...state.rooms],
        createRoomLoading: false,
      }));

      return true;
    } catch (error) {
      set({
        createRoomError: "Something went wrong",
        createRoomLoading: false,
      });

      return false;
    }
  },

  loadRoom: async () => {
    set({ loadRoomLoading: true, loadRoomError: null });

    const token = localStorage.getItem("token");

    if (!token) {
      set({
        loadRoomLoading: false,
        loadRoomError: "Unable to find user token",
      });

      return false;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/room/load-rooms", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          loadRoomError: data.message || "Failed to load rooms",
          loadRoomLoading: false,
        });

        return false;
      }

      set({
        rooms: data.rooms,
        loadRoomLoading: false,
      });

      return true;
    } catch (error) {
      set({
        loadRoomError: "Something went wrong",
        loadRoomLoading: false,
      });

      return false;
    }
  },

  deleteRoom: async (room_id) => {
    set({ deleteRoomLoading: true, deleteRoomError: null });

    const token = localStorage.getItem("token");

    if (!token) {
      set({
        deleteRoomError: "Unable to find user token",
        deleteRoomLoading: false,
      });

      return false;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/room/delete-room", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          room_id,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          deleteRoomError: "Unable to delete room",
          deleteRoomLoading: false,
        });

        return false;
      }

      set((state) => ({
        rooms: state.rooms.filter((room) => room.id !== room_id),
        deleteRoomLoading: false,
      }));

      return true;
    } catch (error) {
      set({
        deleteRoomError: "Something went wrong",
        deleteRoomLoading: false,
      });

      return false;
    }
  },

  joinRoom: async (invite_code) => {
    set({ joinRoomError: null, joinRoomLoading: true });

    const token = localStorage.getItem("token");

    if (!token) {
      set({
        joinRoomError: "Unable to find user token",
        joinRoomLoading: false,
      });

      return false;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/room/join-room", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          invite_code,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({ joinRoomError: data.message, joinRoomLoading: false });

        return false;
      }

      set((state) => ({
        rooms: state.rooms.some((room) => room.id === data.room.id)
          ? state.rooms
          : [data.room, ...state.rooms],

        joinRoomLoading: false,
      }));

      return true;
    } catch (error) {
      set({ joinRoomError: "Something went wrong", joinRoomLoading: false });

      return false;
    }
  },

  removeRoom: async (room_id) => {
    set({ removeRoomError: null, removeRoomLoading: true });

    const token = localStorage.getItem("token");

    if (!token) {
      set({
        removeRoomError: "Unable to find user token",
        removeRoomLoading: false,
      });

      return false;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/room/remove-room", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          room_id,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          removeRoomError: data.message || "Unable to leave room",
          removeRoomLoading: false,
        });

        return false;
      }

      set((state) => ({
        rooms: state.rooms.filter(
          (room) => Number(room.id) !== Number(room_id),
        ),
        removeRoomLoading: false,
        removeRoomError: null,
      }));

      return true;
    } catch (error) {
      set({
        removeRoomError: "Something went wrong",
        removeRoomLoading: false,
      });

      return false;
    }
  },

  enterRoom: async (roomId) => {
    set({
      enterRoomLoading: true,
      enterRoomError: null,
    });

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        set({
          enterRoomLoading: false,
          enterRoomError: "Authentication token not found",
        });
        return false;
      }

      const response = await fetch("http://127.0.0.1:8000/room/enter-room", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          room_id: Number(roomId),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          enterRoomLoading: false,
          enterRoomError: data.message || "Failed to enter room",
        });
        return false;
      }

      set({
        enterRoomLoading: false,
        enterRoomError: null,
      });

      return true;
    } catch (error) {
      console.error("Enter room error:", error);

      set({
        enterRoomLoading: false,
        enterRoomError: "Something went wrong while entering the room",
      });

      return false;
    }
  },

  loadCurrentRoom: async (roomId) => {
    set({
      loadCurrentRoomLoading: true,
      loadCurrentRoomError: null,
    });

    const token = localStorage.getItem("token");

    if (!token) {
      set({
        loadCurrentRoomLoading: false,
        loadCurrentRoomError: "Unable to find user token",
      });

      return false;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/room/load-current-room?room_id=${Number(roomId)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          loadCurrentRoomLoading: false,
          loadCurrentRoomError: data.message || "Failed to load current room",
        });

        return false;
      }

      set({
        currentRoom: data.room,
        activeMembers: data.active_members,
        loadCurrentRoomLoading: false,
        loadCurrentRoomError: null,
      });

      return true;
    } catch (error) {
      console.error("Load current room error:", error);

      set({
        loadCurrentRoomLoading: false,
        loadCurrentRoomError: "Something went wrong",
      });

      return false;
    }
  },

  leaveCurrentRoom: async (roomId) => {
    set({
      leaveCurrentRoomLoading: true,
      leaveCurrentRoomError: null,
    });

    const token = localStorage.getItem("token");

    if (!token) {
      set({
        leaveCurrentRoomLoading: false,
        leaveCurrentRoomError: "Unable to find user token",
      });

      return false;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/room/leave-current-room",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            room_id: Number(roomId),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        set({
          leaveCurrentRoomLoading: false,
          leaveCurrentRoomError: data.message || "Failed to leave room",
        });

        return false;
      }

      set({
        leaveCurrentRoomLoading: false,
        leaveCurrentRoomError: null,
        activeMembers: [],
        currentRoom: null,
      });

      return true;
    } catch (error) {
      console.error("Leave current room error:", error);

      set({
        leaveCurrentRoomLoading: false,
        leaveCurrentRoomError: "Something went wrong",
      });

      return false;
    }
  },
}));
