import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabaseClient";
import { upsertProfile, type UserProfile } from "@/lib/profileService";
import toast from "react-hot-toast";

interface ProfileFormProps {
  profile: UserProfile;
  onSaved?: (profile: UserProfile) => void;
}

const timezones = [
  "UTC",
  "America/Los_Angeles",
  "America/New_York",
  "Europe/London",
  "Europe/Paris",
  "Africa/Casablanca",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
];

const ProfileForm = ({ profile, onSaved }: ProfileFormProps) => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<UserProfile>({
    defaultValues: {
      id: profile.id,
      full_name: profile.full_name || "",
      title: profile.title || "",
      company: profile.company || "",
      location: profile.location || "",
      timezone: profile.timezone || "UTC",
      website: profile.website || "",
      bio: profile.bio || "",
      preferences: profile.preferences || {},
    },
  });

  const onSubmit = async (values: UserProfile) => {
    try {
      const updated = await upsertProfile(supabase, values);
      toast.success("Profile saved");
      reset(updated);
      if (onSaved) onSaved(updated);
    } catch (err: any) {
      toast.error(err?.message || "Failed to save profile");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Full name</label>
        <Input
          {...register("full_name", { required: "Full name is required" })}
          placeholder="Your name"
          aria-invalid={!!errors.full_name}
        />
        {errors.full_name && <p className="text-xs text-destructive mt-1">{errors.full_name.message}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <Input {...register("title")} placeholder="e.g., Founder, Product Manager" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Company</label>
          <Input {...register("company")} placeholder="Company name" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <Input {...register("location")} placeholder="City, Country" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Timezone</label>
          <select
            className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            {...register("timezone")}
          >
            {timezones.map((tz) => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Website</label>
        <Input
          {...register("website", {
            validate: (v) => !v || /^https?:\/\/.+/i.test(v) || "Enter a valid URL (https://...)",
          })}
          placeholder="https://example.com"
          aria-invalid={!!errors.website}
        />
        {errors.website && <p className="text-xs text-destructive mt-1">{errors.website.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Bio</label>
        <Textarea
          {...register("bio")}
          placeholder="Tell us about yourself..."
          rows={5}
        />
        <p className="text-xs text-muted-foreground mt-1">This may be visible to others in collaborative features.</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Preferences</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("preferences.newsletter")} />
            Receive product updates
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("preferences.share_profile")} />
            Allow others to view my profile
          </label>
        </div>
      </div>

      <div className="pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Save profile"}
        </Button>
      </div>
    </form>
  );
};

export default ProfileForm;


