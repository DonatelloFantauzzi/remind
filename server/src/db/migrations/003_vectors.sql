-- 003_vectors.sql — fase 4: gli embeddings dei chunk


-- 1. pgvector: il tipo vector e le distanze
CREATE EXTENSION IF NOT EXISTS vector;


-- 2. la colonna dei vettori sui chunk (facoltativa: i chunk già salvati restano NULL)
ALTER TABLE chunks
ADD COLUMN embedding VECTOR(1024);     


-- 3. l'indice HNSW per la distanza coseno
CREATE INDEX chunks_embedding_idx ON chunks USING hnsw ( embedding vector_cosine_ops );