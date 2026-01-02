import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type User = {
    id:number;
    email:string;
    firstName:string;
    lastName:string;
    role:string;
    image:string;
    isVerified: boolean;
    provider:string;
}
type UserStoreState = {
    currentUser: User;
    setCurrentUser: (user: User) => void;
    updateCurrentUser: (user: Partial<User>) => void;
    removeCurrentUser: () => void;
};

export const UserStore = create<UserStoreState>()(
    persist(
        (set) =>({
            currentUser:  { id: 0, email: '', firstName: '', lastName: '', role: '', image: '', isVerified: false, provider: '' },
            setCurrentUser:(user: User) => set({ currentUser: user }),
            updateCurrentUser: (user) =>
        set((state) => ({
          currentUser: {
            ...state.currentUser,
            ...user,
          },
        })),

      removeCurrentUser: () =>
        set({
          currentUser: {
            id: 0,
            email: '',
            firstName: '',
            lastName: '',
            role: '',
            image: '',
            isVerified: false,
            provider: '',
          },
        }),
        }),
    {
      name: 'current-user-store',
      partialize: (state: UserStoreState) => ({ currentUser: state.currentUser }),
    }
    )
)