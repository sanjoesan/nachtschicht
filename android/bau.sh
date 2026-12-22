#!/bin/bash
# Baut die APK ohne Gradle: apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java
# android/bau.sh <keystore> <Passwortdatei> <Ziel.apk> [versionCode] [versionName]
set -e
H=$(cd "$(dirname "$0")" && pwd); KS=$1; PW=$2; ZIEL=$3; VC=${4:-1}; VN=${5:-1.0}
AJ=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}; B=$(mktemp -d); mkdir -p "$B"/{gen,stub,cls,assets}
# Web-App-Kopf gehört nicht in die APK
python3 - "$H/../index.html" "$B/assets/index.html" <<'P'
import sys
h=open(sys.argv[1],encoding='utf8').read(); a=h.index('<!--pwa-->'); b=h.index('<!--/pwa-->')+11
open(sys.argv[2],'w',encoding='utf8').write(h[:a]+h[b:])
P
aapt package -f -m -0 arsc -J "$B/gen" -M "$H/AndroidManifest.xml" -S "$H/res" -A "$B/assets" -I "$AJ" --min-sdk-version 24 --target-sdk-version 35 --version-code "$VC" --version-name "$VN" -F "$B/roh.apk"
javac -nowarn -source 8 -target 8 -bootclasspath "$AJ" -d "$B/stub" "$H"/stub/android/webkit/*.java 2>/dev/null
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$AJ" -cp "$B/stub" -d "$B/cls" $(find "$H/java" "$B/gen" -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output="$B/classes.dex" "$B/cls"
(cd "$B" && aapt add roh.apk classes.dex >/dev/null)
zipalign -f -p 4 "$B/roh.apk" "$B/aus.apk"
apksigner sign --ks "$KS" --ks-pass "file:$PW" --min-sdk-version 24 --v1-signing-enabled false --v2-signing-enabled true --v3-signing-enabled true --out "$ZIEL" "$B/aus.apk"
rm -rf "$B" "$ZIEL.idsig"
