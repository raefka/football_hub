import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = {
    id:number;
    email:string;
    firstName:string;
    lastName:string;
    role:string;
    image:string
}
type UserStoreState = {
    currentUser: User;
    setCurrentUser: (user: User) => void;
};

export const UserStore = create<UserStoreState>()(
    persist(
        (set) =>({
            currentUser:  { id: 0, email: '', firstName: '', lastName: '', role: '', image: '' },
            setCurrentUser:(user: User) => set({ currentUser: user }),
            removeCurrentUser: () => set({ currentUser: { id: 0, email: '', firstName: '', lastName: '', role: '', image: '' } })
        }),
    {
      name: 'current-user-store',
      partialize: (state: UserStoreState) => ({ currentUser: state.currentUser }),
    }
    )
)