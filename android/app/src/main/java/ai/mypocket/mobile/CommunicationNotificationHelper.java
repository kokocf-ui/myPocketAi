package ai.mypocket.mobile;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.content.ContextCompat;

/**
 * Presentation layer for secure incoming communication notifications.
 * Oracle push transport will invoke this after a verified device push is received.
 * This class does NOT poll for messages or claim push is active by itself.
 */
public final class CommunicationNotificationHelper {
    static final String CHANNEL = "pocket_communication_events";
    static final String EXTRA_KIND = "communication_notification_kind";
    static final String EXTRA_TARGET = "communication_notification_target";

    private CommunicationNotificationHelper(){}

    /** Cached sender name for notification titles; null when unknown. */
    static String contactDisplayName(Context context,String deviceId){
        if(context==null||deviceId==null)return null;
        try{
            final String raw=context.getSharedPreferences("pocket_comm_contacts",Context.MODE_PRIVATE)
                .getString("contact_names","");
            if(raw==null||raw.length()<4||raw.length()>24000)return null;
            final org.json.JSONObject map=new org.json.JSONObject(raw);
            if(!map.has(deviceId))return null;
            final String name=String.valueOf(map.get(deviceId)).trim();
            if(name.length()<1||name.length()>45)return null;
            // Letters/digits of any script plus a few safe punctuation marks;
            // no regex escapes, so the Java source stays unambiguous.
            boolean safe=true;
            for(int i=0;i<name.length()&&safe;i++){
                final char c=name.charAt(i);
                safe=Character.isLetterOrDigit(c)||" ,.'-_".indexOf(c)>=0;
            }
            if(!safe)return null;
            return name;
        }catch(Exception error){return null;}
    }

    public static void show(Context context,String kind,String targetId){
        if(context==null)return;
        if(!"message".equals(kind)&&!"list".equals(kind)&&!"invite".equals(kind))return;
        if(targetId==null || !targetId.matches("[A-Za-z0-9_-]{1,150}"))return;
        if(Build.VERSION.SDK_INT>=33 &&
            ContextCompat.checkSelfPermission(context,Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED)return;

        NotificationManager manager=(NotificationManager)context.getSystemService(Context.NOTIFICATION_SERVICE);
        if(manager==null)return;
        if(Build.VERSION.SDK_INT>=26){
            NotificationChannel channel=new NotificationChannel(CHANNEL,"Comunicare",
                NotificationManager.IMPORTANCE_DEFAULT);
            channel.setDescription("Mesaje și liste partajate din myPocketAI");
            manager.createNotificationChannel(channel);
        }
        Intent intent=new Intent(context,MainActivity.class);
        intent.putExtra(EXTRA_KIND,kind);
        intent.putExtra(EXTRA_TARGET,targetId);
        intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP|Intent.FLAG_ACTIVITY_SINGLE_TOP);
        int notificationId=(kind+"|"+targetId).hashCode()&0x7fffffff;
        PendingIntent pending=PendingIntent.getActivity(context,notificationId,intent,
            PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
        // The sender's display name is resolved locally from the cached contact
        // map written by the frontend via PocketAndroidCommContacts. The push
        // payload itself contains only IDs, so nothing private transits Firebase.
        String title="myPocketAI · Comunicare";
        if("message".equals(kind)){
            final String senderName=contactDisplayName(context,targetId);
            if(senderName!=null)title=senderName;
        }
        String body="message".equals(kind)?"Ai primit un mesaj privat.":
            "list".equals(kind)?"Ai primit o listă de cumpărături partajată.":
                "Ai primit o invitație de conectare.";
        NotificationCompat.Builder note=new NotificationCompat.Builder(context,CHANNEL)
            .setSmallIcon(android.R.drawable.ic_dialog_email)
            .setContentTitle(title).setContentText(body).setAutoCancel(true)
            .setContentIntent(pending).setCategory(NotificationCompat.CATEGORY_MESSAGE)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE);
        manager.notify(notificationId,note.build());
    }
}
