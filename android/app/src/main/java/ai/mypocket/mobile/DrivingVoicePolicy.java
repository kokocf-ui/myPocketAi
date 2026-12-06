package ai.mypocket.mobile;

import java.text.Normalizer;
import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Local, deterministic speech scheduling. No GPS writes, networking or Android dependencies. */
final class DrivingVoicePolicy {
    static final class Cue {
        final String key,text;
        final int stage;
        Cue(String key,int stage,String text){this.key=key;this.stage=stage;this.text=text;}
    }
    // Highest accepted stage per maneuver: backwards GPS jitter cannot replay an
    // earlier band. Entries live for the route session, not the current GPS leg.
    private final Map<String,Integer> delivered=new HashMap<>();
    void reset(){delivered.clear();}
    void accepted(Cue cue){delivered.put(cue.key,cue.stage);}

    Cue next(String key,double remaining,double segmentMeters,double nextGap,
             double speed,String text,String type,String language,boolean accurate){
        if(!Double.isFinite(remaining)||remaining<=0||!Double.isFinite(segmentMeters))return null;
        double velocity=Double.isFinite(speed)&&speed>=0?Math.min(speed,55):13.9;
        String plain=fold(text);
        boolean roundabout=isRoundabout(plain);
        boolean shortTurn=segmentMeters<180||nextGap<100||roundabout;
        double early=Math.max(200,Math.min(800,velocity*20));
        double approach=Math.max(70,Math.min(200,velocity*8));
        double near=Math.max(20,Math.min(70,velocity*3));
        if(remaining>(shortTurn?Math.max(30,Math.min(120,velocity*6)):early))return null;
        int stage=shortTurn?3:remaining<=near?3:remaining<=approach?2:1;
        if(stage==3&&!accurate)return null;
        if(delivered.getOrDefault(key,0)>=stage)return null;
        String brief=compact(text,type,language);
        if(brief.isEmpty())return null;
        if(shortTurn&&roundabout)brief=brief.replace("la giratoriu, ","").replace("at the roundabout, ","");
        boolean ro="ro".equals(language),en="en".equals(language);
        // Use the actual remaining distance, never say "100 m" when only 8 m remain.
        long distance=Math.max(10,Math.round(remaining/10)*10);
        String prefix=remaining<=20?(ro?"Acum, ":en?"Now, ":""):
            ro?"Peste "+distance+" de metri, ":en?"In "+distance+" meters, ":"";
        return new Cue(key,stage,prefix+brief);
    }
    static String fold(String text){
        return Normalizer.normalize(text==null?"":text,Normalizer.Form.NFD)
            .replaceAll("\\p{M}+","").toLowerCase(java.util.Locale.ROOT).replaceAll("\\s+"," ").trim();
    }
    private static boolean isRoundabout(String p){
        // Match the maneuver command, not a street named "Roundabout Road".
        return p.matches("^(?:at|enter|exit|leave|in) (?:the )?roundabout\\b.*")||
            p.matches("^(?:(?:in|la|din|parasiti|iesiti din|intrati in) )?(?:sensul |sens |intersectia cu sens )?giratoriu\\b.*")||
            p.matches("^(?:take|luati|folositi) .*\\b(?:exit|iesire)\\b.*\\b(?:roundabout|giratoriu)\\b.*");
    }
    static String compact(String text,String type,String language){
        String p=fold(text);boolean ro="ro".equals(language),en="en".equals(language);
        if(!ro&&!en)return text!=null&&text.length()<=120?text.trim():"";
        if(isRoundabout(p)){
            Matcher number=Pattern.compile("(?:iesirea|exit)\\s+(?:numarul\\s+)?(?:a\\s+)?(\\d{1,2})(?!\\d)|\\b(\\d{1,2})(?:st|nd|rd|th)?(?:-a)?\\s+(?:exit|iesire)\\b").matcher(p);
            String exit="";
            if(number.find())exit=number.group(1)!=null?number.group(1):number.group(2);
            if(exit.isEmpty()){
                String[] words={"prima","a doua","a treia","a patra","a cincea","a sasea","a saptea","a opta"};
                String[] english={"first","second","third","fourth","fifth","sixth","seventh","eighth"};
                for(int i=0;i<words.length;i++)if(p.contains("iesirea "+words[i])||p.contains(words[i]+" iesire")||p.contains(english[i]+" exit")){exit=String.valueOf(i+1);break;}
            }
            if(!exit.isEmpty())return ro?"la giratoriu, ieșirea "+exit+".":"at the roundabout, take exit "+exit+".";
            return ro?"urmează ieșirea indicată pe hartă.":"follow the roundabout exit shown on the map.";
        }
        if(p.matches("^(?:(?:make|take|perform) (?:a )?)?u[- ]turn\\b.*|^(?:intoarce|intoarcere|intoarceti|efectuati o intoarcere)\\b.*"))return ro?"întoarce în siguranță.":"make a U-turn when safe.";
        Matcher direction=Pattern.compile("^(?:turn|bear|keep|vireaza|virati|tine|tineti)(?:\\s+(?:slightly|sharp|sharply|usor|brusc|la|the|to|spre)){0,4}\\s+(right|left|dreapta|stanga)\\b").matcher(p);
        boolean right=false,left=false;
        if(direction.find()){right=direction.group(1).matches("right|dreapta");left=!right;}
        if(type!=null&&!type.isEmpty()){right=type.endsWith("Right");left=type.endsWith("Left");}
        if(right!=left){
            String dir=ro?(right?"dreapta":"stânga"):(right?"right":"left");
            if((type!=null&&type.startsWith("Exit"))||p.startsWith("take the exit")||p.startsWith("iesi"))return ro?"ieși spre "+dir+".":"take the "+dir+" exit.";
            if((type!=null&&(type.startsWith("Stay")||type.startsWith("Merge")))||p.startsWith("keep ")||p.startsWith("tine "))return ro?"urmează direcția spre "+dir+".":"keep "+dir+".";
            if(p.matches("^(?:turn|bear|vireaza|virati)\\s+(?:slightly|usor)\\b.*"))return ro?"virează ușor la "+dir+".":"turn slightly "+dir+".";
            return ro?"virează la "+dir+".":"turn "+dir+".";
        }
        if(p.matches("^(?:continue|head|mergi|mergeti|continua|continuati).*(?:straight|inainte).*"))return ro?"continuă înainte.":"continue straight.";
        // Unknown instructions are not cut mid-sentence or guessed from road names.
        if(text!=null&&text.trim().length()<=60)return text.trim();
        return ro?"urmează indicația de pe hartă.":"follow the instruction on the map.";
    }
}
