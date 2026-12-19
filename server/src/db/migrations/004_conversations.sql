-- 004: conversazioni dell'assistente, messaggi e fonti di ogni risposta (fase 5)
-- Le chat: una per conversazione, con il titolo per l'elenco
CREATE TABLE conversations(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- I messaggi: domande e risposte, in ordine (clock_timestamp, non now)
CREATE TABLE messages(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK(role IN('user','assistant')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp()
);

-- Le fonti: i chunk citati da ogni risposta, con il numero tra quadre
CREATE TABLE message_sources(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chunk_id UUID REFERENCES chunks(id) ON DELETE SET NULL,
    message_id UUID NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    citation_number INTEGER NOT NULL CHECK( citation_number > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(message_id,citation_number)  
);


