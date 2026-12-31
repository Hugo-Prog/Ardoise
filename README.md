# Ardoise

Petite appli web entre amis, protégée par un mot de passe.

`index.html` est une page chiffrée (AES-256-GCM, clé dérivée du mot de passe par PBKDF2) : elle ne s'ouvre qu'avec le mot de passe du groupe. Les données partagées sont chiffrées de la même façon avant de quitter le téléphone.
