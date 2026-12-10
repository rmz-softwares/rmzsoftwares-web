#!/bin/bash
# Compila la web de RMZ Softwares y la sube al VPS.
# Uso:  pnpm run publish                 -> compila y sube
#       ./publish.sh --sin-build         -> sube el dist/ que ya haya, sin compilar
# (Ojo: "pnpm publish" a secas es el comando de pnpm para publicar paquetes en npm, no este script.)
set -e
cd "$(dirname "$0")"                     # siempre desde la carpeta de la web, se lance desde donde se lance

SERVER="${DEPLOY_SERVER:-evazomb.com}"                     # acceso SSH al VPS (es el mismo servidor que rmzsoftwares.com)
REMOTE="/var/www/rmzsoftwares"           # carpeta de la web en el VPS (el root de nginx)
WEB="https://rmzsoftwares.com"

if [ "$1" != "--sin-build" ]; then
  echo "Compilando…"
  pnpm build
fi
[ -f dist/index.html ] || { echo "No hay dist/index.html. Compila primero."; exit 1; }

# La carpeta del servidor se crea una sola vez a mano (/var/www es de root):
if ! ssh "$SERVER" "[ -d '$REMOTE' ] && [ -w '$REMOTE' ]"; then
  echo "En el servidor no existe $REMOTE (o no puedes escribir en ella). Créala una vez con:"
  echo "  ssh -t $SERVER 'sudo mkdir -p $REMOTE && sudo chown \$USER:www-data $REMOTE'"
  exit 1
fi

echo "Subiendo a $SERVER:$REMOTE…"
# --delete: quita del servidor lo que ya no está en dist/ (js y css de builds anteriores)
rsync -az --delete --exclude .DS_Store dist/ "$SERVER:$REMOTE/"
ssh "$SERVER" "chmod -R a+rX '$REMOTE'"   # que nginx pueda leerlo todo

# Comprobación (solo si nginx ya sirve la web): la portada responde y apunta al js que se acaba de subir
JS=$(grep -o 'assets/index-[A-Za-z0-9_-]*\.js' dist/index.html | head -1)
if curl -s -m 10 "$WEB/" | grep -q "$JS"; then
  echo "Listo: web publicada en $WEB"
else
  echo "Subida hecha a $REMOTE. $WEB todavía no sirve esta versión (¿falta configurarla en nginx?)."
fi
