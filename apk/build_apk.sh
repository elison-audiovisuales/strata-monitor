#!/usr/bin/env bash
# Compila StrataMonitor.apk sin Gradle: javac(JBR21) + d8 + aapt2 + zipalign + apksigner
set -e
SDK="$LOCALAPPDATA/Android/Sdk"
BT="$SDK/build-tools/36.1.0"
JBR="/c/Program Files/Android/Android Studio/jbr"
AJ="$SDK/platforms/android-34/android.jar"
export JAVA_HOME="C:\\Program Files\\Android\\Android Studio\\jbr"
export PATH="$JBR/bin:$PATH"
cd "$(dirname "$0")"
rm -rf out
mkdir -p out res/drawable
cp -f ../icon-512.png res/drawable/icon.png

echo "[1/6] javac"
"$JBR/bin/javac.exe" -source 8 -target 8 -bootclasspath "$AJ" -d out \
  src/com/cacho/stratamonitor/MainActivity.java

echo "[2/6] d8"
java -cp "$BT/lib/d8.jar" com.android.tools.r8.D8 \
  --release --min-api 24 --lib "$AJ" --output out out/com/cacho/stratamonitor/*.class

echo "[3/6] aapt2"
"$BT/aapt2.exe" compile --dir res -o out/res.zip
"$BT/aapt2.exe" link -o out/app.unsigned.apk -I "$AJ" \
  --manifest AndroidManifest.xml out/res.zip --auto-add-overlay

echo "[4/6] dex -> apk + zipalign"
python - <<'EOF'
import zipfile
with zipfile.ZipFile('out/app.unsigned.apk', 'a') as z:
    z.write('out/classes.dex', 'classes.dex')
EOF
"$BT/zipalign.exe" -f 4 out/app.unsigned.apk out/app.aligned.apk

echo "[5/6] keystore"
if [ ! -f debug.keystore ]; then
  "$JBR/bin/keytool.exe" -genkeypair -keystore debug.keystore -alias androiddebugkey \
    -storepass android -keypass android -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=US" 2>&1 | tail -1
fi

echo "[6/6] firmar"
"$BT/apksigner.bat" sign --ks debug.keystore --ks-pass pass:android out/app.aligned.apk
"$BT/apksigner.bat" verify out/app.aligned.apk && echo "FIRMA OK"
ls -la out/app.aligned.apk