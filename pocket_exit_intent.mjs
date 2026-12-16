// Direct, on-device app-exit phrases for every language selectable in Settings.
// The matcher is shared with the Assistant speech-act gate so local and server
// routing cannot disagree about whether a close request needs confirmation.
export const POCKET_EXIT_COMMANDS=Object.freeze({
 ro:Object.freeze(['Închide aplicația','Închide aplicația asta','Vreau să închid aplicația','Aș vrea să închid aplicația','Doresc să închid aplicația','Mi-ar plăcea să închid aplicația','Te rog închide aplicația','Te rog să închizi aplicația','Vreau să ies din aplicație','Închide myPocket AI','Oprește aplicația','Părăsește aplicația','Ieși din aplicație']),
 en:Object.freeze(['Close app','Close the app','Close the application','Close myPocket AI','I want to close the app','I want to close the application','I want to exit the app','Please close the app','Please close the application','Can you close the app','Can you close the application','Please exit the app','Exit the app','Exit the app now','Quit app','Quit the app','I want to quit the app','Please quit the app']),
 fr:Object.freeze(['Ferme l’application','Fermer l’application','Fermez l’application','Je veux fermer l’application','Je voudrais fermer l’application','Je souhaite fermer l’application','Veuillez fermer l’application','Ferme l’app','Quitte l’application','Quittez l’application','Sors de l’application','Je veux quitter l’app','Je veux quitter l’application','Je voudrais quitter l’application','Je souhaite quitter l’application']),
 de:Object.freeze(['App schließen','Die App schließen','Schließe die App','Schließen Sie die App','Bitte schließe die App','Kannst du bitte die App schließen','Ich möchte die App schließen','Ich will die App schließen','Ich möchte die Anwendung schließen','Ich will die Anwendung schließen','Schließe die Anwendung','Beende die App','Beende die Anwendung','Verlasse die App','Bitte beende die Anwendung']),
 it:Object.freeze(['Chiudi l’app','Chiudere l’applicazione','Chiudi l’applicazione','Voglio chiudere l’app','Voglio chiudere l’applicazione','Esci dall’app','Esci dall’applicazione']),
 es:Object.freeze(['Cierra la aplicación','Cerrar la aplicación','Cierra la app','Quiero cerrar la aplicación','Quiero cerrar la app','Sal de la aplicación','Salir de la aplicación']),
 pt:Object.freeze(['Fecha a aplicação','Fechar a aplicação','Fecha a app','Quero fechar a aplicação','Quero fechar a app','Sai da aplicação','Sair da aplicação']),
 nl:Object.freeze(['Sluit de app','Sluit de applicatie','Sluit de toepassing','Ik wil de app sluiten','Ik wil de applicatie sluiten','Beëindig de app','Verlaat de app']),
 ru:Object.freeze(['Закрой приложение','Закрыть приложение','Закрой приложение myPocket AI','Я хочу закрыть приложение','Выйди из приложения','Выйти из приложения']),
 pl:Object.freeze(['Zamknij aplikację','Zamknąć aplikację','Chcę zamknąć aplikację','Zamknij aplikację myPocket AI','Wyjdź z aplikacji','Wyjść z aplikacji']),
 hr:Object.freeze(['Zatvori aplikaciju','Zatvoriti aplikaciju','Želim zatvoriti aplikaciju','Zatvori app','Izađi iz aplikacije']),
 sr:Object.freeze(['Затвори апликацију','Затворити апликацију','Желим да затворим апликацију','Zatvori aplikaciju','Zatvoriti aplikaciju','Želim da zatvorim aplikaciju']),
 hu:Object.freeze(['Zárd be az alkalmazást','Zárja be az alkalmazást','Bezárni az alkalmazást','Szeretném bezárni az alkalmazást','Zárd be az appot','Lépj ki az alkalmazásból']),
 tr:Object.freeze(['Uygulamayı kapat','Uygulamayi kapat','Uygulamayı kapatır mısın','Uygulamadan çık','Uygulamayı kapatmak istiyorum']),
 cs:Object.freeze(['Zavři aplikaci','Zavřít aplikaci','Zavřete aplikaci','Chci zavřít aplikaci','Ukonči aplikaci']),
 sk:Object.freeze(['Zavri aplikáciu','Zatvor aplikáciu','Zatvoriť aplikáciu','Chcem zatvoriť aplikáciu','Ukonči aplikáciu']),
 sl:Object.freeze(['Zapri aplikacijo','Zapreti aplikacijo','Želim zapreti aplikacijo','Zapri aplikacijo myPocket AI','Končaj aplikacijo']),
 bg:Object.freeze(['Затвори приложението','Затворя приложението','Искам да затворя приложението','Излез от приложението','Затвори приложението myPocket AI']),
 el:Object.freeze(['Κλείσε την εφαρμογή','Κλείσε την app','Θέλω να κλείσω την εφαρμογή','Κλείσιμο της εφαρμογής','Βγες από την εφαρμογή']),
 fi:Object.freeze(['Sulje sovellus','Sulje tämä sovellus','Haluan sulkea sovelluksen','Sulje app','Poistu sovelluksesta','Lopeta sovellus']),
 sv:Object.freeze(['Stäng appen','Stäng app','Stänga appen','Jag vill stänga appen','Avsluta appen','Stäng applikationen']),
 no:Object.freeze(['Lukk appen','Lukk app','Jeg vil lukke appen','Avslutt appen','Avslutt applikasjonen']),
 da:Object.freeze(['Luk appen','Luk app','Jeg vil lukke appen','Afslut appen','Luk applikationen']),
 is:Object.freeze(['Loka appinu','Loka forritinu','Ég vil loka appinu','Hætta í appinu','Hætta í forritinu']),
 et:Object.freeze(['Sulge rakendus','Palun sulge rakendus','Soovin rakenduse sulgeda','Sulge see rakendus','Välju rakendusest']),
 lv:Object.freeze(['Aizver lietotni','Aizvērt lietotni','Es gribu aizvērt lietotni','Aizver aplikāciju','Iziet no lietotnes']),
 lt:Object.freeze(['Uždaryk programą','Uždaryti programą','Noriu uždaryti programą','Uždaryk programėlę','Išeik iš programos']),
 uk:Object.freeze(['Закрий застосунок','Закрити застосунок','Хочу закрити застосунок','Закрий програму','Вийди із застосунку']),
 bs:Object.freeze(['Zatvori aplikaciju','Zatvoriti aplikaciju','Želim zatvoriti aplikaciju','Zatvori aplikaciju myPocket AI','Izađi iz aplikacije']),
 mk:Object.freeze(['Затвори ја апликацијата','Да ја затворам апликацијата','Сакам да ја затворам апликацијата','Излези од апликацијата','Затвори ја апликацијата myPocket AI']),
 sq:Object.freeze(['Mbylle aplikacionin','Mbyll aplikacionin','Dua ta mbyll aplikacionin','Ju lutem mbyll aplikacionin','Dil nga aplikacioni']),
 be:Object.freeze(['Зачыні праграму','Закрый праграму','Закрыць праграму','Хачу закрыць праграму','Выйсці з праграмы']),
 ca:Object.freeze(['Tanca l’aplicació','Tancar l’aplicació','Vull tancar l’aplicació','Tanca l’app','Surt de l’aplicació']),
 ga:Object.freeze(['Dún an aip','Dún an aip anois','Ba mhaith liom an aip a dhúnadh','Scoir den aip','Fág an aip']),
 cy:Object.freeze(['Cau’r ap','Cau yr ap','Dw i eisiau cau’r ap','Gadael yr ap','Cau’r rhaglen']),
 mt:Object.freeze(['Agħlaq l-app','Agħlaq l-applikazzjoni','Nixtieq nagħlaq l-app','Oħroġ mill-app','Agħlaq l-applikazzjoni myPocket AI']),
 eu:Object.freeze(['Itxi aplikazioa','Aplikazioa itxi','Aplikazioa ixtea nahi dut','Aplikaziotik irten','Itxi myPocket AI']),
 gl:Object.freeze(['Pecha a aplicación','Pechar a aplicación','Quero pechar a aplicación','Pecha a app','Sae da aplicación']),
 lb:Object.freeze(['Maach d’App zou','Maach d\'App zou','Ech wëll d’App zoumaachen','App zoumaachen','Maach d’Applikatioun zou']),
 fo:Object.freeze(['Lat appina aftur','Lata appina aftur','Eg vil lata appina aftur','Far úr appini','Lat forritið aftur']),
 hy:Object.freeze(['Փակիր հավելվածը','Փակել հավելվածը','Ուզում եմ փակել հավելվածը','Փակիր myPocket AI','Դուրս արի հավելվածից']),
 ka:Object.freeze(['დახურე აპლიკაცია','აპლიკაციის დახურვა','მინდა დავხურო აპლიკაცია','დახურე myPocket AI','გამოდი აპლიკაციიდან']),
 az:Object.freeze(['Tətbiqi bağla','Tətbiqi bağlamaq','Tətbiqi bağlamaq istəyirəm','Proqramı bağla','Tətbiqdən çıx']),
 rm:Object.freeze(['Serra l’app','Serrar l’app','Vul serrar l’app','Serra l’applicaziun','Sortir da l’app'])
});

export function normalizePocketExitCommand(value){
 return String(value||'').normalize('NFD').replace(/\p{M}+/gu,'')
  .replace(/[ßẞ]/g,'ss').replace(/ı/g,'i').toLowerCase()
  .replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ')
  .trim().replace(/\s+/g,' ');
}

const POCKET_EXIT_COMMAND_MATCHES=new Set(
 Object.values(POCKET_EXIT_COMMANDS).flat().map(normalizePocketExitCommand)
);

export function isPocketExitCommand(value){
 const normalized=normalizePocketExitCommand(value)
  .replace(/^(?:(?:buna|salut|hei|hey|hello|hi) )?(?:eva|evo) /,'');
 return POCKET_EXIT_COMMAND_MATCHES.has(normalized);
}
