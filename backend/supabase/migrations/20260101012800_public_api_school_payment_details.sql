-- Ticket 71-payment-detail-columns. A replaced view may only append, so the new columns come last.
create or replace view public_api.schools as
select s.id as school_id, s.slug as school_slug, s.name, s.short_name, s.timezone,
       p.motto, p.tagline, p.athletics_name, p.address, p.phone, p.email, p.office_hours,
       p.facebook_url, p.map_embed_url, p.contact_topics, p.admissions_year_label,
       b.brand_primary, b.brand_accent, b.theme_tokens, b.theme_overrides, b.wordmark_line1, b.wordmark_line2,
       crest.path as crest_path,
       case when crest.is_decorative then '' else crest.alt_text end as crest_alt,
       share.path as share_image_path,
       y.label as school_year_label, y.starts_on as school_year_starts_on, y.ends_on as school_year_ends_on,
       y.theme_text, y.theme_reference,
       hero.path as hero_image_path,
       case when hero.is_decorative then '' else hero.alt_text end as hero_image_alt,
       hero.focal_point as hero_image_position,
       p.bank_name, p.bank_account_number,
       p.show_athletics_requirements, p.athletics_requirements_md,
       p.parent_portal_url, p.teacher_portal_url,
       p.bank_code, p.bank_branch, p.bank_branch_code, p.bank_account_name,
       p.business_office_hours, p.business_office_email
from schools s
left join school_profiles p on p.school_id = s.id
left join school_branding b on b.school_id = s.id
left join media crest on crest.id = b.crest_media_id
left join media share on share.id = b.share_image_media_id
left join school_years y on y.school_id = s.id and y.is_current and y.archived_at is null
left join media hero on hero.id = y.hero_media_id
where s.is_active;
