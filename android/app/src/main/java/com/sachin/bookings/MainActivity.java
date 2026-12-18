package com.sachin.bookings;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            final WebView webView = this.bridge.getWebView();
            webView.addJavascriptInterface(new Object() {
                @JavascriptInterface
                public void openWhatsApp(String waPhone, String message) {
                    runOnUiThread(() -> {
                        String encoded = Uri.encode(message != null ? message : "");
                        String phone = waPhone != null ? waPhone.trim() : "";
                        String deepLink = phone.isEmpty()
                            ? "whatsapp://send?text=" + encoded
                            : "whatsapp://send?phone=" + phone + "&text=" + encoded;
                        try {
                            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(deepLink));
                            startActivity(intent);
                        } catch (ActivityNotFoundException ex) {
                            String webLink = phone.isEmpty()
                                ? "https://wa.me/?text=" + encoded
                                : "https://wa.me/" + phone + "?text=" + encoded;
                            try {
                                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(webLink)));
                            } catch (ActivityNotFoundException ignored) {
                            }
                        }
                    });
                }

                @JavascriptInterface
                public void dialPhone(String phone) {
                    runOnUiThread(() -> {
                        if (phone == null || phone.trim().isEmpty()) return;
                        try {
                            startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + phone.trim())));
                        } catch (ActivityNotFoundException ignored) {
                        }
                    });
                }

                @JavascriptInterface
                public void printPage() {
                    runOnUiThread(() -> {
                        PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                        if (pm != null) {
                            pm.print(
                                "Sachin-Booking-Slip",
                                webView.createPrintDocumentAdapter("Sachin-Booking-Slip"),
                                new PrintAttributes.Builder().build()
                            );
                        }
                    });
                }
            }, "AndroidBridge");
        }
    }
}
