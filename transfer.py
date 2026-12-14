import pandas as pd
from supabase import create_client, Client

# ============================================================
# SUPABASE CONFIGURATION
# ============================================================

SUPABASE_URL = "https://cnwcziylsysxvferbglc.supabase.co"

SUPABASE_KEY = "sb_publishable_Z9sKpKLC2hIyUU0gg9byvQ_Q7KQfdLE"

EXCEL_FILE = "B2B_Services_Marketplace_Master_Taxonomy.xlsx"

# ============================================================
# CONNECT TO SUPABASE
# ============================================================

supabase: Client = create_client(
    SUPABASE_URL,
    SUPABASE_KEY
)

# ============================================================
# READ EXCEL
# ============================================================

try:
    df = pd.read_excel(EXCEL_FILE)

except Exception as e:
    print(f"Could not open Excel file: {e}")
    exit()

print("=" * 60)
print("AGORA MARKETPLACE TAXONOMY IMPORTER")
print("=" * 60)
print(f"Loaded {len(df)} rows")
print()

# ============================================================
# IMPORT
# ============================================================

inserted = 0
duplicates = 0
failed = 0

for index, row in df.iterrows():

    try:

        # ------------------------------------
        # READ COLUMNS
        # ------------------------------------

        sector_code = str(
            row["Sector ID"]
        ).strip()

        sector_name = str(
            row["Sector Name"]
        ).strip()

        category_name = str(
            row["Category Name"]
        ).strip()

        subcategory_name = str(
            row["Subcategory Name"]
        ).strip()

        service_name = str(
            row["Individual Service (Normalized Label)"]
        ).strip()

        industry_tags = ""

        technology_tags = ""

        skill_tags = ""

        if not pd.isna(
            row["Targeted Industry Tags"]
        ):
            industry_tags = str(
                row["Targeted Industry Tags"]
            ).strip()

        if not pd.isna(
            row["Core Technology Tags"]
        ):
            technology_tags = str(
                row["Core Technology Tags"]
            ).strip()

        if not pd.isna(
            row["Specialized Skills Tags"]
        ):
            skill_tags = str(
                row["Specialized Skills Tags"]
            ).strip()

        print(
            f"[{index+1}/{len(df)}] Processing -> {service_name}"
        )

        # ------------------------------------
        # CHECK FOR DUPLICATES
        # ------------------------------------

        existing = (
            supabase
            .table("taxonomy_master")
            .select("id")
            .eq("sector_code", sector_code)
            .eq("category_name", category_name)
            .eq("subcategory_name", subcategory_name)
            .eq("service_name", service_name)
            .execute()
        )

        if existing.data:

            duplicates += 1

            print(
                f"    Duplicate skipped."
            )

            continue

        # ------------------------------------
        # INSERT
        # ------------------------------------

        data = {

            "sector_code": sector_code,

            "sector_name": sector_name,

            "category_name": category_name,

            "subcategory_name": subcategory_name,

            "service_name": service_name,

            "industry_tags": industry_tags,

            "technology_tags": technology_tags,

            "skill_tags": skill_tags

        }

        (
            supabase
            .table("taxonomy_master")
            .insert(data)
            .execute()
        )

        inserted += 1

        print(
            f"    Inserted successfully."
        )

    except Exception as e:

        failed += 1

        print(
            f"    ERROR: {e}"
        )

# ============================================================
# SUMMARY
# ============================================================

print()
print("=" * 60)
print("IMPORT COMPLETED")
print("=" * 60)

print(f"Inserted  : {inserted}")
print(f"Duplicates: {duplicates}")
print(f"Failed    : {failed}")

print("=" * 60)