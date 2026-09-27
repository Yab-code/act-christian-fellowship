"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import {
  CMSSectionId,
  CMSSectionRecord,
  CMSSectionDataMap,
} from "@/types/cms";
import { DEFAULT_CMS_RECORDS } from "@/lib/cmsDefaults";
import { getAllCMSSections, saveCMSSection } from "@/lib/cms";
import { useAuth } from "./AuthContext";

interface CMSContextType {
  sections: Record<CMSSectionId, CMSSectionRecord>;
  loading: boolean;
  getSectionData: <K extends CMSSectionId>(id: K) => CMSSectionDataMap[K];
  updateSectionData: <K extends CMSSectionId>(
    id: K,
    data: CMSSectionDataMap[K]
  ) => Promise<void>;
  refresh: () => Promise<void>;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export function CMSProvider({ children }: { children: React.ReactNode }) {
  const { adminUser } = useAuth();
  const [sections, setSections] =
    useState<Record<CMSSectionId, CMSSectionRecord>>(DEFAULT_CMS_RECORDS);
  const [loading, setLoading] = useState(true);

  const fetchSections = useCallback(async () => {
    try {
      const data = await getAllCMSSections();
      setSections(data);
    } catch (err) {
      console.warn("CMSProvider failed to load sections:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  const getSectionData = useCallback(
    <K extends CMSSectionId>(id: K): CMSSectionDataMap[K] => {
      const record = sections[id] || DEFAULT_CMS_RECORDS[id];
      return (record?.data || DEFAULT_CMS_RECORDS[id].data) as CMSSectionDataMap[K];
    },
    [sections]
  );

  const updateSectionData = useCallback(
    async <K extends CMSSectionId>(id: K, data: CMSSectionDataMap[K]) => {
      if (!adminUser) {
        throw new Error("Authentication required to publish CMS updates.");
      }

      const updated = await saveCMSSection(id, data, {
        uid: adminUser.uid,
        email: adminUser.email,
        name: adminUser.displayName,
        role: adminUser.role,
        allowedCmsSections: adminUser.allowedCmsSections,
        permissions: adminUser.permissions,
        status: adminUser.status,
      });

      setSections((prev) => ({
        ...prev,
        [id]: updated,
      }));
    },
    [adminUser]
  );

  return (
    <CMSContext.Provider
      value={{
        sections,
        loading,
        getSectionData,
        updateSectionData,
        refresh: fetchSections,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error("useCMS must be used within a CMSProvider");
  }
  return context;
}
