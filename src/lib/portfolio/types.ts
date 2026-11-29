export type PortfolioProfile = {
  id: string;
  user_uid: string;
  slug: string;
  full_name: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  email_public: string | null;
  phone_public: string | null;
  website_url: string | null;
  profile_image_url: string | null;
  profile_image_source: 'none' | 'url' | 'upload' | 'admin_upload';
  cover_image_url: string | null;
  is_public: boolean;
  status: 'draft' | 'active' | 'hidden' | 'suspended';
  created_at: string;
  updated_at: string;
};
