-- Users table
CREATE TABLE users (
                       id SERIAL PRIMARY KEY NOT NULL,
                       name VARCHAR(100) NOT NULL,
                       email VARCHAR(255) UNIQUE NOT NULL,
                       password VARCHAR(255),
                       provider VARCHAR(50),
                       profile_picture BYTEA,
                       verified BOOLEAN NOT NULL
);

-- Images table
CREATE TABLE images (
                        id SERIAL PRIMARY KEY NOT NULL,
                        image BYTEA NOT NULL
);

-- Followers table
CREATE TABLE followers (
                           id SERIAL PRIMARY KEY NOT NULL,
                           user_id INTEGER NOT NULL,
                           follower_user_id INTEGER NOT NULL,
                           FOREIGN KEY (user_id) REFERENCES users(id),
                           FOREIGN KEY (follower_user_id) REFERENCES users(id)
);

-- Projects table
CREATE TABLE projects (
                          id SERIAL PRIMARY KEY NOT NULL,
                          title VARCHAR(255) NOT NULL,
                          content TEXT NOT NULL,
                          mercado_pago_url VARCHAR(255) NOT NULL,
                          currency VARCHAR(3) NOT NULL,
                          min_amount INTEGER NOT NULL,
                          max_amount INTEGER NOT NULL,
                          title_image BYTEA,
                          creator_id INTEGER NOT NULL,
                          FOREIGN KEY (creator_id) REFERENCES users(id)
);

-- Project members table
CREATE TABLE project_members (
                                 id SERIAL PRIMARY KEY NOT NULL,
                                 project_id INTEGER NOT NULL,
                                 user_id INTEGER NOT NULL,
                                 role VARCHAR(50) NOT NULL,
                                 FOREIGN KEY (project_id) REFERENCES projects(id),
                                 FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Project images table
CREATE TABLE project_images (
                                id SERIAL PRIMARY KEY NOT NULL,
                                project_id INTEGER NOT NULL,
                                image_id INTEGER NOT NULL,
                                FOREIGN KEY (project_id) REFERENCES projects(id),
                                FOREIGN KEY (image_id) REFERENCES images(id)
);

-- Project followers table
CREATE TABLE project_followers (
                                   id SERIAL PRIMARY KEY NOT NULL,
                                   project_id INTEGER NOT NULL,
                                   user_id INTEGER NOT NULL,
                                   FOREIGN KEY (project_id) REFERENCES projects(id),
                                   FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Project payments table
CREATE TABLE project_payments (
                                  id SERIAL PRIMARY KEY NOT NULL,
                                  project_id INTEGER NOT NULL,
                                  user_id INTEGER NOT NULL,
                                  amount INTEGER NOT NULL,
                                  user_payment_status VARCHAR(20) NOT NULL,
                                  owner_payment_status VARCHAR(20) NOT NULL,
                                  FOREIGN KEY (project_id) REFERENCES projects(id),
                                  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Posts table
CREATE TABLE posts (
                       id SERIAL PRIMARY KEY NOT NULL,
                       user_id INTEGER NOT NULL,
                       project_id INTEGER NOT NULL,
                       title VARCHAR(255) NOT NULL,
                       content TEXT NOT NULL,
                       time_stamp TIMESTAMP NOT NULL,
                       FOREIGN KEY (user_id) REFERENCES users(id),
                       FOREIGN KEY (project_id) REFERENCES projects(id)
);

-- Posts images table
CREATE TABLE post_images (
                              id SERIAL PRIMARY KEY NOT NULL,
                              post_id INTEGER NOT NULL,
                              image_id INTEGER NOT NULL,
                              FOREIGN KEY (post_id) REFERENCES posts(id),
                              FOREIGN KEY (image_id) REFERENCES images(id)
);

-- Posts comments table
CREATE TABLE post_comments (
                                id SERIAL PRIMARY KEY NOT NULL,
                                post_id INTEGER NOT NULL,
                                user_id INTEGER NOT NULL,
                                content TEXT NOT NULL,
                                time_stamp TIMESTAMP NOT NULL,
                                FOREIGN KEY (post_id) REFERENCES posts(id),
                                FOREIGN KEY (user_id) REFERENCES users(id)
);
CREATE TABLE post_likes (
                                id SERIAL PRIMARY KEY NOT NULL,
                                post_id INTEGER NOT NULL,
                                user_id INTEGER NOT NULL,
                                FOREIGN KEY (post_id) REFERENCES posts(id),
                                FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Messages table
CREATE TABLE messages (
                          id SERIAL PRIMARY KEY NOT NULL,
                          sender_id INTEGER NOT NULL,
                          receiver_id INTEGER NOT NULL,
                          content TEXT NOT NULL,
                          time_stamp TIMESTAMP NOT NULL,
                          FOREIGN KEY (sender_id) REFERENCES users(id),
                          FOREIGN KEY (receiver_id) REFERENCES users(id)
);

-- Saved posts table
CREATE TABLE saved_posts (
                             id SERIAL PRIMARY KEY NOT NULL,
                             user_id INTEGER NOT NULL,
                             post_id INTEGER NOT NULL,
                             FOREIGN KEY (user_id) REFERENCES users(id),
                             FOREIGN KEY (post_id) REFERENCES posts(id)
);

-- Tags table
CREATE TABLE tags (
    id SERIAL PRIMARY KEY NOT NULL ,
    tag_es TEXT NOT NULL,
    tag_en TEXT NOT NULL
);

-- User Tags
CREATE TABLE user_tags (
                              id SERIAL PRIMARY KEY NOT NULL,
                              user_id INTEGER NOT NULL,
                              tag_id INTEGER NOT NULL,
                              FOREIGN KEY (user_id) REFERENCES users(id),
                              FOREIGN KEY (tag_id) REFERENCES tags(id)
);

-- Project tags table
CREATE TABLE project_tags (
                              id SERIAL PRIMARY KEY NOT NULL,
                              project_id INTEGER NOT NULL,
                              tag_id INTEGER NOT NULL,
                              FOREIGN KEY (project_id) REFERENCES projects(id),
                              FOREIGN KEY (tag_id) REFERENCES tags(id)
);

CREATE TABLE notifications (
    id SERIAL PRIMARY KEY NOT NULL,
    user_id INTEGER NOT NULL,
    content VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    read BOOL NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE token (
    id SERIAL PRIMARY KEY NOT NULL,
    user_id INTEGER NOT NULL,
    token VARCHAR(255) NOT NULL,
    expiration TIMESTAMP NOT NULL,
    type VARCHAR(50) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insertar tags en inglés y español

INSERT INTO tags (tag_es, tag_en) VALUES
-- Industrias y Sectores Productivos
('Fintech', 'Fintech'),
('Agtech', 'Agtech'),
('Healthtech', 'Healthtech'),
('Construcción', 'Construction'),
('Turismo', 'Tourism'),
('Logística', 'Logistics'),
('Retail', 'Retail'),
('Energía', 'Energy'),
('Bienes Raíces', 'Real Estate'),
('Servicios Profesionales', 'Professional Services'),

-- Artes y Cultura
('Cine', 'Cinema'),
('Teatro', 'Theatre'),
('Literatura', 'Literature'),
('Música', 'Music'),
('Fotografía', 'Photography'),
('Danza', 'Dance'),
('Artes Visuales', 'Visual Arts'),
('Documental', 'Documentary'),
('Animación', 'Animation'),
('Performance', 'Performance'),
('Arte Urbano', 'Street Art'),
('Patrimonio Cultural', 'Cultural Heritage'),

-- Educación y Conocimiento
('Educación Formal', 'Formal Education'),
('Educación No Formal', 'Non-Formal Education'),
('Educación Popular', 'Popular Education'),
('Inclusión Educativa', 'Educational Inclusion'),
('Capacitación Laboral', 'Job Training'),
('Ciencia y Tecnología', 'Science and Technology'),
('Alfabetización Digital', 'Digital Literacy'),
('Formación Docente', 'Teacher Training'),
('Educación Ambiental', 'Environmental Education'),
('Divulgación Científica', 'Science Outreach'),
('Educación STEAM', 'STEAM Education'),

-- Tecnología e Innovación
('Inteligencia Artificial', 'Artificial Intelligence'),
('Blockchain', 'Blockchain'),
('Aprendizaje Automático', 'Machine Learning'),
('Realidad Aumentada', 'Augmented Reality'),
('Realidad Virtual', 'Virtual Reality'),
('Internet de las Cosas', 'IoT'),
('Ciberseguridad', 'Cybersecurity'),
('Software como Servicio', 'SaaS'),
('Web3', 'Web3'),
('Código Abierto', 'Open Source'),
('Automatización', 'Automation'),
('Big Data', 'Big Data'),

-- Impacto Social y Ambiental
('Sustentabilidad', 'Sustainability'),
('Energías Renovables', 'Renewable Energy'),
('Inclusión Social', 'Social Inclusion'),
('Desarrollo Comunitario', 'Community Development'),
('Equidad de Género', 'Gender Equity'),
('Accesibilidad', 'Accessibility'),
('Economía Circular', 'Circular Economy'),
('Cambio Climático', 'Climate Change'),
('Derechos Humanos', 'Human Rights'),
('Salud Pública', 'Public Health'),
('Integración Regional', 'Regional Integration'),
('Ruralidad', 'Rural Development'),

-- Formato o Enfoque del Proyecto
('Startup', 'Startup'),
('ONG', 'NGO'),
('Cooperativa', 'Cooperative'),
('Fundación', 'Foundation'),
('Colectivo Artístico', 'Art Collective'),
('Asociación Civil', 'Civil Association'),
('Proyecto Independiente', 'Independent Project'),
('Plataforma', 'Platform'),
('Aplicación', 'App'),
('Marketplace', 'Marketplace'),
('Evento', 'Event'),
('Taller', 'Workshop'),
('Serie', 'Series'),
('Película', 'Film'),
('Obra', 'Play'),
('Podcast', 'Podcast');
