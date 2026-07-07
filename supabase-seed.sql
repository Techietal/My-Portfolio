
> portfolio@0.0.0 supabase:seed-sql
> node scripts/printSupabaseSeedSql.js

create table if not exists public.portfolio_profile (
  id text primary key,
  name text not null,
  logo_text text,
  logo_accent text,
  role_prefix text,
  use_role_article boolean not null default true,
  hero_roles text[] not null default array[]::text[],
  hero_description text,
  primary_cta_label text,
  primary_cta_href text,
  secondary_cta_label text,
  secondary_cta_href text,
  site_title text,
  meta_description text,
  og_title text,
  og_description text,
  twitter_title text,
  twitter_description text,
  about_body jsonb not null default '[]'::jsonb,
  publication_read_more_label text,
  publication_read_more_icon_class text,
  contact_headline text,
  contact_subtitle text,
  contact_cta_label text,
  contact_cta_href text,
  contact_cta_icon_class text,
  footer_copyright_template text,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_sections (
  id text primary key,
  title text not null,
  href text not null,
  show_nav boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_links (
  id text primary key,
  label text not null,
  icon_class text,
  href text not null,
  value text,
  show_hero boolean not null default false,
  show_footer boolean not null default false,
  show_contact boolean not null default false,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id text primary key,
  title text not null,
  icon text,
  description text,
  highlights text[] not null default array[]::text[],
  tags text[] not null default array[]::text[],
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_experiences (
  id text primary key,
  company text not null,
  role text not null,
  period text,
  bullets text[] not null default array[]::text[],
  tags text[] not null default array[]::text[],
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_skill_groups (
  id text primary key,
  category text not null,
  icon text,
  items text[] not null default array[]::text[],
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_achievements (
  id text primary key,
  title text not null,
  subtitle text,
  icon text,
  color text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_publications (
  id text primary key,
  title text not null,
  venue text,
  year text,
  badge text,
  badge_class text,
  link text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_stats (
  id text primary key,
  value text not null,
  label text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_profile enable row level security;
alter table public.portfolio_sections enable row level security;
alter table public.portfolio_links enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_experiences enable row level security;
alter table public.portfolio_skill_groups enable row level security;
alter table public.portfolio_achievements enable row level security;
alter table public.portfolio_publications enable row level security;
alter table public.portfolio_stats enable row level security;

drop policy if exists "portfolio_profile_public_read" on public.portfolio_profile;
drop policy if exists "portfolio_sections_public_read" on public.portfolio_sections;
drop policy if exists "portfolio_links_public_read" on public.portfolio_links;
drop policy if exists "portfolio_projects_public_read" on public.portfolio_projects;
drop policy if exists "portfolio_experiences_public_read" on public.portfolio_experiences;
drop policy if exists "portfolio_skill_groups_public_read" on public.portfolio_skill_groups;
drop policy if exists "portfolio_achievements_public_read" on public.portfolio_achievements;
drop policy if exists "portfolio_publications_public_read" on public.portfolio_publications;
drop policy if exists "portfolio_stats_public_read" on public.portfolio_stats;

create policy "portfolio_profile_public_read" on public.portfolio_profile for select to anon using (true);
create policy "portfolio_sections_public_read" on public.portfolio_sections for select to anon using (true);
create policy "portfolio_links_public_read" on public.portfolio_links for select to anon using (true);
create policy "portfolio_projects_public_read" on public.portfolio_projects for select to anon using (true);
create policy "portfolio_experiences_public_read" on public.portfolio_experiences for select to anon using (true);
create policy "portfolio_skill_groups_public_read" on public.portfolio_skill_groups for select to anon using (true);
create policy "portfolio_achievements_public_read" on public.portfolio_achievements for select to anon using (true);
create policy "portfolio_publications_public_read" on public.portfolio_publications for select to anon using (true);
create policy "portfolio_stats_public_read" on public.portfolio_stats for select to anon using (true);

insert into public.portfolio_profile (id, name, logo_text, logo_accent, role_prefix, use_role_article, hero_roles, hero_description, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, site_title, meta_description, og_title, og_description, twitter_title, twitter_description, about_body, publication_read_more_label, publication_read_more_icon_class, contact_headline, contact_subtitle, contact_cta_label, contact_cta_href, contact_cta_icon_class, footer_copyright_template)
values
('main', 'Silaparasetti Lohith', 'SL', '.', 'I''m', true, array['AI/ML Engineer', 'Agentic Systems Builder', 'Competitive Programmer']::text[], 'Published researcher · ICPC Rank 71 · Agent Builder. Specializing in AI/ML and agentic systems with research in Nature Portfolio and IEEE.', 'View Projects', '#projects', 'Get in Touch', '#contact', 'Silaparasetti Lohith | AI/ML Engineer', 'Portfolio of Silaparasetti Lohith, an AI/ML Engineer specializing in Agentic Systems and Published Researcher.', 'Silaparasetti Lohith | AI/ML Engineer', 'Specializing in AI/ML, Agentic Systems, and Published Research in Nature Portfolio & IEEE.', 'Silaparasetti Lohith | AI/ML Engineer', 'Specializing in AI/ML, Agentic Systems, and Published Research.', $portfolio_json$[
  {
    "_type": "block",
    "style": "normal",
    "children": [
      {
        "_type": "span",
        "text": "I am an AI/ML Engineer specializing in agentic systems and multi-agent pipelines. With a strong foundation in competitive programming (ICPC Rank 71), I bridge the gap between algorithmic efficiency and cutting-edge artificial intelligence.",
        "marks": []
      }
    ]
  },
  {
    "_type": "block",
    "style": "normal",
    "children": [
      {
        "_type": "span",
        "text": "My research, published in ",
        "marks": []
      },
      {
        "_type": "span",
        "text": "Scientific Reports (Nature Portfolio)",
        "marks": [
          "strong"
        ]
      },
      {
        "_type": "span",
        "text": " and ",
        "marks": []
      },
      {
        "_type": "span",
        "text": "IEEE",
        "marks": [
          "strong"
        ]
      },
      {
        "_type": "span",
        "text": ", focuses on task scheduling and resource optimization in heterogeneous cloud environments. I have architected over 10 specialized AI agents using state-of-the-art frameworks like AutoGen and LangGraph.",
        "marks": []
      }
    ]
  }
]$portfolio_json$::jsonb, 'Read Paper', 'fas fa-arrow-right', 'Let''s build something remarkable', 'Currently open to new opportunities and collaborations in AI/ML.', 'Say Hello', 'mailto:lohith.its@gmail.com', 'fas fa-paper-plane', '© {year} Silaparasetti Lohith. All rights reserved.')
on conflict (id) do update
set name = excluded.name,
    logo_text = excluded.logo_text,
    logo_accent = excluded.logo_accent,
    role_prefix = excluded.role_prefix,
    use_role_article = excluded.use_role_article,
    hero_roles = excluded.hero_roles,
    hero_description = excluded.hero_description,
    primary_cta_label = excluded.primary_cta_label,
    primary_cta_href = excluded.primary_cta_href,
    secondary_cta_label = excluded.secondary_cta_label,
    secondary_cta_href = excluded.secondary_cta_href,
    site_title = excluded.site_title,
    meta_description = excluded.meta_description,
    og_title = excluded.og_title,
    og_description = excluded.og_description,
    twitter_title = excluded.twitter_title,
    twitter_description = excluded.twitter_description,
    about_body = excluded.about_body,
    publication_read_more_label = excluded.publication_read_more_label,
    publication_read_more_icon_class = excluded.publication_read_more_icon_class,
    contact_headline = excluded.contact_headline,
    contact_subtitle = excluded.contact_subtitle,
    contact_cta_label = excluded.contact_cta_label,
    contact_cta_href = excluded.contact_cta_href,
    contact_cta_icon_class = excluded.contact_cta_icon_class,
    footer_copyright_template = excluded.footer_copyright_template,
    updated_at = now();
insert into public.portfolio_sections (id, title, href, show_nav, sort_order)
values
('about', 'About Me', '#about', true, 1),
('experience', 'Experience', '#experience', true, 2),
('projects', 'Key Projects', '#projects', true, 3),
('publications', 'Publications', '#publications', false, 4),
('skills', 'Technical Skills', '#skills', true, 5),
('achievements', 'Achievements', '#achievements', false, 6),
('contact', 'Get In Touch', '#contact', true, 7)
on conflict (id) do update
set title = excluded.title,
    href = excluded.href,
    show_nav = excluded.show_nav,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_links (id, label, icon_class, href, value, show_hero, show_footer, show_contact, sort_order)
values
('github', 'GitHub', 'fab fa-github', 'https://github.com/Techietal', 'Techietal', true, true, true, 1),
('linkedin', 'LinkedIn', 'fab fa-linkedin', 'https://www.linkedin.com/in/lohith-silaparasetti-232166260/', 'Silaparasetti Lohith', true, true, true, 2),
('email', 'Email', 'fas fa-envelope', 'mailto:lohith.its@gmail.com', 'lohith.its@gmail.com', true, true, true, 3),
('phone', 'Phone', 'fas fa-phone', 'tel:+917386344894', '+91 7386344894', false, false, true, 4)
on conflict (id) do update
set label = excluded.label,
    icon_class = excluded.icon_class,
    href = excluded.href,
    value = excluded.value,
    show_hero = excluded.show_hero,
    show_footer = excluded.show_footer,
    show_contact = excluded.show_contact,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_projects (id, title, icon, description, highlights, tags, sort_order)
values
('project-1', 'Project Pulse', 'fa-chart-line', 'AI-powered project monitoring system orchestrating specialized agents for health reporting.', array['Sequential agent pipeline with typed state management', 'ChromaDB-backed historical storage for trend analysis', 'Streamlit dashboard with per-project risk metrics']::text[], array['LangGraph', 'Azure DevOps', 'ChromaDB', 'Streamlit', 'Ollama']::text[], 1),
('project-2', 'Heart Disease Prediction', 'fa-heart-pulse', 'Hybrid ensemble model using medical datasets to predict cardiovascular risk.', array['93.44% accuracy via voting classifier ensemble', '33% reduction in log loss over base models', 'Systematic feature selection for clinical efficiency']::text[], array['XGBoost', 'SVM', 'Random Forest', 'Scikit-Learn']::text[], 2)
on conflict (id) do update
set title = excluded.title,
    icon = excluded.icon,
    description = excluded.description,
    highlights = excluded.highlights,
    tags = excluded.tags,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_experiences (id, company, role, period, bullets, tags, sort_order)
values
('experience-1', 'MAQ Software', 'Associate Software Engineer', 'Jan 2026 – Present', array['Completed structured AI/ML and Agentic AI training covering Python, RAG, and multi-agent orchestration.', 'Built 10 AI agents using Microsoft Copilot Studio, Semantic Kernel, AutoGen, and ChromaDB.', 'Delivered a capstone Intelligent Client Delivery Agent with hybrid RAG and health scoring.']::text[], array['AutoGen', 'Semantic Kernel', 'ChromaDB', 'LlamaIndex', 'RAG']::text[], 1),
('experience-2', 'Accenture', 'Advanced Application Engineer Analyst Intern', 'Jun – Jul 2025', array['Designed and tested SAP ABAP programs, CDS Views, and CPI integrations.', 'Authored Functional Design (FD) and Technical Unit Test (TUT) plans.', 'Facilitated knowledge transfer sessions, reducing onboarding ambiguity.']::text[], array['SAP ABAP', 'CDS Views', 'CPI', 'Adobe Forms']::text[], 2),
('experience-3', 'IIIT Sonepat', 'Research Intern', 'Aug 2024 – May 2025', array['Designed a novel task scheduling algorithm reducing makespan by 23.2%.', 'Developed an energy-constrained workflow scheduling algorithm published in Nature Portfolio.', 'Benchmarked state-of-the-art scheduling heuristics for cost efficiency.']::text[], array['Cloud Computing', 'Scheduling', 'DVFS']::text[], 3)
on conflict (id) do update
set company = excluded.company,
    role = excluded.role,
    period = excluded.period,
    bullets = excluded.bullets,
    tags = excluded.tags,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_skill_groups (id, category, icon, items, sort_order)
values
('skill-group-1', 'Programming Languages', 'fa-code', array['C++', 'Java', 'Python', 'JavaScript']::text[], 1),
('skill-group-2', 'AI/ML Frameworks', 'fa-brain', array['LangChain', 'LangGraph', 'Crew AI', 'AutoGen', 'Semantic Kernel', 'PyTorch', 'Scikit-Learn']::text[], 2),
('skill-group-3', 'Web & Backend', 'fa-laptop-code', array['React.js', 'Node.js', 'Express', 'FastAPI']::text[], 3),
('skill-group-4', 'Databases', 'fa-database', array['MySQL', 'MongoDB', 'ChromaDB', 'PostgreSQL']::text[], 4),
('skill-group-5', 'Tools & Platforms', 'fa-toolbox', array['Git', 'Docker', 'AWS', 'Azure', 'Microsoft Copilot Studio', 'SAP', 'LlamaIndex']::text[], 5)
on conflict (id) do update
set category = excluded.category,
    icon = excluded.icon,
    items = excluded.items,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_achievements (id, title, subtitle, icon, color, sort_order)
values
('achievement-1', 'ICPC Rank 71', 'Kanpur Regionals 2025', 'fa-trophy', 'var(--accent)', 1),
('achievement-2', '4★ CodeChef', 'Max Rating 1817', 'fa-star', 'var(--ink)', 2),
('achievement-3', 'Pupil Codeforces', 'Max Rating 1325', 'fa-bolt', 'var(--accent)', 3),
('achievement-4', '500+ Problems', 'Competitive Platforms', 'fa-check-double', 'var(--ink)', 4)
on conflict (id) do update
set title = excluded.title,
    subtitle = excluded.subtitle,
    icon = excluded.icon,
    color = excluded.color,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_publications (id, title, venue, year, badge, badge_class, link, sort_order)
values
('publication-1', 'Energy-constrained workflow scheduling for DVFS-enabled heterogeneous systems in cloud computing environments', 'Scientific Reports, Springer Nature', '2026', 'Nature Portfolio', 'nature', 'https://www.nature.com/articles/s41598-026-49785-5', 1),
('publication-2', 'Performance Evaluation of Scheduling Algorithms in Heterogeneous Cloud Systems', 'IndiaCOM 2025 – IEEE', '2025', 'IEEE', 'ieee', 'https://ieeexplore.ieee.org/abstract/document/11115677', 2)
on conflict (id) do update
set title = excluded.title,
    venue = excluded.venue,
    year = excluded.year,
    badge = excluded.badge,
    badge_class = excluded.badge_class,
    link = excluded.link,
    sort_order = excluded.sort_order,
    updated_at = now();
insert into public.portfolio_stats (id, value, label, sort_order)
values
('stat-1', '2', 'Publications', 1),
('stat-2', '500+', 'Problems Solved', 2),
('stat-3', '71', 'ICPC Rank', 3),
('stat-4', '10+', 'AI Agents', 4)
on conflict (id) do update
set value = excluded.value,
    label = excluded.label,
    sort_order = excluded.sort_order,
    updated_at = now();
