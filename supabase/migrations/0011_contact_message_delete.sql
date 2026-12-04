-- Permet à l'admin de supprimer des messages de contact depuis /admin/messages
-- (doublons, spam, messages de test).
create policy "contact_messages: admin delete" on contact_messages for delete using (public.is_admin());
