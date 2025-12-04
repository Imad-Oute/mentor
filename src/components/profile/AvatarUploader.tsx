import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/lib/supabaseClient";
import { uploadAvatar, upsertProfile } from "@/lib/profileService";
import toast from "react-hot-toast";

interface AvatarUploaderProps {
  userId: string;
  currentUrl?: string | null;
  onUploaded?: (url: string) => void;
}

const AvatarUploader = ({ userId, currentUrl, onUploaded }: AvatarUploaderProps) => {
  const [preview, setPreview] = useState<string | null>(currentUrl || null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [previousUrl, setPreviousUrl] = useState<string | null>(currentUrl || null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setPreview(currentUrl || null);
    setPreviousUrl(currentUrl || null);
  }, [currentUrl]);

  const onFileChange = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleSelect = () => inputRef.current?.click();

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) onFileChange(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleUpload = async () => {
    const file = inputRef.current?.files?.[0];
    if (!file) {
      toast.error("Please select a file first.");
      return;
    }
    try {
      setUploading(true);
      setProgress(10);
      const { url } = await uploadAvatar(supabase, userId, file);
      setProgress(80);
      await upsertProfile(supabase, { id: userId, avatar_url: url });
      setProgress(100);
      toast.success("Avatar uploaded");
      setPreviousUrl(url || previousUrl);
      if (onUploaded) onUploaded(url);
    } catch (err: any) {
      toast.error(err?.message || "Failed to upload avatar");
    } finally {
      setUploading(false);
      setTimeout(() => setProgress(0), 600);
    }
  };

  const handleRevert = async () => {
    setPreview(previousUrl);
    if (previousUrl) {
      await upsertProfile(supabase, { id: userId, avatar_url: previousUrl });
      if (onUploaded) onUploaded(previousUrl);
      toast.success("Reverted avatar");
    }
  };

  return (
    <div>
      <div
        className="border border-dashed border-border rounded-lg p-4 flex items-center gap-4"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        aria-label="Avatar dropzone"
      >
        {preview ? (
          <img
            src={preview}
            alt="Avatar preview"
            className="h-20 w-20 rounded-full object-cover"
          />
        ) : (
          <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center text-sm text-muted-foreground">
            No avatar
          </div>
        )}
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">
            Drag and drop or choose a file. PNG, JPG up to 5MB.
          </p>
          <div className="mt-2 flex items-center gap-2">
            <Input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onFileChange(file);
              }}
            />
            <Button size="sm" variant="secondary" onClick={handleSelect}>
              Choose file
            </Button>
            <Button size="sm" onClick={handleUpload} disabled={uploading}>
              {uploading ? "Uploading..." : "Upload"}
            </Button>
            {previousUrl && (
              <Button size="sm" variant="ghost" onClick={handleRevert}>
                Revert
              </Button>
            )}
          </div>
          {progress > 0 && (
            <div className="mt-3">
              <Progress value={progress} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AvatarUploader;


