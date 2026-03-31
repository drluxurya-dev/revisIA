-- À exécuter dans le SQL Editor de votre projet Supabase
-- Objectif : Ajouter une colonne "subjects" à la table "profiles" pour stocker les matières favorites (ex: ['maths', 'physique']).

ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS subjects text[] DEFAULT '{}';
