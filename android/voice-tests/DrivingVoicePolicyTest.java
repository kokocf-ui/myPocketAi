package ai.mypocket.mobile;

/** JVM-only regression: no Android device, network, AI, GPS permission or actual speech. */
public final class DrivingVoicePolicyTest {
    private static int checks;
    private static void check(boolean ok,String reason){checks++;if(!ok)throw new AssertionError(reason);}
    private static DrivingVoicePolicy.Cue cue(DrivingVoicePolicy p,String key,double remaining,double segment,double gap,double speed,String text){
        return p.next(key,remaining,segment,gap,speed,text,"","ro",true);
    }
    public static void main(String[] args){
        NavigationSpeechGate gate=new NavigationSpeechGate();
        check(gate.ready(0,false),"Fresh monotonic clock can start speech");
        gate.reserve("first",0);
        check(!gate.ready(1500,false),"Pending synthesis blocks another cue even before playback starts");
        check(!gate.ready(9000,true),"Long active playback is never cut by the next GPS fix");
        gate.finished("obsolete");check(!gate.ready(9000,false),"Old callback cannot release current utterance");
        gate.finished("first");check(gate.ready(9000,false),"Completion permits the freshest next cue");
        gate.reserve("second",9000);gate.finished("first");check(!gate.ready(11000,false),"Late completion does not unlock a newer utterance");
        check(gate.stalled(25000,false)&&!gate.stalled(25000,true),"Watchdog only recovers a silent stalled synthesizer, never cuts active speech");
        gate.reset();check(gate.ready(26000,false),"Mute/stop/new route clears pending synthesis");
        gate.reserve("short",26000);gate.finished("short");check(!gate.ready(26500,false)&&gate.ready(27200,false),"Minimal spacing even for very short utterances");
        // Startup must work before departure, not only after reaching the first turn's band.
        String summary="Traseu de 3 virgulă 2 kilometri.";
        DrivingVoicePolicy startup=new DrivingVoicePolicy();
        DrivingVoicePolicy.Cue initial=startup.guidance("turn-1",640,640,500,0,"Virați la dreapta pe strada foarte lungă.","","ro",true,summary);
        check(initial!=null&&initial.startup&&initial.distanceSummary,"Stationary launch includes distance and first upcoming maneuver even outside normal bands");
        check(initial.text.startsWith(summary)&&initial.text.contains("640")&&initial.text.contains("dreapta"),"Startup preserves route distance and actual first maneuver distance");
        check(initial.text.length()<100,"No destination/long street recital at startup");
        check(startup.needsStartup(),"Building a cue before TTS ready does not consume startup");
        DrivingVoicePolicy.Cue delayed=startup.guidance("turn-1",610,640,500,0,"Virați la dreapta.","","ro",true,summary);
        check(delayed!=null&&delayed.text.contains("610")&&!delayed.text.contains("640"),"Retry after TTS delay uses freshest GPS progress");
        startup.accepted(delayed);check(!startup.needsStartup(),"Accepted speech consumes startup once");
        for(int i=0;i<100;i++)check(startup.guidance("turn-1",610,640,500,0,"Virați la dreapta.","","ro",true,summary)==null,"Stationary fixes cannot repeat trip summary");
        check(startup.guidance("turn-1",50,640,500,10,"Virați la dreapta.","","ro",true,summary)!=null,"Startup preview does not suppress the later close warning");
        DrivingVoicePolicy closeStart=new DrivingVoicePolicy();
        DrivingVoicePolicy.Cue close=closeStart.guidance("round",64,64,500,0,"În sensul giratoriu, luați a treia ieșire.","","ro",true,summary);
        check(close.text.contains(summary)&&close.text.contains("ieșirea 3"),"Parked start near roundabout still gives short distance plus exit");closeStart.accepted(close);
        for(int i=0;i<100;i++)check(closeStart.guidance("round",new double[]{64,25,9,80}[i%4],64,500,0,"În sensul giratoriu, luați a treia ieșire.","","ro",true,summary)==null,"Startup close-turn cue counts as the once-only roundabout announcement");
        DrivingVoicePolicy urgentStart=new DrivingVoicePolicy();
        DrivingVoicePolicy.Cue urgent=urgentStart.guidance("now",15,50,500,10,"Virați la stânga.","","ro",true,summary);
        check(urgent!=null&&!urgent.distanceSummary&&!urgent.text.contains(summary)&&urgent.text.contains("stânga"),"Moving immediately into a turn: maneuver takes priority over route distance");urgentStart.accepted(urgent);
        DrivingVoicePolicy.Cue deferred=urgentStart.guidance("later",500,800,500,10,"Virați la dreapta.","","ro",true,summary);
        check(deferred!=null&&deferred.distanceSummary&&!deferred.startup&&deferred.text.equals(summary),"Distance deferred to a safe gap, not dropped");urgentStart.accepted(deferred);
        check(urgentStart.guidance("later",500,800,500,10,"Virați la dreapta.","","ro",true,summary)==null,"Deferred summary also occurs only once");
        DrivingVoicePolicy uncertain=new DrivingVoicePolicy();
        DrivingVoicePolicy.Cue distanceOnly=uncertain.guidance("poor",60,60,500,0,"Virați la dreapta.","","ro",false,summary);
        check(distanceOnly!=null&&distanceOnly.distanceSummary&&!distanceOnly.startup&&!distanceOnly.text.contains("dreapta"),"Uncertain close GPS: distance only, no unsafe turn");uncertain.accepted(distanceOnly);
        DrivingVoicePolicy.Cue precise=uncertain.guidance("poor",60,60,500,0,"Virați la dreapta.","","ro",true,summary);
        check(precise!=null&&precise.startup&&!precise.distanceSummary&&precise.text.contains("dreapta"),"Precise GPS adds the first maneuver without repeating distance");
        DrivingVoicePolicy noSteps=new DrivingVoicePolicy();
        DrivingVoicePolicy.Cue only=noSteps.guidance(null,0,0,0,Double.NaN,null,"","ro",true,summary);
        check(only!=null&&only.text.equals(summary),"No instructions: state known distance, do not invent a turn");noSteps.accepted(only);
        check(noSteps.guidance(null,0,0,0,Double.NaN,null,"","ro",true,summary)==null,"No-instruction summary is once only");
        startup.reset();check(startup.needsStartup(),"New explicit route resets startup state");
        check(startup.guidance("english",300,300,500,0,"Turn left onto Test Road.","","en",true,"Route length 2 kilometres.").text.contains("turn left"),"English startup also includes first maneuver");
        DrivingVoicePolicy p=new DrivingVoicePolicy();
        String longRoundabout="În sensul giratoriu, luați a 3-a ieșire către Strada Exemplu, apoi continuați în direcția centrului pe drumul principal și urmați indicatoarele către destinația selectată.";
        check(cue(p,"round",120,60,500,8,longRoundabout)==null,"No 800/200/100 notice for a short roundabout maneuver");
        DrivingVoicePolicy.Cue c=cue(p,"round",40,60,500,8,longRoundabout);
        check(c!=null&&c.text.contains("ieșirea 3"),"Correct numeric roundabout exit retained");
        check(c.text.length()<65&&!c.text.contains("Exemplu"),"Short maneuver cannot read a long road paragraph");
        // TTS busy/error: no accepted() call, so the freshest cue remains eligible.
        DrivingVoicePolicy.Cue retry=cue(p,"round",15,60,500,8,longRoundabout);
        check(retry!=null&&retry.text.contains("ieșirea 3"),"Busy TTS does not mark an unheard notice delivered");
        check(!retry.text.contains("100")&&!retry.text.contains("40"),"No obsolete distance after waiting for TTS");
        p.accepted(retry);
        for(int i=0;i<1000;i++)check(cue(p,"round",new double[]{40,9,70,21,2}[i%5],60,500,8,longRoundabout)==null,"Roundabout exit is said once despite GPS oscillation");
        check(cue(p,"round",-1,60,500,8,longRoundabout)==null,"No stale passed maneuver");
        check(cue(p,"next",30,45,500,8,"Virați la dreapta pe Strada Exemplu.")!=null,"Next distinct short maneuver remains available");
        DrivingVoicePolicy.Cue next=cue(p,"next",30,45,500,8,"Virați la dreapta pe Strada Exemplu.");p.accepted(next);
        check(cue(p,"next",15,45,500,8,"Virați la dreapta pe Strada Exemplu.")==null,"One announcement for next close turn too");
        check(cue(p,"linked",90,1000,40,12,"Turn left")==null,"Long approach followed by a nearby maneuver uses single short-turn rule");
        DrivingVoicePolicy.Cue fast=cue(p,"highway",700,1500,500,40,"Turn right");
        check(fast!=null,"At motorway speed prepare up to 800 m ahead");p.accepted(fast);
        check(cue(p,"highway",650,1500,500,40,"Turn right")==null,"Same early phase not repeated");
        DrivingVoicePolicy.Cue late=cue(p,"highway",45,1500,500,40,"Turn right");p.accepted(late);
        check(cue(p,"highway",180,1500,500,40,"Turn right")==null,"GPS regression cannot replay an earlier distance phase");
        check(cue(p,"city",300,1000,500,5,"Turn right")==null,"Slow urban car does not announce 800 m away");
        check(cue(p,"city",195,1000,500,5,"Turn right")!=null,"Slow urban preparation starts at 200 m");
        check(p.next("poor",10,60,500,8,longRoundabout,"","ro",false)==null,"Uncertain GPS cannot trigger immediate turn");
        check(DrivingVoicePolicy.compact("În sensul giratoriu, "+"continuă pe direcția indicată, ".repeat(7)+"apoi luați a 3-a ieșire.","","ro").contains("ieșirea 3"),"Exit after character 180 preserved in short speech");
        check(DrivingVoicePolicy.compact("At the roundabout, take the third exit onto Very Long Road.","","en").contains("exit 3"),"English written ordinal exit");
        check(DrivingVoicePolicy.compact("La giratoriu, ieșirea a doua către centru.","","ro").contains("ieșirea 2"),"Romanian written ordinal exit");
        check(DrivingVoicePolicy.compact("At the roundabout, take the 12th exit.","","en").contains("exit 12"),"Multi-digit exit never changed");
        check(!DrivingVoicePolicy.compact("La giratoriu, continuă către DN 76.","","ro").contains("76"),"Road number is not invented as an exit");
        check(DrivingVoicePolicy.compact("Turn left onto Right Avenue.","","en").equals("turn left."),"Road name cannot change turn direction");
        check(DrivingVoicePolicy.compact("Continue straight onto Left Lane.","","en").equals("continue straight."),"No false left turn from a road name");
        check(DrivingVoicePolicy.compact("Turn right onto Roundabout Road.","","en").equals("turn right."),"Roundabout road name cannot invent a roundabout maneuver");
        check(DrivingVoicePolicy.compact("Continue straight onto U-Turn Road.","","en").equals("continue straight."),"Road name cannot invent a U-turn");
        check(DrivingVoicePolicy.compact("Turn right onto Slight Lane.","","en").equals("turn right."),"Road name cannot invent slight-turn modifier");
        check(DrivingVoicePolicy.compact("Make a U-turn when possible.","","en").contains("U-turn"),"Actual U-turn preserved");
        check(DrivingVoicePolicy.compact("Continue","ExitRight","en").equals("take the right exit."),"Verified metadata preserves exit instruction");
        check(DrivingVoicePolicy.compact("Virați ușor la stânga spre centru.","","ro").equals("virează ușor la stânga."),"Slight-turn distinction preserved");
        check(DrivingVoicePolicy.compact("unrecognized ".repeat(20),"","en").length()<60,"Unknown long instruction not cut mid-sentence");
        check(DrivingVoicePolicy.compact("Fahren Sie rechts.","","de").equals("Fahren Sie rechts."),"No English fallback spoken as another language");
        p.reset();check(cue(p,"round",35,60,500,8,longRoundabout)!=null,"A genuinely new route can announce its own maneuvers");
        System.out.println("PASS native Java driving voice: "+checks+" assertions; short/roundabout once, jitter, busy TTS retry, speed/distance timing, distinct close turns and RO/EN exit preservation");
    }
}
