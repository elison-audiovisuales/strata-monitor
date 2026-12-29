package com.cacho.stratamonitor;

import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.view.ViewGroup;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

public class MainActivity extends Activity {
    static final String PREFS = "strata", KEY_URL = "server_url";
    SharedPreferences prefs;
    FrameLayout root;
    FrameLayout webWrap;
    LinearLayout cfgView;
    WebView web;
    EditText urlInput;
    TextView errView;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        prefs = getSharedPreferences(PREFS, MODE_PRIVATE);
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#0b0e17"));
        setContentView(root);

        // ---- WebView + engranaje ----
        webWrap = new FrameLayout(this);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.setBackgroundColor(Color.parseColor("#07090f"));
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, String u) {
                v.loadUrl(u); return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient());
        webWrap.addView(web, new FrameLayout.LayoutParams(-1, -1));
        TextView gear = new TextView(this);
        gear.setText("\u2699");
        gear.setTextSize(22);
        gear.setTextColor(Color.WHITE);
        gear.setAlpha(0.85f);
        gear.setPadding(dp(12), dp(8), dp(12), dp(8));
        gear.setBackgroundColor(Color.parseColor("#6622283f"));
        FrameLayout.LayoutParams glp = new FrameLayout.LayoutParams(-2, -2);
        glp.gravity = Gravity.END | Gravity.TOP;
        glp.topMargin = dp(10); glp.rightMargin = dp(10);
        gear.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                urlInput.setText(prefs.getString(KEY_URL, ""));
                showCfg();
            }
        });
        webWrap.addView(gear, glp);
        root.addView(webWrap);

        // ---- pantalla de configuracion ----
        cfgView = new LinearLayout(this);
        cfgView.setOrientation(LinearLayout.VERTICAL);
        int pad = dp(24);
        cfgView.setPadding(pad, pad * 3, pad, pad);
        TextView title = new TextView(this);
        title.setText("Strata Monitor");
        title.setTextSize(26);
        title.setTextColor(Color.parseColor("#8b7cff"));
        title.setTypeface(title.getTypeface(), 1);
        TextView sub = new TextView(this);
        sub.setText("URL del monitor (el PC donde corre Strata)");
        sub.setTextSize(14);
        sub.setTextColor(Color.parseColor("#8a93ad"));
        urlInput = new EditText(this);
        urlInput.setHint("http://192.168.1.100:8082");
        urlInput.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
        urlInput.setTextColor(Color.WHITE);
        urlInput.setHintTextColor(Color.parseColor("#5a6278"));
        urlInput.setBackgroundColor(Color.parseColor("#141827"));
        urlInput.setPadding(pad / 2, pad / 2, pad / 2, pad / 2);
        Button conn = new Button(this);
        conn.setText("Conectar");
        conn.setBackgroundColor(Color.parseColor("#2a2f52"));
        conn.setTextColor(Color.WHITE);
        conn.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { conectar(); }
        });
        errView = new TextView(this);
        errView.setTextColor(Color.parseColor("#ff6d8d"));
        errView.setTextSize(13);
        cfgView.addView(title);
        cfgView.addView(sub);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = dp(18);
        urlInput.setLayoutParams(lp);
        conn.setLayoutParams(lp);
        errView.setLayoutParams(lp);
        cfgView.addView(urlInput);
        cfgView.addView(conn);
        cfgView.addView(errView);
        root.addView(cfgView);

        if (handleSetupIntent()) return;
        String url = prefs.getString(KEY_URL, "");
        if (url != null && !url.isEmpty()) showWeb(url); else showCfg();
    }

    /** Enlace profundo stratamonitor://setup?url=... (QR del exe): guarda y conecta. */
    boolean handleSetupIntent() {
        android.content.Intent it = getIntent();
        if (it == null || it.getData() == null) return false;
        android.net.Uri d = it.getData();
        if (!"stratamonitor".equals(d.getScheme()) || !"setup".equals(d.getHost())) return false;
        String u = d.getQueryParameter("url");
        if (u == null || u.isEmpty()) return false;
        if (!u.startsWith("http://") && !u.startsWith("https://")) u = "http://" + u;
        u = u.replaceAll("/+$", "");
        prefs.edit().putString(KEY_URL, u).apply();
        urlInput.setText(u);
        showWeb(u);
        return true;
    }

    @Override protected void onNewIntent(android.content.Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleSetupIntent();
    }

    void conectar() {
        String u = urlInput.getText().toString().trim();
        if (u.isEmpty()) { errView.setText("Escribe la URL del monitor"); return; }
        if (!u.startsWith("http://") && !u.startsWith("https://")) u = "http://" + u;
        u = u.replaceAll("/+$", "");
        prefs.edit().putString(KEY_URL, u).apply();
        errView.setText("");
        showWeb(u);
    }

    void showWeb(String url) {
        View f = getCurrentFocus();
        if (f != null) {
            android.view.inputmethod.InputMethodManager imm =
                (android.view.inputmethod.InputMethodManager) getSystemService(INPUT_METHOD_SERVICE);
            if (imm != null) imm.hideSoftInputFromWindow(f.getWindowToken(), 0);
        }
        cfgView.setVisibility(View.GONE);
        webWrap.setVisibility(View.VISIBLE);
        web.loadUrl(url);
    }

    void showCfg() {
        webWrap.setVisibility(View.GONE);
        cfgView.setVisibility(View.VISIBLE);
    }

    @Override public void onBackPressed() {
        if (cfgView.getVisibility() == View.VISIBLE) {
            String u = prefs.getString(KEY_URL, "");
            if (u != null && !u.isEmpty()) { showWeb(u); return; }
        }
        if (webWrap.getVisibility() == View.VISIBLE && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    int dp(int v) { return (int) (getResources().getDisplayMetrics().density * v); }
}