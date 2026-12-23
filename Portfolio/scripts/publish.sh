#!/usr/bin/env bash
# Sends dist/ to the VPS as one release. The server side is `portfolio` in llegaspo/vultr-sites.
set -euo pipefail
: "${VPS_HOST:?Set the VPS_HOST repository variable}"
: "${VPS_USER:?Set the VPS_USER repository variable}"
: "${VPS_SSH_KEY:?Set the VPS_SSH_KEY secret}"
: "${VPS_KNOWN_HOSTS:?Set the verified VPS_KNOWN_HOSTS secret}"
: "${CONTACT_KEYS:?Set the three VITE_EMAILJS repository variables, or the contact form will not work}"
[[ -f dist/index.html && -f dist/github.json ]]

temp=$(mktemp -d)
trap 'rm -rf -- "$temp"' EXIT
printf '%s\n' "$VPS_SSH_KEY" > "$temp/key"
printf '%s\n' "$VPS_KNOWN_HOSTS" > "$temp/known_hosts"
chmod 600 "$temp/key" "$temp/known_hosts"
server=(ssh -F /dev/null -i "$temp/key" -o IdentitiesOnly=yes -o BatchMode=yes
  -o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$temp/known_hosts"
  -o ConnectTimeout=15 -o ServerAliveInterval=15 -o ServerAliveCountMax=4 "$VPS_USER@$VPS_HOST")

# The same files always make the same archive, and a release is named after its archive.
tar --sort=name --mtime=@0 --owner=0 --group=0 --numeric-owner --mode='u=rwX,go=rX' -C dist -cf - . | gzip -n > "$temp/site.tar.gz"
release=$(sha256sum "$temp/site.tar.gz" | cut -c1-40)
"${server[@]}" "upload portfolio $release" < "$temp/site.tar.gz"
"${server[@]}" "portfolio $release"
