export type DatabaseAreaType =
  | "state"
  | "fct"
  | "lga"
  | "area_council"
  | "ward"
  | "polling_unit";

type AdministrativeAreaRow = {
  id: string;
  source_key: string;
  name: string;
  area_type: DatabaseAreaType;
  catalogue_code: string | null;
  is_active: boolean;
  created_at: string;
};

type AdministrativeAreaMembershipRow = {
  id: string;
  parent_area_id: string;
  parent_area_type: DatabaseAreaType;
  child_area_id: string;
  child_area_type: DatabaseAreaType;
  source_id: string;
  source_version: string;
  created_at: string;
};

type ProfileRow = {
  user_id: string;
  full_name: string | null;
  verified_area_id: string | null;
  verified_area_type: DatabaseAreaType | null;
  area_verified_at: string | null;
  created_at: string;
  updated_at: string;
};

type DeclaredGeographyClaimRow = {
  user_id: string;
  declared_area_id: string;
  declared_area_type: DatabaseAreaType;
  created_at: string;
  updated_at: string;
};

export type GeographyDatabase = {
  public: {
    Tables: {
      administrative_areas: {
        Row: AdministrativeAreaRow;
        Insert: Omit<AdministrativeAreaRow, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<AdministrativeAreaRow>;
        Relationships: [];
      };
      administrative_area_memberships: {
        Row: AdministrativeAreaMembershipRow;
        Insert: Omit<AdministrativeAreaMembershipRow, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<AdministrativeAreaMembershipRow>;
        Relationships: [];
      };
      reference_data_sources: {
        Row: {
          id: string;
          source_key: string;
          publisher: string;
          title: string;
          source_url: string | null;
          dataset_version: string | null;
          licence: string | null;
          provenance_status: "unresolved" | "reviewed";
          notes: string;
          created_at: string;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      administrative_area_sources: {
        Row: {
          id: string;
          area_id: string;
          source_id: string;
          source_record_key: string | null;
          source_version: string | null;
          relationship: string;
          notes: string;
          created_at: string;
        };
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      profiles: {
        Row: ProfileRow;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      declared_geography_claims: {
        Row: DeclaredGeographyClaimRow;
        Insert: {
          user_id: string;
          declared_area_id: string;
          declared_area_type: DatabaseAreaType;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Pick<
            DeclaredGeographyClaimRow,
            "declared_area_id" | "declared_area_type"
          >
        >;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      administrative_area_type: DatabaseAreaType;
    };
    CompositeTypes: Record<string, never>;
  };
};
