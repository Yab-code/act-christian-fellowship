"use client";

import React, { useState, useEffect } from "react";
import {
  MdPhotoLibrary,
  MdAddPhotoAlternate,
  MdDelete,
  MdCheckCircle,
  MdLocationOn,
} from "react-icons/md";
import { useAuth } from "@/lib/context/AuthContext";
import { useLanguage } from "@/lib/context/LanguageContext";
import { canAccessModule, hasPermission } from "@/lib/permissions";
import AccessDenied from "@/components/admin/AccessDenied";
import {
  GalleryItem,
  subscribeGalleryItems,
  createGalleryItem,
  deleteGalleryItem,
} from "@/lib/gallery";
import { logAuditEvent } from "@/lib/audit";
import ImageUploader from "@/components/ImageUploader";

export default function AdminGalleryPage() {
  const { adminUser } = useAuth();
  const { language } = useLanguage();
  const isAmh = language === "am";

  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState("Worship Night");
  const [imageUrl, setImageUrl] = useState("");
  const [location, setLocation] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeGalleryItems((items) => {
      setGallery(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (!canAccessModule(adminUser, "gallery")) {
    return <AccessDenied module="gallery" />;
  }

  const canCreate = hasPermission(adminUser, "gallery", "create");
  const canDelete = hasPermission(adminUser, "gallery", "delete");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) return;

    setSubmitting(true);
    try {
      const createdId = await createGalleryItem({
        title: caption.trim(),
        caption: caption.trim(),
        category,
        location: location.trim() || adminUser?.departmentName || "Main Campus",
        image:
          imageUrl.trim() ||
          "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
      });

      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "CREATE_GALLERY_ITEM",
          module: "gallery",
          targetId: createdId,
          details: `Admin uploaded media photo: "${caption.trim()}" (${category})`,
        });
      }

      setIsModalOpen(false);
      setCaption("");
      setImageUrl("");
      setLocation("");
      setNotice(
        isAmh
          ? "አዲስ ፎቶ በተሳካ ሁኔታ ተጨምሯል"
          : "Photo uploaded to fellowship archives."
      );
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Failed to upload photo:", err);
      alert("Failed to save photo to Firestore.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, itemCaption: string) => {
    if (!window.confirm("Are you sure you want to delete this media item?")) return;
    try {
      await deleteGalleryItem(id);
      if (adminUser) {
        await logAuditEvent({
          actorUid: adminUser.uid,
          actorEmail: adminUser.email,
          actorName: adminUser.displayName,
          actorRole: adminUser.role,
          action: "DELETE_GALLERY_ITEM",
          module: "gallery",
          targetId: id,
          details: `Admin deleted media archive photo: "${itemCaption}"`,
        });
      }
      setNotice("Photo removed from gallery.");
      setTimeout(() => setNotice(null), 3000);
    } catch (err) {
      console.error("Failed to delete gallery item:", err);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant mb-1">
            <span>Ministry Operations</span>
            <span>&rarr;</span>
            <span className="text-secondary font-bold">Gallery</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            {isAmh ? "የፎቶ ጋለሪ" : "Media Gallery"}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl mt-1">
            {isAmh
              ? "የካምፓስ እና የህብረት ፎቶዎች ማህደር"
              : "Fellowship photo archives and campus media albums in Firestore."}
          </p>
        </div>

        {canCreate && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold transition-all shadow-md self-start sm:self-auto cursor-pointer"
          >
            <MdAddPhotoAlternate className="text-[18px] text-secondary-fixed" />
            <span>{isAmh ? "+ አዲስ ፎቶ ጨምር" : "+ Upload Media"}</span>
          </button>
        )}
      </div>

      {notice && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <MdCheckCircle className="text-[18px]" />
          <span>{notice}</span>
        </div>
      )}

      {loading ? (
        <div className="p-12 rounded-3xl bg-surface-container-lowest border border-surface-container-high text-center">
          <div className="w-8 h-8 border-3 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-xs text-on-surface-variant">Connecting to Firestore...</p>
        </div>
      ) : gallery.length === 0 ? (
        <div className="p-12 rounded-3xl bg-surface-container-lowest border border-surface-container-high/60 text-center">
          <MdPhotoLibrary className="text-[44px] text-secondary mx-auto mb-3 opacity-60" />
          <h3 className="text-sm font-bold text-on-surface">No Gallery Photos Yet</h3>
          <p className="text-xs text-on-surface-variant max-w-md mx-auto mt-1 mb-4">
            Upload campus photos and event highlights to populate the fellowship gallery.
          </p>
          {canCreate && (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container"
            >
              Upload First Photo
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div className="relative h-44 bg-surface-container-high overflow-hidden">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.caption || item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-on-surface-variant p-4 text-center">
                    <MdPhotoLibrary className="text-[36px] text-secondary mb-1" />
                    <span className="text-xs font-semibold">{item.category}</span>
                  </div>
                )}
                <div className="absolute top-2 left-2 bg-secondary/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  {item.category}
                </div>
              </div>

              <div className="p-3.5 flex flex-col justify-between flex-1">
                <div>
                  <p className="font-bold text-xs text-on-surface line-clamp-2">
                    {item.caption || item.title}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-on-surface-variant mt-1.5">
                    <span>{item.date || "Recent"}</span>
                    {item.location && (
                      <span className="flex items-center gap-0.5">
                        <MdLocationOn className="text-[12px] text-secondary" />
                        <span>{item.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                {canDelete && (
                  <div className="pt-2 mt-2 border-t border-surface-container-high/40 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.caption || item.title)}
                      className="text-on-surface-variant hover:text-error p-1 transition-colors cursor-pointer"
                      title="Delete Photo"
                    >
                      <MdDelete className="text-[16px]" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {isModalOpen && canCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => !submitting && setIsModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-surface-container-lowest border border-surface-container-high rounded-3xl p-6 shadow-2xl z-10 space-y-3.5">
            <h3 className="text-base font-bold text-on-surface pb-2 border-b border-surface-container-high">
              {isAmh ? "አዲስ ፎቶ ጨምር" : "Upload Photo"}
            </h3>

            <form onSubmit={handleUpload} className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">
                  {isAmh ? "የፎቶው መግለጫ / ርዕስ *" : "Caption / Event Title *"}
                </label>
                <input
                  type="text"
                  required
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="e.g. Campus Worship Gathering"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <ImageUploader
                label={isAmh ? "የፎቶ ፋይል (ከስልክ/ኮምፒውተር ይጫኑ)" : "Select Photo from Local Device"}
                value={imageUrl}
                onChange={(url) => setImageUrl(url)}
                folder="gallery"
                helpText={isAmh ? "የተመረጠውን ፎቶ በቀጥታ ይጭናል" : "Upload high-res JPG, PNG, or WebP photo directly from your device."}
              />

              <div>
                <label className="font-bold block mb-1">{isAmh ? "ምድብ" : "Category"}</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary cursor-pointer"
                >
                  <option value="Worship Night">Worship Night</option>
                  <option value="Outreach">Outreach</option>
                  <option value="Discipleship">Discipleship</option>
                  <option value="Leadership">Leadership</option>
                  <option value="Retreat">Retreat</option>
                  <option value="Campus Life">Campus Life</option>
                </select>
              </div>

              <div>
                <label className="font-bold block mb-1">{isAmh ? "ቦታ" : "Location"}</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Quad Chapel"
                  className="w-full px-3 py-2 rounded-xl bg-surface-container-low border border-surface-container-high text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-secondary"
                />
              </div>

              <div className="pt-3 border-t border-surface-container-high flex justify-end gap-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-surface-container cursor-pointer disabled:opacity-50"
                >
                  {isAmh ? "ይቅር" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-bold shadow-sm cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                >
                  {submitting && (
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  )}
                  <span>{isAmh ? "አስቀምጥ" : "Save Photo"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
