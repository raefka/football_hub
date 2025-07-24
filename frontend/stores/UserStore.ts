import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type User = {
    id:number;
    email:string;
}
type UserStoreState = {
    currentUser: User;
    setCurrentUser: (user: User) => void;
};

export const UserStore = create<UserStoreState>()(
    persist(
        (set) =>({
            currentUser:  { id: 0, email: '' },
            setCurrentUser:(user: User) => set({ currentUser: user }),
        }),
    {
      name: 'current-user-store',
      partialize: (state: UserStoreState) => ({ currentUser: state.currentUser }),
    }
    )
)