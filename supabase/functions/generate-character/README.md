# Acesso privado ao ateliê
1. No painel Supabase, crie manualmente o usuário proprietário em Authentication > Users. Desabilite cadastro público caso não seja usado por outro fluxo.
2. No SQL Editor, substitua o e-mail abaixo pelo e-mail EXATO da conta proprietária e execute:
```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"atelier_owner":true}'::jsonb
where email = 'EMAIL_DO_PROPRIETARIO';
```
Confirme que apenas a conta pretendida recebeu a permissão. Saia e entre novamente para renovar a sessão.
3. Publique a função: supabase functions deploy generate-character --project-ref hwmrjdacrtsgqhvahhau
4. Configure a URL pública e chave publishable do Supabase no ambiente do frontend conforme client.ts. Configure AI_IMAGE_ALLOWED_ORIGINS com a origem real do site.
5. O modo mock continua gratuito, mas exige a mesma sessão de proprietário. Nenhuma chave paga é necessária.
6. Testes: /atelie sem sessão deve redirecionar para /login; usuário comum deve ser recusado; proprietário deve entrar, gerar em mock, sair e perder acesso; POST direto sem JWT deve retornar 401, usuário comum 403. Não utilize fotos reais até os testes e a revisão de privacidade estarem concluídos.
