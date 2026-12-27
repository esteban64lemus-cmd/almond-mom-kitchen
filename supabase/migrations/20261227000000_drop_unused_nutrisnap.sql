-- "NutriSnap" is an empty leftover table (id, created_at only) that the app
-- never reads. Its RLS policies let any signed-in user read, edit and delete
-- every row. Dropping it removes that open door.
drop table if exists public."NutriSnap";
