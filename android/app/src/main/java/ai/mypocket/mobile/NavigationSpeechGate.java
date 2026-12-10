package ai.mypocket.mobile;

/** Tracks both pending synthesis and active playback, using an injected monotonic clock. */
final class NavigationSpeechGate {
    private String pending="";
    private long queuedAt=0,lastAccepted=-1200;
    synchronized boolean ready(long now,boolean engineSpeaking){
        return pending.isEmpty()&&!engineSpeaking&&now-lastAccepted>=1200;
    }
    synchronized boolean stalled(long now,boolean engineSpeaking){
        return !pending.isEmpty()&&!engineSpeaking&&now-queuedAt>15000;
    }
    synchronized void reserve(String id,long now){pending=id;queuedAt=now;lastAccepted=now;}
    synchronized void finished(String id){if(pending.equals(id))pending="";}
    synchronized void reset(){pending="";queuedAt=0;lastAccepted=-1200;}
}
