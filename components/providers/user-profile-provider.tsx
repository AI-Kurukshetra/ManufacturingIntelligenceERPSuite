"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type UserProfile = {
  name: string;
  email: string;
  role: string;
  avatarUrl: string | null;
  notificationsEnabled: boolean;
};

type UserProfileContextValue = {
  profile: UserProfile;
  updateProfile: (updates: Partial<Pick<UserProfile, "name" | "avatarUrl">>) => void;
  setNotificationsEnabled: (value: boolean) => void;
  resetProfile: () => void;
};

const UserProfileContext = createContext<UserProfileContextValue | null>(null);

const STORAGE_KEY = "mi-erp-user-profile";

type UserProfileProviderProps = {
  initialProfile: UserProfile;
  children: ReactNode;
};

export function UserProfileProvider({ initialProfile, children }: UserProfileProviderProps) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  useEffect(() => {
    const rawProfile = window.localStorage.getItem(STORAGE_KEY);

    if (!rawProfile) {
      return;
    }

    try {
      const storedProfile = JSON.parse(rawProfile) as Partial<UserProfile>;

      setProfile((current) => ({
        ...current,
        ...storedProfile,
        email: initialProfile.email,
        role: current.role ?? initialProfile.role,
      }));
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [initialProfile.email, initialProfile.role]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  const value = useMemo<UserProfileContextValue>(
    () => ({
      profile,
      updateProfile: (updates) => {
        setProfile((current) => ({ ...current, ...updates }));
      },
      setNotificationsEnabled: (value) => {
        setProfile((current) => ({ ...current, notificationsEnabled: value }));
      },
      resetProfile: () => {
        setProfile(initialProfile);
        window.localStorage.removeItem(STORAGE_KEY);
      },
    }),
    [initialProfile, profile]
  );

  return <UserProfileContext.Provider value={value}>{children}</UserProfileContext.Provider>;
}

export function useUserProfile() {
  const context = useContext(UserProfileContext);

  if (!context) {
    throw new Error("useUserProfile must be used within UserProfileProvider.");
  }

  return context;
}
