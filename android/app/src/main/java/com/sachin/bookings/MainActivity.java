package com.sachin.bookings;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;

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

                @JavascriptInterface
                public void shareImage(String dataUrl, String caption) {
                    runOnUiThread(() -> {
                        if (dataUrl == null || dataUrl.isEmpty()) return;
                        try {
                            String base64Part = dataUrl.contains(",")
                                ? dataUrl.substring(dataUrl.indexOf(',') + 1)
                                : dataUrl;
                            byte[] bytes = Base64.decode(base64Part, Base64.DEFAULT);
                            File outFile = new File(getCacheDir(), "stage_design_share.jpg");
                            try (FileOutputStream fos = new FileOutputStream(outFile)) {
                                fos.write(bytes);
                            }
                            Uri contentUri = FileProvider.getUriForFile(
                                MainActivity.this,
                                getPackageName() + ".fileprovider",
                                outFile
                            );
                            Intent shareIntent = new Intent(Intent.ACTION_SEND);
                            shareIntent.setType("image/jpeg");
                            shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                            if (caption != null && !caption.isEmpty()) {
                                shareIntent.putExtra(Intent.EXTRA_TEXT, caption);
                            }
                            shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            startActivity(Intent.createChooser(shareIntent, "Share Stage Design Photo"));
                        } catch (Exception ignored) {
                        }
                    });
                }
            }, "AndroidBridge");
        }
    }
}
