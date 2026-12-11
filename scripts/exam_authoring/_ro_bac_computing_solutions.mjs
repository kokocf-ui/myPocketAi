// Reference code is published in the bank, then compiled verbatim by the offline
// regression suite. These are original worked examples, not official solutions.
const program=body=>`#include <iostream>
#include <fstream>
#include <cstring>
using namespace std;
int main(){
${body}
    return 0;
}`;
export const RO_BAC_COMPUTING_SOLUTIONS={
 a1c:{explanation:'Extragem ultima cifră prin n%10, o adunăm numai dacă este pară și eliminăm cifra prin n/10. Pentru 52381: s devine 0, 8, 8, 10, 10. Pentru n=0 bucla nu pornește și se afișează 0.',referenceCode:program(String.raw`    int n, s=0;
    cin>>n;
    while(n>0){
        int c=n%10;
        if(c%2==0) s+=c;
        n/=10;
    }
    cout<<s;`)},
 a2c:{explanation:'La fiecare pas scădem numărul mai mic din cel mai mare; cmmdc rămâne neschimbat. Pentru 24 și 36: (24,36) → (24,12) → (12,12). La egalitate afișăm 12. Datele sunt strict pozitive; dacă sunt egale de la început, bucla nu pornește.',referenceCode:program(String.raw`    int a,b;
    cin>>a>>b;
    while(a!=b){
        if(a>b) a-=b;
        else b-=a;
    }
    cout<<a;`)},
 a3c:{explanation:'Numărăm divizorii i pentru care n%i=0. Pentru 12 avem 1,2,3,4,6,12, deci k=6 și răspunsul NU. Un număr n≥2 este prim exact când k=2 (divizorii 1 și n); pentru 2 afișăm DA.',referenceCode:program(String.raw`    int n,k=0;
    cin>>n;
    for(int i=1;i<=n;i++)
        if(n%i==0) k++;
    if(k==2) cout<<"DA";
    else cout<<"NU";`)},
 'ii-struct':{explanation:'Definim tipul produs și tabloul p indexat de la 0. Prima componentă este p[0]; câmpul pret se accesează cu punct. Secvența folosește un tablou inițializat cu zero, astfel încât prețul modificat devine 10, fără citirea unei valori neinițializate.',referenceCode:program(String.raw`    struct produs{ int cod; double pret; };
    produs p[100]={};
    p[0].pret=p[0].pret+10;`)},
 'ii-string':{explanation:'Parcurgem caracterele până la terminatorul nul. Dacă strchr găsește litera în aeiou, o transformăm în majusculă folosind diferența ASCII dintre a și A. Pentru bacalaureat obținem bAcAlAUrEAt; consoanele nu se schimbă.',referenceCode:program(String.raw`    char s[21];
    cin>>s;
    for(int i=0;s[i];i++)
        if(strchr("aeiou",s[i])) s[i]=s[i]-'a'+'A';
    cout<<s;`)},
 'ii-matrix':{explanation:'Indexăm liniile și coloanele de la 0. Dacă i=j punem 0, dacă i<j punem 1, altfel 2. Pentru n=2 rezultă liniile 0 1 și 2 0. Construirea și afișarea necesită O(n²) operații.',referenceCode:program(String.raw`    int n,a[20][20];
    cin>>n;
    for(int i=0;i<n;i++){
        for(int j=0;j<n;j++){
            if(i==j) a[i][j]=0;
            else if(i<j) a[i][j]=1;
            else a[i][j]=2;
            cout<<a[i][j]<<' ';
        }
        cout<<'\n';
    }`)},
 'ii-count':{explanation:'Memorăm valorile și suma în long long. Pentru n pozitiv, x[i]>suma/n este echivalent cu x[i]*n>suma, fără împărțire întreagă. De exemplu, 1 și 2 au suma 3: numai 2*2>3, deci răspunsul este 1. Datele sunt întregi pe 32 de biți; produsele și suma a cel mult 50 de astfel de valori încap în long long.',referenceCode:program(String.raw`    int n,k=0;
    long long x[50],suma=0;
    cin>>n;
    for(int i=0;i<n;i++){ cin>>x[i]; suma+=x[i]; }
    for(int i=0;i<n;i++) if(x[i]*n>suma) k++;
    cout<<k;`)},
 'iii-digits':{explanation:'O cifră c este pară când c%2=0, inclusiv cifra 0. Extragem cifrele cu n%10 și n/=10; do...while prelucrează și numărul 0 o singură dată. Pentru 24051 numărăm 0,4,2: rezultatul este 3; pentru 0 rezultatul este 1.',referenceCode:`int nrpare(int n){
    int k=0;
    do{
        if((n%10)%2==0) k++;
        n/=10;
    }while(n);
    return k;
}`},
 'iii-three':{explanation:'Un număr are exact trei divizori dacă și numai dacă este pătratul unui număr prim p: 1,p,p². Parcurgem p≥2 cu p²≤b, verificăm p²≥a și primalitatea lui p prin divizori până la √p. În [1,30] numărăm 4,9,25. Valoarea 1 nu intră în numărătoare.',referenceCode:`int trei(int a,int b){
    int k=0;
    for(int p=2;p*p<=b;p++){
        bool prim=true;
        for(int d=2;d*d<=p;d++)
            if(p%d==0) prim=false;
        if(prim && p*p>=a) k++;
    }
    return k;
}`},
 'iii-words':{explanation:'Citim linia completă cu getline, apoi separăm cuvintele cu strtok. Comparăm prima literă cu cea de la strlen(p)-1; pentru un cuvânt de o literă sunt aceeași poziție. Afișăm ana și o, fiecare pe linie. Dacă nu s-a afișat nimic, scriem nu exista.',referenceCode:program(String.raw`    char s[101];
    cin.getline(s,101);
    bool gasit=false;
    char *p=strtok(s," ");
    while(p){
        if(p[0]==p[strlen(p)-1]){
            cout<<p<<'\n';
            gasit=true;
        }
        p=strtok(nullptr," ");
    }
    if(!gasit) cout<<"nu exista";`)},
 'iii-columns':{explanation:'Indexăm coloanele de la 1, ca indicii afișați. Pentru fiecare coloană pornim cu ok=true; orice element impar schimbă ok în false. Afișăm numai coloanele rămase valide. Dacă nu există, scriem nu exista. Parcurgem fiecare element o dată: O(m·n).',referenceCode:program(String.raw`    int m,n,a[21][21];
    cin>>m>>n;
    for(int i=1;i<=m;i++)
        for(int j=1;j<=n;j++) cin>>a[i][j];
    bool gasit=false;
    for(int j=1;j<=n;j++){
        bool ok=true;
        for(int i=1;i<=m;i++) if(a[i][j]%2!=0) ok=false;
        if(ok){ cout<<j<<' '; gasit=true; }
    }
    if(!gasit) cout<<"nu exista";`)},
 'iii-freq':{explanation:'Inițializăm f[1..100] cu 0. Citim bac.txt o singură dată și incrementăm f[x]. Parcurgem apoi valorile 1..100 și afișăm o singură dată fiecare valoare cu f[v]≥2, deci în ordine crescătoare. Pentru 5 2 5 2 9 afișăm 2 5. Timp O(N+100), memorie O(100), independentă de lungimea fișierului; pentru fișier gol nu afișăm valori.',referenceCode:program(String.raw`    ifstream fin("bac.txt");
    int f[101]={0},x;
    while(fin>>x) f[x]++;
    for(int v=1;v<=100;v++) if(f[v]>=2) cout<<v<<' ';`)},
 'iii-even':{explanation:'Menținem lungimea L a secvenței pare care se termină la valoarea curentă și maximul Lmax. La par creștem L și actualizăm maximul; la impar resetăm L la 0. Pentru 2 4 1 0 6 8 maximul evoluează 1,2,2,2,2,3. Inițializarea cu 0 acoperă fișierul gol sau fără valori pare. Timp O(N), memorie O(1).',referenceCode:program(String.raw`    ifstream fin("bac.txt");
    long long x;
    int L=0,Lmax=0;
    while(fin>>x){
        if(x%2==0){
            L++;
            if(L>Lmax) Lmax=L;
        }else L=0;
    }
    cout<<Lmax;`)}
};
