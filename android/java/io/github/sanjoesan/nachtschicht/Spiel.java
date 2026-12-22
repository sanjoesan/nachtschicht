package io.github.sanjoesan.nachtschicht;

import android.app.Activity;
import android.content.Intent;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.net.Uri;
import android.view.Display;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/** Hülle für das Spiel: Vollbild, eigener Ursprung für den Spielstand, alles aus der APK, ohne Netz. */
public class Spiel extends Activity {
    static final String WIRT = "appassets.androidplatform.net";
    static final String SEITE = "https://" + WIRT + "/index.html";
    private WebView web;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Window w = getWindow();
        w.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON | WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        WindowManager.LayoutParams p = w.getAttributes();
        // Bild bis unter die Kameraaussparung (ab Android 9)
        if (Build.VERSION.SDK_INT >= 28) {
            try { WindowManager.LayoutParams.class.getField("layoutInDisplayCutoutMode").setInt(p, 1); } catch (Exception e) { /* bleibt beim Standard */ }
        }
        // höchste Bildrate bei gleicher Auflösung
        Display d = getWindowManager().getDefaultDisplay();
        Display.Mode jetzt = d.getMode(), best = jetzt;
        for (Display.Mode m : d.getSupportedModes()) {
            if (m.getPhysicalWidth() == jetzt.getPhysicalWidth() && m.getPhysicalHeight() == jetzt.getPhysicalHeight()
                    && m.getRefreshRate() > best.getRefreshRate() + 1f && m.getRefreshRate() < 121f) best = m;
        }
        if (best != jetzt) p.preferredDisplayModeId = best.getModeId();
        w.setAttributes(p);
        baue();
        vollbild();
    }

    private void baue() {
        web = new WebView(this);
        web.setBackgroundColor(0xff0b1117);
        web.setLayerType(View.LAYER_TYPE_NONE, null);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        web.setHorizontalScrollBarEnabled(false);
        web.setHapticFeedbackEnabled(false);
        web.setLongClickable(true);
        web.setOnLongClickListener(new View.OnLongClickListener() {
            @Override public boolean onLongClick(View v) { return true; }
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setTextZoom(100);
        s.setUseWideViewPort(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("data".equals(u.getScheme()) || "blob".equals(u.getScheme())) return null;
                if (WIRT.equals(u.getHost()) && "/index.html".equals(u.getPath())) {
                    try { return new WebResourceResponse("text/html", "utf-8", getAssets().open("index.html")); } catch (IOException e) { /* unten */ }
                }
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                if (url.startsWith("https://" + WIRT + "/")) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { /* kein Browser */ }
                return true;
            }
            /* Android hat den Grafikprozess beendet: Seite neu aufbauen statt abzustürzen */
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail g) {
                ViewGroup e = (ViewGroup) v.getParent();
                if (e != null) e.removeView(v);
                v.destroy();
                if (v == web) baue();
                return true;
            }
        });
        setContentView(web, new ViewGroup.LayoutParams(-1, -1));
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        web.requestFocus();
        web.loadUrl(SEITE);
    }

    private void vollbild() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override public void onWindowFocusChanged(boolean da) { super.onWindowFocusChanged(da); if (da) vollbild(); }

    @Override protected void onPause() {
        web.evaluateJavascript("window.__pause&&__pause()", null);
        web.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        web.evaluateJavascript("window.__resume&&__resume()", null);
        vollbild();
    }

    @Override protected void onDestroy() {
        if (web != null) { ViewGroup e = (ViewGroup) web.getParent(); if (e != null) e.removeView(web); web.destroy(); }
        super.onDestroy();
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("window.__back?__back():'exit'", new ValueCallback<String>() {
            @Override public void onReceiveValue(String r) { if (r == null || r.contains("exit") || "null".equals(r)) moveTaskToBack(true); }
        });
    }

    /* B-Taste am Controller gehört dem Spiel, nicht der Zurück-Funktion */
    @Override public boolean dispatchKeyEvent(KeyEvent e) {
        if (KeyEvent.isGamepadButton(e.getKeyCode())) { web.dispatchKeyEvent(e); return true; }
        return super.dispatchKeyEvent(e);
    }
}
