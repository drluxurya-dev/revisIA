-- Création de la table des Livres
CREATE TABLE books (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  author TEXT,
  description TEXT,
  cover_url TEXT,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activation du Row Level Security sur 'books'
ALTER TABLE books ENABLE ROW LEVEL SECURITY;

-- Politique : Tout le monde peut voir les livres publics
CREATE POLICY "Les livres publics sont visibles par tous" 
ON books FOR SELECT 
USING (is_public = true);

-- Politique : Un utilisateur peut voir ses propres livres
CREATE POLICY "Visibilité propriétaire (Select)" 
ON books FOR SELECT 
USING (auth.uid() = user_id);

-- Politique : Seul le propriétaire peut créer/modifier/supprimer
CREATE POLICY "Action propriétaire (Insert)" 
ON books FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Action propriétaire (Update)" 
ON books FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Action propriétaire (Delete)" 
ON books FOR DELETE 
USING (auth.uid() = user_id);


-- Création de la table des Pages Numérisées
CREATE TABLE book_pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id UUID REFERENCES books(id) ON DELETE CASCADE,
  page_number INTEGER NOT NULL,
  image_url TEXT NOT NULL,
  extracted_text TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activation du Row Level Security sur 'book_pages'
ALTER TABLE book_pages ENABLE ROW LEVEL SECURITY;

-- Politique : Tout le monde peut voir les pages des livres publics
CREATE POLICY "Lecture des pages pour les livres publics" 
ON book_pages FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM books 
    WHERE books.id = book_pages.book_id AND books.is_public = true
  )
);

-- Politique : Le propriétaire du livre peut voir ses pages privées
CREATE POLICY "Visibilité propriétaire des pages" 
ON book_pages FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM books 
    WHERE books.id = book_pages.book_id AND books.user_id = auth.uid()
  )
);

-- Politique : Insertion/Modification/Suppression réservée au propriétaire du livre
CREATE POLICY "Action propriétaire pages (Insert)" 
ON book_pages FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM books 
    WHERE books.id = book_pages.book_id AND books.user_id = auth.uid()
  )
);

CREATE POLICY "Action propriétaire pages (Update)" 
ON book_pages FOR UPDATE 
USING (
  EXISTS (
    SELECT 1 FROM books 
    WHERE books.id = book_pages.book_id AND books.user_id = auth.uid()
  )
);

CREATE POLICY "Action propriétaire pages (Delete)" 
ON book_pages FOR DELETE 
USING (
  EXISTS (
    SELECT 1 FROM books 
    WHERE books.id = book_pages.book_id AND books.user_id = auth.uid()
  )
);


-- Création du Storage Bucket pour les fichiers de la bibliothèque
INSERT INTO storage.buckets (id, name, public) 
VALUES ('library-files', 'library-files', true);

-- Politique de sécurité pour le bucket 'library-files' (Lecture publique, Écriture authentifiée)
CREATE POLICY "Lecture publique des images"
ON storage.objects FOR SELECT
USING (bucket_id = 'library-files');

CREATE POLICY "Upload utilisateur"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'library-files' AND auth.role() = 'authenticated'
);

CREATE POLICY "Modification / Suppression utilisateur"
ON storage.objects FOR UPDATE
USING (bucket_id = 'library-files' AND auth.uid() = owner);

CREATE POLICY "Suppression utilisateur (Delete)"
ON storage.objects FOR DELETE
USING (bucket_id = 'library-files' AND auth.uid() = owner);
